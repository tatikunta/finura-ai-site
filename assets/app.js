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
      { msg: 'deploy.production paused — awaiting human sign-off', meta: '14 ms' },
      { msg: 'shell.exec blocked — destructive command prevented', meta: '0 ms' },
      { msg: 'git.merge_pr allowed — CI green on staging', meta: '11 ms' },
      { msg: 'data.export blocked — secret token detected', meta: '16 ms' },
      { msg: 'audit chain verified — every step replayable', meta: 'intact' },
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

  /* 4. Interactive Kill Switch inside Control Card 3 */
  const killBtn = document.querySelector('[data-kill-switch]');
  const killPill = document.querySelector('[data-kill-pill]');
  const killStatusText = document.querySelector('[data-kill-text]');

  if (killBtn && killPill && killStatusText) {
    killBtn.addEventListener('click', () => {
      const halted = killBtn.getAttribute('aria-checked') !== 'true';
      killBtn.setAttribute('aria-checked', String(halted));
      if (halted) {
        killPill.className = 'pill pill--red';
        killPill.textContent = 'Halted';
        killStatusText.textContent = 'All agent tool calls blocked';
      } else {
        killPill.className = 'pill pill--green';
        killPill.textContent = 'Enforce';
        killStatusText.textContent = 'Workspace switch armed';
      }
    });
  }

  /* 5. Tabbed Universal Workflow Showcase */
  const SCENARIOS = {
    code: {
      badge: 'Code & Pull Requests',
      badgeClass: 'eyebrow eyebrow--green',
      title: 'Autonomous in staging, reviewed in main.',
      muted: 'Let coding agents open branches and merge passing staging PRs while gating protected branches and critical paths.',
      kpis: [
        { val: 'Auto', lbl: 'staging merges when CI passes' },
        { val: 'Gated', lbl: 'main & release branch rules' },
        { val: 'Traced', lbl: 'every diff & policy check logged' },
      ],
      ctaHref: './docs/#evaluate',
      ctaText: 'See how to integrate',
      cardTitle: 'git.merge_pr · staging',
      cardBadge: 'Allowed',
      cardBadgeClass: 'pill pill--green',
      meters: [
        { label: 'CI & policy checks', value: 'Passed', pct: 100, fill: 'meter-fill--green' },
        { label: 'Protected branch risk', value: 'Low · staging', pct: 18, fill: 'meter-fill--accent' },
      ],
      footnoteLeft: 'pack: sdlc-change-control',
      footnoteRight: 'latency: 11 ms',
    },
    deploy: {
      badge: 'Deploy & Infrastructure',
      badgeClass: 'eyebrow',
      title: 'Ship continuously without risky surprises.',
      muted: 'Pause production deployments, schema migrations, and IAM updates until human reviewers approve the exact plan.',
      kpis: [
        { val: '2 / 2', lbl: 'reviewer approval on prod deploys' },
        { val: 'Scoped', lbl: 'short-lived execution tokens' },
        { val: 'Zero', lbl: 'unapproved infra mutations' },
      ],
      ctaHref: './docs/#evaluate',
      ctaText: 'See deployment gate docs',
      cardTitle: 'deploy.production · api',
      cardBadge: 'Paused',
      cardBadgeClass: 'pill pill--amber',
      meters: [
        { label: 'Automated staging checks', value: 'Verified', pct: 100, fill: 'meter-fill--green' },
        { label: 'Reviewer sign-off', value: '1 of 2 approved', pct: 50, fill: 'meter-fill--accent' },
      ],
      footnoteLeft: 'rule: prod-deploy-approval',
      footnoteRight: 'tool_executed: false',
    },
    tools: {
      badge: 'Tools & MCP',
      badgeClass: 'eyebrow eyebrow--blue',
      title: 'Every shell, database, and API call bounded.',
      muted: 'Allow sanctioned MCP tools while blocking arbitrary shell commands, destructive drops, and prompt-injected actions cold.',
      kpis: [
        { val: '0 ms', lbl: 'instant agent kill switch' },
        { val: 'Allowlist', lbl: 'per-agent tool & scope rules' },
        { val: 'Blocked', lbl: 'shell & drop commands stopped' },
      ],
      ctaHref: './docs/#halt',
      ctaText: 'See safety & kill switch docs',
      cardTitle: 'shell.exec · untrusted input',
      cardBadge: 'Blocked',
      cardBadgeClass: 'pill pill--red',
      meters: [
        { label: 'Sanctioned MCP calls', value: 'Allowed', pct: 92, fill: 'meter-fill--green' },
        { label: 'Destructive tool calls', value: '0 executed', pct: 6, fill: 'meter-fill--accent' },
      ],
      footnoteLeft: 'pack: runtime-safety',
      footnoteRight: 'tool_executed: false',
    },
    data: {
      badge: 'Data & Replay',
      badgeClass: 'eyebrow eyebrow--green',
      title: 'Keep secrets inside and prove every run.',
      muted: 'Scrub API keys and sensitive fields before outbound calls, and verify every step with a tamper-evident hash chain.',
      kpis: [
        { val: 'Redacted', lbl: 'secrets masked before send' },
        { val: 'Capped', lbl: 'bulk data exports bounded' },
        { val: 'SHA-256', lbl: 'full step-by-step replay' },
      ],
      ctaHref: './docs/#replay',
      ctaText: 'See replay & audit docs',
      cardTitle: 'data.export · outbound payload',
      cardBadge: 'Blocked',
      cardBadgeClass: 'pill pill--red',
      meters: [
        { label: 'Audit chain integrity', value: '100% intact', pct: 100, fill: 'meter-fill--green' },
        { label: 'Leaked credentials', value: '0 leaked', pct: 6, fill: 'meter-fill--accent' },
      ],
      footnoteLeft: 'pack: data-secrets-guard',
      footnoteRight: 'chain_valid: true',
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
  /* 7. Minimalist Watch Demo Video Lightbox Modal */
  const demoModal = document.getElementById('demo-modal');
  const demoVideo = document.getElementById('demo-video');

  const openDemoModal = () => {
    if (!demoModal) return;
    if (typeof demoModal.showModal === 'function') {
      if (!demoModal.open) demoModal.showModal();
    } else {
      demoModal.setAttribute('open', '');
    }
    if (demoVideo) {
      demoVideo.play().catch(() => {});
    }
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
      openDemoModal();
    });
  });

  document.querySelectorAll('[data-close-demo]').forEach((btn) => {
    btn.addEventListener('click', closeDemoModal);
  });

  if (demoModal) {
    demoModal.addEventListener('click', (e) => {
      if (e.target === demoModal) closeDemoModal();
    });
    demoModal.addEventListener('cancel', () => {
      if (demoVideo) demoVideo.pause();
    });
    if (window.location.hash === '#watch-demo') {
      openDemoModal();
    }
  }
})();
