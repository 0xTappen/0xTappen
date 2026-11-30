import Fuse from 'fuse.js';

export interface SearchItem {
  type: 'article' | 'project' | 'tag' | 'section';
  title: string;
  subtitle?: string;
  tags?: string[];
  url: string;
}

export function initCommandPalette() {
  const dialog = document.getElementById('command-palette') as HTMLDialogElement | null;
  const openBtn = document.getElementById('open-search-btn');
  const closeBtn = document.getElementById('command-palette-close');
  const input = document.getElementById('command-palette-input') as HTMLInputElement | null;
  const resultsEl = document.getElementById('command-palette-results');

  if (!dialog || !input || !resultsEl) return;

  const dialogEl = dialog;
  const inputEl = input;
  const resultsContainer = resultsEl;

  const indexUrl = dialogEl.getAttribute('data-search-index') || '/search-index.json';
  let items: SearchItem[] | null = null;
  let fuse: Fuse<SearchItem> | null = null;
  let selectedIdx = 0;
  let lastFocused: HTMLElement | null = null;

  async function ensureIndex() {
    if (items) return;
    try {
      const res = await fetch(indexUrl);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      items = (await res.json()) as SearchItem[];
      fuse = new Fuse(items, {
        keys: [
          { name: 'title', weight: 0.55 },
          { name: 'tags', weight: 0.25 },
          { name: 'subtitle', weight: 0.2 },
        ],
        threshold: 0.35,
        ignoreLocation: true,
      });
    } catch {
      items = [];
    }
  }

  function renderResults(query: string) {
    if (!resultsEl) return;
    const trimmed = query.trim();
    const list: SearchItem[] = !items
      ? []
      : trimmed && fuse
        ? fuse.search(trimmed, { limit: 10 }).map((r) => r.item)
        : items.slice(0, 8);

    selectedIdx = 0;
    resultsEl.innerHTML = '';

    if (list.length === 0) {
      const empty = document.createElement('p');
      empty.className = 'p-4 text-sm text-[var(--muted)] font-mono';
      empty.textContent = trimmed ? `No results found for "${trimmed}".` : 'Loading index...';
      resultsEl.appendChild(empty);
      return;
    }

    list.forEach((item, idx) => {
      const a = document.createElement('a');
      a.href = item.url;
      a.setAttribute('role', 'option');
      a.setAttribute('aria-selected', idx === 0 ? 'true' : 'false');
      a.className =
        'search-result-item flex items-center justify-between gap-3 px-3 py-2.5 rounded-[var(--radius)] border-2 border-transparent hover:border-[var(--border)] hover:bg-[var(--surface-alt)] transition-colors';
      if (idx === 0) {
        a.classList.add('is-selected', 'bg-[var(--surface-alt)]', 'border-[var(--border)]');
      }

      const left = document.createElement('div');
      left.className = 'min-w-0';

      const title = document.createElement('div');
      title.className = 'font-display font-bold text-sm truncate';
      title.textContent = item.title;
      left.appendChild(title);

      if (item.subtitle) {
        const sub = document.createElement('div');
        sub.className = 'text-xs text-[var(--muted)] truncate mt-0.5';
        sub.textContent = item.subtitle;
        left.appendChild(sub);
      }

      const badge = document.createElement('span');
      badge.className = 'brutal-badge shrink-0 uppercase';
      badge.textContent = item.type;

      a.appendChild(left);
      a.appendChild(badge);
      resultsEl.appendChild(a);
    });
  }

  function updateSelection(nextIdx: number) {
    if (!resultsEl) return;
    const links = resultsEl.querySelectorAll<HTMLAnchorElement>('.search-result-item');
    if (links.length === 0) return;
    selectedIdx = (nextIdx + links.length) % links.length;
    links.forEach((el, idx) => {
      const active = idx === selectedIdx;
      el.setAttribute('aria-selected', active ? 'true' : 'false');
      el.classList.toggle('is-selected', active);
      el.classList.toggle('bg-[var(--surface-alt)]', active);
      el.classList.toggle('border-[var(--border)]', active);
      if (active) el.scrollIntoView({ block: 'nearest' });
    });
  }

  async function openPalette() {
    lastFocused = document.activeElement as HTMLElement | null;
    if (!dialogEl.open) dialogEl.showModal();
    inputEl.focus();
    await ensureIndex();
    renderResults(inputEl.value);
  }

  function closePalette() {
    if (dialogEl.open) dialogEl.close();
    lastFocused?.focus();
  }

  openBtn?.addEventListener('click', openPalette);
  closeBtn?.addEventListener('click', closePalette);

  dialogEl.addEventListener('click', (e) => {
    if (e.target === dialogEl) closePalette();
  });

  dialogEl.addEventListener('close', () => {
    lastFocused?.focus();
  });

  inputEl.addEventListener('input', () => {
    renderResults(inputEl.value);
  });

  inputEl.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      updateSelection(selectedIdx + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      updateSelection(selectedIdx - 1);
    } else if (e.key === 'Enter') {
      const active = resultsContainer.querySelector<HTMLAnchorElement>('.search-result-item.is-selected');
      if (active) {
        e.preventDefault();
        window.location.href = active.href;
      }
    }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dialogEl.open) closePalette();
      else openPalette();
    }
  });
}
