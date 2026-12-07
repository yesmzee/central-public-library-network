import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const entryHtmlPath = path.resolve(__dirname, 'app.html');
const distDir = path.resolve(__dirname, 'dist');
const rootStandalonePath = path.resolve(__dirname, 'index.html');

function devEntryHtmlPlugin() {
  return {
    name: 'cpln-dev-entry-html',
    apply: 'serve',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const cleanUrl = (req.url || '').split('?')[0];
        if (cleanUrl === '/' || cleanUrl === '/index.html') {
          try {
            const rawHtml = fs.readFileSync(entryHtmlPath, 'utf-8');
            const transformed = await server.transformIndexHtml(req.url, rawHtml);
            res.statusCode = 200;
            res.setHeader('Content-Type', 'text/html; charset=utf-8');
            res.end(transformed);
            return;
          } catch (err) {
            return next(err);
          }
        }
        return next();
      });
    },
  };
}

function distIndexAndStandalonePlugin() {
  return {
    name: 'cpln-dist-index-and-standalone',
    apply: 'build',
    async closeBundle() {
      const builtAppHtml = path.join(distDir, 'app.html');
      const distIndexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(builtAppHtml)) {
        if (fs.existsSync(distIndexHtml)) {
          fs.unlinkSync(distIndexHtml);
        }
        fs.renameSync(builtAppHtml, distIndexHtml);
      }

      // Skip standalone single-file generation in CI/Vercel so cloud builds stay pure Vite dist/
      if (process.env.VERCEL || process.env.CI) {
        return;
      }

      const { build: esbuild } = await import('esbuild');
      const assetsDir = path.join(distDir, 'assets');
      const cssFile = fs
        .readdirSync(assetsDir)
        .find((name) => name.endsWith('.css'));
      const compiledCss = cssFile
        ? fs.readFileSync(path.join(assetsDir, cssFile), 'utf-8')
        : '';

      const ignoreCssPlugin = {
        name: 'ignore-css',
        setup(build) {
          build.onLoad({ filter: /\.css$/ }, () => ({
            contents: '',
            loader: 'js',
          }));
        },
      };

      const jsResult = await esbuild({
        entryPoints: [path.resolve(__dirname, 'src/main.jsx')],
        bundle: true,
        minify: true,
        write: false,
        format: 'iife',
        jsx: 'automatic',
        loader: { '.png': 'dataurl' },
        define: { 'process.env.NODE_ENV': '"production"' },
        plugins: [ignoreCssPlugin],
      });

      const bundledJs = jsResult.outputFiles[0].text.replace(/<\/script/gi, '<\\/script');
      const safeCss = compiledCss.replace(/<\/style/gi, '<\\/style');
      const templateHtml = fs.readFileSync(entryHtmlPath, 'utf-8');

      const standaloneHtml = templateHtml
        .replace(
          '</head>',
          () => `  <style>\n${safeCss}\n  </style>\n  </head>`
        )
        .replace(
          '<script type="module" src="/src/main.jsx"></script>',
          () => `<script>\n${bundledJs}\n    </script>`
        );

      fs.writeFileSync(rootStandalonePath, standaloneHtml, 'utf-8');
      console.log(
        `✓ Generated standalone index.html (${(Buffer.byteLength(standaloneHtml) / 1024).toFixed(1)} kB)`
      );
    },
  };
}

export default defineConfig({
  plugins: [react(), tailwindcss(), devEntryHtmlPlugin(), distIndexAndStandalonePlugin()],
  build: {
    assetsInlineLimit: 0,
    rollupOptions: {
      input: entryHtmlPath,
    },
  },
});
