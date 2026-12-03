/**
 * 紧急恢复脚本：从 node_modules/.astro/data-store.json（Astro 内容层缓存）
 * 提取原始 Markdown 正文 + front matter，重建 content/posts/<category>/<slug>.md
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';

const store = JSON.parse(readFileSync('node_modules/.astro/data-store.json', 'utf8'));

// devalue 扁平化格式：数组内数字为下标引用，["Date", iso] 为日期
function resolve(idx, seen = new Set()) {
  if (seen.has(idx)) return undefined;
  seen.add(idx);
  const v = store[idx];
  if (v === null || typeof v === 'string' || typeof v === 'number' || typeof v === 'boolean') return v;
  if (Array.isArray(v)) {
    if (v[0] === 'Date') return new Date(v[1]);
    const out = v.map((x) => (typeof x === 'number' ? resolve(x, seen) : x));
    return out;
  }
  const out = {};
  for (const [k, val] of Object.entries(v)) {
    out[k] = typeof val === 'number' ? resolve(val, seen) : val;
  }
  return out;
}

const posts = [];
for (const v of Object.values(store)) {
  if (v && typeof v === 'object' && !Array.isArray(v) && 'body' in v && 'id' in v) {
    const entry = {};
    for (const [k, val] of Object.entries(v)) {
      entry[k] = typeof val === 'number' ? resolve(val) : val;
    }
    if (typeof entry.body === 'string' && entry.body.trim()) posts.push(entry);
  }
}

console.log(`恢复到 ${posts.length} 篇文章`);
for (const p of posts) {
  const id = p.id; // e.g. "frame/react-notes"
  const d = p.data;
  const title = d.title || id;
  const date = d.date instanceof Date ? d.date.toISOString().slice(0, 10) : '';
  const tags = Array.isArray(d.tags) ? d.tags : [];
  const desc = typeof d.description === 'string' ? d.description : '';

  const fm = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(desc || '暂无摘要')}`,
    date && `publishDate: ${date}`,
    `tags: [${tags.map((t) => JSON.stringify(t)).join(', ')}]`,
    '---',
  ]
    .filter(Boolean)
    .join('\n');

  const out = `content/posts/${id}.md`;
  if (existsSync(out)) {
    console.log('SKIP（已存在）', out);
    continue;
  }
  mkdirSync(out.replace(/\/[^/]+$/, ''), { recursive: true });
  writeFileSync(out, fm + '\n\n' + p.body.trim() + '\n');
  console.log('OK', out);
}
