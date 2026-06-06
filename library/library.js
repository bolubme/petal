// ═══════════════════════════════════════════════════════════════════════
// BLOOMLETTER · The Library
// Reads anonymous bouquet entries from Supabase, sorts by view_count.
// ═══════════════════════════════════════════════════════════════════════

import { createClient } from 'https://esm.sh/@supabase/supabase-js@2';

const SUPABASE_URL  = 'https://kpwilsfretmmcvsepobm.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imtwd2lsc2ZyZXRtbWN2c2Vwb2JtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA1ODg1MDUsImV4cCI6MjA5NjE2NDUwNX0.3ktYr8JvanCYcc69qQzEoMGC0MDOuj_eCGHiVaPjZu8';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON);

const state = {
  time:  'all',   // all | week | today
  style: 'all',
  rows:  [],
};

// ─── UTILS ───────────────────────────────────────────────────────────
const esc = s => String(s).replace(/[&<>"']/g, c => ({
  '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
}[c]));

// "Tom for Sarah" / "Made by Tom" / "For Sarah" / "Anonymous" — depending on
// which name fields the sender filled in.
function renderDedication(b) {
  const from = (b.signed_by || '').trim();
  const to   = (b.made_for  || '').trim();
  if (from && to) return `<em>${esc(from)}</em> <span class="b-link">for</span> <em>${esc(to)}</em>`;
  if (from)       return `Made by <em>${esc(from)}</em>`;
  if (to)         return `For <em>${esc(to)}</em>`;
  return `<span class="b-anon">Anonymous</span>`;
}

function timeAgo(iso) {
  const ms = Date.now() - new Date(iso).getTime();
  const s = Math.floor(ms / 1000);
  if (s < 60)        return 'just now';
  if (s < 3600)      return `${Math.floor(s/60)}m`;
  if (s < 86400)     return `${Math.floor(s/3600)}h`;
  if (s < 604800)    return `${Math.floor(s/86400)}d`;
  return `${Math.floor(s/604800)}w`;
}

function showToast(text) {
  const t = document.getElementById('toast');
  t.textContent = text;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2400);
}

// ─── LOAD ────────────────────────────────────────────────────────────
async function loadBouquets() {
  const grid = document.getElementById('lib-grid');
  grid.innerHTML = `<div class="lib-state"><div class="ic">❀</div><div class="tx">Gathering bouquets…</div></div>`;

  let q = supabase.from('bouquets').select('*').eq('is_public', true);

  if (state.time === 'today') {
    q = q.gte('created_at', new Date(Date.now() - 24*60*60*1000).toISOString());
  } else if (state.time === 'week') {
    q = q.gte('created_at', new Date(Date.now() - 7*24*60*60*1000).toISOString());
  }
  if (state.style !== 'all') q = q.eq('style', state.style);

  q = q.order('view_count', { ascending: false })
       .order('created_at', { ascending: false })
       .limit(60);

  const { data, error } = await q;
  if (error) {
    grid.innerHTML = `
      <div class="lib-state">
        <div class="ic">·</div>
        <div class="tx">Something went wrong</div>
        <div class="sub">${esc(error.message)}</div>
      </div>`;
    return;
  }

  state.rows = data || [];
  renderGrid();
}

