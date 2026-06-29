const mammoth = require('mammoth');
const fs = require('fs');
const path = require('path');

const infile = path.join(__dirname, 'MCQ-EDITED.docx');
const outFile = path.join(__dirname, 'questions.json');

function looksLikeAnswerKeyLine(line) {
  const s = String(line || '').trim();
  if (!s) return true;
  if (/^(answers?|answer\s*key|key)\b/i.test(s)) return true;
  if (/^\d+\s*[\)\.\-:]\s*[A-D]/i.test(s)) return true;
  if (/\b\d+\s*[\)\.\-:]\s*[A-D]\b/i.test(s) && s.includes(',')) return true;
  if (/\b(?:[A-D]\s*,\s*){2,}[A-D]\b/i.test(s)) return true;
  return false;
}

function sanitizeOptions(options) {
  return (Array.isArray(options) ? options : [])
    .map(o => String(o || '').trim())
    .filter(Boolean)
    .filter(o => !looksLikeAnswerKeyLine(o));
}

async function extract() {
  if (!fs.existsSync(infile)) {
    console.error('Input DOCX not found:', infile);
    process.exit(1);
  }
  try {
    const res = await mammoth.extractRawText({ path: infile });
    const txt = res.value;
    const lines = txt.split(/\r?\n/).map(l => l.trim()).filter(Boolean);

    const sections = [];
    let current = { name: 'Default', questions: [] };

    function pushSection() {
      if (current && current.questions.length) sections.push(current);
    }

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const sectionMatch = line.match(/^Section\s*[:\-]?\s*(.+)/i) || line.match(/^(Section\s*[A-Z]|Section\s+\w+)/i);
      if (sectionMatch) {
        // start new section
        pushSection();
        const name = sectionMatch[1] ? sectionMatch[1].trim() : line;
        current = { name: name || line, questions: [] };
        continue;
      }
      // detect heading lines that look like "Section A: Arabic Numbers"
      const secHeading = line.match(/^([A-Z][\w\s\-']+):\s*/);
      if (secHeading && line.length < 60 && line.toLowerCase().includes('section') === false) {
        pushSection();
        current = { name: line, questions: [] };
        continue;
      }
      // detect question: ends with ? or starts with a number + dot
      if (/[?]$/.test(line) || /^\d+\./.test(line)) {
        // question text
        const qText = line.replace(/^\d+\./, '').trim();
        const opts = [];
        let j = i + 1;
        for (; j < lines.length; j++) {
          const l2 = lines[j];
          // stop if next line looks like next question or section
          if (/[?]$/.test(l2) || /^Section\b/i.test(l2) || /^\d+\./.test(l2)) break;
          const trimmed = l2.trim();
          const isOptionLine = /^[A-D][\).\s-]/.test(trimmed) || (!looksLikeAnswerKeyLine(trimmed) && trimmed.length < 80 && !/^Section\b/i.test(trimmed));
          if (isOptionLine) {
            // detect if this option line includes an explicit correct marker
            const hasMarker = /\b(correct|ans|answer)\b|\*|✔|✓|\[x\]|\(ans\)/i.test(trimmed);
            const labelMatch = trimmed.match(/^([A-D])[\).\s-]/i);
            const label = labelMatch ? labelMatch[1].toUpperCase() : null;
            // strip leading letter markers and obvious markers for clean text
            const cleaned = trimmed.replace(/^[A-D][\).\s-]+/, '').replace(/\s*\(correct\)|\s*\(ans\)|\s*\(answer\)|\s*\*|\s*✔|\s*✓|\s*\[x\]/ig, '').trim();
            opts.push({ text: cleaned, raw: trimmed, label, marked: hasMarker });
          } else {
            break;
          }
        }

        // attempt to detect an "Answer:" line in the few lines after options
        let correctIndex = null;
        for (let k = j; k < Math.min(lines.length, j + 4); k++) {
          const ansLine = lines[k];
          const m = ansLine.match(/^(?:Answer|Ans|Correct|Key)\s*[:\-]?\s*([A-D]|[A-D][\)\.]|\d+)/i);
          if (m) {
            let token = m[1].toString().trim();
            // normalize like 'A)' or 'A.' -> 'A'
            if (/^[A-D][\)\.]$/i.test(token)) token = token[0];
            if (/^[A-D]$/i.test(token)) {
              const idx = token.toUpperCase().charCodeAt(0) - 65;
              if (idx >= 0 && idx < opts.length) correctIndex = idx;
            } else if (/^\d+$/.test(token)) {
              const n = parseInt(token, 10);
              if (n >= 1 && n <= opts.length) correctIndex = n - 1;
            }
            // consume the answer line so main loop skips it
            i = k;
            break;
          }
        }

        // if no explicit answer line, look for marked option(s)
        if (correctIndex === null) {
          const markedIdx = opts.findIndex(o => o.marked);
          if (markedIdx !== -1) correctIndex = markedIdx;
        }

        // fallback: if options have labels and none marked, we still leave correct=null
        const optTexts = sanitizeOptions(opts.map(o => o.text));
        i = j - 1;
        current.questions.push({ text: qText, options: optTexts, correct: correctIndex });
      }
    }
    // push last
    if (current && current.questions.length) sections.push(current);

      // Attempt to find an answer-key block at the end of the document and map answers.
      try {
        // build flat list of questions in order
        const flat = [];
        sections.forEach((sec, si) => {
          sec.questions.forEach((q, qi) => flat.push({ si, qi, q }));
        });

        // look for an answers header near the end
        let keyStart = -1;
        for (let idx = lines.length - 1; idx >= Math.max(0, lines.length - 300); idx--) {
          if (/^(?:Answers?|Answer\s+Key|Key)\b[:\-]?/i.test(lines[idx])) {
            keyStart = idx;
            break;
          }
        }

        // collect candidate numbered-answer lines from after header or from tail
        const candidateLines = [];
        if (keyStart !== -1) {
          for (let k = keyStart + 1; k < lines.length; k++) candidateLines.push(lines[k]);
        } else {
          // otherwise gather numeric-letter lines from the last 200 lines
          for (let k = Math.max(0, lines.length - 200); k < lines.length; k++) {
            if (/^\s*\d+\s*[\)\.\-\:]?\s*[A-DFa-df-z\w\'\"]+/i.test(lines[k])) candidateLines.push(lines[k]);
          }
        }

        // parse candidate lines into an answers array by question number (1-based)
        const answersByNumber = {};
        for (const cl of candidateLines) {
          // answers may be comma-separated on the same line like "1-A, 2-B, 3-C"
          const parts = cl.split(/\s*,\s*/);
          for (const part of parts) {
            const m = part.match(/^\s*(\d+)\s*[\)\.\-\:]?\s*(.+?)\s*$/);
            if (!m) continue;
            const num = parseInt(m[1], 10);
            let token = m[2].trim();
            const letterMatch = token.match(/^([A-D])[\)\.]?$/i);
            if (letterMatch) token = letterMatch[1].toUpperCase();
            answersByNumber[num] = token;
          }
        }

        // apply answers to flat questions in order (1-based numbering assumed)
        Object.keys(answersByNumber).forEach(k => {
          const idx = parseInt(k, 10) - 1;
          if (idx >= 0 && idx < flat.length) {
            const { si, qi, q } = flat[idx];
            if (q.correct === null || typeof q.correct === 'undefined') {
              const token = answersByNumber[k];
              let mapped = null;
              if (/^[A-D]$/i.test(token)) {
                mapped = token.toUpperCase().charCodeAt(0) - 65;
              } else if (/^\d+$/.test(token)) {
                const n = parseInt(token, 10);
                if (n >= 1 && n <= q.options.length) mapped = n - 1;
              } else {
                // try to match by option text (case-insensitive, substring)
                const lower = token.toLowerCase();
                const found = q.options.findIndex(o => o && o.toLowerCase().includes(lower));
                if (found !== -1) mapped = found;
              }
              if (mapped !== null && mapped >= 0 && mapped < q.options.length) {
                sections[si].questions[qi].correct = mapped;
              }
            }
          }
        });
      } catch (e) {
        // non-fatal; continue without mapped answers
        console.error('Answer-key mapping failed:', e.message || e);
      }

    // fallback: if nothing parsed, put entire text as one section
    if (!sections.length) {
      sections.push({ name: 'Default', questions: [{ text: txt.slice(0, 500), options: [], correct: null }] });
    }

    const out = { sections };
    fs.writeFileSync(outFile, JSON.stringify(out, null, 2), 'utf8');
    console.log('Wrote', outFile);
  } catch (e) {
    console.error('Extraction failed', e);
    process.exit(1);
  }
}

extract();
