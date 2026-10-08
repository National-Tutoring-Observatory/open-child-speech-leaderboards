/**
 * Open Leaderboard Application Logic
 * Interactive table rendering, search, column sorting, tabs, modal, theme toggle, and citations.
 */

let currentTab = "combined";
let searchQuery = "";
let sortColumn = "rank";
let sortAscending = true;

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initTabs();
  initSearch();
  renderLeaderboard();
  initCopyButtons();
  initMobileMenu();
});

// -------------------------------------------------------------
// Theme Management
// -------------------------------------------------------------
function initTheme() {
  const themeToggle = document.getElementById("theme-toggle");
  const storedTheme = localStorage.getItem("theme");
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  if (storedTheme === "light" || (!storedTheme && !prefersDark)) {
    document.documentElement.classList.remove("dark");
    document.documentElement.classList.add("light");
  } else {
    document.documentElement.classList.add("dark");
    document.documentElement.classList.remove("light");
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      if (document.documentElement.classList.contains("dark")) {
        document.documentElement.classList.remove("dark");
        document.documentElement.classList.add("light");
        localStorage.setItem("theme", "light");
      } else {
        document.documentElement.classList.add("dark");
        document.documentElement.classList.remove("light");
        localStorage.setItem("theme", "dark");
      }
      updateThemeIcon();
    });
    updateThemeIcon();
  }
}

function updateThemeIcon() {
  const isDark = document.documentElement.classList.contains("dark");
  const moonIcon = document.getElementById("moon-icon");
  const sunIcon = document.getElementById("sun-icon");
  if (moonIcon && sunIcon) {
    if (isDark) {
      moonIcon.classList.add("hidden");
      sunIcon.classList.remove("hidden");
    } else {
      moonIcon.classList.remove("hidden");
      sunIcon.classList.add("hidden");
    }
  }
}

// -------------------------------------------------------------
// Tab Management
// -------------------------------------------------------------
function initTabs() {
  const tabButtons = document.querySelectorAll("[data-tab-target]");
  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const target = btn.getAttribute("data-tab-target");
      currentTab = target;

      tabButtons.forEach(b => {
        b.classList.remove("tab-active", "border-indigo-500", "text-indigo-600", "dark:text-indigo-400", "bg-indigo-50/50", "dark:bg-indigo-950/30");
        b.classList.add("border-transparent", "text-slate-600", "dark:text-slate-400", "hover:text-slate-900", "dark:hover:text-slate-200");
      });

      btn.classList.add("tab-active", "border-indigo-500", "text-indigo-600", "dark:text-indigo-400", "bg-indigo-50/50", "dark:bg-indigo-950/30");
      btn.classList.remove("border-transparent", "text-slate-600", "dark:text-slate-400");

      renderLeaderboard();
    });
  });
}

// -------------------------------------------------------------
// Search Management
// -------------------------------------------------------------
function initSearch() {
  const searchInput = document.getElementById("leaderboard-search");
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderLeaderboard();
    });
  }
}

// -------------------------------------------------------------
// Leaderboard Rendering
// -------------------------------------------------------------
function renderLeaderboard() {
  const container = document.getElementById("leaderboard-container");
  const activeDatasetInfo = document.getElementById("active-dataset-info");
  if (!container) return;

  const datasetObj = LEADERBOARD_DATA.datasets.find(d => d.id === currentTab);
  if (activeDatasetInfo && datasetObj) {
    activeDatasetInfo.innerHTML = `
      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-4 rounded-xl bg-slate-100 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 mb-4">
        <div>
          <h3 class="font-bold text-slate-900 dark:text-white flex items-center gap-2">
            ${datasetObj.name}
            <span class="text-xs px-2.5 py-0.5 rounded-full font-medium bg-indigo-100 text-indigo-700 dark:bg-indigo-900/60 dark:text-indigo-300">
              ${datasetObj.type}
            </span>
          </h3>
          <p class="text-xs text-slate-600 dark:text-slate-400 mt-1 max-w-3xl">${datasetObj.description}</p>
        </div>
        <div class="flex items-center gap-4 text-xs font-semibold text-slate-700 dark:text-slate-300 shrink-0">
          <div class="bg-white dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
            Utterances: <span class="text-indigo-600 dark:text-indigo-400 font-bold">${typeof datasetObj.utterances === 'number' ? datasetObj.utterances.toLocaleString() : datasetObj.utterances}</span>
          </div>
          <div class="bg-white dark:bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700">
            Words: <span class="text-emerald-600 dark:text-emerald-400 font-bold">${typeof datasetObj.words === 'number' ? datasetObj.words.toLocaleString() : datasetObj.words}</span>
          </div>
        </div>
      </div>
    `;
  }

  if (currentTab === "subgroups") {
    renderSubgroupDisparities(container);
  } else if (currentTab === "combined") {
    renderCombinedTable(container);
  } else {
    renderSingleDatasetTable(container, currentTab);
  }
}