function renderGrid() {
  const grid = document.getElementById('lib-grid');
  if (state.rows.length === 0) {
    const isFiltered = state.time !== 'all' || state.style !== 'all';
    grid.innerHTML = `
      <div class="lib-state">
        <div class="ic">❀</div>
        <div class="tx">${isFiltered ? 'Nothing matches yet' : 'No bouquets yet'}</div>
        <div class="sub">${isFiltered
          ? 'Try a different filter, or be the first in this category.'
          : 'Be the first to share a bouquet with the library.'}</div>
        <a class="cta" href="/bloomletter/">Build the first bouquet →</a>
      </div>`;
    return;
  }

  grid.innerHTML = state.rows.map(b => `
    <a class="b-card" data-id="${b.id}" href="#${b.id}">
      <div class="b-frame">
        <span class="skeleton"></span>
        <iframe loading="lazy" scrolling="no" sandbox="allow-scripts allow-same-origin"
                src="../bloomletter/?embed#bouquet=${b.payload}"
                onload="this.previousElementSibling.style.display='none'"></iframe>
      </div>
      <div class="b-meta">
        <p class="b-dedication">${renderDedication(b)}</p>
        <div class="b-tags">
          <span>${esc(b.style || 'mixed')}</span>
          <span class="dot"></span>
          <span>${timeAgo(b.created_at)}</span>
        </div>
      </div>
    </a>`).join('');

  grid.querySelectorAll('.b-card').forEach(card => {
    card.addEventListener('click', e => {
      e.preventDefault();
      openDetail(card.dataset.id);
    });
  });

  // If the URL has ?focus=ID, scroll to + highlight that card
  const focusId = new URLSearchParams(location.search).get('focus');
  if (focusId) {
    const el = grid.querySelector(`.b-card[data-id="${focusId}"]`);
    if (el) {
      setTimeout(() => {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        el.classList.add('focus-pulse');
        setTimeout(() => el.classList.remove('focus-pulse'), 3000);
      }, 200);
    }
  }
}

// ─── DETAIL MODAL ────────────────────────────────────────────────────
async function openDetail(id) {
  const b = state.rows.find(r => r.id === id);
  if (!b) return;
  history.replaceState(null, '', `#${id}`);

  document.getElementById('detail-iframe').src =
    `../bloomletter/?embed#bouquet=${b.payload}`;
  document.getElementById('detail-caption').innerHTML = renderDedication(b);
  document.getElementById('detail-tags').textContent =
    `${esc(b.style || 'mixed')} · ${timeAgo(b.created_at)}`;
  document.getElementById('detail-remix').href =
    `../bloomletter/?remix=1#bouquet=${b.payload}`;
  document.getElementById('detail-share').dataset.id = id;
  document.getElementById('detail-flag').dataset.id  = id;

  document.getElementById('detail-modal').classList.remove('hide');

  // Optimistically bump view count and fire-and-forget the RPC
  b.view_count += 1;
  try { await supabase.rpc('increment_view', { p_id: id }); } catch (e) {}
}

function closeDetail() {
  document.getElementById('detail-modal').classList.add('hide');
  history.replaceState(null, '', location.pathname + location.search);
}

// ─── FILTERS ─────────────────────────────────────────────────────────
function wireFilters() {
  document.querySelectorAll('#time-filters .filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.time = btn.dataset.time;
      document.querySelectorAll('#time-filters .filter-chip').forEach(b => b.classList.toggle('active', b === btn));
      loadBouquets();
    });
  });
  document.querySelectorAll('#style-filters .filter-chip').forEach(btn => {
    btn.addEventListener('click', () => {
      state.style = btn.dataset.style;
      document.querySelectorAll('#style-filters .filter-chip').forEach(b => b.classList.toggle('active', b === btn));
      loadBouquets();
    });
  });
}

// ─── DETAIL ACTIONS ──────────────────────────────────────────────────
function wireDetailActions() {
  document.getElementById('detail-close').addEventListener('click', closeDetail);
  document.getElementById('detail-backdrop').addEventListener('click', closeDetail);
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeDetail(); });

  document.getElementById('detail-share').addEventListener('click', e => {
    const id  = e.currentTarget.dataset.id;
    const url = `${location.origin}${location.pathname}#${id}`;
    navigator.clipboard.writeText(url).then(() => showToast('Link copied'));
  });

  document.getElementById('detail-flag').addEventListener('click', async e => {
    if (!confirm('Report this bouquet as inappropriate or offensive?')) return;
    const id = e.currentTarget.dataset.id;
    try {
      await supabase.rpc('flag_bouquet', { p_id: id });
      showToast('Thanks — it will be reviewed');
      closeDetail();
    } catch (err) {
      showToast('Could not report. Try again.');
    }
  });
}

// ─── INIT ────────────────────────────────────────────────────────────
async function init() {
  wireFilters();
  wireDetailActions();
  await loadBouquets();
  // If page loaded with #ID, open that detail after data is in
  const hashId = location.hash.replace('#', '');
  if (hashId && state.rows.find(r => r.id === hashId)) {
    openDetail(hashId);
  }
}

init();
