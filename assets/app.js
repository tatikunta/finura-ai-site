/* ==========================================================================
   FINURA AI — Shared Interactive Runtime (Minimalist, Universal SDLC Focus)
   ========================================================================== */

(() => {
  'use strict';

  const API_BASE =
    window.FINURA_API_BASE ||
    'https://finura-api-245877296154.asia-south1.run.app';

  window.FINURA_CONFIG = { API_BASE };

  /* 1. Sticky Header Scroll State + Mobile Drawer */
  const header = document.querySelector('.site-header');
  if (header) {
    const syncScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
    syncScroll();
    window.addEventListener('scroll', syncScroll, { passive: true });
  }

  const navToggle = document.querySelector('[data-nav-toggle]');
  const mobileDrawer = document.querySelector('[data-mobile-drawer]');
  if (navToggle && mobileDrawer) {
    navToggle.addEventListener('click', () => {
      const open = mobileDrawer.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(open));
    });
    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* 2. Safe Scroll Reveal */
  const reveals = Array.from(document.querySelectorAll('.reveal'));
  if (reveals.length > 0 && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('js-ready');
    const markVisible = (el) => el.classList.add('is-visible');
    const revealVisible = () => {
      const vh = window.innerHeight || 900;
      reveals.forEach((el) => {
        if (!el.classList.contains('is-visible') && el.getBoundingClientRect().top <= vh + 80) {
          markVisible(el);
        }
      });
    };
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            markVisible(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '80px 0px', threshold: 0.02 }
    );
    reveals.forEach((el) => observer.observe(el));
    revealVisible();
    window.addEventListener('scroll', revealVisible, { passive: true });
    window.addEventListener('hashchange', revealVisible);
  }

  /* 3. Hero Waveform & Quiet Universal Telemetry Ticker */
  const waveformEl = document.querySelector('[data-waveform]');
  const tickerMsg = document.querySelector('[data-ticker-msg]');
  const tickerMeta = document.querySelector('[data-ticker-meta]');

  if (waveformEl) {
    const BAR_COUNT = 36;
    const bars = [];
    for (let i = 0; i < BAR_COUNT; i += 1) {
      const bar = document.createElement('span');
      bar.className = 'wave-bar';
      if (i >= BAR_COUNT / 2) bar.classList.add('is-governed');
      if (i === BAR_COUNT / 2) bar.classList.add('is-accent');
      waveformEl.appendChild(bar);
      bars.push(bar);
    }

    const renderWave = (seed) => {
      bars.forEach((bar, i) => {
        if (i < BAR_COUNT / 2) {
          const h = 14 + Math.abs(Math.sin(i * 1.7 + seed) * 52 + Math.cos(i * 3.1 + seed) * 14);
          bar.style.height = `${Math.min(70, Math.max(12, Math.round(h)))}px`;
        } else {
          const offset = i - BAR_COUNT / 2;
          const h = 34 + Math.sin(offset * 0.32 + seed * 0.35) * 5;
          bar.style.height = `${Math.round(h)}px`;
        }
      });
    };

    const telemetryFeed = [
      { msg: 'cursor → grok-bot: cross-tool exfiltration paused for HITL', meta: '14 ms' },
      { msg: 'antigravity · shell.exec blocked — destructive rm -rf stopped', meta: '3 ms' },
      { msg: 'claude-code · git.merge_pr allowed — CI green on staging', meta: '11 ms' },
      { msg: 'openai-bot · outbound DLP scrubbed AWS & PEM keys', meta: '8 ms' },
      { msg: 'TARQ audit chain verified — NIST / ISO 42001 / EU AI Act ready', meta: 'intact' },
    ];

    let tick = 0;
    renderWave(0);
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced) {
      window.setInterval(() => {
        tick += 1;
        renderWave(tick * 0.85);
        if (tickerMsg && tickerMeta && tick % 2 === 0) {
          const item = telemetryFeed[(tick / 2) % telemetryFeed.length];
          tickerMsg.style.opacity = '0.25';
          window.setTimeout(() => {
            tickerMsg.textContent = item.msg;
            tickerMeta.textContent = item.meta;
            tickerMsg.style.opacity = '1';
          }, 180);
        }
      }, 1900);
    }
  }

  /* 3b. Minimalist Vertical-Hairline Hero Waveform (Runlayer-Inspired) */
  const heroLinesEl = document.querySelector('[data-hero-lines]');
  if (heroLinesEl) {
    const LINE_COUNT = 59;
    const mid = 29;
    const lines = [];
    for (let i = 0; i < LINE_COUNT; i += 1) {
      const line = document.createElement('span');
      line.className = 'rl-line';
      if (i > mid) line.classList.add('is-calm');
      if (i === mid) line.classList.add('is-boundary');
      heroLinesEl.appendChild(line);
      lines.push(line);
    }

    const paintLines = (phase) => {
      lines.forEach((line, i) => {
        if (i < mid) {
          // Chaotic agent proposal scatter tapering toward boundary
          const spread = 0.25 + (i / mid) * 0.75;
          const wave = Math.abs(Math.sin(i * 1.45 + phase) * 0.65 + Math.cos(i * 2.9 - phase * 0.7) * 0.35);
          const pct = Math.round(14 + wave * 84 * spread);
          line.style.height = `${pct}%`;
          line.style.opacity = `${(0.22 + spread * 0.55).toFixed(2)}`;
        } else if (i === mid) {
          line.style.height = '82%';
          line.style.opacity = '0.95';
        } else {
          // Calm, uniform governed band
          const d = i - mid;
          const pct = Math.round(44 + Math.sin(d * 0.18 + phase * 0.25) * 3);
          line.style.height = `${pct}%`;
          line.style.opacity = '0.68';
        }
      });
    };

    let t = 0;
    paintLines(0);
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!prefersReduced) {
      window.setInterval(() => {
        t += 0.55;
        paintLines(t);
      }, 1800);
    }
  }

  /* 4. Interactive Kill Switch inside Control Card 3 */
  const killBtn = document.querySelector('[data-kill-switch]');
  const killPill = document.querySelector('[data-kill-pill]');
  const killStatusText = document.querySelector('[data-kill-text]');

  if (killBtn && killPill && killStatusText) {
    const isMinimalPill = killPill.classList.contains('rl-status-pill');
    killBtn.addEventListener('click', () => {
      const halted = killBtn.getAttribute('aria-checked') !== 'true';
      killBtn.setAttribute('aria-checked', String(halted));
      if (halted) {
        killPill.className = isMinimalPill ? 'rl-status-pill rl-status-pill--red' : 'pill pill--red';
        killPill.textContent = 'Halted';
        killStatusText.textContent = 'All agent tool calls blocked';
      } else {
        killPill.className = isMinimalPill ? 'rl-status-pill rl-status-pill--green' : 'pill pill--green';
        killPill.textContent = 'Enforce';
        killStatusText.textContent = 'Workspace switch armed';
      }
    });
  }

  /* 5. Tabbed Universal Workflow Showcase */
  const SCENARIOS = {
    code: {
      badge: 'Coding IDEs · Claude Code · Cursor · Codex · Antigravity',
      badgeClass: 'eyebrow eyebrow--green',
      title: 'Govern every coding agent hook before shell or git runs.',
      muted: 'Plug TARQ into Claude Code, Cursor (Grok Build), Codex, and Antigravity via PreToolUse hooks and MCP — auto-approving safe staging work while gating production changes.',
      kpis: [
        { val: 'Hooks', lbl: 'PreToolUse & beforeShellExecution' },
        { val: 'Gated', lbl: 'main, prod deploy & destructive shell' },
        { val: 'JIT NHI', lbl: 'task credentials auto-revoked on exit' },
      ],
      ctaHref: './docs/#connectors',
      ctaText: 'See IDE connector setup',
      cardTitle: 'claude-code · git.merge_pr · staging',
      cardBadge: 'Allowed',
      cardBadgeClass: 'pill pill--green',
      meters: [
        { label: 'Deterministic & ML guardrails', value: 'Passed', pct: 100, fill: 'meter-fill--green' },
        { label: 'Prompt-injection & shell risk', value: 'Low · 0.08', pct: 12, fill: 'meter-fill--accent' },
      ],
      footnoteLeft: 'connector: claude-code · cursor · codex',
      footnoteRight: 'latency: 9 ms',
    },
    deploy: {
      badge: 'Personal Assistants · Grok Bots · OpenAI Bots · Muse',
      badgeClass: 'eyebrow',
      title: 'Turn personal and team AI bots into governed enterprise citizens.',
      muted: 'Drop TARQ in front of Grok Bots, OpenAI Bots, and Muse via base-URL proxy, GPT Actions, or MCP — scrubbing secrets bidirectionally and pausing irreversible actions.',
      kpis: [
        { val: '1 Line', lbl: 'base_url or plugin manifest install' },
        { val: '2-Way', lbl: 'inbound + outbound secret & PII DLP' },
        { val: '2 / 2', lbl: 'four-eyes HITL approval on high risk' },
      ],
      ctaHref: './docs/#connectors',
      ctaText: 'See assistant connector docs',
      cardTitle: 'grok-bot · payments.disburse',
      cardBadge: 'Paused',
      cardBadgeClass: 'pill pill--amber',
      meters: [
        { label: 'Bidirectional DLP & injection scan', value: 'Clean', pct: 100, fill: 'meter-fill--green' },
        { label: 'Four-eyes reviewer sign-off', value: '1 of 2 approved', pct: 50, fill: 'meter-fill--accent' },
      ],
      footnoteLeft: 'connector: grok-bots · openai-bots · muse',
      footnoteRight: 'tool_executed: false',
    },
    tools: {
      badge: 'Multi-Tool Workflows & MCP Gateways',
      badgeClass: 'eyebrow eyebrow--blue',
      title: 'Stop toxic cross-tool data exfiltration across platforms.',
      muted: 'TARQ correlates shared workflows across Cursor, Claude Code, Antigravity, and external bots — blocking sensitive reads followed by external Slack, email, or webhook egress.',
      kpis: [
        { val: 'Graph', lbl: 'unified cross-platform workflow trace' },
        { val: '3-Tier', lbl: 'Pause, Revoke & Isolate kill switch' },
        { val: 'DNS SSRF', lbl: 'blocks metadata & internal rebinding' },
      ],
      ctaHref: './docs/#halt',
      ctaText: 'See multi-tool & kill switch docs',
      cardTitle: 'cursor → grok-bot · cross-tool chain',
      cardBadge: 'Escalated',
      cardBadgeClass: 'pill pill--red',
      meters: [
        { label: 'Sanctioned MCP calls', value: 'Allowed', pct: 92, fill: 'meter-fill--green' },
        { label: 'Cross-tool exfil chain blocked', value: '0 leaked', pct: 6, fill: 'meter-fill--accent' },
      ],
      footnoteLeft: 'workflow: wf-release-42 (4 platforms)',
      footnoteRight: 'tool_executed: false',
    },
    data: {
      badge: 'Zero-Trust Security & Regulatory Exports',
      badgeClass: 'eyebrow eyebrow--green',
      title: 'Zero-Trust at every layer. Audit-ready in one click.',
      muted: 'Per-tenant Postgres RLS, KMS envelope encryption, instant crypto-shredding, automated red-teaming, and HMAC-signed reports for NIST AI RMF, ISO 42001, EU AI Act, GDPR & India DPDP.',
      kpis: [
        { val: 'AES-256', lbl: 'KMS envelope encryption + shred' },
        { val: '100%', lbl: 'automated red-team catch rate' },
        { val: 'SHA-256', lbl: 'signed 5-framework audit exports' },
      ],
      ctaHref: './docs/#replay',
      ctaText: 'See Zero-Trust & compliance docs',
      cardTitle: 'GET /v1/compliance/reports/eu_ai_act',
      cardBadge: 'Signed',
      cardBadgeClass: 'pill pill--green',
      meters: [
        { label: 'Audit chain & RLS integrity', value: '100% verified', pct: 100, fill: 'meter-fill--green' },
        { label: 'Leaked credentials & PII', value: '0 leaked', pct: 4, fill: 'meter-fill--accent' },
      ],
      footnoteLeft: 'NIST · ISO 42001 · EU AI Act · GDPR · DPDP',
      footnoteRight: 'hmac_sha256: valid',
    },
  };

  const scenarioTabs = document.querySelectorAll('[data-scenario-tab]');
  if (scenarioTabs.length > 0) {
    const badgeEl = document.querySelector('[data-sc-badge]');
    const titleEl = document.querySelector('[data-sc-title]');
    const mutedEl = document.querySelector('[data-sc-muted]');
    const kpisEl = document.querySelector('[data-sc-kpis]');
    const ctaEl = document.querySelector('[data-sc-cta]');
    const cardTitleEl = document.querySelector('[data-sc-card-title]');
    const cardBadgeEl = document.querySelector('[data-sc-card-badge]');
    const metersEl = document.querySelector('[data-sc-meters]');
    const footLeftEl = document.querySelector('[data-sc-foot-left]');
    const footRightEl = document.querySelector('[data-sc-foot-right]');

    const renderScenario = (key) => {
      const s = SCENARIOS[key];
      if (!s) return;
      scenarioTabs.forEach((t) =>
        t.setAttribute('aria-selected', String(t.dataset.scenarioTab === key))
      );
      if (badgeEl) {
        badgeEl.className = s.badgeClass;
        badgeEl.textContent = s.badge;
      }
      if (titleEl) titleEl.textContent = s.title;
      if (mutedEl) mutedEl.textContent = s.muted;
      if (ctaEl) {
        ctaEl.setAttribute('href', s.ctaHref);
        ctaEl.firstChild.textContent = `${s.ctaText} `;
      }
      if (kpisEl) {
        kpisEl.innerHTML = s.kpis
          .map(
            (k) => `<div><div class="scenario-kpi-val">${k.val}</div><div class="scenario-kpi-lbl">${k.lbl}</div></div>`
          )
          .join('');
      }
      if (cardTitleEl) cardTitleEl.textContent = s.cardTitle;
      if (cardBadgeEl) {
        cardBadgeEl.className = s.cardBadgeClass;
        cardBadgeEl.textContent = s.cardBadge;
      }
      if (metersEl) {
        metersEl.innerHTML = s.meters
          .map(
            (m) => `
          <div class="meter-row">
            <div class="meter-meta"><span>${m.label}</span><strong>${m.value}</strong></div>
            <div class="meter-track"><div class="meter-fill ${m.fill}" style="width:${m.pct}%"></div></div>
          </div>`
          )
          .join('');
      }
      if (footLeftEl) footLeftEl.textContent = s.footnoteLeft;
      if (footRightEl) footRightEl.textContent = s.footnoteRight;
    };

    scenarioTabs.forEach((tab) =>
      tab.addEventListener('click', () => renderScenario(tab.dataset.scenarioTab))
    );
  }

  /* 6. Developer Code Tabs + Copy Buttons */
  const CODE_SNIPPETS = {
    curl: {
      html: `<span class="tok-m">curl</span> -X POST https://api.finuraai.org/v1/govern/evaluate \\
  -H <span class="tok-s">"Authorization: Bearer fin_sk_live_..."</span> \\
  -H <span class="tok-s">"Content-Type: application/json"</span> \\
  -d <span class="tok-s">'{
    "agent_id": "release-agent",
    "action_type": "deploy.production",
    "parameters": { "service": "api", "version": "v2.14.0" },
    "context": { "environment": "production" }
  }'</span>`,
      raw: `curl -X POST https://api.finuraai.org/v1/govern/evaluate \\
  -H "Authorization: Bearer fin_sk_live_..." \\
  -H "Content-Type: application/json" \\
  -d '{
    "agent_id": "release-agent",
    "action_type": "deploy.production",
    "parameters": { "service": "api", "version": "v2.14.0" },
    "context": { "environment": "production" }
  }'`,
    },
    python: {
      html: `<span class="tok-m">from</span> finura <span class="tok-m">import</span> FinuraClient

client = FinuraClient(api_key=<span class="tok-s">"fin_sk_live_..."</span>)

gate = client.govern.evaluate(
    agent_id=<span class="tok-s">"release-agent"</span>,
    action_type=<span class="tok-s">"deploy.production"</span>,
    parameters={<span class="tok-s">"service"</span>: <span class="tok-s">"api"</span>, <span class="tok-s">"version"</span>: <span class="tok-s">"v2.14.0"</span>},
    context={<span class="tok-s">"environment"</span>: <span class="tok-s">"production"</span>},
)`,
      raw: `from finura import FinuraClient

client = FinuraClient(api_key="fin_sk_live_...")

gate = client.govern.evaluate(
    agent_id="release-agent",
    action_type="deploy.production",
    parameters={"service": "api", "version": "v2.14.0"},
    context={"environment": "production"},
)`,
    },
    node: {
      html: `<span class="tok-m">const</span> res = <span class="tok-m">await</span> fetch(<span class="tok-s">"https://api.finuraai.org/v1/govern/evaluate"</span>, {
  method: <span class="tok-s">"POST"</span>,
  headers: {
    Authorization: <span class="tok-s">"Bearer fin_sk_live_..."</span>,
    <span class="tok-s">"Content-Type"</span>: <span class="tok-s">"application/json"</span>,
  },
  body: JSON.stringify({
    agent_id: <span class="tok-s">"release-agent"</span>,
    action_type: <span class="tok-s">"deploy.production"</span>,
    parameters: { service: <span class="tok-s">"api"</span>, version: <span class="tok-s">"v2.14.0"</span> },
    context: { environment: <span class="tok-s">"production"</span> },
  }),
});`,
      raw: `const res = await fetch("https://api.finuraai.org/v1/govern/evaluate", {
  method: "POST",
  headers: {
    Authorization: "Bearer fin_sk_live_...",
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    agent_id: "release-agent",
    action_type: "deploy.production",
    parameters: { service: "api", version: "v2.14.0" },
    context: { environment: "production" },
  }),
});`,
    },
  };

  const codeTabs = document.querySelectorAll('[data-code-tab]');
  const codeTarget = document.querySelector('[data-code-req]');
  let activeSnippet = 'curl';

  if (codeTabs.length > 0 && codeTarget) {
    codeTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeSnippet = tab.dataset.codeTab;
        codeTabs.forEach((t) =>
          t.setAttribute('aria-selected', String(t.dataset.codeTab === activeSnippet))
        );
        codeTarget.innerHTML = CODE_SNIPPETS[activeSnippet].html;
      });
    });
  }

  document.querySelectorAll('[data-copy-code]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const targetId = btn.getAttribute('data-copy-code');
      let text = '';
      if (targetId === 'active-dev-snippet') {
        text = CODE_SNIPPETS[activeSnippet].raw;
      } else {
        const el = document.getElementById(targetId);
        text = el ? el.textContent.trim() : '';
      }
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        const orig = btn.textContent;
        btn.textContent = 'Copied';
        window.setTimeout(() => {
          btn.textContent = orig;
        }, 1600);
      } catch {
        btn.textContent = 'Select to copy';
      }
    });
  });
  /* 7. Minimalist Dual-Film Cinema Lightbox + Agent Mesh Preview Tabs */
  const FILMS = {
    tarq: {
      src: './assets/finura-demo.mp4?v=5',
      poster: './assets/demo-poster.jpg?v=5',
    },
    mesh: {
      src: './assets/agent-mesh-demo.mp4?v=1',
      poster: './assets/agent-mesh-demo-poster.jpg?v=1',
    },
  };

  const demoModal = document.getElementById('demo-modal');
  const demoVideo = document.getElementById('demo-video');
  const filmTabs = document.querySelectorAll('[data-film-tab]');
  let activeFilm = 'tarq';

  const setFilm = (key, autoplay = false) => {
    const film = FILMS[key] || FILMS.tarq;
    activeFilm = FILMS[key] ? key : 'tarq';
    filmTabs.forEach((tab) =>
      tab.setAttribute('aria-selected', String(tab.dataset.filmTab === activeFilm))
    );
    if (demoVideo) {
      if (demoVideo.getAttribute('src') !== film.src) {
        demoVideo.setAttribute('poster', film.poster);
        demoVideo.setAttribute('src', film.src);
        demoVideo.load();
      }
      if (autoplay) {
        demoVideo.play().catch(() => {});
      }
    }
  };

  filmTabs.forEach((tab) => {
    tab.addEventListener('click', () => setFilm(tab.dataset.filmTab, true));
  });

  const openDemoModal = (filmKey = 'tarq') => {
    if (!demoModal) return;
    if (typeof demoModal.showModal === 'function') {
      if (!demoModal.open) demoModal.showModal();
    } else {
      demoModal.setAttribute('open', '');
    }
    setFilm(filmKey, true);
  };

  const closeDemoModal = () => {
    if (!demoModal) return;
    if (demoVideo) demoVideo.pause();
    if (typeof demoModal.close === 'function') {
      if (demoModal.open) demoModal.close();
    } else {
      demoModal.removeAttribute('open');
    }
  };

  document.querySelectorAll('[data-open-demo]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (!demoModal) return;
      e.preventDefault();
      openDemoModal('tarq');
    });
  });

  document.querySelectorAll('[data-open-film]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      if (!demoModal) return;
      e.preventDefault();
      openDemoModal(btn.dataset.openFilm || 'tarq');
    });
  });

  document.querySelectorAll('[data-close-demo]').forEach((btn) => {
    btn.addEventListener('click', closeDemoModal);
  });

  if (demoModal) {
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      demoModal.addEventListener('click', (e) => {
        if (e.target !== demoModal) return;
        const rect = demoModal.getBoundingClientRect();
        const inside =
          rect.top <= e.clientY &&
          e.clientY <= rect.top + rect.height &&
          rect.left <= e.clientX &&
          e.clientX <= rect.left + rect.width;
        if (!inside) closeDemoModal();
      });
    }
    demoModal.addEventListener('close', () => {
      if (demoVideo) demoVideo.pause();
    });
    demoModal.addEventListener('cancel', () => {
      if (demoVideo) demoVideo.pause();
    });
    if (window.location.hash === '#watch-demo' || window.location.hash === '#watch-tarq') {
      openDemoModal('tarq');
    } else if (window.location.hash === '#watch-mesh') {
      openDemoModal('mesh');
    }
  }

  /* 8. Agent Mesh Mini Sandbox Switcher */
  const MESH_PREVIEWS = {
    support: {
      dlp: 'PII masked · 6 ms',
      rag: 'Refund SOP v2.4 cited',
      gate: 'Slack approval',
      proof: 'FINURA-CERT-9F4A21',
    },
    invoice: {
      dlp: 'Vendor bank masked · 5 ms',
      rag: 'AP Policy v3.1 cited',
      gate: 'Finance sign-off',
      proof: 'FINURA-CERT-4C8B10',
    },
    contract: {
      dlp: 'Client IDs masked · 7 ms',
      rag: 'Legal Playbook v1.8 cited',
      gate: 'Counsel review',
      proof: 'FINURA-CERT-7E2D94',
    },
  };

  const meshTabs = document.querySelectorAll('[data-mesh-tab]');
  if (meshTabs.length > 0) {
    const dlpEl = document.querySelector('[data-mesh-dlp]');
    const ragEl = document.querySelector('[data-mesh-rag]');
    const gateEl = document.querySelector('[data-mesh-gate]');
    const proofEl = document.querySelector('[data-mesh-proof]');

    meshTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const data = MESH_PREVIEWS[tab.dataset.meshTab];
        if (!data) return;
        meshTabs.forEach((t) =>
          t.setAttribute('aria-selected', String(t === tab))
        );
        if (dlpEl) dlpEl.textContent = data.dlp;
        if (ragEl) ragEl.textContent = data.rag;
        if (gateEl) gateEl.textContent = data.gate;
        if (proofEl) proofEl.textContent = data.proof;
      });
    });
  }

  /* 9. Interactive 3-Tier Kill Switch Pills (Active / Pause / Isolate) */
  const tierBtns = document.querySelectorAll('[data-kill-mode]');
  if (tierBtns.length > 0 && killPill && killStatusText) {
    const s1El = document.querySelector('[data-tarq-s1]');
    const s2El = document.querySelector('[data-tarq-s2]');
    const MODES = {
      enforce: {
        pillClass: 'rl-status-pill rl-status-pill--green',
        pillText: 'Enforce',
        sub: 'Live enforcement armed',
        s1Class: 'rl-status-pill rl-status-pill--green',
        s1Text: 'Allowed',
        s2Class: 'rl-status-pill rl-status-pill--amber',
        s2Text: '2 / 2 approval',
      },
      pause: {
        pillClass: 'rl-status-pill rl-status-pill--amber',
        pillText: 'Paused',
        sub: 'New actions queued for review',
        s1Class: 'rl-status-pill rl-status-pill--amber',
        s1Text: 'Held',
        s2Class: 'rl-status-pill rl-status-pill--amber',
        s2Text: 'Frozen',
      },
      isolate: {
        pillClass: 'rl-status-pill rl-status-pill--red',
        pillText: 'Isolated',
        sub: 'All tokens & tools revoked',
        s1Class: 'rl-status-pill rl-status-pill--red',
        s1Text: 'Blocked',
        s2Class: 'rl-status-pill rl-status-pill--red',
        s2Text: 'Revoked',
      },
    };

    tierBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = MODES[btn.dataset.killMode];
        if (!mode) return;
        tierBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        killPill.className = mode.pillClass;
        killPill.textContent = mode.pillText;
        killStatusText.textContent = mode.sub;
        if (s1El) {
          s1El.className = mode.s1Class;
          s1El.textContent = mode.s1Text;
        }
        if (s2El) {
          s2El.className = mode.s2Class;
          s2El.textContent = mode.s2Text;
        }
      });
    });
  }

  /* 10. Original Cursor-Reactive Product Edge Fields (TARQ Policy Field / Agent Mesh Lattice) */
  const fieldHosts = Array.from(document.querySelectorAll('[data-finura-field]'));
  if (fieldHosts.length > 0) {
    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const hashSeed = (str) => {
      let h = 2166136261;
      for (let i = 0; i < str.length; i += 1) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
      }
      return h >>> 0;
    };

    const makeRng = (seed) => {
      let s = seed >>> 0;
      return () => {
        s = (Math.imul(1664525, s) + 1013904223) >>> 0;
        return s / 4294967296;
      };
    };

    const THEME = {
      light: {
        accent: [182, 83, 24],     // #B65318 Tuscany Orange
        terracotta: [217, 119, 62],// #D9773E
        apricot: [232, 168, 124],  // #E8A87C
        ink: [42, 36, 32],         // #2A2420 Espresso
        muted: [130, 114, 100],    // Warm Stone
        ok: [47, 133, 90],         // Calm Sage
        line: [112, 74, 46],
        bgDotAlpha: 0.14,
      },
      dark: {
        accent: [232, 132, 70],    // #E88446 Luminous Tuscany
        terracotta: [182, 83, 24], // #B65318
        apricot: [244, 194, 153],  // #F4C299
        ink: [243, 234, 224],      // #F3EAE0 Alabaster
        muted: [168, 152, 138],
        ok: [92, 196, 146],
        line: [232, 185, 148],
        bgDotAlpha: 0.16,
      },
    };

    const rgba = (rgb, a) => `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${a.toFixed(3)})`;

    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

    const zones = new Map();

    const getZoneState = (zoneEl) => {
      if (!zones.has(zoneEl)) {
        const state = {
          active: false,
          clientX: -9999,
          clientY: -9999,
          smoothX: -9999,
          smoothY: -9999,
          ripples: [],
        };
        zoneEl.addEventListener('pointermove', (e) => {
          state.active = true;
          state.clientX = e.clientX;
          state.clientY = e.clientY;
          if (state.smoothX < -9000) {
            state.smoothX = e.clientX;
            state.smoothY = e.clientY;
          }
        }, { passive: true });
        zoneEl.addEventListener('pointerleave', () => {
          state.active = false;
        }, { passive: true });
        zoneEl.addEventListener('pointerdown', (e) => {
          state.ripples.push({ x: e.clientX, y: e.clientY, r: 0, alpha: 0.72 });
          if (state.ripples.length > 4) state.ripples.shift();
        }, { passive: true });
        zones.set(zoneEl, state);
      }
      return zones.get(zoneEl);
    };

    const instances = fieldHosts.map((host, hostIdx) => {
      const canvas = host.querySelector('canvas');
      if (!canvas) return null;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      const role = host.dataset.finuraField === 'mesh' ? 'mesh' : 'tarq';
      const variant = host.dataset.variant === 'dark' ? 'dark' : 'light';
      const colors = THEME[variant];
      const zoneEl = host.closest('[data-field-zone]') || host.parentElement;
      const zone = getZoneState(zoneEl);

      let width = 0;
      let height = 0;
      let dpr = 1;
      let nodes = [];
      let edges = [];
      let packets = [];
      let gates = [];
      let visible = true;

      const seedStr = `${role}-${variant}-${hostIdx}`;

      const buildScene = () => {
        const rect = host.getBoundingClientRect();
        width = Math.max(120, Math.round(rect.width));
        height = Math.max(160, Math.round(rect.height));
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const rng = makeRng(hashSeed(seedStr));
        nodes = [];
        edges = [];
        packets = [];
        gates = [];

        if (role === 'tarq') {
          // Left Side: TARQ Zero-Trust Policy Field (checkpoint lattice + signal streams)
          const colStep = 34;
          const rowStep = 34;
          const cols = Math.ceil(width / colStep);
          const rows = Math.ceil(height / rowStep);

          // Delicate vertical evaluation rails
          const gateCount = Math.max(3, Math.floor(cols * 0.48));
          for (let g = 0; g < gateCount; g += 1) {
            const gx = (g + 1) * (width / (gateCount + 1.2));
            gates.push({
              x: gx,
              phase: rng() * Math.PI * 2,
              speed: 0.45 + rng() * 0.55,
              span: 0.28 + rng() * 0.35,
            });
          }

          for (let r = 0; r <= rows; r += 1) {
            for (let c = 0; c <= cols; c += 1) {
              const bx = c * colStep + (r % 2 === 0 ? 0 : colStep * 0.35) + (rng() - 0.5) * 14;
              const by = r * rowStep + (rng() - 0.5) * 14;
              const normX = bx / width; // 0 = outer left edge, 1 = inner shoreline
              const wave = Math.sin((by / height) * Math.PI * 2.6) * 0.08;
              const keep = Math.max(0, 0.94 - normX * 0.96 + wave);
              if (rng() > keep) continue;

              const roll = rng();
              const isGate = roll > 0.78;
              const isAccent = roll > 0.62 && roll <= 0.88;
              const isOk = roll > 0.88;
              nodes.push({
                bx,
                by,
                x: bx,
                y: by,
                vx: 0,
                vy: 0,
                normX,
                radius: isGate ? 3.2 + rng() * 1.4 : 1.5 + rng() * 1.7,
                baseAlpha: (0.28 + rng() * 0.56) * (1 - normX * 0.32),
                phase: rng() * Math.PI * 2,
                speed: 0.6 + rng() * 0.9,
                isGate,
                kind: isOk ? 'ok' : isAccent ? 'accent' : rng() > 0.45 ? 'ink' : 'muted',
                reticle: 0,
              });
            }
          }

          // Connect nearby horizontal-ish nodes into policy evaluation streams
          for (let i = 0; i < nodes.length; i += 1) {
            for (let j = i + 1; j < nodes.length; j += 1) {
              const dx = nodes[j].bx - nodes[i].bx;
              const dy = nodes[j].by - nodes[i].by;
              const dist = Math.hypot(dx, dy);
              if (dist > 22 && dist < 58 && Math.abs(dy) < 28 && edges.length < 180) {
                edges.push({ a: i, b: j, dist, strength: 0 });
              }
            }
          }

          // Autonomous proposal packets sliding toward checkpoints
          const pCount = Math.min(22, Math.max(10, Math.floor(edges.length * 0.24)));
          for (let p = 0; p < pCount; p += 1) {
            if (edges.length === 0) break;
            packets.push({
              edgeIdx: Math.floor(rng() * edges.length),
              t: rng(),
              speed: 0.004 + rng() * 0.006,
              flag: rng() > 0.66,
            });
          }
        } else {
          // Right Side: Agent Mesh Connected Hexagonal Constellation
          const spacingX = 46;
          const spacingY = 40;
          const cols = Math.ceil(width / spacingX) + 1;
          const rows = Math.ceil(height / spacingY) + 1;

          for (let r = 0; r < rows; r += 1) {
            for (let c = 0; c < cols; c += 1) {
              const bx = width - (c * spacingX + (r % 2 === 0 ? 0 : spacingX * 0.5)) + (rng() - 0.5) * 10;
              const by = r * spacingY + (rng() - 0.5) * 10;
              if (bx < -20 || bx > width + 20) continue;
              const distFromEdge = (width - bx) / width; // 0 = outer right edge, 1 = inner shoreline
              const wave = Math.cos((by / height) * Math.PI * 2.4 + 0.8) * 0.09;
              const keep = Math.max(0, 0.96 - distFromEdge * 1.02 + wave);
              if (rng() > keep) continue;

              const roll = rng();
              const isHub = roll > 0.82;
              nodes.push({
                bx,
                by,
                x: bx,
                y: by,
                vx: 0,
                vy: 0,
                normX: distFromEdge,
                radius: isHub ? 4.1 + rng() * 1.3 : 2.0 + rng() * 1.4,
                baseAlpha: (0.3 + rng() * 0.55) * (1 - distFromEdge * 0.34),
                phase: rng() * Math.PI * 2,
                speed: 0.55 + rng() * 0.75,
                isHub,
                kind: isHub ? 'accent' : roll > 0.52 ? 'terracotta' : roll > 0.25 ? 'ink' : 'muted',
                glow: 0,
              });
            }
          }

          // Connect vertices into an airy triangular/hexagonal mesh lattice
          for (let i = 0; i < nodes.length; i += 1) {
            let linked = 0;
            for (let j = i + 1; j < nodes.length; j += 1) {
              const dist = Math.hypot(nodes[j].bx - nodes[i].bx, nodes[j].by - nodes[i].by);
              if (dist > 28 && dist < 68 && linked < 4) {
                edges.push({ a: i, b: j, dist, strength: 0 });
                linked += 1;
              }
            }
          }

          // Smooth routed packets traveling between governed mesh agents
          const pCount = Math.min(26, Math.max(12, Math.floor(edges.length * 0.22)));
          for (let p = 0; p < pCount; p += 1) {
            if (edges.length === 0) break;
            packets.push({
              edgeIdx: Math.floor(rng() * edges.length),
              t: rng(),
              dir: rng() > 0.5 ? 1 : -1,
              speed: 0.0045 + rng() * 0.0065,
              accent: rng() > 0.25,
            });
          }
        }
      };

      const drawReticle = (x, y, size, colorStr) => {
        const s = size;
        const b = Math.max(3, s * 0.42);
        ctx.strokeStyle = colorStr;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.moveTo(x - s, y - s + b); ctx.lineTo(x - s, y - s); ctx.lineTo(x - s + b, y - s);
        ctx.moveTo(x + s - b, y - s); ctx.lineTo(x + s, y - s); ctx.lineTo(x + s, y - s + b);
        ctx.moveTo(x + s, y + s - b); ctx.lineTo(x + s, y + s); ctx.lineTo(x + s - b, y + s);
        ctx.moveTo(x - s + b, y + s); ctx.lineTo(x - s, y + s); ctx.lineTo(x - s, y + s - b);
        ctx.stroke();
      };

      const pickColor = (kind) => {
        if (kind === 'accent') return colors.accent;
        if (kind === 'terracotta') return colors.terracotta;
        if (kind === 'ok') return colors.ok;
        if (kind === 'ink') return colors.ink;
        return colors.muted;
      };

      const render = (timeSec) => {
        if (!visible || width === 0) return;
        ctx.clearRect(0, 0, width, height);

        const rect = host.getBoundingClientRect();
        const cursorActive = zone.active;
        const lx = zone.smoothX - rect.left;
        const ly = zone.smoothY - rect.top;
        // Effective ambient influence radius (reaches subtly even when cursor is over center text)
        const reach = 210;

        // 1. Update node positions with smooth magnetic/spring response to cursor
        let nearestIdx = -1;
        let nearestDist = Infinity;

        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          const driftX = prefersReduced ? 0 : Math.sin(timeSec * n.speed + n.phase) * 2.4;
          const driftY = prefersReduced ? 0 : Math.cos(timeSec * (n.speed * 0.85) + n.phase) * 3.1;
          let tx = n.bx + driftX;
          let ty = n.by + driftY;

          let cursorProx = 0;
          if (cursorActive) {
            const dx = n.bx - lx;
            const dy = n.by - ly;
            const dist = Math.hypot(dx, dy);
            if (dist < nearestDist) {
              nearestDist = dist;
              nearestIdx = i;
            }
            if (dist < reach && dist > 1) {
              const force = (1 - dist / reach);
              cursorProx = force;
              if (role === 'tarq') {
                // TARQ gently parts + aligns signals around inspection point
                tx += (dx / dist) * force * 16;
                ty += (dy / dist) * force * 16;
              } else {
                // Agent Mesh ripples organically toward the cursor
                tx -= (dx / dist) * force * 10;
                ty -= (dy / dist) * force * 10;
              }
            }
          }

          // Click ripples push nodes gracefully
          for (let r = 0; r < zone.ripples.length; r += 1) {
            const rp = zone.ripples[r];
            const rx = rp.x - rect.left;
            const ry = rp.y - rect.top;
            const rd = Math.hypot(n.bx - rx, n.by - ry);
            const band = Math.abs(rd - rp.r);
            if (band < 48 && rd > 1) {
              const w = (1 - band / 48) * rp.alpha;
              tx += ((n.bx - rx) / rd) * w * 14;
              ty += ((n.by - ry) / rd) * w * 14;
              cursorProx = Math.max(cursorProx, w);
            }
          }

          n.vx = (n.vx + (tx - n.x) * 0.12) * 0.72;
          n.vy = (n.vy + (ty - n.y) * 0.12) * 0.72;
          n.x += n.vx;
          n.y += n.vy;

          if (role === 'tarq') {
            n.reticle += (cursorProx - n.reticle) * 0.16;
          } else {
            n.glow += (cursorProx - n.glow) * 0.14;
          }
        }

        // 2. TARQ subtle vertical policy-gate hairlines
        if (role === 'tarq') {
          gates.forEach((g) => {
            const cy = ((Math.sin(timeSec * g.speed + g.phase) + 1) * 0.5) * height;
            const hLen = height * g.span;
            const grad = ctx.createLinearGradient(g.x, cy - hLen * 0.5, g.x, cy + hLen * 0.5);
            grad.addColorStop(0, rgba(colors.accent, 0));
            grad.addColorStop(0.5, rgba(colors.accent, variant === 'dark' ? 0.18 : 0.14));
            grad.addColorStop(1, rgba(colors.accent, 0));
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(g.x, cy - hLen * 0.5);
            ctx.lineTo(g.x, cy + hLen * 0.5);
            ctx.stroke();
          });
        }

        // 3. Draw connecting filaments / policy stream edges
        for (let i = 0; i < edges.length; i += 1) {
          const e = edges[i];
          const a = nodes[e.a];
          const b = nodes[e.b];
          const prox = role === 'tarq' ? Math.max(a.reticle, b.reticle) : Math.max(a.glow, b.glow);
          e.strength += (prox - e.strength) * 0.16;

          const baseA = role === 'tarq' ? colors.bgDotAlpha * 0.65 : colors.bgDotAlpha;
          const alpha = clamp(baseA + e.strength * 0.42, 0.04, 0.62);
          const col = e.strength > 0.18 ? colors.accent : colors.line;

          ctx.strokeStyle = rgba(col, alpha);
          ctx.lineWidth = 0.75 + e.strength * 0.85;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }

        // 4. Cursor hairline inspection beams to closest nearby nodes
        if (cursorActive && lx > -180 && lx < width + 180 && ly > -120 && ly < height + 120) {
          const cx = clamp(lx, 0, width);
          const cy = clamp(ly, 0, height);
          const aura = ctx.createRadialGradient(cx, cy, 4, cx, cy, 130);
          aura.addColorStop(0, rgba(colors.accent, variant === 'dark' ? 0.16 : 0.1));
          aura.addColorStop(1, rgba(colors.accent, 0));
          ctx.fillStyle = aura;
          ctx.beginPath();
          ctx.arc(cx, cy, 130, 0, Math.PI * 2);
          ctx.fill();

          if (lx > -40 && lx < width + 40 && ly > -20 && ly < height + 20) {
            let drawn = 0;
            for (let i = 0; i < nodes.length && drawn < 5; i += 1) {
              const n = nodes[i];
              const d = Math.hypot(n.x - lx, n.y - ly);
              if (d < 135) {
                const a = (1 - d / 135) * 0.48;
                ctx.strokeStyle = rgba(colors.accent, a);
                ctx.lineWidth = 0.9;
                ctx.setLineDash(role === 'tarq' ? [3, 3] : []);
                ctx.beginPath();
                ctx.moveTo(lx, ly);
                ctx.lineTo(n.x, n.y);
                ctx.stroke();
                drawn += 1;
              }
            }
            ctx.setLineDash([]);
          }
        }

        // 5. Traveling autonomous packets / routed Agent Mesh signals
        if (!prefersReduced) {
          for (let p = 0; p < packets.length; p += 1) {
            const pk = packets[p];
            const e = edges[pk.edgeIdx];
            if (!e) continue;
            const a = nodes[e.a];
            const b = nodes[e.b];
            pk.t += pk.speed * (pk.dir || 1);
            if (pk.t > 1 || pk.t < 0) {
              pk.t = pk.t > 1 ? 0 : 1;
              pk.edgeIdx = (pk.edgeIdx + 7 + (p % 5)) % edges.length;
            }
            const px = a.x + (b.x - a.x) * pk.t;
            const py = a.y + (b.y - a.y) * pk.t;
            const pCol = role === 'tarq'
              ? (pk.flag ? colors.accent : colors.ok)
              : (pk.accent ? colors.accent : colors.apricot);
            ctx.fillStyle = rgba(pCol, variant === 'dark' ? 0.92 : 0.85);
            ctx.beginPath();
            ctx.arc(px, py, role === 'mesh' ? 2.1 : 1.9, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = rgba(pCol, 0.18);
            ctx.beginPath();
            ctx.arc(px, py, 5.2, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // 6. Click ripples (policy-scan ring / mesh broadcast wave)
        for (let r = 0; r < zone.ripples.length; r += 1) {
          const rp = zone.ripples[r];
          const rx = rp.x - rect.left;
          const ry = rp.y - rect.top;
          if (rx > -360 && rx < width + 360) {
            ctx.strokeStyle = rgba(colors.accent, rp.alpha * 0.48);
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.arc(rx, ry, rp.r, 0, Math.PI * 2);
            ctx.stroke();
          }
        }

        // 7. Render Nodes (TARQ gate reticles / Agent Mesh double-ring hubs)
        for (let i = 0; i < nodes.length; i += 1) {
          const n = nodes[i];
          const col = pickColor(n.kind);
          const prox = role === 'tarq' ? n.reticle : n.glow;
          const pulse = prefersReduced ? 0 : Math.sin(timeSec * 1.9 + n.phase) * 0.14;
          const alpha = clamp(n.baseAlpha + prox * 0.42 + pulse * 0.25, 0.18, 0.98);
          const rad = n.radius + prox * 1.6;

          if (role === 'mesh' && (n.isHub || prox > 0.42)) {
            ctx.strokeStyle = rgba(n.isHub ? colors.accent : col, alpha * 0.45);
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(n.x, n.y, rad + 4 + (prefersReduced ? 0 : Math.sin(timeSec * 2 + n.phase) * 1.2), 0, Math.PI * 2);
            ctx.stroke();
          }

          ctx.fillStyle = rgba(prox > 0.35 ? colors.accent : col, alpha);
          ctx.beginPath();
          ctx.arc(n.x, n.y, rad, 0, Math.PI * 2);
          ctx.fill();

          if (role === 'tarq' && (n.isGate || i === nearestIdx && nearestDist < 190 || n.reticle > 0.46)) {
            const idleFloor = variant === 'dark' ? 0.42 : 0.28;
            drawReticle(
              n.x,
              n.y,
              rad + 4.5,
              rgba(n.reticle > 0.3 ? colors.accent : col, clamp(idleFloor + n.reticle * 0.56, 0.24, 0.94))
            );
          }
        }
      };

      buildScene();
      render(0);

      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver(
          (entries) => {
            visible = entries.some((e) => e.isIntersecting);
          },
          { rootMargin: '120px 0px' }
        );
        io.observe(host);
      }

      return { buildScene, render };
    }).filter(Boolean);

    let resizeTimer = 0;
    window.addEventListener('resize', () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        instances.forEach((inst) => {
          inst.buildScene();
          inst.render(0);
        });
      }, 140);
    }, { passive: true });

    if (!prefersReduced) {
      const start = performance.now();
      const tick = (now) => {
        const timeSec = (now - start) * 0.001;
        zones.forEach((state) => {
          if (state.active) {
            state.smoothX += (state.clientX - state.smoothX) * 0.14;
            state.smoothY += (state.clientY - state.smoothY) * 0.14;
          }
          for (let r = state.ripples.length - 1; r >= 0; r -= 1) {
            state.ripples[r].r += 6.2;
            state.ripples[r].alpha *= 0.955;
            if (state.ripples[r].alpha < 0.025) state.ripples.splice(r, 1);
          }
        });
        instances.forEach((inst) => inst.render(timeSec));
        requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }

  /* 10b. Early-access email capture in closer */
  const accessForm = document.getElementById('access-form');
  if (accessForm) {
    const emailInput = document.getElementById('access-email');
    const submitBtn = document.getElementById('access-submit');
    const note = document.getElementById('access-note');
    const idleNote = note ? note.textContent : '';

    accessForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const email = emailInput.value.trim();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        note.textContent = 'Please enter a valid work email.';
        emailInput.focus();
        return;
      }
      submitBtn.disabled = true;
      note.textContent = 'Sending…';
      try {
        const res = await fetch(`${API_BASE}/demo/leads`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: 'Early access request',
            email,
            company: 'Not provided',
            role: '',
            use_case: 'Early access request from finuraai.org homepage',
            consent: true,
          }),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        note.textContent = 'Thanks. We will be in touch from hello@finuraai.org.';
        accessForm.reset();
      } catch {
        const subject = encodeURIComponent('FINURA AI — early access');
        const body = encodeURIComponent(`Please add me to early access: ${email}`);
        note.innerHTML = `Could not send automatically. <a href="mailto:hello@finuraai.org?subject=${subject}&body=${body}">Email us instead</a>.`;
      } finally {
        submitBtn.disabled = false;
        window.setTimeout(() => {
          if (note && note.textContent.startsWith('Thanks')) note.textContent = idleNote;
        }, 8000);
      }
    });
  }

  /* 11. 10x10 Tuscany Metric Matrix inside Compare Section */
  const matrixEl = document.querySelector('[data-dot-matrix]');
  if (matrixEl) {
    const cells = [];
    for (let i = 0; i < 100; i += 1) {
      const cell = document.createElement('i');
      cells.push(cell);
      matrixEl.appendChild(cell);
    }
    const lightUp = () => {
      cells.forEach((cell, i) => {
        // Leave subtle rhythm or light all 100 deterministically
        window.setTimeout(() => cell.classList.add('is-lit'), Math.min(600, i * 5));
      });
    };
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver(
        (entries) => {
          if (entries.some((e) => e.isIntersecting)) {
            lightUp();
            io.disconnect();
          }
        },
        { threshold: 0.25 }
      );
      io.observe(matrixEl);
    } else {
      lightUp();
    }
  }
})();
