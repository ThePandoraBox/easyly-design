// The library design-kit: the two v0.1.2 design files, served to anyone.
import { BUNDLE_CSS, TOKENS_CSS } from './design-files.mjs';

// HARDCODED. Source: paper DESIGN-FILES-KIT-EXPORT-1 v1b (the lifetime is the one of easyly-shell's kit files).
const MAX_AGE_SECONDS = 300;

const css = (text) =>
  new Response(text, {
    headers: { 'content-type': 'text/css; charset=utf-8', 'cache-control': `public, max-age=${MAX_AGE_SECONDS}` },
  });

export default {
  name: 'design-kit',
  roles: {},
  routes: [
    {
      id: 'design-kit.tokens',
      method: 'GET',
      path: '/design/v0.1.2/tokens.css',
      access: 'public',
      reason: 'A stylesheet of the look, needed by a page before anyone signs in.',
      handler: () => css(TOKENS_CSS),
    },
    {
      id: 'design-kit.bundle',
      method: 'GET',
      path: '/design/v0.1.2/components/bundle.css',
      access: 'public',
      reason: 'A stylesheet of the components, needed by a page before anyone signs in.',
      handler: () => css(BUNDLE_CSS),
    },
  ],
  needs: [],
};
