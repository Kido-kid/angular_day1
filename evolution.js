export function Evolution() {
  return `
    <style>
      .evolution {
        padding: 2rem;
        background: #fff3e0;
        border-left: 5px solid #d32f2f;
        font-family: Arial, sans-serif;
      }
      .evolution h2 {
        color: #d32f2f;
        margin-bottom: 1rem;
      }
      .evolution table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 1rem;
      }
      .evolution th, .evolution td {
        border: 1px solid #ccc;
        padding: 0.75rem;
        text-align: left;
      }
      .evolution th {
        background-color: #d32f2f;
        color: white;
      }
      .evolution tr:nth-child(even) {
        background-color: #f9f9f9;
      }
    </style>

    <section class="evolution">
      <h2>Angular Evolution (v2 – v18)</h2>
      <table>
        <thead>
          <tr>
            <th>Version</th>
            <th>Release Year</th>
            <th>Key Features / Changes</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Angular 2</td>
            <td>2016</td>
            <td>Complete rewrite from AngularJS; introduced TypeScript, components, dependency injection.</td>
          </tr>
          <tr>
            <td>Angular 4</td>
            <td>2017</td>
            <td>Smaller bundles, faster compilation, Angular Universal support.</td>
          </tr>
          <tr>
            <td>Angular 5</td>
            <td>2017</td>
            <td>Build optimizer, improved Material Design, progressive web apps support.</td>
          </tr>
          <tr>
            <td>Angular 6</td>
            <td>2018</td>
            <td>Angular CLI updates, ng update, ng add, RxJS v6.</td>
          </tr>
          <tr>
            <td>Angular 7</td>
            <td>2018</td>
            <td>Virtual scrolling, drag‑and‑drop, CLI prompts.</td>
          </tr>
          <tr>
            <td>Angular 8</td>
            <td>2019</td>
            <td>Ivy preview, differential loading, dynamic imports.</td>
          </tr>
          <tr>
            <td>Angular 9</td>
            <td>2020</td>
            <td>Ivy compiler by default, smaller/faster builds.</td>
          </tr>
          <tr>
            <td>Angular 10</td>
            <td>2020</td>
            <td>New date range picker, stricter project settings, TS 3.9 support.</td>
          </tr>
          <tr>
            <td>Angular 11</td>
            <td>2020</td>
            <td>Hot Module Replacement (HMR), stricter linting, faster builds.</td>
          </tr>
          <tr>
            <td>Angular 12</td>
            <td>2021</td>
            <td>Default Ivy everywhere, nullish coalescing, TS 4.2 support.</td>
          </tr>
          <tr>
            <td>Angular 13</td>
            <td>2021</td>
            <td>Removed View Engine, ESBuild support, faster builds.</td>
          </tr>
          <tr>
            <td>Angular 14</td>
            <td>2022</td>
            <td>Standalone components, typed reactive forms.</td>
          </tr>
          <tr>
            <td>Angular 15</td>
            <td>2022</td>
            <td>Directive composition API, stable standalone APIs.</td>
          </tr>
          <tr>
            <td>Angular 16</td>
            <td>2023</td>
            <td>Signals (reactivity model), server‑side rendering improvements.</td>
          </tr>
          <tr>
            <td>Angular 17</td>
            <td>2023</td>
            <td>New control flow syntax, improved hydration, performance boosts.</td>
          </tr>
          <tr>
            <td>Angular 18</td>
            <td>2024</td>
            <td>Stable signals API, enhanced SSR, TS 5.4 support.</td>
          </tr>
        </tbody>
      </table>
    </section>
  `;
}