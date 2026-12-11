// Edit this collection to add your own projects, screenshots and live URLs.
// Linked projects use the public URLs supplied by the portfolio owner.
export const categories = ['All work', 'Business systems', 'Social apps', 'Websites', 'Finance', 'Travel & tourism', 'Marketplaces'];
export const projects = [
  {
    id: 'estate', number: '01', title: 'Estate Management', category: 'Business systems',
    subtitle: 'From field to payroll.', color: '#7de6ad', label: 'Operations platform',
    description: 'A unified concept for managing estate recruitment, attendance, green leaf records, pay requisitions, expenses and worker payments.',
    problem: 'Replace fragmented paper records and weekly calculations with a single, easy-to-follow operational workflow.',
    features: ['Sector-based attendance', 'Green leaf tracking', 'Weekly pay requisitions', 'Expense approval workflow', 'Worker payment records'],
    stack: ['Operations', 'Payroll', 'Dashboards'], status: 'Project showcase', demoUrl: '', image: '',
  },
  {
    id: 'zeno', number: '02', title: 'Zeno Chat', category: 'Social apps',
    subtitle: 'The world, one conversation away.', color: '#b697ff', label: 'Social experience',
    description: 'A social discovery and messaging prototype built around an inviting profile experience and browser-local storage.',
    problem: 'Create a friendly, approachable interface for meeting people and exploring conversational connections.',
    features: ['Profile setup', 'Discovery interface', 'Chat experience', 'Browser-local persistence'],
    stack: ['React', 'Messaging', 'Prototype'], status: 'Prototype showcase', demoUrl: '', image: '',
  },
  {
    id: 'agro', number: '03', title: 'Buhungiro Agro', category: 'Websites',
    subtitle: 'Growth starts here.', color: '#e9c78e', label: 'Business website',
    description: 'A digital storefront concept for a nursery and seedling business based in Fort Portal, designed to make plant discovery and enquiries easy.',
    problem: 'Bring an agricultural business online through a clear, premium website focused on seedlings and nursery services.',
    features: ['Nursery catalogue', 'Service presentation', 'Responsive layouts', 'Customer enquiry journey'],
    stack: ['Web design', 'Agriculture', 'Responsive UI'], status: 'Website showcase', demoUrl: '', image: '',
  },
  {
    id: 'fortescape', number: '04', title: 'FortEscape', category: 'Travel & tourism',
    subtitle: 'Discover Uganda with PearlTrails.', color: '#a4df93', label: 'Travel & tourism',
    description: 'A tourism-focused website, published under the PearlTrails name, inviting visitors to discover Uganda.',
    problem: 'Give travellers a welcoming digital starting point for exploring destinations and planning their next adventure.',
    features: ['Uganda tourism', 'Destination discovery', 'Travel inspiration'],
    stack: ['Tourism', 'Travel', 'Website'], status: 'Published website', demoUrl: 'https://pearltrails.netlify.app', image: '',
    cover: 'travel', coverTitle: 'PearlTrails', coverLine: 'DISCOVER UGANDA',
  },
  {
    id: 'kryptr', number: '05', title: 'Kryptr', category: 'Social apps',
    subtitle: 'Where the gaming community connects.', color: '#bd9bff', label: 'Esports community',
    description: 'A community-oriented digital space for gamers and esports enthusiasts.',
    problem: 'Create a dedicated home for people who share a passion for gaming and competitive play.',
    features: ['Gaming community', 'Esports focus', 'Shared gaming interests'],
    stack: ['Gaming', 'Esports', 'Community'], status: 'Published website', demoUrl: 'https://kryptr-ug.netlify.app', image: '',
    cover: 'gaming', coverTitle: 'KRYPTR', coverLine: 'THE GAMING COMMUNITY',
  },
  {
    id: 'tradevault', number: '06', title: 'TradeVault', category: 'Finance',
    subtitle: 'A dedicated space for trade journaling.', color: '#70e2bc', label: 'Trading journal',
    description: 'A trade-journaling project focused on giving traders a dedicated place to document and reflect on their trading activity.',
    problem: 'Make trading records and reflection a more deliberate part of the trading workflow.',
    features: ['Trade journaling', 'Trading records', 'Performance reflection'],
    stack: ['Trading', 'Journaling', 'Finance'], status: 'Published website', demoUrl: 'https://tradevault01.netlify.app', image: '',
    cover: 'journal', coverTitle: 'TradeVault', coverLine: 'RECORD. REVIEW. REFLECT.',
  },
  {
    id: 'tradepulse', number: '07', title: 'TradePulse', category: 'Social apps',
    subtitle: 'Connecting minds across the markets.', color: '#78b8ff', label: 'Trading community',
    description: 'A trading-community project focused on market insights, including gold, macro and algorithmic trading notes.',
    problem: 'Bring market-focused ideas and discussion into one dedicated online space.',
    features: ['Trading community', 'Gold and macro topics', 'Algorithmic trading notes'],
    stack: ['Trading', 'Community', 'Market insights'], status: 'Published website', demoUrl: 'https://tradepulse002.netlify.app', image: '',
    cover: 'pulse', coverTitle: 'TradePulse', coverLine: 'A MARKET-FOCUSED COMMUNITY',
  },
  {
    id: 'kijura', number: '08', title: 'Kijura SACCO', category: 'Websites',
    subtitle: 'Save together. Grow together.', color: '#e8c47b', label: 'SACCO website',
    description: 'A public-facing website for Kijura SACCO, a savings and credit cooperative.',
    problem: 'Give the cooperative a clear online presence where people can learn about its purpose and identity.',
    features: ['Cooperative information', 'Savings and credit focus', 'Public online presence'],
    stack: ['SACCO', 'Finance', 'Website'], status: 'Published website', demoUrl: 'https://cool-jelly-2bb475.netlify.app', image: '',
    cover: 'sacco', coverTitle: 'Kijura SACCO', coverLine: 'SAVE TOGETHER. GROW TOGETHER.',
  },
  {
    id: 'homehub', number: '09', title: 'HomeHub', category: 'Marketplaces',
    subtitle: 'Property and vehicles, in one place.', color: '#f3a897', label: 'Digital marketplace',
    description: 'An online marketplace project centred on discovering property and vehicles.',
    problem: 'Create a shared digital destination for two important categories of everyday buying and selling.',
    features: ['Property marketplace', 'Vehicle marketplace', 'Listing discovery'],
    stack: ['Marketplace', 'Property', 'Vehicles'], status: 'Published website', demoUrl: 'https://heartfelt-pithivier-b1224c.netlify.app', image: '',
    cover: 'market', coverTitle: 'HomeHub', coverLine: 'PROPERTY / VEHICLES',
  },
  {
    id: 'guestora', number: '10', title: 'Guestora', category: 'Hotel mgt system',
    subtitle: 'Streamlining hotel management and guest experiences.', color: '#9c3805', label: 'Hotel management',
    description: 'A comprehensive hotel management system designed to enhance operational efficiency and guest satisfaction.',
    problem: 'Simplify hotel operations and improve the overall guest experience through a centralized management platform.',
    features: ['Room management', 'Guest services', 'Booking system'],
    stack: ['Hotel Management', 'Web Development', 'Database'], status: 'Published website', demoUrl: 'https://guestora0.netlify.app/', image: '',
    cover: 'hotel', coverTitle: 'Guestora', coverLine: 'HOTEL MANAGEMENT MADE SIMPLE',
  },
];
// WhatsApp is used by the footer and project enquiry form. Other contact links are optional.
export const site = {
  name: 'MCL Tech', email: '', location: 'Uganda', github: '',
  // Paste your public profile URLs here to activate the remaining social icons.
  x: '', tiktok: '', instagram: '', facebook: '',
  whatsapp: 'https://wa.me/256703974176', linkedin: '',
};

