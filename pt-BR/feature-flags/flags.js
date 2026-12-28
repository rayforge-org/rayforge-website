/*
 * Default runtime feature flags for the Rayforge website and shared header.
 *
 * A deployment can replace this file (for example with a Kubernetes ConfigMap)
 * to switch flags without rebuilding the site. Disabled navigation items are
 * hidden before first paint by site-header.css.
 */
window.RAYFORGE_FEATURE_FLAGS = Object.assign(
  {
    shopMenu: true,
    umami: {
      src: 'https://analytics.rayforge.org/script.js',
      websiteId: '4493e023-327b-427c-980f-54a49129c732',
      domains: 'rayforge.org',
    },
  },
  window.RAYFORGE_FEATURE_FLAGS || {},
);
