import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: join(__dirname, '../.env') });

import mongoose from 'mongoose';
import User from '../models/User.js';
import Service from '../models/Service.js';
import Package from '../models/Package.js';
import Portfolio from '../models/Portfolio.js';
import Blog from '../models/Blog.js';
import Testimonial from '../models/Testimonial.js';
import Lead from '../models/Lead.js';
import Client from '../models/Client.js';
import Settings from '../models/Settings.js';

const servicesData = [
  {
    title: 'Google Ads',
    slug: 'google-ads',
    icon: 'Target',
    shortDescription: 'Capture demand the moment people search for what you sell.',
    description:
      'Capture high-intent demand across Search, Display, Shopping, and YouTube. We engineer campaign architectures and conversion tracking built to turn active searches into qualified pipeline.',
    features: ['Search advertising', 'Display advertising', 'YouTube advertising'],
    benefits: ['Immediate visibility for high-intent searches', 'Transparent cost-per-acquisition tracking', 'Weekly bid & ROAS optimization'],
    isActive: true,
    order: 1,
  },
  {
    title: 'Meta Ads',
    slug: 'meta-ads',
    icon: 'Megaphone',
    shortDescription: 'Facebook & Instagram campaigns that stop the scroll and start conversations.',
    description:
      'Full-funnel Facebook and Instagram advertising combining scroll-stopping creative testing with sharp audience retargeting to scale customer acquisition profitably.',
    features: ['Facebook Ads', 'Instagram Ads', 'Retargeting'],
    benefits: ['Creative-first thumbstop optimization', 'Multi-stage retargeting funnels', 'Lower CPA with rapid A/B testing'],
    isActive: true,
    order: 2,
  },
  {
    title: 'SEO',
    slug: 'seo',
    icon: 'Search',
    shortDescription: 'Own the search results your customers trust, month after month.',
    description:
      'Build lasting organic authority with technical precision, search-intent content architecture, and authoritative backlinks that compound traffic without rising ad spend.',
    features: ['Technical SEO', 'On-page SEO', 'Off-page SEO'],
    benefits: ['Compounding non-branded organic traffic', 'Higher Core Web Vitals & crawl health', 'Page-one authority for commercial terms'],
    isActive: true,
    order: 3,
  },
  {
    title: 'Social Media Marketing',
    slug: 'social-media',
    icon: 'TrendingUp',
    shortDescription: 'A feed worth following — strategy, content and community in one rhythm.',
    description:
      'End-to-end social media strategy, editorial content calendars, and active community management designed to grow loyal audiences and drive consistent brand preference.',
    features: ['Social media strategy', 'Content calendar', 'Instagram management'],
    benefits: ['Consistent brand voice across platforms', 'Higher engagement & share velocity', 'Organic community-to-lead conversion'],
    isActive: true,
    order: 4,
  },
  {
    title: 'Creative & Reels',
    slug: 'creative',
    icon: 'Clapperboard',
    shortDescription: 'Motion, design and video that make people stop, watch and remember.',
    description:
      'High-impact Reels editing, performance ad creatives, motion graphics, and video advertisements built specifically for modern mobile feeds and paid acquisition.',
    features: ['Reels editing', 'Ad creatives', 'Video advertisements'],
    benefits: ['Stronger 2-second visual hooks', 'Higher ad CTR and lower CPM', 'Studio-grade motion & brand polish'],
    isActive: true,
    order: 5,
  },
  {
    title: 'Web Development',
    slug: 'web-development',
    icon: 'CodeXml',
    shortDescription: 'Fast, beautiful websites engineered to turn visitors into enquiries.',
    description:
      'High-converting business websites, campaign landing pages, and scalable e-commerce storefronts crafted with modern React & full-stack performance engineering.',
    features: ['Business websites', 'Landing pages', 'E-commerce websites'],
    benefits: ['Sub-second speed & Core Web Vitals', 'Conversion-focused UI/UX flows', 'SEO-ready semantic architecture'],
    isActive: true,
    order: 6,
  },
  {
    title: 'Branding & Strategy',
    slug: 'branding',
    icon: 'Palette',
    shortDescription: 'Identities with a point of view — built to be remembered, not scrolled past.',
    description:
      'Distinctive visual identities, market positioning, and comprehensive brand guidelines that command attention and elevate perceived value across every touchpoint.',
    features: ['Brand identity', 'Positioning', 'Brand guidelines'],
    benefits: ['Clear differentiation in crowded markets', 'Cohesive multi-channel design system', 'Stronger customer trust & recall'],
    isActive: true,
    order: 7,
  },
];

