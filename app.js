(() => {
  "use strict";

  const LABS = [
    {
      id: "nucleus",
      stage: "01 · GOVERN",
      stageTitle: "Govern",
      stageSub: "SQL Layer & MCP",
      category: "ai",
      title: "Nucleus Governed SQL & MCP Security Sandbox",
      desc: "Canonical SQL semantic views wired to JSON-RPC 2.0 MCP tools with DB-enforced RBAC TEMP VIEWs, AST read-only validation, timeout caps, and append-only audit logging.",
      metric: "14,976 fact rows ($1.15B handle) · Blocks OR 1=1, raw table & DDL bypasses",
      tests: "19/19 Tests",
      liveUrl: "https://shemal2203.github.io/nucleus-governed-mcp/",
      repoUrl: "https://github.com/Shemal2203/nucleus-governed-mcp",
      svg: "./assets/nucleus_mcp_preview.svg",
      flowNote: "Upstream Truth: Reconciles SQL Server / Oracle facts once in SQL views before any downstream model or LLM reads them.",
    },
    {
      id: "holtwinters",
      stage: "02 · FORECAST",
      stageTitle: "Forecast",
      stageSub: "Holt-Winters CV",
      category: "forecast",
      title: "Multi-Site Holt-Winters & Anomaly Command Center",
      desc: "Additive & multiplicative damped Holt-Winters smoothing across 30 sites × 156 weeks with expanding-window CV, 80%/95% conformal bands, and composite severity scoring.",
      metric: "1.91% network holdout WAPE vs 9.76% Seasonal Naive (30/30 beat baseline)",
      tests: "16/16 Tests",
      liveUrl: "https://shemal2203.github.io/multisite-holtwinters-anomaly/",
      repoUrl: "https://github.com/Shemal2203/multisite-holtwinters-anomaly",
      svg: "./assets/holtwinters_anomaly_preview.svg",
      flowNote: "Signal Triage: Surfaces persistent structural site variance (Toronto Harbour 509.6) while filtering 1-week transient dips.",
    },
    {
      id: "taguchi",
      stage: "03 · EXPERIMENT",
      stageTitle: "Experiment",
      stageSub: "Taguchi DOE",
      category: "experiment",
      title: "Taguchi Orthogonal Array & ANOVA DOE Optimizer",
      desc: "Mathematically verified L4–L18 orthogonal designs, all 3 Signal-to-Noise objectives, ANOVA contribution breakdown with automatic error pooling, and confirmation prediction.",
      metric: "L9 promo study replaces 81 runs with 9 (-88.9% test cost) · +1.58 dB gain",
      tests: "18/18 Tests",
      liveUrl: "https://shemal2203.github.io/taguchi-doe-optimizer/",
      repoUrl: "https://github.com/Shemal2203/taguchi-doe-optimizer",
      svg: "./assets/taguchi_doe_preview.svg",
      flowNote: "Robust Optimization: Identifies statistically significant commercial & engineering factors with 88.9%–99.6% fewer trial runs.",
    },
    {
      id: "capital",
      stage: "04 · ATTRIBUTE",
      stageTitle: "Attribute",
      stageSub: "Fixed Effects",
      category: "capital",
      title: "Capital Attribution & Floor Displacement Lab",
      desc: "Two-way fixed-effects solver separating cabinet title quality from zone placement across 120 units with 45% neighbor displacement netting and the 6-Rung Proof Ladder.",
      metric: "Title & Zone r = 0.9999 · +451.2% ROI vs -36.4% Naive ($205,632 capex saved)",
      tests: "16/16 Tests",
      liveUrl: "https://shemal2203.github.io/capital-attribution-lab/",
      repoUrl: "https://github.com/Shemal2203/capital-attribution-lab",
      svg: "./assets/capital_attribution_preview.svg",
      flowNote: "Capital Proof: Stops blind bottom-10% replacements by relocating strong titles from low-traffic zones first ($1.2k vs $18.9k).",
    },
    {
      id: "igaming",
      stage: "05 · SIMULATE",
      stageTitle: "Simulate",
      stageSub: "Monte Carlo NGR",
      category: "capital",
      title: "iGaming Economy & Promotional NGR Simulator",
      desc: "Analytical paytable RTP/Hold/VI95 decomposition, 100k-spin CLT convergence funnel, player wallet survival, and 30-day cohort promotional reinvestment NGR concavity.",
      metric: "7.49% empirical vs 7.60% theo hold · +110.8% Cash NGR vs high-vol baseline",
      tests: "18/18 Tests",
      liveUrl: "https://shemal2203.github.io/igaming-economy-simulator/",
      repoUrl: "https://github.com/Shemal2203/igaming-economy-simulator",
      svg: "./assets/igaming_economy_preview.svg",
      flowNote: "Game Economy Design: Quantifies why excessive theoretical hold & over-reinvestment inflate Gross GGR while eroding Cash NGR.",
    },
    {
      id: "survival",
      stage: "06 · RETAIN",
      stageTitle: "Retain",
      stageSub: "Survival & LTV",
      category: "forecast",
      title: "Player Survival Analysis & Uplift-Gated LTV Lab",
      desc: "Right-censored Kaplan-Meier survival curves with Greenwood 95% bounds, Mantel-Cox log-rank tests, Cox PH Newton-Raphson MLE, and 180-day Cash LTV uplift targeting.",
      metric: "Cox C-Index 0.7698 · +1,564.4% Retention ROI vs +38.4% Blanket Top-Risk",
      tests: "18/18 Tests",
      liveUrl: "https://shemal2203.github.io/player-survival-ltv-lab/",
      repoUrl: "https://github.com/Shemal2203/player-survival-ltv-lab",
      svg: "./assets/survival_ltv_preview.svg",
      flowNote: "Lifecycle Allocation: Avoids wasting promo offers on churn-prone bonus-hunters; concentrates spend on persuadable Core & VIP LTV.",
    },
  ];

  const state = {
    filter: "all",
    activeStageId: null,
  };

  function renderLoopBar() {
    const bar = document.getElementById("loop-bar");
    const readout = document.getElementById("loop-readout");
    bar.innerHTML = "";

    LABS.forEach((lab) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `loop-step${state.activeStageId === lab.id ? " is-active" : ""}`;
      btn.innerHTML = `
        <span class="loop-num">${lab.stage}</span>
        <span class="loop-name">${lab.stageTitle}</span>
        <span class="loop-sub">${lab.stageSub}</span>
      `;
      btn.addEventListener("click", () => {
        state.activeStageId = state.activeStageId === lab.id ? null : lab.id;
        if (state.activeStageId && state.filter !== "all" && state.filter !== lab.category) {
          state.filter = "all";
          syncFilterButtons();
        }
        renderAll();
        if (state.activeStageId) {
          const card = document.getElementById(`card-${lab.id}`);
          if (card) card.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      });
      bar.appendChild(btn);
    });

    if (state.activeStageId) {
      const active = LABS.find((l) => l.id === state.activeStageId);
      readout.innerHTML = `<span>${active.stage} · ${active.title}</span><span>${active.flowNote}</span>`;
    } else {
      readout.innerHTML = `<span>Active Loop View: End-to-End Nucleus Architecture (6 Interconnected Labs)</span><span>Click any stage box above to spotlight its downstream decision role</span>`;
    }
  }

  function syncFilterButtons() {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      const act = btn.dataset.filter === state.filter;
      btn.classList.toggle("is-active", act);
      btn.setAttribute("aria-selected", act ? "true" : "false");
    });
  }

  function renderLabGrid() {
    const grid = document.getElementById("labs-grid");
    grid.innerHTML = "";

    const visible = LABS.filter((l) => state.filter === "all" || l.category === state.filter);
    visible.forEach((lab) => {
      const card = document.createElement("article");
      card.id = `card-${lab.id}`;
      card.className = `lab-card${state.activeStageId === lab.id ? " is-highlighted" : ""}`;
      card.innerHTML = `
        <div class="lab-head">
          <span class="lab-stage">${lab.stage}</span>
          <span class="lab-tests">${lab.tests}</span>
        </div>
        <h3 class="lab-title">${lab.title}</h3>
        <p class="lab-desc">${lab.desc}</p>
        <div class="lab-metric">${lab.metric}</div>
        <a class="svg-frame" href="${lab.liveUrl}" aria-label="Open ${lab.title}">
          <img src="${lab.svg}" alt="${lab.title} benchmark chart" loading="lazy" />
        </a>
        <div class="lab-actions">
          <a class="btn-launch" href="${lab.liveUrl}">Launch Live Lab &rarr;</a>
          <a class="btn-source" href="${lab.repoUrl}" target="_blank" rel="noopener">GitHub Source</a>
        </div>
      `;
      grid.appendChild(card);
    });
  }

  function renderAll() {
    syncFilterButtons();
    renderLoopBar();
    renderLabGrid();
  }

  function init() {
    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.filter = btn.dataset.filter;
        renderAll();
      });
    });

    renderAll();
  }

  document.addEventListener("DOMContentLoaded", init);
})();
