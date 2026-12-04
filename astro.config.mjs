import { existsSync } from 'node:fs';
import { loadEnvFile } from 'node:process';
import { defineConfig, envField } from 'astro/config';

if (existsSync('.env')) loadEnvFile('.env');

export default defineConfig({
  output: 'static',
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  env: {
    schema: {
      CONTACT_FORM_ENDPOINT: envField.string({ context: 'server', access: 'public', optional: true }),
    },
  },
  devToolbar: { enabled: false },
});
