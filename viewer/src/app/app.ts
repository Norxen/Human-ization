import { HttpClient } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

type Language = 'es' | 'en';
type DocumentKind = 'markdown' | 'diagram';

interface DocEntry {
  title: string;
  path: string;
  sourcePath: string;
  language: Language;
  kind: DocumentKind;
}

interface DocsIndex {
  generatedAt: string;
  documents: DocEntry[];
}

interface TreeRow {
  type: 'folder' | 'document';
  name: string;
  path: string;
  depth: number;
  document?: DocEntry;
}

interface TreeNode {
  type: 'folder' | 'document';
  name: string;
  path: string;
  children: TreeNode[];
  document?: DocEntry;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  private readonly http = inject(HttpClient);
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly language = signal<Language>('es');
  protected readonly query = signal('');
  protected readonly documents = signal<DocEntry[]>([]);
  protected readonly activeDocument = signal<DocEntry | null>(null);
  protected readonly rawContent = signal('');
  protected readonly renderedHtml = signal<SafeHtml>('');
  protected readonly loading = signal(false);
  protected readonly error = signal('');

  protected readonly filteredDocuments = computed(() => {
    const language = this.language();
    const query = normalize(this.query());

    return this.documents().filter((doc) => {
      if (doc.language !== language) return false;
      if (!query) return true;

      return normalize(`${doc.title} ${doc.sourcePath}`).includes(query);
    });
  });

  protected readonly treeRows = computed(() => buildTreeRows(this.filteredDocuments()));

  constructor() {
    this.loadIndex();
  }

  protected setLanguage(language: Language): void {
    this.language.set(language);
    const firstDocument = this.filteredDocuments()[0] ?? null;
    if (firstDocument) {
      this.openDocument(firstDocument);
    }
  }

  protected openDocument(doc: DocEntry): void {
    this.activeDocument.set(doc);
    this.loading.set(true);
    this.error.set('');
    this.rawContent.set('');
    this.renderedHtml.set('');

    this.http.get(doc.path, { responseType: 'text' }).subscribe({
      next: (content) => {
        this.rawContent.set(content);
        this.renderedHtml.set(this.sanitizer.bypassSecurityTrustHtml(renderMarkdown(content)));
        this.loading.set(false);
      },
      error: () => {
        this.error.set(`Could not load ${doc.sourcePath}`);
        this.loading.set(false);
      },
    });
  }

  private loadIndex(): void {
    this.http.get<DocsIndex>('docs-index.json').subscribe({
      next: (index) => {
        const docs = index.documents.filter((doc) => doc.language === 'es' || doc.language === 'en');
        this.documents.set(docs);
        const initial = docs.find((doc) => doc.language === this.language() && doc.sourcePath.endsWith('/README.md'))
          ?? docs.find((doc) => doc.language === this.language())
          ?? null;

        if (initial) {
          this.openDocument(initial);
        }
      },
      error: () => {
        this.error.set('Could not load docs-index.json. Run `npm run sync-docs` before serving/building.');
      },
    });
  }
}

function normalize(value: string): string {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
}

