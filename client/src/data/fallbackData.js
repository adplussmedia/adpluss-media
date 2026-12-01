export const fallbackServices = [
  {
    slug: 'google-ads',
    icon: 'Target',
    title: 'Google Ads',
    shortDescription: 'Capture demand the moment people search for what you sell.',
    description:
      'Capture high-intent demand across Search, Display, Shopping, and YouTube. We engineer campaign architectures and conversion tracking built to turn active searches into qualified pipeline.',
    features: ['Search advertising', 'Display advertising', 'YouTube advertising'],
    benefits: ['Immediate visibility for high-intent searches', 'Transparent cost-per-acquisition tracking', 'Weekly bid & ROAS optimization'],
  },
  {
    slug: 'meta-ads',
    icon: 'Megaphone',
    title: 'Meta Ads',
    shortDescription: 'Facebook & Instagram campaigns that stop the scroll and start conversations.',
    description:
      'Full-funnel Facebook and Instagram advertising combining scroll-stopping creative testing with sharp audience retargeting to scale customer acquisition profitably.',
    features: ['Facebook Ads', 'Instagram Ads', 'Retargeting'],
    benefits: ['Creative-first thumbstop optimization', 'Multi-stage retargeting funnels', 'Lower CPA with rapid A/B testing'],
  },
  {
    slug: 'seo',
    icon: 'Search',
    title: 'SEO',
    shortDescription: 'Own the search results your customers trust, month after month.',
    description:
      'Build lasting organic authority with technical precision, search-intent content architecture, and authoritative backlinks that compound traffic without rising ad spend.',
    features: ['Technical SEO', 'On-page SEO', 'Off-page SEO'],
    benefits: ['Compounding non-branded organic traffic', 'Higher Core Web Vitals & crawl health', 'Page-one authority for commercial terms'],
  },
  {
    slug: 'social-media',
    icon: 'TrendingUp',
    title: 'Social Media Marketing',
    shortDescription: 'A feed worth following — strategy, content and community in one rhythm.',
    description:
      'End-to-end social media strategy, editorial content calendars, and active community management designed to grow loyal audiences and drive consistent brand preference.',
    features: ['Social media strategy', 'Content calendar', 'Instagram management'],
    benefits: ['Consistent brand voice across platforms', 'Higher engagement & share velocity', 'Organic community-to-lead conversion'],
  },
  {
    slug: 'creative',
    icon: 'Clapperboard',
    title: 'Creative & Reels',
    shortDescription: 'Motion, design and video that make people stop, watch and remember.',
    description:
      'High-impact Reels editing, performance ad creatives, motion graphics, and video advertisements built specifically for modern mobile feeds and paid acquisition.',
    features: ['Reels editing', 'Ad creatives', 'Video advertisements'],
    benefits: ['Stronger 2-second visual hooks', 'Higher ad CTR and lower CPM', 'Studio-grade motion & brand polish'],
  },
  {
    slug: 'web-development',
    icon: 'CodeXml',
    title: 'Web Development',
    shortDescription: 'Fast, beautiful websites engineered to turn visitors into enquiries.',
    description:
      'High-converting business websites, campaign landing pages, and scalable e-commerce storefronts crafted with modern React & full-stack performance engineering.',
    features: ['Business websites', 'Landing pages', 'E-commerce websites'],
    benefits: ['Sub-second speed & Core Web Vitals', 'Conversion-focused UI/UX flows', 'SEO-ready semantic architecture'],
  },
  {
    slug: 'branding',
    icon: 'Palette',
    title: 'Branding & Strategy',
    shortDescription: 'Identities with a point of view — built to be remembered, not scrolled past.',
    description:
      'Distinctive visual identities, market positioning, and comprehensive brand guidelines that command attention and elevate perceived value across every touchpoint.',
    features: ['Brand identity', 'Positioning', 'Brand guidelines'],
    benefits: ['Clear differentiation in crowded markets', 'Cohesive multi-channel design system', 'Stronger customer trust & recall'],
  },
];

export const fallbackPackages = [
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
  },
];

