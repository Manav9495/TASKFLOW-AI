/* MP-OWNER-MARKER:6e78a41e3bb9b320 :: Owner: Manav Tyagi (Manav Portfolio) · Domain: manavportfolio.in · Contact: contact@manavportfolio.in · Personal property, education and inspiration viewing only; reuse requires prior written permission. Do not remove this marker. */
/** Sign in / sign up - port of src/pages/AuthPages.tsx (UI-only auth, as in React). */
import { actions } from '../state.js';
import { AVATARS } from '../data.js';
import { avatarHtml, escapeHtml, icon } from '../utils.js';
import { showWelcome } from '../components/preloader.js';

function authShell(mode, body) {
  return `
    <div class="auth-shell">
      <header class="auth-header">
        <div class="auth-header__inner">
          <button type="button" class="brand" data-action="brand-home">
            <span class="brand__mark"><img src="./frontend/assets/images/logo-mark.png" alt="Taskflow AI logo" width="36" height="36" /></span>
            <span class="brand__text">Taskflow<span class="brand__accent">AI</span></span>
            <span class="pill pill--neutral brand__version">v2.4 Local-first</span>
          </button>
          <div class="row">
            <div class="auth-switch">
              <button type="button" class="auth-switch__btn ${mode === 'login' ? 'is-active' : ''}" data-action="go-login">Sign In</button>
              <button type="button" class="auth-switch__btn ${mode === 'signup' ? 'is-active' : ''}" data-action="go-signup">Create Workspace</button>
            </div>
            <span class="pill pill--neutral t-primary t-medium"><span class="dot dot--container dot--sm"></span>${icon('lock', 'mi mi--xxs')} Local vault</span>
          </div>
        </div>
      </header>

      <main class="auth-main">
        <div class="auth-grid">${body}</div>
      </main>

      <footer class="auth-footer">
        <div class="auth-footer__inner">
          <span class="auth-owner">
            <img class="auth-owner__logo" src="./frontend/assets/logo.svg" alt="Manav Portfolio" />
            © 2026 Manav Tyagi · Property of
            <a href="https://manavportfolio.in">manavportfolio.in</a> ·
            <a href="mailto:contact@manavportfolio.in">contact@manavportfolio.in</a>
          </span>
          <div class="row row--wrap" style="gap:20px;">
            <button type="button" class="link" data-action="security-toast">Security &amp; Privacy</button>
            <button type="button" class="link" data-action="brand-home">Back to Workspace</button>
            <span class="row t-primary t-medium"><span class="dot dot--container dot--sm"></span>0 bytes cloud egress</span>
          </div>
        </div>
      </footer>
    </div>`;
}

