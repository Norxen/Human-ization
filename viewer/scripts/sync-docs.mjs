import { copyFileSync, cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { dirname, extname, join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const viewerRoot = join(__dirname, '..');
const repoRoot = join(viewerRoot, '..');
const sourceDocs = join(repoRoot, 'docs');
const publicRoot = join(viewerRoot, 'public');
const targetDocs = join(publicRoot, 'docs');
const indexFile = join(publicRoot, 'docs-index.json');

if (!existsSync(sourceDocs)) {
  throw new Error(`Docs folder not found: ${sourceDocs}`);
}

mkdirSync(publicRoot, { recursive: true });

if (existsSync(targetDocs)) {
  rmSync(targetDocs, { recursive: true, force: true });
}

cpSync(sourceDocs, targetDocs, { recursive: true });

const supported = new Set(['.md', '.puml']);
const documents = [];

function walk(directory) {
  for (const entry of readdirSync(directory)) {
    const fullPath = join(directory, entry);
    const stat = statSync(fullPath);

    if (stat.isDirectory()) {
      walk(fullPath);
      continue;
    }

    if (!supported.has(extname(entry).toLowerCase())) {
      continue;
    }

    const sourceRelativePath = relative(sourceDocs, join(sourceDocs, relative(targetDocs, fullPath))).split(sep).join('/');
    const publicPath = `docs/${relative(targetDocs, fullPath).split(sep).join('/')}`;
    const language = sourceRelativePath.startsWith('es/') ? 'es' : sourceRelativePath.startsWith('en/') ? 'en' : 'unknown';
    const kind = extname(entry).toLowerCase() === '.puml' ? 'diagram' : 'markdown';
    const text = readFileSync(fullPath, 'utf8');
    const titleMatch = text.match(/^#\s+(.+)$/m);

    documents.push({
      title: titleMatch?.[1]?.trim() ?? entry,
      path: publicPath,
      sourcePath: `docs/${sourceRelativePath}`,
      language,
      kind,
    });
  }
}

walk(targetDocs);

documents.sort((a, b) => {
  const languageOrder = a.language.localeCompare(b.language);
  if (languageOrder !== 0) return languageOrder;
  return a.sourcePath.localeCompare(b.sourcePath);
});

writeFileSync(indexFile, `${JSON.stringify({ generatedAt: new Date().toISOString(), documents }, null, 2)}\n`, 'utf8');

const noJekyll = join(publicRoot, '.nojekyll');
if (!existsSync(noJekyll)) {
  writeFileSync(noJekyll, '', 'utf8');
}

console.log(`Synced ${documents.length} documentation files into viewer/public.`);