export const fallbackPortfolio = [
  {
    slug: 'aurum-estates',
    category: 'REAL ESTATE',
    title: 'Aurum Estates',
    client: 'Aurum Estates',
    results: 'Lead Generation Campaign',
    badge: 'CONCEPT',
    thumbnail: 'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'High-intent Search & Meta lead generation funnel built for luxury residential developments, pairing architectural creative with CRM-qualified enquiry flows.',
    challenge: 'High cost-per-lead and low site-visit conversion rates from broad real-estate ad targeting.',
    solution: 'Built segmented intent Google Search campaigns paired with high-converting landing pages and WhatsApp qualification.',
    technologies: ['Google Ads', 'Meta Ads', 'Landing Pages', 'Lead Tracking'],
  },
  {
    slug: 'saffron-threads',
    category: 'FASHION & E-COMMERCE',
    title: 'Saffron Threads',
    client: 'Saffron Threads',
    results: 'D2C Growth Engine',
    badge: 'CONCEPT',
    thumbnail: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=800&q=80',
    description: 'Full-funnel D2C acquisition engine combining editorial Reels production, Meta catalog retargeting, and conversion-optimized storefront flows.',
    challenge: 'Plateauing ROAS and creative fatigue across paid social prospecting campaigns.',
    solution: 'Launched weekly creative testing sprints with story-led product reels and dynamic retargeting.',
    technologies: ['Meta Ads', 'Creative & Reels', 'E-commerce', 'Retargeting'],
  },
  {
    slug: 'northstar-academy',
    category: 'EDUCATION',
    title: 'Northstar Academy',
    client: 'Northstar Academy',
    results: 'Admissions Funnel',
    badge: 'CONCEPT',
    thumbnail: 'https://images.pexels.com/photos/6476257/pexels-photo-6476257.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Multi-channel admissions campaign driving qualified student enquiries across Google Search, YouTube video ads, and high-trust program landing pages.',
    challenge: 'Seasonal admission spikes required predictable lead volume without sacrificing applicant quality.',
    solution: 'Engineered intent-based search campaigns, testimonial video creatives, and rapid counselor callback workflows.',
    technologies: ['Google Ads', 'YouTube Ads', 'SEO', 'Conversion Funnel'],
  },
  {
    slug: 'pulsefit-studio',
    category: 'HEALTH & FITNESS',
    title: 'PulseFit Studio',
    client: 'PulseFit Studio',
    results: 'Local Brand Relaunch',
    badge: 'CONCEPT',
    thumbnail: 'https://images.pexels.com/photos/8533363/pexels-photo-8533363.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Complete visual relaunch, hyper-local Meta advertising, and short-form video campaign driving studio memberships and trial bookings.',
    challenge: 'Low local brand recall and inconsistent membership enquiries outside New Year peaks.',
    solution: 'Refreshed brand identity, launched geo-fenced Instagram Reels ads, and built a 1-click trial booking page.',
    technologies: ['Branding', 'Social Media', 'Meta Ads', 'Local SEO'],
  },
];

