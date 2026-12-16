import { FaqItem, MarketArticle, Testimonial } from '../types/realEstate';
import {
  IMG_COMMERCIAL,
  IMG_DINING_SALON,
  IMG_PROJECT,
  IMG_SKYLINE_TWILIGHT,
  IMG_VILLA,
} from './properties';

export const MARKET_ARTICLES: MarketArticle[] = [
  {
    id: 'art-coastal-corridor',
    title: 'How Coastal & Metro Corridors Are Reshaping Mumbai Micro-Markets',
    category: 'Market Research',
    publishedDate: 'November 2026',
    readTime: '5 min read',
    excerpt:
      'Examining how South Mumbai coastal access, Metro Line 3, and Atal Setu shift commute times and buyer demand across Worli, BKC, and Palm Beach Road.',
    image: IMG_SKYLINE_TWILIGHT,
    keyTakeaways: [
      'Travel times between South Mumbai and BKC have narrowed meaningfully with underground metro links.',
      'Low-density boutique towers with larger carpet ratios continue to hold stronger buyer preference.',
      'Navi Mumbai’s Palm Beach Road corridor benefits from multi-modal airport connectivity.',
    ],
    body: [
      'Across the Mumbai Metropolitan Region, infrastructure completion is no longer a speculative projection—it is actively redefining daily commute patterns and residential livability.',
      'In established precincts such as Worli and Bandra West, discerning homebuyers increasingly prioritise acoustic glazing, natural cross-ventilation, and transparent carpet-area efficiency over sheer tower height.',
      'Meanwhile, Thane’s Pokhran Road belt and Navi Mumbai’s Palm Beach Road attract families seeking generous podium greens and modern clubhouses within 35–45 minutes of primary business districts.',
    ],
  },
  {
    id: 'art-villa-vs-penthouse',
    title: 'Independent Courtyard Villa vs. Sky Penthouse: A Practical Buyer Guide',
    category: 'Buyer Advisory',
    publishedDate: 'October 2026',
    readTime: '4 min read',
    excerpt:
      'Comparing land ownership, maintenance structure, privacy, and lifestyle trade-offs between Bengaluru gated villas and Mumbai sky residences.',
    image: IMG_VILLA,
    keyTakeaways: [
      'Independent villas offer undivided land appreciation and customisable garden spaces.',
      'High-rise penthouses provide lock-and-leave convenience, concierge services, and panoramic views.',
      'Factor long-term society corpus and mechanical HVAC upkeep into total ownership cost.',
    ],
    body: [
      'When allocating capital above ₹5 Cr in Indian residential real estate, buyers frequently weigh the privacy of a horizontal courtyard villa against the convenience of a full-service vertical penthouse.',
      'In cities like Bengaluru and Pune, gated villa enclaves deliver mature canopy greenery, expandable outdoor living, and direct land ownership.',
      'In land-constrained island Mumbai, duplex sky residences maximise natural sea breeze, security, and proximity to corporate headquarters with minimal day-to-day estate upkeep.',
    ],
  },
  {
    id: 'art-carpet-area-checklist',
    title: 'Evaluating Carpet Area, Loading & Possession Timelines Before You Commit',
    category: 'Due Diligence',
    publishedDate: 'September 2026',
    readTime: '6 min read',
    excerpt:
      'A clear framework for comparing usable carpet area, balcony inclusions, and developer delivery records across under-construction and ready homes.',
    image: IMG_DINING_SALON,
    keyTakeaways: [
      'Always benchmark cost per sq.ft. on usable RERA carpet area rather than super built-up figures.',
      'Verify Occupation Certificate (OC) milestones on ready-to-move inventory before booking.',
      'Review floor-plan orientation (East/North-East vs. West sun exposure) for thermal comfort.',
    ],
    body: [
      'Comparing two residential brochures on quoted ticket price alone often conceals dramatic differences in usable interior space. Two apartments advertised at similar built-up sizes can differ by 15% in actual room dimensions.',
      'EstateVista advisors prepare side-by-side carpet area sheets for every shortlisted property, highlighting room proportions, column placement, and natural daylight orientation.',
      'Note: Sample listings on this demonstration portal include illustrative placeholder references; always inspect official state RERA portals for real-world transactions.',
    ],
  },
  {
    id: 'art-commercial-yields',
    title: 'Grade-A Office & High-Street Retail: What Institutional Buyers Inspect',
    category: 'Commercial Insights',
    publishedDate: 'August 2026',
    readTime: '4 min read',
    excerpt:
      'From LEED certification and floor-plate efficiency in BKC to high-street frontage ratios in Thane, explore commercial evaluation fundamentals.',
    image: IMG_COMMERCIAL,
    keyTakeaways: [
      'Column-free floor plates above 2,500 sq.ft. retain broader tenant flexibility.',
      'Green-certified commercial towers consistently attract longer corporate lease tenures.',
      'Corner retail frontage and clear ceiling height drive visibility and footfall conversion.',
    ],
    body: [
      'Demand for Grade-A commercial assets in Mumbai’s Bandra Kurla Complex and emerging business districts in Pune and Bengaluru remains anchored by long-term corporate consolidation.',
      'Investors evaluating commercial suites should scrutinise elevator wait times, chilled-water HVAC capacity, parking ratios, and green building pre-certifications alongside headline rental yields.',
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Siddharth & Niharika Rao',
    role: 'Tech Founder & Architect',
    city: 'Bengaluru',
    propertyType: '4 BHK Independent Villa, Whitefield',
    quote:
      'We spent four months visiting generic listings that never matched our brief. EstateVista narrowed our search to three courtyard villas in a single weekend and guided every step of title verification.',
  },
  {
    id: 'test-2',
    name: 'Dr. Ashwin Patwardhan',
    role: 'Senior Consultant Surgeon',
    city: 'Mumbai',
    propertyType: '3 BHK Residence, Bandra West',
    quote:
      'What stood out was their candour—pointing out afternoon glare, parking turning radii, and actual carpet dimensions before we ever made an offer. Calm, transparent, and never pushy.',
  },
  {
    id: 'test-3',
    name: 'Priyanka & Devansh Joshi',
    role: 'Corporate Legal Counsel',
    city: 'Pune',
    propertyType: 'Gated Community Home, Koregaon Park Annexe',
    quote:
      'From side-by-side floor plan comparisons to aligning our home loan disbursement schedule using clear EMI projections, the EstateVista team made an intimidating move effortless.',
  },
];

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Are the property prices, RERA numbers, and availability on this site live?',
    answer:
      'No. This EstateVista web application is a client-demo-ready frontend showcase. All property listings, prices, RERA reference codes, and company statistics are illustrative sample data created for demonstration purposes.',
  },
  {
    id: 'faq-2',
    question: 'How does the Property Comparison tool work?',
    answer:
      'Click the Compare toggle on any Buy or Rent property card to add up to three listings. Open the Compare view from the floating comparison bar or footer to inspect prices, cost per sq.ft., carpet area, possession status, and amenities side by side.',
  },
  {
    id: 'faq-3',
    question: 'Are my Saved (Wishlist) properties preserved if I refresh the browser?',
    answer:
      'Yes. Your saved properties and comparison shortlist are stored locally in your browser via localStorage, so they remain available across page reloads on the same device without requiring an account.',
  },
  {
    id: 'faq-4',
    question: 'How accurate is the EstateVista Home Loan EMI Calculator?',
    answer:
      'The calculator applies the standard reducing-balance EMI mathematical formula used by Indian housing finance institutions. Results are estimates for planning purposes and exclude processing fees, stamp duty, registration, or lender-specific rate spreads.',
  },
  {
    id: 'faq-5',
    question: 'Can I enquire to sell or lease out my own residential or commercial property?',
    answer:
      'Yes. Use the Sell Property page or Contact form to submit property details, expected valuation, and city. In this frontend demo, form submissions validate inputs and display a clear demo confirmation without transmitting data to a backend server.',
  },
];

export { IMG_PROJECT };
