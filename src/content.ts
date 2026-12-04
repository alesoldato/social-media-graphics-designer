export const site = {
  brand: 'Graphics Partner',
  tagline: 'Your everyday design partner.',
  description: 'Social media posts, carousels, ads and more. Professionally designed for your business, every month.',
  sectionLinks: [
    { label: 'Work', href: '#work' },
    { label: 'Pricing', href: '#pricing' },
    { label: 'About', href: '#about' },
  ],
  footerLinks: {
    instagram: '',
    email: '',
    privacy: '',
    terms: '',
  },
};

export const packages = [
  { posts: 20, design: 399, planning: 149, carousels: 4, summary: 'Stay consistent.' },
  { posts: 30, design: 549, planning: 199, carousels: 6, summary: 'Show up more often.' },
  { posts: 40, design: 699, planning: 249, carousels: 8, summary: 'Keep your marketing active.' },
] as const;

export const benefits = [
  { title: 'Save time', description: 'Get your valuable time back.', icon: 'clock' },
  { title: 'Look professional', description: 'Stay consistent across platforms.', icon: 'spark' },
  { title: 'Spend less', description: 'Without hiring a full-time designer.', icon: 'wallet' },
] as const;

export const concepts = [
  { id: 'beauty', name: 'Beauty & Skincare', brand: 'Dew Theory', headline: 'Skin in bloom.', formats: ['Social posts', 'Ad creatives'], description: 'Soft color, precise typography and tactile product imagery for a skincare launch.', alt: 'Frosted pink serum bottle in hard sunlight on a cream stone riser' },
  { id: 'wellness', name: 'Health & Wellness', brand: 'Daybreak Club', headline: 'Good things move.', formats: ['Carousels', 'Social posts'], description: 'Bright trackside photography and bold type for an active wellness brand.', alt: 'Athlete stretching at a cobalt blue running track in a bright green outfit' },
  { id: 'interiors', name: 'Interior & Lifestyle', brand: 'Form House', headline: 'Room to live.', formats: ['Pinterest pins', 'Social posts'], description: 'Warm material, strong shapes and generous space for a design-led home collection.', alt: 'Sculptural red armchair in a sunny olive-green room' },
  { id: 'business', name: 'Business & Personal Brands', brand: 'Good Measure', headline: 'Make your point.', formats: ['LinkedIn graphics', 'Carousels'], description: 'Expressive portraits and confident editorial layouts for a creative professional.', alt: 'Creative professional in a dark jacket against a chartreuse studio wall' },
] as const;

export const services = [
  { name: 'Social media posts', summary: 'Stay active and on-brand.', concept: 'wellness', headline: 'Good things move.', format: '1:1 · Feed post' },
  { name: 'Carousels', summary: 'Educate, inspire and tell stories.', concept: 'beauty', headline: 'Skin in bloom.', format: '4:5 · Carousel cover' },
  { name: 'LinkedIn graphics', summary: 'Make your expertise stand out.', concept: 'business', headline: 'Make your point.', format: '4:5 · Editorial post' },
  { name: 'Ad creatives', summary: 'Promote your products and services.', concept: 'beauty', headline: 'A little more glow.', format: '4:5 · Static ad' },
  { name: 'Pinterest graphics', summary: 'Get discovered with beautiful, branded pins.', concept: 'interiors', headline: 'Room to live.', format: '2:3 · Pin' },
] as const;

export const steps = [
  { title: "Let's talk", description: 'Tell me about your business and choose your monthly package.' },
  { title: 'Send your content', description: "Share your ideas, text and photos. I'll handle the creative work." },
  { title: 'Get your posts', description: 'Receive fresh, ready-to-publish graphics every week.' },
];

export const included = [
  'Social media posts', 'Instagram & LinkedIn carousels', 'LinkedIn graphics', 'Ad creatives',
  'Pinterest pins', 'Custom on-brand graphics', 'Weekly deliveries', 'One revision round per post',
  'Ready-to-publish files', 'Direct access to your designer',
];

export const planningIncludes = [
  'Monthly content calendar', 'Personalized post ideas', 'Content topics and hooks',
  'Suggested captions', 'Seasonal content ideas', 'Aligned with your business goals',
];

export const faq = [
  ["What's included in my monthly package?", 'Choose any combination of social media posts, LinkedIn graphics, static ad creatives, Pinterest pins and carousels within your monthly allowance.'],
  ['How do carousels work?', 'One carousel counts as one post and can contain up to five slides. The 20, 30 and 40-post packages include up to 4, 6 and 8 carousels respectively.'],
  ['How does payment work?', "You'll receive a monthly invoice before work begins. No automatic charges or recurring card payments."],
  ['Do I need to provide content?', 'Yes. Share your text, ideas, photos and available brand assets. Alternatively, add monthly content planning for help with ideas, hooks and suggested captions.'],
  ["What if I don't have brand guidelines?", "I'll work with your existing logo, website, colors and visual materials to establish a consistent look for your posts."],
  ['When will I receive my posts?', 'Your graphics are delivered in weekly batches, based on your content and requests.'],
  ['Can I request revisions?', 'Of course. One consolidated revision round per post is included.'],
  ['Do you use AI?', 'Yes, where appropriate. Every graphic is personally directed, refined and reviewed by me.'],
  ['Do you publish posts for me?', "No. I focus on design and optional content planning. You'll receive files ready to publish."],
  ['What if I need more posts?', 'You can move to a larger package the following month or arrange additional posts separately.'],
  ['Do unused posts roll over?', 'No. Your monthly payment reserves design capacity for that month.'],
  ['Can I stop whenever I want?', "Yes. There's no long-term commitment. Simply choose not to continue the following month."],
] as const;

export function asset(path: string) {
  return `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
}

export function money(amount: number) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount);
}