export const creativeShowcaseItems = [
  {
    title: 'Ad Creatives',
    category: 'Performance Design',
    image: 'https://images.pexels.com/photos/27141316/pexels-photo-27141316.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Motion Graphics',
    category: 'Dynamic Storytelling',
    image: 'https://images.pexels.com/photos/7451933/pexels-photo-7451933.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: 'Brand Visuals',
    category: 'Identity Systems',
    image: 'https://images.unsplash.com/photo-1557838923-2985c318be48?auto=format&fit=crop&w=800&q=80',
  },
  {
    title: 'Landing Pages',
    category: 'Conversion UI',
    image: 'https://images.pexels.com/photos/8533363/pexels-photo-8533363.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
  {
    title: '3D Visuals',
    category: 'Studio Craft',
    image: 'https://images.pexels.com/photos/34165096/pexels-photo-34165096.png?auto=compress&cs=tinysrgb&w=800&fm=jpg',
  },
  {
    title: 'Campaigns',
    category: 'Integrated Launches',
    image: 'https://images.pexels.com/photos/3194519/pexels-photo-3194519.jpeg?auto=compress&cs=tinysrgb&w=800',
  },
];

export const fallbackBlogs = [
  {
    slug: 'google-ads-high-intent-playbook',
    category: 'Google Ads',
    title: 'How to Structure Google Ads for High-Intent Lead Generation',
    excerpt: 'Stop burning budget on broad keywords. Learn how intent-based campaign architecture improves lead quality and ROAS.',
    content: 'Capturing active demand on Google Search comes down to precision structure.\n\n1. Separate Brand, High-Intent Commercial, and Competitor ad groups.\n2. Pair every tightly themed ad group with a dedicated conversion-focused landing page.\n3. Feed qualified CRM conversions back into Google Ads so bidding optimizes for revenue, not just clicks.',
    author: { name: 'Mohit Salvi' },
    readTime: '6 min read',
    tags: ['Google Ads', 'PPC', 'Lead Gen'],
  },
  {
    slug: 'meta-ads-creative-testing-framework',
    category: 'Meta Ads',
    title: 'The Creative Testing Framework Behind Scroll-Stopping Meta Ads',
    excerpt: 'In 2026, creative is your targeting. Here is how we test hooks, formats, and angles every single week.',
    content: 'Meta’s algorithm rewards ads that earn attention in the first two seconds.\n\nFocus on testing distinct visual hooks, native UGC-style Reels, and clear problem-solution messaging before tweaking micro-audiences.',
    author: { name: 'AdPluss Team' },
    readTime: '5 min read',
    tags: ['Meta Ads', 'Reels', 'Creative'],
  },
  {
    slug: 'seo-compounding-organic-growth',
    category: 'SEO',
    title: 'Why Compounding SEO Still Beats Short-Term Traffic Hacks',
    excerpt: 'How technical cleanliness, intent-led content, and authoritative links turn search into your lowest-CAC channel.',
    content: 'Paid ads stop the day you pause spend; strong SEO compounds month after month.\n\nCombine fast page speed, structured schema, and bottom-of-funnel comparison pages to own the searches buyers trust most.',
    author: { name: 'AdPluss Team' },
    readTime: '7 min read',
    tags: ['SEO', 'Organic Growth'],
  },
  {
    slug: 'high-converting-landing-page-anatomy',
    category: 'Web Development',
    title: 'Anatomy of a Landing Page That Turns Visitors Into Enquiries',
    excerpt: 'Design clarity, proof placement, speed, and friction-free forms that double visitor-to-lead conversion rates.',
    content: 'Traffic without conversion architecture leaks revenue. Lead with a sharp value proposition above the fold, show relevant proof immediately, and keep your enquiry form effortless.',
    author: { name: 'AdPluss Team' },
    readTime: '5 min read',
    tags: ['Web Development', 'CRO'],
  },
  {
    slug: 'reels-editing-retention-hooks',
    category: 'Creative & Reels',
    title: 'Crafting Short-Form Reels That People Actually Watch and Share',
    excerpt: 'Pacing, typography, visual rhythm, and story arcs designed for mobile-first attention spans.',
    content: 'Retention is won in the opening frame. Pair kinetic motion typography with intentional sound design and clean visual storytelling.',
    author: { name: 'AdPluss Team' },
    readTime: '4 min read',
    tags: ['Reels', 'Motion Graphics'],
  },
  {
    slug: 'brand-positioning-memorable-identity',
    category: 'Branding',
    title: 'Building a Brand Point of View That Cannot Be Ignored',
    excerpt: 'Why template marketing blends in—and how distinctive visual systems create lasting pricing power.',
    content: 'A strong brand system unifies color, typography, tone of voice, and customer experience so every ad and webpage feels unmistakably yours.',
    author: { name: 'AdPluss Team' },
    readTime: '6 min read',
    tags: ['Branding', 'Strategy'],
  },
];

export const fallbackTestimonials = [
  {
    clientName: 'Aurum Estates Team',
    company: 'Real Estate',
    feedback: 'AdPluss Media rebuilt our Google and Meta lead funnels from the ground up. Lead quality and site-visit bookings improved within the first month.',
    rating: 5,
  },
  {
    clientName: 'Saffron Threads',
    company: 'Fashion & E-Commerce',
    feedback: 'Their Reels and ad creatives completely changed how customers respond to our drops. Every campaign now feels sharp and intentional.',
    rating: 5,
  },
  {
    clientName: 'Northstar Academy',
    company: 'Education',
    feedback: 'Clear communication, weekly optimization calls, and genuine ownership of our admissions targets. They operate like an in-house growth team.',
    rating: 5,
  },
];

export const referenceFaqs = [
  {
    q: 'What services does AdPluss Media provide?',
    a: "We're a full-service digital marketing agency: Google Ads, Meta Ads, SEO, social media marketing, creative & reels production, website development, and branding & strategy. You can engage us for one service or as a complete growth partner.",
  },
  {
    q: 'Do you manage Google Ads?',
    a: 'Yes. We manage Search, Display, Shopping, Performance Max, and YouTube campaigns—including keyword strategy, ad copywriting, conversion tracking, and weekly bid optimization.',
  },
  {
    q: 'Do you manage Instagram and Facebook campaigns?',
    a: 'Absolutely. We handle full-funnel Meta Ads across Facebook and Instagram, from creative production and Reels ads to audience retargeting and ROAS scaling.',
  },
  {
    q: 'Do you provide SEO?',
    a: 'Yes. Our SEO programs cover technical audits, on-page optimization, local SEO, content architecture, and off-page authority building so you own the search results your customers trust.',
  },
  {
    q: 'How long does marketing take to show results?',
    a: 'Paid campaigns (Google Ads & Meta Ads) typically generate initial leads and data within 7–14 days, while SEO compounds significantly over 3–6 months. We set clear milestones from day one.',
  },
  {
    q: 'Is advertising spend included in your fees?',
    a: 'Ad spend is never included — you pay Google and Meta directly using your own billing account and keep 100% ownership and transparency over every rupee spent.',
  },
  {
    q: 'Do you develop websites?',
    a: 'Yes. We design and build fast, conversion-focused business websites, campaign landing pages, and e-commerce stores engineered to turn visitors into enquiries.',
  },
  {
    q: 'How can I start a project?',
    a: 'Simply fill out the inquiry form below or message us on WhatsApp. We’ll review your goals and schedule a discovery call within 24 hours to map out your growth plan.',
  },
];
