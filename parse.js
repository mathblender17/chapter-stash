// Turns whatever the phone's share sheet sends (title, text, url) into { name, chapter, url }.
function parseShare(title = '', text = '', url = '') {
  const link = url || (text.match(/https?:\/\/\S+/) || [''])[0];
  const raw = (title || text.replace(link, '')).trim();
  const CH = /(?:chapter|chap|ch|episode|ep)[\s._#-]*(\d+(?:[.]\d+)?)/i;

  let name = '', chapter = '';
  if (raw) {
    // "Read Solo Leveling Chapter 120 | Asura Scans" -> keep the piece that holds the chapter
    const parts = raw.split(/\s[|–—•:]\s|\s-\s/);
    const part = parts.find(p => CH.test(p)) || parts[0];
    const m = part.match(CH);
    if (m) chapter = m[1];
    name = (m ? part.slice(0, m.index) : part).replace(/^read\s+/i, '');
    if (!name.trim() && parts.length > 1) name = parts.find(p => p !== part && !CH.test(p)) || '';
  }

  let path = [];
  try { path = new URL(link).pathname.split('/').filter(Boolean); } catch {}
  // ".../chapter-45" or ".../chapter/45" (Asura-style: the word and the number are separate segments)
  const i = path.findIndex((p, k) => CH.test(p) || (/^(chapter|chap|ch|episode|ep)$/i.test(p) && /^\d/.test(path[k + 1] || '')));
  if (!chapter) {
    const seg = path.join('/').match(CH) || link.match(/(\d+(?:\.\d+)?)\D*$/);
    if (seg) chapter = seg[1];
    if (i >= 0) name = ''; // the title had no chapter, so it is probably not the series name; trust the URL
  }
  if (!name.trim() && path.length) {
    // "martial-peak-ch-3500" -> its prefix; ".../nano-machine/chapter-212" -> the segment before; else last segment
    const own = i >= 0 ? path[i].slice(0, (path[i].match(CH) || { index: 0 }).index).replace(/[-_]+$/, '') : '';
    const slug = own || (i > 0 ? path[i - 1] : path.filter(p => !/^\d+$/.test(p)).slice(-1)[0] || '');
    name = slug.replace(/-(?=[a-z]*\d)[a-z0-9]{6,}$/i, '').replace(/[-_]+/g, ' ')
      .replace(/\b\w/g, c => c.toUpperCase());
  }
  name = name.replace(/[\s,|:–—-]+$/, '').replace(/\s+/g, ' ').trim();
  return { name, chapter, url: link };
}

if (typeof module !== 'undefined') module.exports = { parseShare };
