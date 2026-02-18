/** @type {import("snowpack").SnowpackUserConfig } */
export default {
  mount: {
    /* ... */
    src: "/",
    public: "/dist",
  },
  plugins: [
    /* ... */
  ],
  routes: [
    /* Enable an SPA Fallback in development: */
    { match: "routes", src: ".*", dest: "/dist/index.html" },
  ],
  optimize: {
    /* Example: Bundle your final build: */
    // "bundle": true,
  },
  packageOptions: {
    /* ... */
  },
  devOptions: {
    /* ... */
    port: 3000,
  },
  buildOptions: {
    /* ... */
  },
};