const packagesData = [
  {
    name: 'Starter Growth',
    price: 19999,
    priceDisplay: '₹19,999',
    billingType: 'monthly',
    description: 'For smaller businesses beginning digital marketing.',
    features: [
      '1 marketing channel (Google or Meta Ads)',
      'Campaign setup & management',
      '8 ad creatives/mo',
      'Monthly performance report',
      'WhatsApp support',
    ],
    ctaLabel: 'Start Growing',
    isPopular: false,
    isActive: true,
    order: 1,
  },
  {
    name: 'Business Growth',
    price: 39999,
    priceDisplay: '₹39,999',
    billingType: 'monthly',
    description: 'For businesses requiring ongoing digital campaigns.',
    features: [
      '2 marketing channels (Google + Meta)',
      'Campaign setup & weekly optimisation',
      '12 ad creatives + 8 reels/mo',
      'Social media calendar (12 posts)',
      'Bi-weekly reports & strategy calls',
    ],
    ctaLabel: 'Book a Consultation',
    isPopular: true,
    isActive: true,
    order: 2,
  },
  {
    name: 'Performance Partner',
    price: 74999,
    priceDisplay: '₹74,999',
    billingType: 'monthly',
    description: 'For businesses requiring integrated marketing services.',
    features: [
      'All channels: Ads, SEO, Social & Creative',
      'Dedicated growth strategist',
      '20 ad creatives + 16 reels/mo',
      'Full social media management (20 posts)',
      'Technical & local SEO program',
    ],
    ctaLabel: 'Partner With Us',
    isPopular: false,
    isActive: true,
    order: 3,
  },
];

const portfolioData = [
  {
    title: 'Aurum Estates',
    slug: 'aurum-estates',
    category: 'REAL ESTATE',
    client: 'Aurum Estates',
    badge: 'CONCEPT',
    thumbnail: 'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'High-intent Search & Meta lead generation funnel built for luxury residential developments, pairing architectural creative with CRM-qualified enquiry flows.',
    challenge: 'High cost-per-lead and low site-visit conversion rates from broad real-estate ad targeting.',
    solution: 'Built segmented intent Google Search campaigns paired with high-converting landing pages and WhatsApp qualification.',
    results: 'Lead Generation Campaign',
    technologies: ['Google Ads', 'Meta Ads', 'Landing Pages', 'Lead Tracking'],
    isPublished: true,
    publishedAt: new Date('2026-09-15'),
  },
  {
    title: 'Saffron Threads',
    slug: 'saffron-threads',
    category: 'FASHION & E-COMMERCE',
    client: 'Saffron Threads',
    badge: 'CONCEPT',
    thumbnail: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=800&q=80',
    description: 'Full-funnel D2C acquisition engine combining editorial Reels production, Meta catalog retargeting, and conversion-optimized storefront flows.',
    challenge: 'Plateauing ROAS and creative fatigue across paid social prospecting campaigns.',
    solution: 'Launched weekly creative testing sprints with story-led product reels and dynamic retargeting.',
    results: 'D2C Growth Engine',
    technologies: ['Meta Ads', 'Creative & Reels', 'E-commerce', 'Retargeting'],
    isPublished: true,
    publishedAt: new Date('2026-10-02'),
  },
  {
    title: 'Northstar Academy',
    slug: 'northstar-academy',
    category: 'EDUCATION',
    client: 'Northstar Academy',
    badge: 'CONCEPT',
    thumbnail: 'https://images.pexels.com/photos/6476257/pexels-photo-6476257.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Multi-channel admissions campaign driving qualified student enquiries across Google Search, YouTube video ads, and high-trust program landing pages.',
    challenge: 'Seasonal admission spikes required predictable lead volume without sacrificing applicant quality.',
    solution: 'Engineered intent-based search campaigns, testimonial video creatives, and rapid counselor callback workflows.',
    results: 'Admissions Funnel',
    technologies: ['Google Ads', 'YouTube Ads', 'SEO', 'Conversion Funnel'],
    isPublished: true,
    publishedAt: new Date('2026-10-20'),
  },
  {
    title: 'PulseFit Studio',
    slug: 'pulsefit-studio',
    category: 'HEALTH & FITNESS',
    client: 'PulseFit Studio',
    badge: 'CONCEPT',
    thumbnail: 'https://images.pexels.com/photos/8533363/pexels-photo-8533363.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Complete visual relaunch, hyper-local Meta advertising, and short-form video campaign driving studio memberships and trial bookings.',
    challenge: 'Low local brand recall and inconsistent membership enquiries outside New Year peaks.',
    solution: 'Refreshed brand identity, launched geo-fenced Instagram Reels ads, and built a 1-click trial booking page.',
    results: 'Local Brand Relaunch',
    technologies: ['Branding', 'Social Media', 'Meta Ads', 'Local SEO'],
    isPublished: true,
    publishedAt: new Date('2026-11-05'),
  },
];

