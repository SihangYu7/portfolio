import { defineConfig } from 'astro/config';

// Hosted as a project page for now. When the site moves to the
// SihangYu7.github.io repository, set BASE_PATH=/ for the build.
export default defineConfig({
  site: 'https://sihangyu7.github.io',
  base: process.env.BASE_PATH ?? '/portfolio',
});
