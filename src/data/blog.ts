import { blogContent } from './blogContent';

export interface BlogPost {
  title: string;
  slug: string;
  publishDate: string;
  excerpt: string;
  author: string;
  readTime: string;
  category: string;
}

const listedPosts: BlogPost[] = [
  {
    title: 'How to Choose Custom Volleyball Uniforms for Your Team',
    slug: 'how-to-choose-custom-volleyball-uniforms',
    publishDate: '2025-01-15',
    excerpt: 'Selecting the right custom volleyball uniforms involves more than just picking colors. Learn what fabrics, fit types, and customization options matter most for team performance.',
    author: 'The Volleyball Uniforms Team',
    readTime: '7 min read',
    category: 'Buying Guide',
  },
  {
    title: 'Volleyball Jersey Materials Explained for Players and Coaches',
    slug: 'volleyball-jersey-materials-explained',
    publishDate: '2025-01-22',
    excerpt: 'Not all jersey fabrics are created equal. We break down polyester, spandex blends, mesh, and moisture-wicking technologies to help you choose the right material.',
    author: 'The Volleyball Uniforms Team',
    readTime: '6 min read',
    category: 'Education',
  },
  {
    title: 'Sublimated Volleyball Jerseys vs Screen Printed Jerseys',
    slug: 'sublimated-vs-screen-printed-volleyball-jerseys',
    publishDate: '2025-02-03',
    excerpt: 'Which printing method is best for your team? We compare sublimation and screen printing across durability, color options, cost, and turnaround time.',
    author: 'The Volleyball Uniforms Team',
    readTime: '8 min read',
    category: 'Comparison',
  },
  {
    title: 'Volleyball Uniform Size Guide for Youth and Adult Teams',
    slug: 'volleyball-uniform-size-guide',
    publishDate: '2025-02-10',
    excerpt: 'Getting sizes right for team uniform orders is critical. Our complete size guide covers youth, junior, and adult sizing charts with fit tips for different body types.',
    author: 'The Volleyball Uniforms Team',
    readTime: '5 min read',
    category: 'Guide',
  },
  {
    title: 'Best Volleyball Team Apparel for Training and Travel',
    slug: 'best-volleyball-team-apparel-training-travel',
    publishDate: '2025-02-18',
    excerpt: 'Beyond game uniforms, teams need quality warm-up suits, hoodies, and training gear. Discover the best volleyball apparel options for every team activity.',
    author: 'The Volleyball Uniforms Team',
    readTime: '6 min read',
    category: 'Team Apparel',
  },
  {
    title: 'How Bulk Volleyball Uniform Orders Work',
    slug: 'how-bulk-volleyball-uniform-orders-work',
    publishDate: '2025-03-01',
    excerpt: 'Planning a bulk order for your volleyball club or school team? Learn the process from design submission and sizing collection to production timelines and delivery.',
    author: 'The Volleyball Uniforms Team',
    readTime: '7 min read',
    category: 'Ordering',
  },
  {
    title: 'Custom Name and Number Volleyball Jerseys Guide',
    slug: 'custom-name-number-volleyball-jerseys-guide',
    publishDate: '2025-03-10',
    excerpt: 'Everything you need to know about adding custom names and numbers to volleyball jerseys. Explore font styles, placement options, and printing methods.',
    author: 'The Volleyball Uniforms Team',
    readTime: '6 min read',
    category: 'Customization',
  },
  {
    title: 'High School and College Volleyball Uniform Buying Guide',
    slug: 'high-school-college-volleyball-uniform-guide',
    publishDate: '2025-03-18',
    excerpt: 'Coaches and athletic directors: this guide covers everything from NFHS compliance for high school uniforms to NCAA regulations for college volleyball apparel.',
    author: 'The Volleyball Uniforms Team',
    readTime: '9 min read',
    category: 'Buying Guide',
  },
  {
    title: 'Volleyball Jersey Design Ideas That Stand Out on the Court',
    slug: 'volleyball-jersey-design-ideas',
    publishDate: '2026-05-14',
    excerpt: 'Fresh custom volleyball jersey design ideas — color schemes, sublimated patterns, bold numbers, and home/away looks that make your team unmistakable on the court.',
    author: 'The Volleyball Uniforms Team',
    readTime: '7 min read',
    category: 'Design',
  },
  {
    title: "Women's Volleyball Uniforms: Fit, Style & Buying Guide",
    slug: 'womens-volleyball-uniforms-guide',
    publishDate: '2026-05-28',
    excerpt: "A complete guide to women's volleyball uniforms — fit and cut, spandex shorts, fabrics, sizing, and coordinated sets that keep players comfortable and confident.",
    author: 'The Volleyball Uniforms Team',
    readTime: '7 min read',
    category: 'Buying Guide',
  },
  {
    title: 'Volleyball Practice Gear Essentials for Every Team',
    slug: 'volleyball-practice-gear-essentials',
    publishDate: '2026-06-11',
    excerpt: 'The practice gear every volleyball team needs — practice jerseys, compression tops, shorts, and socks — to train hard, stay comfortable, and protect game uniforms.',
    author: 'The Volleyball Uniforms Team',
    readTime: '6 min read',
    category: 'Education',
  },
  {
    title: 'How to Order Team Volleyball Uniforms: A Step-by-Step Guide',
    slug: 'how-to-order-team-volleyball-uniforms',
    publishDate: '2026-06-25',
    excerpt: 'A step-by-step guide to ordering team volleyball uniforms — planning the design, collecting sizes, choosing a kit or package, requesting a quote, and reordering.',
    author: 'The Volleyball Uniforms Team',
    readTime: '7 min read',
    category: 'Buying Guide',
  },
  {
    title: 'Volleyball Warm-Ups & Team Apparel: Completing the Look',
    slug: 'volleyball-warm-ups-and-team-apparel',
    publishDate: '2026-07-09',
    excerpt: 'Warm-up suits, hoodies, and sideline apparel that complete your volleyball team’s look — why they matter, what to include, and how to keep it all coordinated.',
    author: 'The Volleyball Uniforms Team',
    readTime: '6 min read',
    category: 'Education',
  },
];

// Posts added to blogContent.ts appear on the blog index automatically; the
// hand-written entries above keep their own wording and order.
export const blogPosts: BlogPost[] = [
  ...listedPosts,
  ...blogContent
    .filter((p) => !listedPosts.some((l) => l.slug === p.slug))
    .map((p) => ({
      title: p.title,
      slug: p.slug,
      publishDate: p.publishDate,
      excerpt: p.metaDescription,
      author: 'The Volleyball Uniforms Team',
      readTime: p.readTime,
      category: p.category,
    })),
];
