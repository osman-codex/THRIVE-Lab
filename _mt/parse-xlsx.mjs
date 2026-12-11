import { execSync } from 'node:child_process';

const file = process.argv[2];
const sheet = process.argv[3] || 'xl/worksheets/sheet1.xml';

const xml = execSync(`unzip -p "${file}" ${sheet}`, { maxBuffer: 1024 * 1024 * 64 }).toString();
const shared = execSync(`unzip -p "${file}" xl/sharedStrings.xml`, { maxBuffer: 1024 * 1024 * 64 }).toString();

const decode = (s) =>
  s
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&');

const strings = [...shared.matchAll(/<si>([\s\S]*?)<\/si>/g)].map((m) =>
  decode([...m[1].matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join('')),
);

const rows = [...xml.matchAll(/<row[^>]*>([\s\S]*?)<\/row>/g)].map((rowMatch) => {
  const cells = [...rowMatch[1].matchAll(/<c ([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)].map((c) => {
    const attrs = c[1];
    const inner = c[2] || '';
    const ref = (attrs.match(/r="([A-Z]+)\d+"/) || [])[1];
    const type = (attrs.match(/t="([^"]+)"/) || [])[1];
    const v = (inner.match(/<v>([\s\S]*?)<\/v>/) || [])[1];
    let value = '';
    if (type === 's' && v !== undefined) value = strings[Number(v)] ?? '';
    else if (type === 'inlineStr') value = decode([...inner.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((t) => t[1]).join(''));
    else value = v === undefined ? '' : decode(v);
    return { ref, value };
  });
  return cells;
});

console.log(JSON.stringify(rows, null, 1));
