import { Introduction } from './introduction.js';
import { Evolution } from './evolution.js';
import { SPAvsMPA } from './spavmpa.js';
import { Deprecated } from './deprecated.js';
import { NewVersion } from './new.js';

const routes = {
  '/': Introduction,
  '/Evolution': Evolution,
  '/SPAvsMPA': SPAvsMPA,
  '/deprecated': Deprecated,
  '/new': NewVersion
};

function router() {
  const path = location.hash.slice(1) || '/';
  const view = routes[path];
  const app = document.getElementById('app');
  app.innerHTML = view ? view() : `<h2>404 - Page Not Found</h2>`;

  document.querySelectorAll('nav a').forEach(link => {
    if (link.getAttribute('href') === `#${path}`) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });

}



window.addEventListener('hashchange', router);
window.addEventListener('load', router);