function buildTreeRows(documents: DocEntry[]): TreeRow[] {
  const root: TreeNode = {
    type: 'folder',
    name: 'root',
    path: '',
    children: [],
  };

  for (const document of documents) {
    const visiblePath = document.sourcePath.replace(/^docs\/(es|en)\//, '');
    const parts = visiblePath.split('/').filter(Boolean);
    let currentNode = root;
    let currentPath = '';

    for (const [index, part] of parts.entries()) {
      currentPath = currentPath ? `${currentPath}/${part}` : part;
      const isDocument = index === parts.length - 1;

      if (isDocument) {
        currentNode.children.push({
          type: 'document',
          name: part,
          path: currentPath,
          children: [],
          document,
        });
      } else {
        let folder = currentNode.children.find((child) => child.type === 'folder' && child.path === currentPath);

        if (!folder) {
          folder = {
            type: 'folder',
            name: part,
            path: currentPath,
            children: [],
          };
          currentNode.children.push(folder);
        }

        currentNode = folder;
      }
    }
  }

  return flattenTree(sortTree(root).children, 0);
}

function sortTree(node: TreeNode): TreeNode {
  node.children = node.children
    .map((child) => child.type === 'folder' ? sortTree(child) : child)
    .sort((left, right) => {
      if (left.type !== right.type) return left.type === 'folder' ? -1 : 1;
      if (left.name === 'README.md') return -1;
      if (right.name === 'README.md') return 1;
      return left.name.localeCompare(right.name);
    });

  return node;
}

function flattenTree(nodes: TreeNode[], depth: number): TreeRow[] {
  const rows: TreeRow[] = [];

  for (const node of nodes) {
    rows.push({
      type: node.type,
      name: node.name,
      path: node.path,
      depth,
      document: node.document,
    });

    if (node.type === 'folder') {
      rows.push(...flattenTree(node.children, depth + 1));
    }
  }

  return rows;
}

function renderMarkdown(markdown: string): string {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const html: string[] = [];
  let inCodeBlock = false;
  let codeLanguage = '';
  let codeBuffer: string[] = [];
  let paragraph: string[] = [];
  let list: string[] = [];

  const flushParagraph = () => {
    if (!paragraph.length) return;
    html.push(`<p>${inline(paragraph.join(' '))}</p>`);
    paragraph = [];
  };

  const flushList = () => {
    if (!list.length) return;
    html.push(`<ul>${list.map((item) => `<li>${inline(item)}</li>`).join('')}</ul>`);
    list = [];
  };

  const flushCode = () => {
    html.push(`<pre><code class="language-${escapeHtml(codeLanguage)}">${escapeHtml(codeBuffer.join('\n'))}</code></pre>`);
    codeLanguage = '';
    codeBuffer = [];
  };

  for (let index = 0; index < lines.length; index++) {
    const line = lines[index];
    const trimmed = line.trim();

    if (trimmed.startsWith('```')) {
      if (inCodeBlock) {
        flushCode();
        inCodeBlock = false;
      } else {
        flushParagraph();
        flushList();
        inCodeBlock = true;
        codeLanguage = trimmed.slice(3).trim();
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    if (!trimmed) {
      flushParagraph();
      flushList();
      continue;
    }

    const heading = /^(#{1,6})\s+(.+)$/.exec(trimmed);
    if (heading) {
      flushParagraph();
      flushList();
      const level = heading[1].length;
      html.push(`<h${level}>${inline(heading[2])}</h${level}>`);
      continue;
    }

    if (isTableStart(lines, index)) {
      flushParagraph();
      flushList();
      const tableLines: string[] = [];
      while (index < lines.length && lines[index].trim().startsWith('|')) {
        tableLines.push(lines[index].trim());
        index++;
      }
      index--;
      html.push(renderTable(tableLines));
      continue;
    }

    const listItem = /^[-*]\s+(.+)$/.exec(trimmed);
    if (listItem) {
      flushParagraph();
      list.push(listItem[1]);
      continue;
    }

    paragraph.push(trimmed);
  }

  flushParagraph();
  flushList();

  return html.join('\n');
}

function isTableStart(lines: string[], index: number): boolean {
  const current = lines[index]?.trim() ?? '';
  const next = lines[index + 1]?.trim() ?? '';
  return current.startsWith('|') && next.startsWith('|') && /^\|?[\s:-]+\|[\s|:-]+$/.test(next);
}

function renderTable(lines: string[]): string {
  const rows = lines
    .filter((_, index) => index !== 1)
    .map((line) => line.replace(/^\||\|$/g, '').split('|').map((cell) => cell.trim()));

  const [head = [], ...body] = rows;
  const header = `<thead><tr>${head.map((cell) => `<th>${inline(cell)}</th>`).join('')}</tr></thead>`;
  const bodyHtml = `<tbody>${body.map((row) => `<tr>${row.map((cell) => `<td>${inline(cell)}</td>`).join('')}</tr>`).join('')}</tbody>`;
  return `<table>${header}${bodyHtml}</table>`;
}

function inline(value: string): string {
  return escapeHtml(value)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}
