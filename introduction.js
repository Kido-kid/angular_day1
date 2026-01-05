export function Introduction() {
  return `
    <style>
      .intro {
        padding: 2rem;
        background: #f9f9f9;
        border-left: 5px solid #d32f2f;
        font-family: Arial, sans-serif;
        line-height: 1.6;
      }
      .intro h2 {
        color: #d32f2f;
        margin-bottom: 1rem;
        font-size: 1.8rem;
      }
      .intro p {
        margin-bottom: 1rem;
        color: #333;
      }
      .intro-highlight {
        background: #fff3e0;
        padding: 1rem;
        border-radius: 6px;
        border: 1px solid #f0c2a0;
      }
    </style>

    <section class="intro">
      <h2>Introduction to Angular</h2>
      <p>
        Angular is a powerful front-end framework maintained by Google. 
        It enables developers to build dynamic, scalable, and maintainable web applications 
        with a component-driven architecture.
      </p>
      <p>
        Angular combines TypeScript, RxJS, and a rich ecosystem of tools to deliver 
        enterprise-grade applications with strong performance and maintainability.
      </p>
      <div class="intro-highlight">
        <p>
          In this we’ll explore Angular’s evolution, compare SPA vs MPA, 
          and examine deprecated and new features introduced in Angular 17, 18, and the latest v21.
        </p>
      </div>
    </section>
  `;
}