const blogsData = [
  {
    title: 'How to Structure Google Ads for High-Intent Lead Generation',
    slug: 'google-ads-high-intent-playbook',
    category: 'Google Ads',
    excerpt: 'Stop burning budget on broad keywords. Learn how intent-based campaign architecture improves lead quality and ROAS.',
    content: 'Capturing active demand on Google Search comes down to precision structure.\n\n1. Separate Brand, High-Intent Commercial, and Competitor ad groups.\n2. Pair every tightly themed ad group with a dedicated conversion-focused landing page.\n3. Feed qualified CRM conversions back into Google Ads so bidding optimizes for revenue, not just clicks.',
    tags: ['Google Ads', 'PPC', 'Lead Gen'],
    readTime: '6 min read',
    status: 'published',
    publishedAt: new Date('2026-11-01'),
  },
  {
    title: 'The Creative Testing Framework Behind Scroll-Stopping Meta Ads',
    slug: 'meta-ads-creative-testing-framework',
    category: 'Meta Ads',
    excerpt: 'In 2026, creative is your targeting. Here is how we test hooks, formats, and angles every single week.',
    content: 'Meta’s algorithm rewards ads that earn attention in the first two seconds.\n\nFocus on testing distinct visual hooks, native UGC-style Reels, and clear problem-solution messaging before tweaking micro-audiences.',
    tags: ['Meta Ads', 'Reels', 'Creative'],
    readTime: '5 min read',
    status: 'published',
    publishedAt: new Date('2026-11-05'),
  },
  {
    title: 'Why Compounding SEO Still Beats Short-Term Traffic Hacks',
    slug: 'seo-compounding-organic-growth',
    category: 'SEO',
    excerpt: 'How technical cleanliness, intent-led content, and authoritative links turn search into your lowest-CAC channel.',
    content: 'Paid ads stop the day you pause spend; strong SEO compounds month after month.\n\nCombine fast page speed, structured schema, and bottom-of-funnel comparison pages to own the searches buyers trust most.',
    tags: ['SEO', 'Organic Growth'],
    readTime: '7 min read',
    status: 'published',
    publishedAt: new Date('2026-11-10'),
  },
  {
    title: 'Anatomy of a Landing Page That Turns Visitors Into Enquiries',
    slug: 'high-converting-landing-page-anatomy',
    category: 'Web Development',
    excerpt: 'Design clarity, proof placement, speed, and friction-free forms that double visitor-to-lead conversion rates.',
    content: 'Traffic without conversion architecture leaks revenue. Lead with a sharp value proposition above the fold, show relevant proof immediately, and keep your enquiry form effortless.',
    tags: ['Web Development', 'CRO'],
    readTime: '5 min read',
    status: 'published',
    publishedAt: new Date('2026-11-14'),
  },
  {
    title: 'Crafting Short-Form Reels That People Actually Watch and Share',
    slug: 'reels-editing-retention-hooks',
    category: 'Creative & Reels',
    excerpt: 'Pacing, typography, visual rhythm, and story arcs designed for mobile-first attention spans.',
    content: 'Retention is won in the opening frame. Pair kinetic motion typography with intentional sound design and clean visual storytelling.',
    tags: ['Reels', 'Motion Graphics'],
    readTime: '4 min read',
    status: 'published',
    publishedAt: new Date('2026-11-18'),
  },
  {
    title: 'Building a Brand Point of View That Cannot Be Ignored',
    slug: 'brand-positioning-memorable-identity',
    category: 'Branding',
    excerpt: 'Why template marketing blends in—and how distinctive visual systems create lasting pricing power.',
    content: 'A strong brand system unifies color, typography, tone of voice, and customer experience so every ad and webpage feels unmistakably yours.',
    tags: ['Branding', 'Strategy'],
    readTime: '6 min read',
    status: 'published',
    publishedAt: new Date('2026-11-22'),
  },
];

const testimonialsData = [
  {
    clientName: 'Aurum Estates Team',
    company: 'Real Estate',
    feedback: 'AdPluss Media rebuilt our Google and Meta lead funnels from the ground up. Lead quality and site-visit bookings improved within the first month.',
    rating: 5,
    isPublished: true,
  },
  {
    clientName: 'Saffron Threads',
    company: 'Fashion & E-Commerce',
    feedback: 'Their Reels and ad creatives completely changed how customers respond to our drops. Every campaign now feels sharp and intentional.',
    rating: 5,
    isPublished: true,
  },
  {
    clientName: 'Northstar Academy',
    company: 'Education',
    feedback: 'Clear communication, weekly optimization calls, and genuine ownership of our admissions targets. They operate like an in-house growth team.',
    rating: 5,
    isPublished: true,
  },
];