// -------------------------------------------------------------
// Combined Table View
// -------------------------------------------------------------
function renderCombinedTable(container) {
  let rows = [...LEADERBOARD_DATA.combinedRankings];

  if (searchQuery) {
    rows = rows.filter(r => 
      r.model.toLowerCase().includes(searchQuery) ||
      r.displayName.toLowerCase().includes(searchQuery) ||
      r.provider.toLowerCase().includes(searchQuery) ||
      r.architecture.toLowerCase().includes(searchQuery) ||
      r.promptLadder.toLowerCase().includes(searchQuery)
    );
  }

  // Sorting
  rows.sort((a, b) => {
    let valA = a[sortColumn] !== undefined ? a[sortColumn] : a.werMicro;
    let valB = b[sortColumn] !== undefined ? b[sortColumn] : b.werMicro;
    if (typeof valA === 'string') valA = valA.toLowerCase();
    if (typeof valB === 'string') valB = valB.toLowerCase();
    if (valA < valB) return sortAscending ? -1 : 1;
    if (valA > valB) return sortAscending ? 1 : -1;
    return 0;
  });

  let html = `
    <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-750 shadow-sm">
      <table class="w-full text-left border-collapse text-xs sm:text-sm">
        <thead>
          <tr class="bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold tracking-wider select-none">
            <th class="p-3.5 cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('rank')">Rank</th>
            <th class="p-3.5 cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('model')">Model Architecture</th>
            <th class="p-3.5 cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('promptLadder')">Prompt Strategy</th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('werMicro')">
              Combined WER (Micro) 
              <span class="text-[10px] block font-normal text-slate-500">618.9k Words</span>
            </th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('werMacro')">
              Macro WER
              <span class="text-[10px] block font-normal text-slate-500">Avg across 4</span>
            </th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('cmuKidsWer')">CMU Kids</th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('csluScriptedWer')">CSLU Scripted</th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('csluSpontaneousWer')">CSLU Spont.</th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('mystWer')">MyST Tutoring</th>
            <th class="p-3.5 text-center">Action</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
  `;

  if (rows.length === 0) {
    html += `<tr><td colspan="10" class="p-8 text-center text-slate-500 dark:text-slate-400">No models match the search query "${searchQuery}"</td></tr>`;
  } else {
    rows.forEach(r => {
      const rankBadge = r.rank === 1 ? `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300 font-bold text-xs">🥇 1</span>` :
                        r.rank === 2 ? `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200 font-bold text-xs">🥈 2</span>` :
                        r.rank === 3 ? `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-700/20 text-amber-800 dark:bg-amber-950 dark:text-amber-400 font-bold text-xs">🥉 3</span>` :
                        `<span class="text-slate-600 dark:text-slate-400 font-semibold px-2">${r.rank}</span>`;

      html += `
        <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
          <td class="p-3.5 whitespace-nowrap font-medium text-slate-900 dark:text-white">${rankBadge}</td>
          <td class="p-3.5">
            <div class="font-bold text-slate-900 dark:text-white flex items-center gap-1.5 flex-wrap">
              ${r.displayName}
              ${r.badge ? `<span class="text-[10px] px-2 py-0.5 rounded-full font-semibold bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800">${r.badge}</span>` : ''}
              ${r.isOpenWeights ? `<span class="text-[10px] px-1.5 py-0.5 rounded font-mono bg-blue-50 dark:bg-blue-950/50 text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-900">Open Weights</span>` : ''}
            </div>
            <div class="text-xs text-slate-500 dark:text-slate-400 font-mono mt-0.5">${r.model} · <span class="text-slate-600 dark:text-slate-300">${r.provider}</span></div>
          </td>
          <td class="p-3.5 whitespace-nowrap">
            <span class="inline-block px-2.5 py-1 rounded-md text-xs font-mono ${
              r.promptLadder === 'simple' ? 'bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800' :
              r.promptLadder === 'detailed' ? 'bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800' :
              'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400'
            }">
              ${r.promptLadder}
            </span>
          </td>
          <td class="p-3.5 text-right whitespace-nowrap">
            <span class="text-sm font-extrabold ${r.werMicro <= 22 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}">
              ${r.werMicro.toFixed(2)}%
            </span>
          </td>
          <td class="p-3.5 text-right whitespace-nowrap font-semibold text-slate-700 dark:text-slate-300">
            ${r.werMacro.toFixed(2)}%
          </td>
          <td class="p-3.5 text-right whitespace-nowrap text-slate-700 dark:text-slate-300 font-mono">
            ${r.cmuKidsWer.toFixed(2)}%
          </td>
          <td class="p-3.5 text-right whitespace-nowrap text-slate-700 dark:text-slate-300 font-mono">
            ${r.csluScriptedWer.toFixed(2)}%
          </td>
          <td class="p-3.5 text-right whitespace-nowrap text-slate-700 dark:text-slate-300 font-mono">
            ${r.csluSpontaneousWer.toFixed(2)}%
          </td>
          <td class="p-3.5 text-right whitespace-nowrap text-slate-700 dark:text-slate-300 font-mono">
            ${r.mystWer.toFixed(2)}%
          </td>
          <td class="p-3.5 text-center whitespace-nowrap">
            <button onclick="showModelModal('${r.model}', '${r.promptLadder}')" class="px-2.5 py-1 text-xs font-medium rounded-lg bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:hover:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800 transition-colors">
              Details
            </button>
          </td>
        </tr>
      `;
    });
  }

  html += `</tbody></table></div>`;
  container.innerHTML = html;
}

