import { FAQItem, ProofItem, VSLScriptLine } from '../types';

export const SITE_INFO = {
  name: 'Aligned Flow 247',
  tagline: 'Precision-Engineered Conversion Architecture',
  email: 'contact@alignedflow.co',
  phone: '+61 478 741 223',
  phoneFormatted: '+61 478 741 223',
  whatsappUrl: 'https://wa.me/61478741223',
  bookingUrl: 'https://cal.com/alignedflow/free-consultation',
  location: 'Melbourne, Australia (Working Globally)',
  socials: {
    linkedin: 'https://www.linkedin.com/company/alignedflow/',
    instagram: 'https://www.instagram.com/alignedflow247/',
    facebook: 'https://www.facebook.com/people/AlignedFlow/61578707764354/',
    twitter: 'https://x.com/AlignedFlow247',
    youtube: 'https://www.youtube.com/@AlignedFlow247',
  },
};

export const PROOFS: Record<string, ProofItem> = {
  proof1: {
    id: 'proof1',
    metric: '$123,650',
    subMetric: 'IN ADDITIONAL REVENUE · 3.7 MONTHS',
    quote:
      '"As an MSP, I thought technical accuracy was all I needed to land projects. Didn\'t think I needed a communication strategy. Six months later? Proven wrong."',
    author: 'Ammar Saood',
    role: 'Owner & Founder',
    company: 'Akleon',
    badge: '3.7 Months',
    details:
      'Additional revenue arrived quickly once the messaging stopped being the afterthought.',
  },
  proof2: {
    id: 'proof2',
    metric: '1.5%',
    subMetric: '0.68% → 1.5% conversion · no rebuild',
    quote:
      '"We were about to spend $12K on a full rebuild. Aligned Flow suggested fixing the messaging instead, without touching anything else. Conversion doubled."',
    author: 'Heather Maguire',
    role: 'Head of Marketing',
    company: 'Doctify',
    badge: 'No Rebuild Needed',
    details:
      'Same site, completely different results. Conversion rate jumped from 0.68% to 1.21% in 90 days, then 1.5% forty-two days later.',
  },
  proof3: {
    id: 'proof3',
    metric: '+5 Leads',
    subMetric: '1 EXTRA DEAL IN 30 DAYS',
    quote:
      '"It\'s quite amazing to see an agency that actually produces more than what they promise."',
    author: 'Ibrahim Qazi',
    role: 'Director',
    company: 'Rebate',
    badge: '4x Faster Load Speed',
    details:
      'Site loads ~4x faster. Communication strategy now runs across website, email marketing, and proposals.',
  },
};

export const VSL_SCRIPT_V1: VSLScriptLine[] = [
  {
    timeframe: '0:00–0:12',
    title: 'THE HOOK',
    spokenText:
      "You spent thousands of dollars on a website. Maybe more. It launched. Everyone excited as it looked great. And your lead flow didn't change at all. Your site just sits there looking like a pretty brochure.",
    visualDesc:
      'Invoice line item: $10,000+. Cut to a slick site scrolling. Cut to a flat-line analytics graph holding steady at zero leads.',
  },
  {
    timeframe: '0:12–0:30',
    title: 'THE MISDIAGNOSIS',
    spokenText:
      'So you assumed it was a traffic problem. You ran ads. Hired an SEO agency. Posted consistently. More people arrived. The same number of them left.',
    visualDesc:
      'Traffic bar climbing upward while conversion rate remains frozen at 0.68%. The gap widens as traffic budget burns.',
  },
  {
    timeframe: '0:30–0:48',
    title: 'THE REFRAME',
    spokenText:
      "Here's what nobody told you. A visitor decides in about four seconds whether you're worth their time. They're not judging your design. They're looking for one thing: Is this for me? And most websites never answer that question.",
    visualDesc:
      'Four-second countdown overlay on homepage. Cursor hovers, hesitation, tab closed. Money leaked.',
  },
  {
    timeframe: '0:48–1:10',
    title: 'THE PROOF',
    spokenText:
      'A client came to us with a twelve thousand dollar rebuild budget. We told them not to spend it. We changed the message. Not the design. Not the code. Not a single pixel. Conversion went from 0.68 percent to 1.5 percent. Same site. Same traffic. Same everything — except what it said.',
    visualDesc:
      '$12,000 rebuild cost struck through. Split screen: identical design on both sides. Live conversion ticker climbing 0.68% → 1.21% → 1.50%.',
  },
  {
    timeframe: '1:10–1:30',
    title: 'THE POSITION',
    spokenText:
      'Because the right message on a plain page will outsell the wrong message on a beautiful one. Every single time. Design is the chassis. Copy is the engine. Most agencies sell you a faster chassis.',
    visualDesc:
      'Plain text page vs polished visual page. Live counter shows plain page converting 2.2x higher because copy speaks directly to buyer.',
  },
  {
    timeframe: '1:30–1:52',
    title: 'THE METHOD',
    spokenText:
      "So we start where the money leaks. Positioning — why you, and not the four competitors open in their other tabs. Messaging — what you do, said in words your buyer already uses. Copy — built on persuasion, not just accuracy. Then, and only then, design. If you even need it.",
    visualDesc:
      'Four stacked layers building bottom-to-top: Positioning → Messaging → Copy → Design (rendered semi-transparent as the chassis).',
  },
  {
    timeframe: '1:52–2:15',
    title: 'THE OFFER',
    spokenText:
      "Book a free thirty-minute consultation. Twelve hours before we speak, you'll get a full diagnosis of your site — messaging, user experience, performance, security, SEO gaps, mobile leakage. Yours to keep, whether we work together or not. No pitch deck. No pressure. Worst case, you leave with a roadmap and fix it yourself.",
    visualDesc:
      '12-Hour Audit document scrolling. Cut to calendar booking screen. Final end card with Aligned Flow 247 logo & Free Consultation CTA.',
  },
];

