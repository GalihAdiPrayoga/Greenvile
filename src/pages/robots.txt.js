import { SITUS } from '../data/kontak.js';
export const GET = () => new Response(`User-agent: *\nAllow: /\n${SITUS && `Sitemap: ${SITUS}/sitemap.xml\n`}`);