// -------------------------------------------------------------
// Single Dataset Table View
// -------------------------------------------------------------
function renderSingleDatasetTable(container, datasetKey) {
  let rows = [...(LEADERBOARD_DATA.datasetBreakdowns[datasetKey] || [])];

  if (searchQuery) {
    rows = rows.filter(r => 
      r.model.toLowerCase().includes(searchQuery) ||
      r.prompt.toLowerCase().includes(searchQuery) ||
      r.type.toLowerCase().includes(searchQuery)
    );
  }

  rows.sort((a, b) => {
    let valA = a[sortColumn] !== undefined ? a[sortColumn] : a.wer;
    let valB = b[sortColumn] !== undefined ? b[sortColumn] : b.wer;
    if (typeof valA === 'string') valA = valA.toLowerCase();
    if (typeof valB === 'string') valB = valB.toLowerCase();
    if (valA < valB) return sortAscending ? -1 : 1;
    if (valA > valB) return sortAscending ? 1 : -1;
    return 0;
  });

  let html = `
    <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-750 shadow-sm">
      <table class="w-full text-left border-collapse text-xs sm:text-sm">
        <thead>
          <tr class="bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold tracking-wider select-none">
            <th class="p-3.5 cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('rank')">Rank</th>
            <th class="p-3.5 cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('model')">Model</th>
            <th class="p-3.5 cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('prompt')">Prompt Strategy</th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('wer')">WER (%)</th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('cer')">CER (%)</th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('sub')">Substitutions (S)</th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('ins')">Insertions (I)</th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('del')">Deletions (D)</th>
            <th class="p-3.5 text-right cursor-pointer hover:bg-slate-200/50 dark:hover:bg-slate-700/50" onclick="handleSort('speed')">Speed (utts/s)</th>
            <th class="p-3.5 text-center">Cohort Type</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
  `;

  if (rows.length === 0) {
    html += `<tr><td colspan="10" class="p-8 text-center text-slate-500 dark:text-slate-400">No records found.</td></tr>`;
  } else {
    rows.forEach(r => {
      const rankBadge = r.rank === 1 ? `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-100 text-amber-800 dark:bg-amber-900/60 dark:text-amber-300 font-bold text-xs">🥇 1</span>` :
                        r.rank === 2 ? `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-200 text-slate-800 dark:bg-slate-700 dark:text-slate-200 font-bold text-xs">🥈 2</span>` :
                        r.rank === 3 ? `<span class="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-700/20 text-amber-800 dark:bg-amber-950 dark:text-amber-400 font-bold text-xs">🥉 3</span>` :
                        `<span class="text-slate-600 dark:text-slate-400 font-semibold px-2">${r.rank}</span>`;

      html += `
        <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
          <td class="p-3.5 whitespace-nowrap font-medium text-slate-900 dark:text-white">${rankBadge}</td>
          <td class="p-3.5 font-bold font-mono text-slate-900 dark:text-white">${r.model}</td>
          <td class="p-3.5 whitespace-nowrap font-mono text-xs text-slate-700 dark:text-slate-300">${r.prompt}</td>
          <td class="p-3.5 text-right whitespace-nowrap font-extrabold text-sm ${r.wer <= 15 ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-900 dark:text-white'}">
            ${r.wer.toFixed(2)}%
          </td>
          <td class="p-3.5 text-right whitespace-nowrap font-mono text-slate-700 dark:text-slate-300">${r.cer.toFixed(2)}%</td>
          <td class="p-3.5 text-right whitespace-nowrap font-mono text-slate-600 dark:text-slate-400">${r.sub.toFixed(2)}%</td>
          <td class="p-3.5 text-right whitespace-nowrap font-mono text-amber-600 dark:text-amber-400">${r.ins.toFixed(2)}%</td>
          <td class="p-3.5 text-right whitespace-nowrap font-mono text-rose-600 dark:text-rose-400">${r.del.toFixed(2)}%</td>
          <td class="p-3.5 text-right whitespace-nowrap font-mono text-slate-700 dark:text-slate-300">${r.speed.toFixed(2)}</td>
          <td class="p-3.5 text-center whitespace-nowrap">
            <span class="px-2 py-0.5 rounded text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
              ${r.type}
            </span>
          </td>
        </tr>
      `;
    });
  }

  html += `</tbody></table></div>`;
  container.innerHTML = html;
}

