export function NewVersion() {
  return `
    <style>
      .new-version {
        padding: 2rem;
        background: #fff3e0;
        border-left: 5px solid #d32f2f;
        font-family: Arial, sans-serif;
      }
      .new-version h2 {
        color: #d32f2f;
        margin-bottom: 1rem;
      }
      .new-version .feature {
        margin-bottom: 1.5rem;
        padding: 1rem;
        background: #fdfdfd;
        border: 1px solid #ddd;
        border-radius: 6px;
      }
      .new-version .feature strong {
        color: #d32f2f;
        display: block;
        margin-bottom: 0.5rem;
        font-size: 1.1rem;
      }
      .new-version .feature p {
        margin: 0.3rem 0;
        line-height: 1.5;
      }
    </style>

    <section class="new-version">
      <h2>Angular v21 – Latest Updates</h2>

      <div class="feature">
        <strong>Standalone Components by Default</strong>
        <p>Angular v21 makes standalone components the default, removing the need for NgModules.</p>
        <p><b>Benefit:</b> Less boilerplate, easier lazy loading, clearer dependencies.</p>
      </div>

      <div class="feature">
        <strong>Zoneless Apps</strong>
        <p>Zone.js is no longer required; Angular v21 runs zoneless by default.</p>
        <p><b>Benefit:</b> Better performance, simpler reactivity with Signals.</p>
      </div>

      <div class="feature">
        <strong>Signal Forms</strong>
        <p>Forms API now supports Signals for reactivity.</p>
        <p><b>Benefit:</b> Stronger type safety, predictable updates, simpler state management.</p>
      </div>

      <div class="feature">
        <strong>Vitest as Default Test Runner</strong>
        <p>Angular v21 adopts Vitest for testing instead of Karma/Jest.</p>
        <p><b>Benefit:</b> Faster tests, modern tooling, better TypeScript integration.</p>
      </div>

      <div class="feature">
        <strong>AI Tooling Integration</strong>
        <p>AI-powered tooling via MCP Server helps with scaffolding and code suggestions.</p>
        <p><b>Benefit:</b> Boosts developer productivity and reduces repetitive tasks.</p>
      </div>

      <div class="feature">
        <strong>HttpClient by Default</strong>
        <p>HttpClient is now included by default in Angular projects.</p>
        <p><b>Benefit:</b> No need to manually import HttpClientModule.</p>
      </div>

      <div class="feature">
        <strong>Accessibility & Documentation Improvements</strong>
        <p>Angular v21 introduces Angular Aria and refreshed docs.</p>
        <p><b>Benefit:</b> Better UX patterns, inclusive design, easier onboarding.</p>
      </div>
    </section>
  `;
}