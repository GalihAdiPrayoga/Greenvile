import { SITUS } from '../data/kontak.js';
export const GET = () => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${SITUS && `<url><loc>${SITUS}/</loc></url>`}</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