// -------------------------------------------------------------
// Subgroup Disparity Table
// -------------------------------------------------------------
function renderSubgroupDisparities(container) {
  let rows = [...LEADERBOARD_DATA.subgroupDisparities];

  if (searchQuery) {
    rows = rows.filter(r => 
      r.dimension.toLowerCase().includes(searchQuery) ||
      r.subgroup.toLowerCase().includes(searchQuery) ||
      r.observations.toLowerCase().includes(searchQuery)
    );
  }

  let html = `
    <div class="space-y-4">
      <div class="p-4 rounded-xl bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-200 dark:border-indigo-800 text-xs sm:text-sm text-indigo-950 dark:text-indigo-200">
        <strong>Targeted Universalism Mandate:</strong> The universal educational goal is equitable high-fidelity speech recognition (>95% conversational comprehension) for every learner in AI-mediated tutoring. The targeted strategy analyzes disaggregated gaps across developmental ages, regional dialects (AAE), and clinical articulation patterns.
      </div>

      <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-750 shadow-sm">
        <table class="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="bg-slate-100/80 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 font-semibold tracking-wider">
              <th class="p-3.5">Equity Dimension</th>
              <th class="p-3.5">Targeted Demographic Cohort</th>
              <th class="p-3.5 text-right">Generic Adult Baseline WER</th>
              <th class="p-3.5 text-right">NTO Optimized / Child Baseline</th>
              <th class="p-3.5 text-right">Disparity Delta (Mitigation)</th>
              <th class="p-3.5">Acoustic & Linguistic Diagnostics</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-slate-200 dark:divide-slate-800 bg-white dark:bg-slate-900">
  `;

  rows.forEach(r => {
    html += `
      <tr class="hover:bg-slate-50/80 dark:hover:bg-slate-800/40 transition-colors">
        <td class="p-3.5 font-semibold text-slate-900 dark:text-white">${r.dimension}</td>
        <td class="p-3.5 font-bold text-indigo-700 dark:text-indigo-400">${r.subgroup}</td>
        <td class="p-3.5 text-right font-mono text-rose-600 dark:text-rose-400 font-bold">${r.baselineWer}</td>
        <td class="p-3.5 text-right font-mono text-emerald-600 dark:text-emerald-400 font-bold">${r.ntoOptimizedWer}</td>
        <td class="p-3.5 text-right font-mono text-indigo-600 dark:text-indigo-400 font-bold">${r.disparityDelta}</td>
        <td class="p-3.5 text-xs text-slate-600 dark:text-slate-300 max-w-md">${r.observations}</td>
      </tr>
    `;
  });

  html += `</tbody></table></div></div>`;
  container.innerHTML = html;
}

// -------------------------------------------------------------
// Interactive Sorting & Handlers
// -------------------------------------------------------------
window.handleSort = function(col) {
  if (sortColumn === col) {
    sortAscending = !sortAscending;
  } else {
    sortColumn = col;
    sortAscending = true;
  }
  renderLeaderboard();
};