const seed = async () => {
  try {
    const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/adpluss';
    await mongoose.connect(uri);
    console.log('Connected to MongoDB:', uri);

    let admin = await User.findOne({ email: 'admin@adplussmedia.com' });
    if (!admin) {
      admin = await User.create({
        name: 'AdPluss Admin',
        email: 'admin@adplussmedia.com',
        password: 'Admin@2026',
        role: 'super_admin',
      });
      console.log('✅ Admin user created: admin@adplussmedia.com / Admin@2026');
    }

    const forceRefresh = process.argv.includes('--refresh');

    if (forceRefresh || (await Service.countDocuments()) === 0) {
      await Service.deleteMany({});
      await Service.insertMany(servicesData);
      console.log('✅ Seeded 7 reference services');
    }
    if (forceRefresh || (await Package.countDocuments()) === 0) {
      await Package.deleteMany({});
      await Package.insertMany(packagesData);
      console.log('✅ Seeded 3 reference pricing plans');
    }
    if (forceRefresh || (await Portfolio.countDocuments()) === 0) {
      await Portfolio.deleteMany({});
      await Portfolio.insertMany(portfolioData);
      console.log('✅ Seeded 4 reference portfolio projects');
    }
    if (forceRefresh || (await Blog.countDocuments()) === 0) {
      await Blog.deleteMany({});
      await Blog.insertMany(blogsData.map(b => ({ ...b, author: admin._id })));
      console.log('✅ Seeded 6 insights posts');
    }
    if (forceRefresh || (await Testimonial.countDocuments()) === 0) {
      await Testimonial.deleteMany({});
      await Testimonial.insertMany(testimonialsData);
      console.log('✅ Seeded 3 testimonials');
    }
    if (await Lead.countDocuments() === 0) {
      await Lead.insertMany([
        { name: 'Vikram Desai', email: 'vikram@nexgen.in', phone: '+91 98201 11223', company: 'NexGen Labs', service: 'SEO', budget: '₹25,000 – ₹50,000', message: 'Looking to scale our B2B organic leads over Q1.', status: 'new' },
        { name: 'Ananya Rao', email: 'ananya@bloomcare.co', phone: '+91 98111 44556', company: 'BloomCare', service: 'Meta Ads', budget: '₹50,000 – ₹1,00,000', message: 'Need full Instagram + Meta Ads management for our skincare launch.', status: 'qualified' },
        { name: 'Karan Malhotra', email: 'karan@urbanhomes.in', phone: '+91 99000 77889', company: 'UrbanHomes', service: 'Google Ads', budget: '₹1,00,000+', message: 'Launching two residential towers and need PPC lead gen.', status: 'converted' },
      ]);
      console.log('✅ Seeded 3 sample leads');
    }
    if (await Client.countDocuments() === 0) {
      await Client.insertMany([
        { name: 'Aurum Estates', email: 'team@aurumestates.in', phone: '+91 98765 00001', company: 'Aurum Estates', services: ['Google Ads', 'Meta Ads'], projectStatus: 'active', revenue: 74999, notes: 'Lead Generation Campaign' },
        { name: 'Saffron Threads', email: 'growth@saffronthreads.in', phone: '+91 98765 00002', company: 'Saffron Threads', services: ['Meta Ads', 'Creative & Reels'], projectStatus: 'active', revenue: 39999, notes: 'D2C Growth Engine' },
        { name: 'Northstar Academy', email: 'admissions@northstar.edu.in', phone: '+91 99000 77889', company: 'Northstar Academy', services: ['Google Ads', 'SEO'], projectStatus: 'active', revenue: 74999, notes: 'Admissions Funnel' },
      ]);
      console.log('✅ Seeded 3 sample clients');
    }

    if (forceRefresh || (await Settings.countDocuments()) === 0) {
      await Settings.deleteMany({});
      await Settings.create({
        agencyName: 'AdPluss Media',
        tagline: 'We Make Brands Impossible to Ignore.',
        email: 'adplussmedia@gmail.com',
        phone: '+91 9081430119',
        whatsapp: '+91 9081430119',
        address: 'Ahmedabad, India',
        instagram: 'https://www.instagram.com/adplussmedia?hvrq=MTF1d2IwNjk2OHF1Nw%3D%3D',
        facebook: 'https://www.facebook.com/share/1N425Y4KuZ/',
      });
      console.log('✅ Seeded reference agency settings');
    }

    console.log('🎉 Database seed complete!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err);
    process.exit(1);
  }
};

seed();
