export function SPAvsMPA() {
  return `
    <style>
      .spavmpa {
        padding: 2rem;
        background: #fff3e0;
        border-left: 5px solid #d32f2f;
        font-family: Arial, sans-serif;
      }
      .spavmpa h2 {
        color: #d32f2f;
        margin-bottom: 1rem;
      }
      .spavmpa table {
        width: 100%;
        border-collapse: collapse;
        margin-top: 1rem;
      }
      .spavmpa th, .spavmpa td {
        border: 1px solid #ccc;
        padding: 0.75rem;
        text-align: left;
      }
      .spavmpa th {
        background-color: #d32f2f;
        color: white;
      }
      .spavmpa tr:nth-child(even) {
        background-color: #f9f9f9;
      }
    </style>

    <section class="spavmpa">
      <h2>SPA vs MPA (Single Page Application vs Multi Page Application)</h2>
      <table>
        <thead>
          <tr>
            <th>Aspect</th>
            <th>SPA (Single Page Application)</th>
            <th>MPA (Multi Page Application)</th>
            <th>Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Loading</td>
            <td>Loads once, then dynamically updates content via JavaScript.</td>
            <td>Each navigation loads a new HTML page from the server.</td>
            <td>SPA: Gmail, Trello<br>MPA: Amazon, Wikipedia</td>
          </tr>
          <tr>
            <td>User Experience</td>
            <td>Smoother transitions, feels like a desktop app.</td>
            <td>Page reloads cause interruptions in flow.</td>
            <td>SPA: Google Docs<br>MPA: BBC News</td>
          </tr>
          <tr>
            <td>Performance</td>
            <td>Fast after initial load; heavy upfront bundle.</td>
            <td>Faster first load; slower subsequent navigation.</td>
            <td>SPA: Slack<br>MPA: eBay</td>
          </tr>
          <tr>
            <td>SEO</td>
            <td>Harder to optimize; needs server-side rendering or pre-rendering.</td>
            <td>SEO-friendly by default since each page is static HTML.</td>
            <td>SPA: LinkedIn (with SSR)<br>MPA: WordPress blogs</td>
          </tr>
          <tr>
            <td>Development</td>
            <td>Requires front-end frameworks (Angular, React, Vue) or custom routing.</td>
            <td>Simpler with traditional server-side rendering (PHP, ASP.NET, Django).</td>
            <td>SPA: Netflix<br>MPA: Government portals</td>
          </tr>
          <tr>
            <td>Scalability</td>
            <td>Great for interactive dashboards and apps.</td>
            <td>Better for content-heavy sites with many static pages.</td>
            <td>SPA: Spotify Web<br>MPA: News websites</td>
          </tr>
        </tbody>
      </table>
    </section>
  `;
}