window.showModelModal = function(modelId, prompt) {
  const model = LEADERBOARD_DATA.combinedRankings.find(m => m.model === modelId && m.promptLadder === prompt);
  if (!model) return;

  const modalContainer = document.getElementById("modal-container");
  if (!modalContainer) return;

  modalContainer.innerHTML = `
    <div class="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-fade-in" onclick="closeModelModal(event)">
      <div class="bg-white dark:bg-slate-850 border border-slate-200 dark:border-slate-700 rounded-2xl max-w-2xl w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto" onclick="event.stopPropagation()">
        <div class="flex items-start justify-between pb-3 border-b border-slate-200 dark:border-slate-700">
          <div>
            <h3 class="text-xl font-bold text-slate-900 dark:text-white">${model.displayName}</h3>
            <p class="text-xs text-slate-500 font-mono mt-0.5">${model.model} · ${model.provider}</p>
          </div>
          <button onclick="closeModelModal()" class="text-slate-400 hover:text-slate-600 dark:hover:text-white text-2xl font-bold leading-none">&times;</button>
        </div>

        <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <span class="text-[10px] uppercase font-bold text-slate-500">Combined WER</span>
            <div class="text-lg font-black text-emerald-600 dark:text-emerald-400 mt-1">${model.werMicro.toFixed(2)}%</div>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <span class="text-[10px] uppercase font-bold text-slate-500">Macro WER</span>
            <div class="text-lg font-bold text-slate-800 dark:text-slate-200 mt-1">${model.werMacro.toFixed(2)}%</div>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <span class="text-[10px] uppercase font-bold text-slate-500">Total Tokens</span>
            <div class="text-sm font-bold text-slate-800 dark:text-slate-200 mt-1">${model.tokensTotal}</div>
          </div>
          <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            <span class="text-[10px] uppercase font-bold text-slate-500">Prompt Strategy</span>
            <div class="text-sm font-bold font-mono text-indigo-600 dark:text-indigo-400 mt-1">${model.promptLadder}</div>
          </div>
        </div>

        <div class="space-y-2">
          <h4 class="text-xs font-bold uppercase text-slate-500 tracking-wider">Per-Corpus Breakdown</h4>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs font-mono">
            <div class="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80">CMU Kids: <strong>${model.cmuKidsWer.toFixed(2)}%</strong></div>
            <div class="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80">CSLU Scripted: <strong>${model.csluScriptedWer.toFixed(2)}%</strong></div>
            <div class="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80">CSLU Spont: <strong>${model.csluSpontaneousWer.toFixed(2)}%</strong></div>
            <div class="p-2 rounded-lg bg-slate-100 dark:bg-slate-800/80">MyST Tutoring: <strong>${model.mystWer.toFixed(2)}%</strong></div>
          </div>
        </div>

        <div class="space-y-1">
          <h4 class="text-xs font-bold uppercase text-slate-500 tracking-wider">Evaluation Observations</h4>
          <p class="text-xs text-slate-700 dark:text-slate-300 leading-relaxed bg-slate-50 dark:bg-slate-800/50 p-3 rounded-xl border border-slate-200 dark:border-slate-700">
            ${model.notes}
          </p>
        </div>

        <div class="flex justify-end gap-2 pt-2 border-t border-slate-200 dark:border-slate-700">
          <button onclick="closeModelModal()" class="px-4 py-2 rounded-lg text-xs font-semibold bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-600">Close</button>
        </div>
      </div>
    </div>
  `;
};

window.closeModelModal = function() {
  const modalContainer = document.getElementById("modal-container");
  if (modalContainer) modalContainer.innerHTML = "";
};

// -------------------------------------------------------------
// Copy Buttons & Toasts
// -------------------------------------------------------------
function initCopyButtons() {
  const copyBtn = document.getElementById("copy-bibtex-btn");
  if (copyBtn) {
    copyBtn.addEventListener("click", () => {
      const bibtexBlock = document.getElementById("bibtex-code");
      if (bibtexBlock) {
        navigator.clipboard.writeText(bibtexBlock.innerText).then(() => {
          showToast("BibTeX citation copied to clipboard!");
        });
      }
    });
  }
}

function showToast(msg) {
  const existing = document.getElementById("toast-msg");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.id = "toast-msg";
  toast.className = "fixed bottom-5 right-5 z-50 bg-slate-900 text-white dark:bg-white dark:text-slate-900 px-4 py-2.5 rounded-xl shadow-2xl text-xs font-bold animate-fade-in flex items-center gap-2 border border-slate-700";
  toast.innerHTML = `<span>✓</span> <span>${msg}</span>`;
  document.body.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// -------------------------------------------------------------
// Mobile Menu Navigation
// -------------------------------------------------------------
function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileNav = document.getElementById("mobile-nav");
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", () => {
      mobileNav.classList.toggle("hidden");
    });
  }
}
