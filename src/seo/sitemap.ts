export const generateSitemap = (baseUrl: string, routes: string[]) => {
  const urls = routes.map(route => ({
    loc: `${baseUrl}${route}`,
    lastmod: new Date().toISOString().split('T')[0],
    changefreq: 'weekly',
    priority: route === '/' ? '1.0' : '0.8',
  }));

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url>
    <loc>${url.loc}</loc>
    <lastmod>${url.lastmod}</lastmod>
    <changefreq>${url.changefreq}</changefreq>
    <priority>${url.priority}</priority>
  </url>`).join('\n')}
</urlset>`;
};

export const generateRobotsTxt = (baseUrl: string) => {
  return `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml`;
};