export const VSL_SCRIPT_V2: VSLScriptLine[] = [
  {
    timeframe: '0:00–0:20',
    title: 'THE WARM WELCOME',
    spokenText:
      "You clicked through. So let's not waste time. Something on your site isn't converting the way it should, and you may not be able to pinpoint it but you feel it. And it's almost never your technical solution. It's the translation of it.",
    visualDesc:
      'Fast-paced intro banner. Technical architecture blueprint translating into human persuasion layer.',
  },
  {
    timeframe: '0:20–0:50',
    title: 'THE TWO FAILURE MODES',
    spokenText:
      "Marketers make technical companies sound polished and confident, while quietly getting the substance wrong or drowning it in buzzwords. Web designers build what looks good, not what sells. Neither one makes your buyer feel understood.",
    visualDesc:
      'Split diagram: Generic agency jargon vs. Design-only approach. Both result in bouncing prospects.',
  },
  {
    timeframe: '0:50–1:20',
    title: 'THE GATEKEEPER INSIGHT',
    spokenText:
      "Your buyer may be technical — but there's almost always a non-technical person doing the first pass. Your site has to land with both at once. Even one confusing sentence costs you the deal, and you never find out it happened.",
    visualDesc:
      'The Gatekeeper Filter: Non-technical reviewer shortlisting 3 companies out of 10 in 15 seconds.',
  },
  {
    timeframe: '1:20–1:50',
    title: 'OUR DIFFERENCIATOR',
    spokenText:
      "We put our engineers in the room with yours. People with 5-15 years of industry experience in UC, security, cloud, and infrastructure. They translate your tech into a clear mental picture that our marketers turn into psychological triggers.",
    visualDesc:
      'Engineer-to-Marketer translation engine. Technical accuracy preserved + emotional conversion triggers unlocked.',
  },
  {
    timeframe: '1:50–2:15',
    title: 'TWO WAYS TO WORK WITH US',
    spokenText:
      "1. Conversion Code (60 days): Rebuild persuasion architecture on existing site. 2. Revenue Rebuild (90 days): Complete conversion redesign & rebuild. Both include 6 weeks post-launch support. Book your free consultation now.",
    visualDesc:
      'Side-by-side offer comparison: Conversion Code vs. Revenue Rebuild. Both backed by 6 weeks performance support.',
  },
];

