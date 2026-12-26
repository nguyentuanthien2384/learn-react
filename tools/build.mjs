// Gom examples/*.jsx + examples/meta.json thành assets/examples.js (để mở bằng file:// vẫn chạy)
// và tạo trang chuyển hướng vi-du/<id>.html cho link trong slide. Chạy: node tools/build.mjs
import { readFileSync, writeFileSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const meta = JSON.parse(readFileSync(join(root, 'examples/meta.json'), 'utf8'));
const read = (f) => readFileSync(join(root, 'examples', f), 'utf8');

const examples = meta.examples.map((m) => ({
  ...m,
  code: read(m.file),
  wrong: m.wrong ? read(m.wrong) : null,
}));

const banner = '// Tệp sinh tự động bởi tools/build.mjs — sửa examples/*.jsx rồi chạy lại lệnh.\n';
writeFileSync(
  join(root, 'assets/examples.js'),
  banner +
    'window.EXAMPLE_PARTS = ' + JSON.stringify(meta.parts, null, 2) + ';\n' +
    'window.EXAMPLES = ' + JSON.stringify(examples, null, 2) + ';\n',
);

const out = join(root, 'vi-du');
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) rmSync(join(out, f));
for (const ex of examples) {
  for (const mode of ex.wrong ? ['', '-sai'] : ['']) {
    const target = `../index.html#${ex.id}${mode ? '/sai' : ''}`;
    const name = ex.id.replace('.', '-') + mode + '.html';
    writeFileSync(
      join(out, name),
      `<!doctype html><meta charset="utf-8"><title>Ví dụ ${ex.id}</title>` +
        `<meta http-equiv="refresh" content="0; url=${target}">` +
        `<script>location.replace(${JSON.stringify(target)});</script>` +
        `<a href="${target}">Mở ví dụ ${ex.id}</a>\n`,
    );
  }
}
console.log(`examples: ${examples.length}, redirect pages: ${readdirSync(out).length}`);
