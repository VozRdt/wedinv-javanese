import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

const DEFAULT_SITE_URL = 'https://wedinv-azure.vercel.app';

function resolveSiteUrl(env: Record<string, string>): string {
  const raw = env.VITE_SITE_URL || env.VERCEL_PROJECT_PRODUCTION_URL;
  if (!raw) return DEFAULT_SITE_URL;
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return normalized.replace(/\/+$/, '');
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  const siteUrl = resolveSiteUrl(env);

  return {
    plugins: [
      react(),
      tailwindcss(),
      {
        name: 'inject-site-url-meta',
        transformIndexHtml(html) {
          return html.replaceAll(DEFAULT_SITE_URL, siteUrl);
        },
      },
    ],
    build: {
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (!id.includes('node_modules')) return;
            if (id.includes('react-router') || id.includes('react-dom') || id.includes('/react/')) {
              return 'vendor-react';
            }
            if (id.includes('gsap') || id.includes('lenis')) {
              return 'vendor-motion';
            }
            if (id.includes('convex')) {
              return 'vendor-convex';
            }
            if (id.includes('lucide-react')) {
              return 'vendor-icons';
            }
          },
        },
      },
    },
  };
});