export const FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: 'What is CRO (Conversion Rate Optimization)?',
    category: 'Fundamentals',
    answer:
      'The marketing term, CRO, is the process of turning more of your existing visitors into leads or customers without buying more traffic.\n\nFor example, perhaps you run a SaaS website and want more subscriptions each month. Instead of increasing ad spend, CRO uses existing elements - such as UX (user experience) research, decision-funnel analysis, and A/B testing - to progressively improve the number of subscriptions per month. Same traffic, more revenue.',
  },
  {
    id: 'faq-2',
    question: 'How do you know your problem is messaging and not design - or CRO?',
    category: 'Diagnosis',
    highlightedStep: 2,
    answer:
      'You mostly don’t. That’s what the diagnosis is for.\n\nCRO aims to optimize what you already have in place. If you optimize the wrong thing, it’s still the wrong thing - just measured more precisely.\n\nSo we find the underlying problems first, in Step 2, before touching anything. This ensures we optimize the solution, not the problem.\n\nWe look for 4 layers, in order:\n1. Positioning: are you the obvious choice against your competitors, or one of five options?\n2. Messaging: is what you do, who it\'s for, and the problem you solve clear to someone who isn\'t you?\n3. Copy: are the words built on persuasive architecture, or just accurate?\n4. UX Design: does the decision flow break anywhere between a visitor arriving and taking action?\n\nCRO is part of all of our services, which is implemented in our support period of 6 weeks.',
  },
  {
    id: 'faq-3',
    question: 'Do you need Conversion optimization if your website looks good?',
    category: 'Design vs Sales',
    answer:
      'A beautiful website doesn\'t necessarily convert.\n\nWe\'ve seen sites that cost over $15,000 and convert worse than a plain landing page. Because nobody structured the pages around how buyers actually make decisions.\n\nLooking good and selling well are two different disciplines, executed by different people, measured by different things.\n\nIf your site gets compliments but not enquiries, that\'s the diagnosis.',
  },
  {
    id: 'faq-4',
    question: 'If your website doesn’t get much traffic, should you still do this?',
    category: 'Traffic Requirements',
    answer:
      'Under 500 visitors a month and NOT running any paid traffic? Build traffic first.\n\nBut fix the website first if you\'re already spending on ads, SEO, content, outreach or any form of marketing.\n\nEvery visitor you\'re paying for who bounces is money you\'ve already spent and won\'t get back.',
  },
  {
    id: 'faq-5',
    question: 'How quickly can conversion generate a positive return on your investment?',
    category: 'ROI & Timeline',
    answer:
      '4-12 weeks after launch.\n\nMost clients see significant lead quality improvements and sales call booking lift within the first month of deploying the persuasion architecture.',
  },
  {
    id: 'faq-6',
    question: 'Can conversion work effectively alongside your internal marketing or product teams?',
    category: 'Collaboration',
    answer:
      'Absolutely. We regularly work alongside our clients’ internal teams to help maximize the impact of their existing efforts.\n\nIn fact, we often find that the synergies arising from this kind of collaborative effort allow us to achieve some of our best results.',
  },
  {
    id: 'faq-7',
    question: 'Who do we work with?',
    category: 'Ideal Client Profile',
    answer:
      'Service-based businesses.\n\nTechnical service businesses - such as SaaS, IT, Cyber Security, and MSPs - see the fastest and consistent results with us.\n\nThat\'s not a coincidence. Our internal framework, plus ongoing partnerships with MSP (managed service providers) and IT consultancies, gives us technical understanding that builds an accurate mental picture of what you actually sell.\n\nYou can\'t get that from hours of googling definitions, which is what most marketing agencies are doing when they write about these technical businesses.',
  },
  {
    id: 'faq-8',
    question: 'Do we work with businesses outside Australia?',
    category: 'Global Reach',
    answer:
      'Yes. We\'re based in Melbourne but work remotely with clients globally. Time zones haven\'t been a problem. We use async communication and scheduled check-ins that fit your calendar.',
  },
  {
    id: 'faq-9',
    question: 'How can you get in touch?',
    category: 'Contact',
    answer:
      'If you’re interested in our services and would like to see if we’re a good fit to work together, get in touch via Email, Phone, or WhatsApp.\n\nWe’ll do our best to respond as soon as possible - usually within no more than a couple of hours.',
  },
  {
    id: 'faq-10',
    question: 'How can you get started?',
    category: 'Next Steps',
    answer:
      'Book a free 30-minute consultation.\n\nWe’ll understand your business, your site, and what\'s not working. If there\'s a fit, you\'ll receive a clear scope document within 24-48 hours.\n\nNo pressure, no pitch. Just clarity on what\'s fixable and what it\'s worth.',
  },
];

export const APPLICATION_CHANNELS = [
  {
    channel: 'Website & Homepages',
    oldWay: 'Vague features and generic "best-in-class" claims.',
    newWay: 'Outcome-first messaging that answers "Why you?" in 3 seconds.',
    description: 'The pages that carry your revenue. I.e. home, service, landing.',
  },
  {
    channel: 'Paid Social Ads',
    oldWay: 'Clickbait hooks that lead to high bounce rates.',
    newWay: 'Cognitive-aligned creative that qualifies traffic before the click.',
    description: 'Meta, Google, LinkedIn. Message-matched to landing pages so you stop paying for clicks that bounce.',
  },
  {
    channel: 'Sales Enablement',
    oldWay: 'Standard pitch decks that bore prospects.',
    newWay: 'Persuasion-driven narratives that dismantle objections upfront.',
    description: 'Proposals, pitch decks, one-pagers, and the answers your team gives on calls. Sharp communication shortens your sales cycle.',
  },
  {
    channel: 'Email Communication',
    oldWay: 'Generic newsletters that end up in the Spam folder.',
    newWay: 'Behavioral-triggered copy that speaks to the specific stage of awareness.',
    description: 'Outreach, follow-ups, and the replies that quietly decide deals.',
  },
  {
    channel: 'Email Marketing',
    oldWay: 'Dull automated blasts with zero personality.',
    newWay: 'Sequences and campaigns that read like your best salesperson.',
    description: 'Nurture campaigns that turn warm leads into scheduled sales calls.',
  },
  {
    channel: 'Social Presence',
    oldWay: 'Disconnected corporate posts that confuse visitors.',
    newWay: 'Unified authority narratives that reinforce your website core messaging.',
    description: 'Profiles and content that say the same thing your site says. So your prospects don’t get confused.',
  },
];
