import { courses, blogPosts, missions } from '@/lib/data';
export default function sitemap() {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://codeverse-x.vercel.app';
  const statics = ['', '/about', '/explore', '/universe', '/features', '/courses', '/learning-paths', '/ai-mentor', '/code-lab', '/simulations', '/missions', '/arena', '/leaderboard', '/blog', '/pricing', '/contact', '/faq', '/login', '/signup'];
  return [
    ...statics.map((p) => ({ url: base + p, changeFrequency: 'weekly', priority: p === '' ? 1 : 0.8 })),
    ...courses.map((c) => ({ url: `${base}/courses/${c.slug}`, changeFrequency: 'weekly', priority: 0.9 })),
    ...blogPosts.map((p) => ({ url: `${base}/blog/${p.slug}`, changeFrequency: 'monthly', priority: 0.6 })),
    ...missions.map((m) => ({ url: `${base}/missions/${m.slug}`, changeFrequency: 'monthly', priority: 0.6 })),
  ];
}
