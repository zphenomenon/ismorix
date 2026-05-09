/* Ismorix — shared site script
   Injects header + footer, handles active-link state, small enhancements. */

(function () {
  // Compute path prefix to root based on current location depth.
  // All relative paths inside header/footer use this prefix.
  const path = window.location.pathname;
  // Drop the filename if present
  const segments = path.split("/").filter(Boolean);
  const lastIsFile = segments.length > 0 && /\.[a-z0-9]+$/i.test(segments[segments.length - 1]);
  const dirSegments = lastIsFile ? segments.slice(0, -1) : segments;
  const depth = dirSegments.length;
  const prefix = depth === 0 ? "" : "../".repeat(depth);

  const LOGO_SVG = `
    <svg class="logo-glyph" viewBox="0 0 64 64" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="lgg1" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#00d4ff"/><stop offset="1" stop-color="#7c3aed"/>
        </linearGradient>
        <linearGradient id="lgg2" x1="0" y1="64" x2="64" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0" stop-color="#7c3aed"/><stop offset="1" stop-color="#b6ff00"/>
        </linearGradient>
      </defs>
      <path d="M32 4 L58 18 L58 46 L32 60 L6 46 L6 18 Z" stroke="url(#lgg1)" stroke-width="2.5" stroke-linejoin="round"/>
      <path d="M32 16 L46 24 L46 40 L32 48 L18 40 L18 24 Z" stroke="url(#lgg2)" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="32" cy="32" r="4" fill="url(#lgg1)"/>
    </svg>`;

  function buildNav() {
    return `
      <nav class="nav">
        <div class="nav-inner">
          <a href="${prefix}index.html" class="nav-logo">${LOGO_SVG}<span>Ismorix</span></a>
          <div class="nav-links">
            <a href="${prefix}services/index.html" data-section="services">Services</a>
            <a href="${prefix}products/index.html" data-section="products">Products</a>
            <a href="${prefix}case-studies/index.html" data-section="case-studies">Case studies</a>
            <a href="${prefix}insights/index.html" data-section="insights">Insights</a>
            <a href="${prefix}about.html" data-section="about">Company</a>
            <a href="${prefix}contact.html" class="nav-cta" data-section="contact">Start a project</a>
          </div>
        </div>
      </nav>`;
  }

  function buildFooter() {
    const year = new Date().getFullYear();
    return `
      <footer class="footer">
        <div class="container">
          <div class="footer-grid">
            <div class="footer-brand">
              <a href="${prefix}index.html" class="nav-logo" style="margin-bottom:14px;">${LOGO_SVG}<span>Ismorix</span></a>
              <p>Frontier AI engineering studio based in Vancouver, BC. Building production-grade intelligence for ambitious teams since 2018.</p>
              <p class="muted" style="font-family:var(--font-mono);font-size:12px;letter-spacing:.1em;text-transform:uppercase;margin:0;">
                <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--lime);margin-right:8px;vertical-align:middle;box-shadow:0 0 8px var(--lime);"></span>
                Currently accepting Q3 engagements
              </p>
            </div>
            <div>
              <h5>Services</h5>
              <ul>
                <li><a href="${prefix}services/ai-strategy.html">AI strategy</a></li>
                <li><a href="${prefix}services/llm-development.html">LLM development</a></li>
                <li><a href="${prefix}services/multi-agent-systems.html">Multi-agent systems</a></li>
                <li><a href="${prefix}services/computer-vision.html">Computer vision</a></li>
                <li><a href="${prefix}services/mlops.html">MLOps & inference</a></li>
                <li><a href="${prefix}services/data-engineering.html">Data engineering</a></li>
                <li><a href="${prefix}services/cloud-architecture.html">Cloud architecture</a></li>
                <li><a href="${prefix}services/ai-safety.html">AI safety</a></li>
              </ul>
            </div>
            <div>
              <h5>Products</h5>
              <ul>
                <li><a href="${prefix}products/neuralforge.html">NeuralForge</a></li>
                <li><a href="${prefix}products/signalflow.html">SignalFlow</a></li>
                <li><a href="${prefix}products/sentinel.html">Sentinel</a></li>
                <li><a href="${prefix}products/cortex-studio.html">Cortex Studio</a></li>
                <li><a href="${prefix}products/voxel.html">Voxel</a></li>
                <li><a href="${prefix}products/agentmesh.html">AgentMesh</a></li>
                <li><a href="${prefix}products/pulse.html">Pulse</a></li>
                <li><a href="${prefix}products/quantum-drafts.html">Quantum Drafts</a></li>
              </ul>
            </div>
            <div>
              <h5>Resources</h5>
              <ul>
                <li><a href="${prefix}insights/index.html">Insights</a></li>
                <li><a href="${prefix}case-studies/index.html">Case studies</a></li>
                <li><a href="${prefix}resources/whitepapers.html">Whitepapers</a></li>
                <li><a href="${prefix}resources/docs.html">Documentation</a></li>
                <li><a href="${prefix}resources/api-reference.html">API reference</a></li>
                <li><a href="${prefix}resources/open-source.html">Open source</a></li>
              </ul>
            </div>
            <div>
              <h5>Company</h5>
              <ul>
                <li><a href="${prefix}about.html">About</a></li>
                <li><a href="${prefix}team.html">Team</a></li>
                <li><a href="${prefix}careers.html">Careers</a></li>
                <li><a href="${prefix}pricing.html">Pricing</a></li>
                <li><a href="${prefix}company/press.html">Press</a></li>
                <li><a href="${prefix}company/security.html">Security</a></li>
                <li><a href="${prefix}contact.html">Contact</a></li>
              </ul>
            </div>
          </div>
          <div class="footer-bottom">
            <span>&copy; ${year} Ismorix Technologies Inc. — Vancouver, BC, Canada</span>
            <div class="legal-links">
              <a href="${prefix}company/privacy.html">Privacy</a>
              <a href="${prefix}company/terms.html">Terms</a>
              <a href="${prefix}company/security.html">Security</a>
              <a href="${prefix}company/press.html">Press</a>
            </div>
          </div>
        </div>
      </footer>`;
  }

  function injectChrome() {
    const navHost = document.getElementById("site-nav");
    const footHost = document.getElementById("site-footer");
    if (navHost) navHost.innerHTML = buildNav();
    if (footHost) footHost.innerHTML = buildFooter();

    // active-link
    const section = (document.body.getAttribute("data-section") || "").toLowerCase();
    if (section) {
      document.querySelectorAll(`.nav-links a[data-section="${section}"]`).forEach((el) => {
        el.classList.add("active");
      });
    }
  }

  // Animate stats on view
  function animateCounters() {
    const counters = document.querySelectorAll("[data-count]");
    if (!counters.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (!e.isIntersecting) return;
        const el = e.target;
        const target = parseFloat(el.dataset.count);
        const suffix = el.dataset.suffix || "";
        const decimals = parseInt(el.dataset.decimals || "0", 10);
        const dur = 1100;
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / dur);
          const eased = 1 - Math.pow(1 - t, 3);
          el.textContent = (target * eased).toFixed(decimals) + suffix;
          if (t < 1) requestAnimationFrame(tick);
          else el.textContent = target.toFixed(decimals) + suffix;
        };
        requestAnimationFrame(tick);
        obs.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach((c) => obs.observe(c));
  }

  // Run after DOM ready
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      injectChrome();
      animateCounters();
    });
  } else {
    injectChrome();
    animateCounters();
  }
})();
