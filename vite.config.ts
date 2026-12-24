import { defineConfig, type Connect } from 'vite';

// The pages in public/ (Atsuki's at /atsuki/) are their own sites. GitHub Pages serves a folder's
// index.html for its bare path; Vite's dev and preview servers would answer with the main app instead,
// so a folder path is pointed at its index.html here too.
const folderIndex: Connect.NextHandleFunction = (req, _res, next) => {
  if (req.url && /^\/atsuki\/?(\?|#|$)/.test(req.url)) req.url = req.url.replace(/^\/atsuki\/?/, '/atsuki/index.html');
  else if (req.url && /^\/roadmap\/?(\?|#|$)/.test(req.url)) req.url = req.url.replace(/^\/roadmap\/?/, '/roadmap/index.html');
  next();
};

export default defineConfig({
  base: './',
  // Two pages built by Vite: the portfolio, and the roadmap at /roadmap/ (its own page, like Atsuki's).
  build: { rollupOptions: { input: { main: 'index.html', roadmap: 'roadmap/index.html' } } },
  plugins: [{
    name: 'folder-index',
    configureServer: server => { server.middlewares.use(folderIndex); },
    configurePreviewServer: server => { server.middlewares.use(folderIndex); },
  }],
});