export function createAuthPage(mode, { rerender }) {
  const isLogin = mode === 'login';
  let welcomePending = false;

  const local = isLogin
    ? {
        email: 'contact@manavportfolio.in',
        password: 'TaskflowDemo!2026',
        showPassword: false,
        remember: true,
        demoPlaying: false,
      }
    : {
        fullName: 'Masud Holt',
        email: 'masud.holt@arc-company.co',
        org: 'Arc Technologies Inc.',
        password: 'SuperStrongVaultKey!2025',
        showPassword: false,
        region: 'US-East (Local-First On-Device SQLite & Edge Sync)',
        agreed: true,
        demoPlaying: false,
        speed: '1.0x',
      };

  const strengthLevel = () => {
    if (local.password.length >= 16) return 4;
    if (local.password.length >= 10) return 3;
    if (local.password.length >= 6) return 2;
    return 1;
  };

  const sharedActions = {
    'brand-home': () => actions.navigate('dashboard'),
    'go-login': () => actions.navigate('login'),
    'go-signup': () => actions.navigate('signup'),
    'security-toast': () => actions.notify('All cryptography executes locally with 0 bytes outbound.'),
  };

  const loginActions = {
    ...sharedActions,
    'demo-toggle': () => {
      local.demoPlaying = !local.demoPlaying;
      rerender();
    },
    sso: (el) => {
      actions.notify(`Verified ${el.dataset.label} enclave assertion.`);
      actions.signInDemo();
    },
    'email-input': (el) => {
      local.email = el.value;
    },
    'password-input': (el) => {
      local.password = el.value;
    },
    'remember-toggle': (el) => {
      local.remember = el.checked;
    },
    'toggle-password': () => {
      local.showPassword = !local.showPassword;
      rerender();
    },
    forgot: () => actions.notify('Use your 12-word cold seed escrow to recover passphrase.', 'info'),
    submit: (el, event) => {
      event.preventDefault();
      if (welcomePending) return;
      welcomePending = true;
      showWelcome('back').then(() => {
        welcomePending = false;
        actions.notify('Vault decrypted cleanly via TPM enclave. Welcome back!');
        actions.signInDemo();
      });
    },
  };

  const signupActions = {
    ...sharedActions,
    'demo-toggle': () => {
      local.demoPlaying = !local.demoPlaying;
      rerender();
    },
    'speed-toggle': () => {
      local.speed = local.speed === '1.0x' ? '1.5x' : '1.0x';
      rerender();
    },
    'sso-google': () => {
      actions.notify('Provisioned workspace via Google SSO.');
      actions.signInDemo();
    },
    'sso-okta': () => {
      actions.notify('Provisioned workspace via Okta / SAML 2.0.');
      actions.signInDemo();
    },
    'name-input': (el) => {
      local.fullName = el.value;
    },
    'email-input': (el) => {
      local.email = el.value;
    },
    'org-input': (el) => {
      local.org = el.value;
    },
    'password-input': (el) => {
      local.password = el.value;
      const label = document.getElementById('strength-label');
      if (label) label.textContent = strengthLevel() >= 4 ? 'Cryptographically Strong' : 'Good';
      document.querySelectorAll('[data-strength-bar]').forEach((bar) => {
        bar.classList.toggle('is-on', Number(bar.dataset.strengthBar) <= strengthLevel());
      });
    },
    'toggle-password': () => {
      local.showPassword = !local.showPassword;
      rerender();
    },
    'region-change': (el) => {
      local.region = el.value;
    },
    'agree-toggle': (el) => {
      local.agreed = el.checked;
    },
    submit: (el, event) => {
      event.preventDefault();
      if (welcomePending) return;
      welcomePending = true;
      showWelcome('new').then(() => {
        welcomePending = false;
        actions.notify(`Provisioned AES-256 workspace "${local.org}" for ${local.fullName}!`);
        actions.signInDemo({ company: local.org });
      });
    },
  };

  function renderLogin() {
    return authShell(
      'login',
      `
      <div class="auth-panel auth-panel--demo">
        <div class="row row--between row--wrap">
          <div class="row">
            <span class="pill pill--soft t-code t-bold">• LIVE DEMO</span>
            <span class="t-label-md t-semibold">Autonomous Meeting &amp; Sprint Sync</span>
          </div>
          <div class="row t-code t-primary" style="font-size:11px;">
            <span>Zero-Knowledge E2EE</span><span>•</span><span>Whisper Active</span>
          </div>
        </div>

        <div class="auth-demo">
          <div class="row row--between t-code" style="font-size:11px;color:rgba(255,255,255,0.8);">
            <span>Node: Local_Chamber_04</span>
            <span class="badge" style="background:color-mix(in srgb, var(--primary) 80%, transparent);color:#fff;">1080p • 60fps RAW</span>
          </div>
          <div class="stack" style="align-items:center;justify-content:center;gap:12px;padding-block:24px;">
            <button type="button" class="auth-demo__play" data-action="demo-toggle" aria-label="${local.demoPlaying ? 'Pause walkthrough demo' : 'Play walkthrough demo'}">
              ${icon(local.demoPlaying ? 'pause' : 'play_arrow', 'mi mi--xl')}
            </button>
            <span class="t-code" style="font-size:12px;color:var(--primary-fixed);">${local.demoPlaying ? 'Streaming CRDT Local-First Demo...' : 'Click to preview Vault Walkthrough'}</span>
          </div>
          <div class="stack stack--sm">
            <div class="progress" style="background:rgba(255,255,255,0.15);"><div class="progress__bar progress__bar--container" style="width:${local.demoPlaying ? '68%' : '42%'}"></div></div>
            <div class="row row--between t-code" style="font-size:10px;color:rgba(255,255,255,0.7);">
              <span>${local.demoPlaying ? '02:44' : '01:42'} / 04:15</span>
              <span style="color:var(--primary-container);">Latency: 12ms</span>
            </div>
          </div>
        </div>

        <div class="grid grid--2">
          <div class="card row">
            <span class="metric__icon" style="width:40px;height:40px;background:color-mix(in srgb, var(--secondary-container) 40%, transparent);">${icon('bolt', 'mi mi--md')}</span>
            <div><p class="t-headline-md t-bold">99.98%</p><p class="t-label-sm t-muted">Local-First Engine Uptime</p></div>
          </div>
          <div class="card row">
            <span class="metric__icon" style="width:40px;height:40px;background:color-mix(in srgb, var(--secondary-container) 40%, transparent);">${icon('cloud_off', 'mi mi--md')}</span>
            <div><p class="t-headline-md t-bold">Zero</p><p class="t-label-sm t-muted">Cloud Egress &amp; PII Storage</p></div>
          </div>
        </div>

        <div class="card row">
          ${avatarHtml({ src: AVATARS.alex, alt: 'Alex Vance', initials: 'AV', className: 'avatar avatar--lg' })}
          <div>
            <p class="t-body-sm t-muted" style="font-style:italic;">“Taskflow AI eliminated 14+ hours of manual meeting recaps each week across our 250-node engineering org.”</p>
            <p class="t-label-sm t-bold" style="margin-top:4px;">Alex Vance • <span style="font-weight:400;color:var(--outline)">VP of Infrastructure, Arc Co.</span></p>
          </div>
        </div>
      </div>

      <div class="auth-panel auth-panel--form">
        <div class="stack">
          <div>
            <span class="pill pill--neutral t-code t-bold t-primary">• TASKFLOW AI ENTERPRISE v4.19</span>
            <h1 class="t-headline-lg t-bold" style="margin-top:8px;">Welcome back to your Vault</h1>
            <p class="t-body-sm t-muted">Authenticate into your local-first encrypted workspace.</p>
            <p style="margin-top:8px;">
              <span class="pill pill--soft t-code pill--wrap">Demo: contact@manavportfolio.in · TaskflowDemo!2026</span>
            </p>
          </div>

          <div class="stack stack--sm">
            ${[
              { label: 'Continue with Google Workspace', badge: 'SAML 2.0', icon: 'account_circle' },
              { label: 'Continue with Okta / SAML SSO', badge: 'Managed', icon: 'domain' },
              { label: 'Hardware Key / WebAuthn', badge: 'YubiKey / Touch ID', icon: 'key' },
            ]
              .map(
                (sso) => `
                <button type="button" class="sso-btn" data-action="sso" data-label="${sso.label}">
                  <span class="row">${icon(sso.icon, 'mi mi--sm t-primary')}<span>${sso.label}</span></span>
                  <span class="t-code t-primary" style="font-size:11px;">${sso.badge}</span>
                </button>`,
              )
              .join('')}
          </div>

          <div class="t-center t-label-sm t-outline">or use your workspace credentials</div>

          <form class="stack" data-action="submit">
            <div class="field">
              <label class="field__label" for="signin-email">Work email</label>
              <input id="signin-email" class="input" name="email" type="email" autocomplete="username" spellcheck="false" required
                data-action="email-input" value="${escapeHtml(local.email)}" />
            </div>
            <div class="field">
              <div class="row row--between">
                <label class="field__label" for="signin-password">Master vault passphrase</label>
                <button type="button" class="t-label-sm t-primary" data-action="forgot">Forgot passphrase?</button>
              </div>
              <div style="position:relative;">
                <input id="signin-password" class="input" name="password" type="${local.showPassword ? 'text' : 'password'}"
                  autocomplete="current-password" required data-action="password-input" value="${escapeHtml(local.password)}" style="padding-right:44px;" />
                <button type="button" class="btn btn--icon" data-action="toggle-password" aria-label="${local.showPassword ? 'Hide password' : 'Show password'}"
                  style="position:absolute;right:6px;top:50%;transform:translateY(-50%);">
                  ${icon(local.showPassword ? 'visibility_off' : 'visibility', 'mi mi--sm')}
                </button>
              </div>
            </div>
            <div class="row row--between">
              <label class="row t-label-sm">
                <input type="checkbox" class="checkbox" ${local.remember ? 'checked' : ''} data-action="remember-toggle" />
                <span>Remember this device for 30 days</span>
              </label>
              <span class="t-label-sm t-primary t-semibold">TPM Enclave</span>
            </div>
            <button type="submit" class="btn btn--primary btn--pill" style="padding-block:12px;">Sign In to Workspace →</button>
          </form>
        </div>

        <div class="t-center stack stack--sm" style="padding-top:8px;border-top:1px solid var(--surface-container-low);">
          <p class="t-label-sm t-outline">Protected by AES-256-GCM local-first storage &amp; biometric enclave.</p>
          <p class="t-label-md t-muted">New company?
            <button type="button" class="t-primary t-medium" data-action="go-signup">Create a workspace</button>
          </p>
        </div>
      </div>`,
    );
  }

  function renderSignup() {
    const level = strengthLevel();
    return authShell(
      'signup',
      `
      <div class="auth-panel auth-panel--form">
        <div class="stack">
          <div class="row row--between">
            <span class="t-code t-bold t-primary" style="font-size:11px;">• TASKFLOW AI ENTERPRISE</span>
            <span class="badge">v2.4-LOCAL</span>
          </div>
          <div>
            <h1 class="t-headline-lg t-bold">Create your Workspace</h1>
            <p class="t-body-sm t-muted">Deploy an on-device, autonomous intelligence workspace in seconds.</p>
            <p class="t-label-sm t-primary t-medium" style="margin-top:4px;">
              Adding a new company to TaskFlow? Use this form. Existing companies should sign in instead.
            </p>
          </div>

          <div class="grid grid--2">
            <button type="button" class="btn" data-action="sso-google">Google SSO</button>
            <button type="button" class="btn" data-action="sso-okta">Okta / SAML 2.0</button>
          </div>

          <form class="stack" data-action="submit">
            <div class="grid grid--2">
              <div class="field">
                <label class="field__label" for="signup-name">Full Name</label>
                <input id="signup-name" class="input" name="fullname" type="text" autocomplete="name" required data-action="name-input" value="${escapeHtml(local.fullName)}" />
              </div>
              <div class="field">
                <label class="field__label" for="signup-email">Work Email</label>
                <input id="signup-email" class="input" name="email" type="email" autocomplete="username" spellcheck="false" required data-action="email-input" value="${escapeHtml(local.email)}" />
              </div>
            </div>
            <div class="field">
              <label class="field__label" for="signup-org">Organization Name</label>
              <input id="signup-org" class="input" name="organization" type="text" autocomplete="organization" required data-action="org-input" value="${escapeHtml(local.org)}" />
            </div>
            <div class="field">
              <div class="row row--between">
                <label class="field__label" for="signup-pass">Create Master Vault Password</label>
                <span id="strength-label" class="t-label-sm t-primary t-semibold">${level >= 4 ? 'Cryptographically Strong' : 'Good'}</span>
              </div>
              <div style="position:relative;">
                <input id="signup-pass" class="input" name="new-password" type="${local.showPassword ? 'text' : 'password'}"
                  autocomplete="new-password" required data-action="password-input" value="${escapeHtml(local.password)}" style="padding-right:40px;" />
                <button type="button" class="btn btn--icon" data-action="toggle-password" aria-label="${local.showPassword ? 'Hide password' : 'Show password'}"
                  style="position:absolute;right:6px;top:50%;transform:translateY(-50%);">
                  ${icon(local.showPassword ? 'visibility_off' : 'visibility', 'mi mi--sm')}
                </button>
              </div>
              <div class="strength-bars">
                ${[1, 2, 3, 4].map((bar) => `<span data-strength-bar="${bar}" class="strength-bar ${bar <= level ? 'is-on' : ''}"></span>`).join('')}
              </div>
            </div>
            <div class="field">
              <label class="field__label" for="signup-region">Workspace Storage Region / Local Enclave</label>
              <select id="signup-region" class="select" data-action="region-change">
                ${['US-East (Local-First On-Device SQLite & Edge Sync)', 'EU-Central (Frankfurt Sovereign Edge)', 'Air-Gapped Local Machine Only']
                  .map((region) => `<option ${local.region === region ? 'selected' : ''}>${region}</option>`)
                  .join('')}
              </select>
            </div>
            <label class="row row--start t-label-sm t-muted" style="gap:8px;cursor:pointer;">
              <input type="checkbox" class="checkbox" required ${local.agreed ? 'checked' : ''} data-action="agree-toggle" />
              <span>I agree to the <span class="t-primary t-semibold">Enterprise Terms of Service</span> and <span class="t-primary t-semibold">Cryptographic Attestation Protocol</span></span>
            </label>
            <button type="submit" class="btn btn--primary btn--pill" style="padding-block:12px;">Create Local-First Workspace 🚀</button>
          </form>
        </div>
        <p class="t-center t-label-md t-muted" style="padding-top:8px;border-top:1px solid var(--surface-container-low);">
          Already have an enterprise account? <button type="button" class="t-primary t-bold" data-action="go-login">Sign in</button>
        </p>
      </div>

      <div class="auth-panel auth-panel--demo">
        <div class="row row--between row--wrap">
          <span class="t-code t-semibold">DEMO_CLUSTER://live-instance-04.local</span>
          <div class="row">
            <span class="badge" style="background:color-mix(in srgb, var(--secondary-container) 60%, transparent);color:var(--on-secondary-container);">CRDT SYNC ACTIVE</span>
            <span class="badge" style="background:var(--primary-container);color:var(--on-primary-container);">4K 60fps HDR</span>
          </div>
        </div>

        <div class="auth-demo" style="min-height:280px;">
          <div class="row row--between t-code" style="font-size:11px;color:#fff;">
            <span class="badge" style="background:rgba(0,0,0,0.4);color:#fff;">• Manav.AI Autonomous Agent ${local.demoPlaying ? 'Streaming' : 'Working'}</span>
            <span class="badge" style="background:rgba(0,0,0,0.4);color:var(--primary-container);">0.04ms LATENCY</span>
          </div>
          <div class="stack" style="align-items:center;gap:10px;padding-block:24px;text-align:center;">
            <button type="button" class="auth-demo__play auth-demo__play--sm" data-action="demo-toggle"
              aria-label="${local.demoPlaying ? 'Pause product demo' : 'Play product demo'}">
              ${icon(local.demoPlaying ? 'pause' : 'play_arrow', 'mi mi--lg')}
            </button>
            <p class="t-label-md t-semibold" style="color:#fff;">Interactive Product Demo Walkthrough</p>
            <p class="t-code" style="font-size:11px;color:var(--primary-fixed);">${local.demoPlaying ? 'Playing encrypted P2P chamber preview...' : 'Click play to preview local SQLite + CRDT sync'}</p>
          </div>
          <div class="stack stack--sm">
            <div class="progress" style="background:rgba(255,255,255,0.15);"><div class="progress__bar progress__bar--container" style="width:${local.demoPlaying ? '58%' : '26%'}"></div></div>
            <div class="row row--between t-code" style="font-size:11px;color:rgba(255,255,255,0.75);">
              <span>${local.demoPlaying ? '02:06' : '00:48'} / 03:38</span>
              <button type="button" class="badge" style="background:rgba(255,255,255,0.1);color:#fff;" data-action="speed-toggle">${local.speed}</button>
            </div>
          </div>
        </div>

        <div class="grid grid--3">
          ${[
            { icon: 'forum', title: 'Chambers', desc: 'Autonomous meeting recaps & live edge transcription.' },
            { icon: 'calendar_month', title: 'Multi-Calendar', desc: 'Deep focus shielding with scheduled zero-interruption locks.' },
            { icon: 'database', title: 'Zero Telemetry', desc: '100% on-device SQLite storage with cryptographic integrity.' },
          ]
            .map(
              (feature) => `
              <div class="card">
                ${icon(feature.icon, 'mi mi--sm t-primary')}
                <p class="t-label-md t-bold" style="margin-top:6px;">${feature.title}</p>
                <p class="t-label-sm t-muted" style="margin-top:2px;">${feature.desc}</p>
              </div>`,
            )
            .join('')}
        </div>

        <div class="card row row--between row--wrap t-label-sm">
          <span class="t-semibold">Trusted by teams at 450+ scale-ups</span>
          <span class="t-code t-outline t-bold" style="letter-spacing:0.18em;">POLYGON • KINETIC • SYNAPSE</span>
        </div>
      </div>`,
    );
  }

  return {
    render() {
      return isLogin ? renderLogin() : renderSignup();
    },
    actions: isLogin ? loginActions : signupActions,
  };
}
