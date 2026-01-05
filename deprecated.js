export function Deprecated() {
  return `
    <style>
      .deprecated {
        padding: 2rem;
        background: #fff3e0;
        border-left: 5px solid #d32f2f;
        font-family: Arial, sans-serif;
      }
      .deprecated h2 {
        color: #d32f2f;
        margin-bottom: 1rem;
      }
      .deprecated .feature {
        margin-bottom: 1.5rem;
        padding: 1rem;
        background: #fdfdfd;
        border: 1px solid #ddd;
        border-radius: 6px;
      }
      .deprecated .feature strong {
        color: #d32f2f;
        display: block;
        margin-bottom: 0.5rem;
        font-size: 1.1rem;
      }
      .deprecated .feature p {
        margin: 0.3rem 0;
        line-height: 1.5;
      }
    </style>

    <section class="deprecated">
      <h2>Deprecated Features in Angular 17/18</h2>

      <div class="feature">
        <strong>View Engine</strong>
        <p><b>What it was:</b> The original rendering engine used before Ivy.</p>
        <p><b>Why deprecated:</b> Ivy became the default in Angular 9 and is faster, smaller, and more flexible.</p>
        <p><b>Replacement:</b> Ivy is now the only supported rendering engine in Angular 17+.</p>
      </div>

      <div class="feature">
        <strong>Legacy Control Flow Directives</strong>
        <p><b>What it was:</b> Structural directives like <code>*ngIf</code>, <code>*ngFor</code>, and <code>*ngSwitch</code>.</p>
        <p><b>Why deprecated:</b> Angular 17 introduced modern control flow syntax (<code>@if</code>, <code>@for</code>, <code>@switch</code>) for cleaner templates.</p>
        <p><b>Replacement:</b> Use the new control flow syntax for better readability and performance.</p>
      </div>

      <div class="feature">
        <strong>TestBed.get()</strong>
        <p><b>What it was:</b> A method to retrieve dependencies in Angular tests.</p>
        <p><b>Why deprecated:</b> It was less type‑safe and verbose.</p>
        <p><b>Replacement:</b> Use <code>TestBed.inject()</code> for cleaner, type‑safe dependency injection in tests.</p>
      </div>

      <div class="feature">
        <strong>AngularJS Upgrade (ngUpgrade)</strong>
        <p><b>What it was:</b> A bridge to run AngularJS and Angular together in hybrid apps.</p>
        <p><b>Why deprecated:</b> AngularJS reached end‑of‑life in 2021, so hybrid support is no longer maintained.</p>
        <p><b>Replacement:</b> Fully migrate applications to Angular (v2+).</p>
      </div>

      <div class="feature">
        <strong>ngModel in Reactive Forms</strong>
        <p><b>What it was:</b> Mixing template‑driven <code>ngModel</code> with reactive forms.</p>
        <p><b>Why deprecated:</b> It caused confusion and inconsistencies.</p>
        <p><b>Replacement:</b> Use Typed Reactive Forms introduced in Angular 14 for type‑safe form handling.</p>
      </div>

      <div class="feature">
        <strong>Legacy Lifecycle Hooks</strong>
        <p><b>What it was:</b> Hooks tied to View Engine internals.</p>
        <p><b>Why deprecated:</b> They don’t align with Ivy’s change detection model.</p>
        <p><b>Replacement:</b> Use Ivy‑compatible lifecycle hooks like <code>ngOnInit</code>, <code>ngOnChanges</code>, etc.</p>
      </div>

      <div class="feature">
        <strong>Browser Support (IE11, Legacy Edge)</strong>
        <p><b>What it was:</b> Support for older browsers.</p>
        <p><b>Why deprecated:</b> These browsers are outdated and insecure.</p>
        <p><b>Replacement:</b> Angular 17/18 supports only modern evergreen browsers (Chrome, Firefox, Safari, Edge).</p>
      </div>
    </section>
  `;
}