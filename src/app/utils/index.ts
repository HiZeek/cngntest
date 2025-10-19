export interface FAQ {
  value: string;
  question: string;
  answer: string | React.ReactNode;
}

export type FAQCategory =
  | "General"
  | "Reserves & Transparency"
  | "Using cNGN"
  | "Compliance"
  | "Developers"
  | "Business & Partnership";

export interface PlatformCardProps {
  name: string;
  logo?: string;
  logoText?: string;
  bgColor: string;
  textColor?: string;
  tags: string[];
  description: string;
  url: string;
}

export const useCases = [
  {
    id: "exchanges",
    tag: "Exchanges",
    title: "Instant Naira Liquidity",
    features: [
      "24/7 Liquidity for Local Users",
      "Native Naira Onramp/Offramp Without Banking Bottlenecks",
      "Zero Risk of Reversals or Chargebacks",
    ],
    bgColor: "bg-brand2-primary",
    textColor: "text-white",
    borderColor: "border-white",
  },
  {
    id: "remittance",
    tag: "Cross Border Remittance",
    title: "Borderless Naira Transfers",
    features: [
      "Instant and Low-Cost Transfers",
      "Stable Value Pegged to Naira",
      "Seamless On/Off Ramping",
    ],
    bgColor: "bg-neutral-secondary dark:bg-foundation-alternate",
    textColor: "text-neutral-tertiary-text dark:text-white",
    borderColor: "border-neutral-secondary-border dark:border-white",
  },
  {
    id: "asset-management",
    tag: "Asset Management",
    title: "Efficient Asset Flows",
    features: [
      "Efficient Liquidity Management",
      "Improved Transparency & Auditability",
      "Access to Onchain Yield Opportunities",
    ],
    bgColor: "bg-neutral-secondary dark:bg-foundation-alternate",
    textColor: "text-neutral-tertiary-text dark:text-white",
    borderColor: "border-neutral-secondary-border dark:border-white",
  },
  {
    id: "fx",
    tag: "Onramp/Offramp",
    title: "Fast, Low-Cost FX",
    features: [
      "Drastically Lower FX And Network Costs",
      "Real-Time Naira Settlement",
      "Seamless Compliance And Reporting",
    ],
    bgColor: "bg-neutral-secondary dark:bg-foundation-alternate",
    textColor: "text-neutral-tertiary-text dark:text-white",
    borderColor: "border-neutral-secondary-border dark:border-white",
  },
];

export const partners = [
  { name: "Busha", logo: "/assets/images/busha_logo.png", w: 120, h: 46.96 },
  { name: "Circle", logo: "/assets/images/circle_logo.png", w: 120, h: 37.63 },
  {
    name: "Convexity",
    logo: "/assets/images/convexity_logo.png",
    w: 120,
    h: 33,
  },
  {
    name: "Fincra",
    logo: "/assets/images/fincra_logo.png",
    w: 120,
    h: 37,
  },
  {
    name: "Interstellar",
    logo: "/assets/images/interstellar_logo.png",
    w: 120,
    h: 30.84,
  },
  {
    name: "Paycrest",
    logo: "/assets/images/paycrest_logo.png",
    w: 160,
    h: 24.89,
  },
  {
    name: "Sterling",
    logo: "/assets/images/sterling_logo.png",
    w: 200,
    h: 11.95,
  },
];

export const metrics = [
  {
    value: "N602.9M",
    label: "cNGN in circulation",
    date: "as of September 3, 2025",
  },
  {
    value: "N17.6B",
    label: "Total Traded Volume",
    date: "as of September 3, 2025",
  },
  {
    value: "N204.5M",
    label: "24hr Trading Volume",
    date: "as of September 3, 2025",
  },
  {
    value: "N602.9M",
    label: "Total Onchain Trnx Count",
    date: "as of September 3, 2025",
  },
];

export const benefits = [
  {
    icon: "/assets/icon/transparent.svg",
    iconDesc: "/assets/images/transparent_image.png",
    title: "Transparent Audits",
    description:
      "With the verifiable transaction data available on the open blockchain, our audit is seamless.",
    graphicPosition: "right",
  },
  {
    icon: "/assets/icon/assured.svg",
    title: "Assured Stability",
    description:
      "With cNGN's stable 1:1 peg, build on a reliable and trustworthy blockchain foundation.",
  },
  {
    icon: "/assets/icon/cost_effective.svg",
    title: "Cost Effectiveness",
    description:
      "The blockchain offers cheaper and no hidden fees to your bottom line.",
    graphicPosition: "left",
  },
  {
    icon: "/assets/icon/24hrs.svg",
    iconDesc: "/assets/images/24hrs_image.png",
    title: "24hrs instant settlement",
    description:
      "Open blockchain rails have a verifiable uptime of over 99.9% and instantaneous in settlement.",
    graphicPosition: "right",
  },
];

export const platforms = [
  {
    name: "Busha",
    logo: "/assets/icon/busha.svg",
    description:
      "Regulated digital asset exchange, also has API, widgets for businesses.",
    backgroundColor: "bg-foundation-black ",
    textColor: "text-white",
    logoColor: "text-green-400",
    ctaText: "Visit Website",
    ctaStyle: "text-white border-white ",
    logoFilter: "brightness(0) invert(1)",
  },
  {
    name: "Xend Finance",
    logo: "/assets/icon/xend.svg",
    description:
      "Real World Asset marketplace, money market, and Yield Saving exchange.",
    backgroundColor: "bg-[#f3f3f3]",
    textColor: "text-foundation-black",
    logoColor: "text-blue-600",
    ctaText: "Visit Website",
    ctaStyle:
      "text-foundation-black dark:text-neutral-secondary border-neutral-secondary-border",
    logoFilter: "none",
  },
  {
    name: "Blocktrader",
    logo: "/assets/icon/blockrader.svg",
    description: "Wallet as a Service Infrastructure for stablecoins.",
    backgroundColor: "bg-green-500",
    textColor: "text-white",
    logoColor: "text-black",
    ctaText: "Visit Website",
    ctaStyle: "text-white border-white ",
    logoFilter: "none",
  },
  {
    name: "cNGN",
    logo: "/assets/icon/cngn.svg",
    description: "Explore 30+ More Exchanges to Get cNGN Instantly",
    backgroundColor: "bg-brand-primary",
    textColor: "text-white",
    logoColor: "text-white",
    ctaText: "Explore",
    ctaStyle: "text-white border-white ",
    logoFilter: "brightness(0) invert(1)",
  },
];

export const footerLinks = {
  Company: [
    { label: "About Us", href: "/about-us" },
    { label: "Audit Report", href: "#" },
    { label: "Proof of Funds", href: "#" },
    { label: "Verification", href: "#" },
    { label: "Fees", href: "#" },
    { label: "Whitepaper", href: "#" },
  ],
  Resources: [
    { label: "Build", href: "/build" },
    { label: "SDK", href: "#" },
    { label: "API Documentation", href: "#" },
    { label: "Price Oracle", href: "#" },
    { label: "Brand Asset", href: "/brand-assets" },
  ],
  Legal: [
    { label: "AML Policy", href: "/aml-policy" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Condition", href: "/terms-and-condition" },
    { label: "Disclaimer", href: "/disclaimer" },
  ],
  Support: [
    { label: "Contact Us", href: "/contact-us" },
    { label: "FAQ", href: "/faq" },
    { label: "Blog", href: "/blog" },
    { label: "About Us", href: "/about-us" },
  ],
};

export const legalNotices = [
  "cNGN is issued by the regulated and private entity of WrappedCBDC Limited.",
  "cNGN is backed by the equivalent value of Nigerian Naira denominated assets held as reserves for the benefit of cNGN holders.",
  "WrappedCBDC Limited has Naira reserves maintained in approved commercial banks under strict regulatory oversight. This ensures that each token is fully collateralized and secure.",
  "cNGN publish regular, audited reserve reports, offering real-time visibility into the reserve holdings that support cNGN. This level of transparency helps build trust with users and regulators.",
  "cNGN is offered by WrappedCBDC Limited. WrappedCBDC is only a stablecoin provider. You are solely responsible for services you provide to users, including obtaining any necessary licenses or approvals and otherwise complying with applicable laws.",
  'Reference to any specific company, product, service, or website of any third party does not constitute an implied or express endorsement, recommendation, favoring or validation by WrappedCBDC Limited, or its affiliates ("WrappedCBDC Limited"). The content presented on this website is intended for informational purposes only, and should not be construed as legal, tax, investment, financial or other advice. Reliance upon this website or any content presented is at the sole discretion of the reader; WrappedCBDC Limited shall not be liable for any damage or loss relating to the use of or reliance upon any such content or information presented.',
];

export const faqs: FAQ[] = [
  {
    value: "item-1",
    question: "What is cNGN ?",
    answer:
      "cNGN is a Nigerian Naira-pegged stablecoin built on blockchain technology. It's designed to provide a reliable and secure settlement rail with universal access, opening doors to financial inclusion for billions across continents. Each cNGN token is backed 1:1 by Nigerian Naira reserves, ensuring stable value and trustworthy transactions.",
  },
  {
    value: "item-2",
    question: "How does cNGN work?",
    answer:
      "cNGN operates on blockchain networks, allowing for instant, transparent, and cost-effective transfers. Users can mint cNGN by depositing Nigerian Naira through authorized partners, and redeem cNGN back to Naira when needed. All transactions are recorded on the blockchain for complete transparency and auditability.",
  },
  {
    value: "item-3",
    question: "Who can use cNGN?",
    answer:
      "cNGN is designed for individuals, businesses, financial institutions, and developers across Africa and globally. Whether you're making cross-border payments, building fintech applications, or seeking efficient digital asset management, cNGN provides the infrastructure for seamless Naira-based transactions.",
  },
  {
    value: "item-4",
    question: "Is cNGN regulated?",
    answer:
      "Yes, cNGN operates under the SEC Nigeria Provisional License, ensuring compliance with regulatory requirements. Our reserves are audited and published monthly, and we maintain full transparency in our operations to meet regulatory standards and build trust with users.",
  },
  {
    value: "item-5",
    question: "How is cNGN different from other stablecoins?",
    answer:
      "cNGN is specifically designed for the Nigerian market and African ecosystem, pegged directly to the Nigerian Naira. Unlike global stablecoins, cNGN addresses local market needs, provides native currency stability, and offers seamless integration with Nigerian financial infrastructure while maintaining full regulatory compliance.",
  },
];

export const faqsByCategory: Record<FAQCategory, FAQ[]> = {
  General: [
    {
      value: "general-1",
      question: "What is cNGN ?",
      answer:
        "cNGN is a Nigerian Naira-pegged stablecoin built on blockchain technology. It's designed to provide a reliable and secure settlement rail with universal access, opening doors to financial inclusion for billions across continents.",
    },
    {
      value: "general-2",
      question: "How does cNGN work?",
      answer:
        "cNGN operates on blockchain networks, allowing for instant, transparent, and cost-effective transfers. Users can mint cNGN by depositing Nigerian Naira through authorized partners.",
    },
    {
      value: "general-3",
      question: "Who can use cNGN?",
      answer:
        "cNGN is designed for individuals, businesses, financial institutions, and developers across Africa and globally.",
    },
    {
      value: "general-4",
      question: "Is cNGN regulated?",
      answer:
        "Yes, cNGN operates under the SEC Nigeria Provisional License, ensuring compliance with regulatory requirements.",
    },
    {
      value: "general-5",
      question: "How is cNGN different from other stablecoins?",
      answer:
        "cNGN is specifically designed for the Nigerian market and African ecosystem, pegged directly to the Nigerian Naira.",
    },
  ],
  "Reserves & Transparency": [
    {
      value: "reserves-1",
      question: "What is cNGN ?",
      answer:
        "cNGN maintains full reserves backing all issued tokens on a 1:1 basis with Nigerian Naira held in regulated financial institutions.",
    },
    {
      value: "reserves-2",
      question: "How does cNGN work?",
      answer:
        "Our reserve holdings are audited regularly by independent third-party auditors to ensure transparency and accountability.",
    },
    {
      value: "reserves-3",
      question: "Who can use cNGN?",
      answer:
        "Monthly attestation reports are published to provide complete transparency about our reserve holdings.",
    },
    {
      value: "reserves-4",
      question: "Is cNGN regulated?",
      answer:
        "All reserve assets are held in secure, regulated financial institutions with appropriate safeguards.",
    },
    {
      value: "reserves-5",
      question: "How is cNGN different from other stablecoins?",
      answer:
        "We maintain strict compliance with reserve requirements to ensure every cNGN is fully backed at all times.",
    },
  ],
  "Using cNGN": [
    {
      value: "using-1",
      question: "What is cNGN ?",
      answer:
        "You can acquire cNGN through authorized exchanges, partners, or by minting directly through our platform.",
    },
    {
      value: "using-2",
      question: "How does cNGN work?",
      answer:
        "cNGN can be stored in any compatible wallet that supports the blockchain networks we operate on.",
    },
    {
      value: "using-3",
      question: "Who can use cNGN?",
      answer:
        "Transfer cNGN instantly to anyone with a compatible wallet address on supported blockchain networks.",
    },
    {
      value: "using-4",
      question: "Is cNGN regulated?",
      answer:
        "Transaction fees are minimal, with a 0.001% minimum fee and ₦10,000 maximum cap.",
    },
    {
      value: "using-5",
      question: "How is cNGN different from other stablecoins?",
      answer:
        "Redeem your cNGN back to Nigerian Naira through our authorized partners and exchanges.",
    },
  ],
  Compliance: [
    {
      value: "compliance-1",
      question: "What is cNGN ?",
      answer:
        "cNGN operates under SEC Nigeria Provisional License and adheres to all applicable regulations.",
    },
    {
      value: "compliance-2",
      question: "How does cNGN work?",
      answer:
        "We implement robust KYC (Know Your Customer) and AML (Anti-Money Laundering) procedures for all users.",
    },
    {
      value: "compliance-3",
      question: "Who can use cNGN?",
      answer:
        "Users must complete verification including identity documentation and proof of address.",
    },
    {
      value: "compliance-4",
      question: "Is cNGN regulated?",
      answer:
        "We maintain comprehensive compliance programs and regularly update our policies to meet regulatory standards.",
    },
    {
      value: "compliance-5",
      question: "How is cNGN different from other stablecoins?",
      answer:
        "All transactions are monitored for compliance with applicable laws and regulations.",
    },
  ],
  Developers: [
    {
      value: "dev-1",
      question: "What is cNGN ?",
      answer:
        "We provide comprehensive SDKs for JavaScript, Python, Java, PHP, and other popular languages.",
    },
    {
      value: "dev-2",
      question: "How does cNGN work?",
      answer:
        "Access our RESTful APIs for seamless integration with your applications.",
    },
    {
      value: "dev-3",
      question: "Who can use cNGN?",
      answer:
        "Test your integration in our sandbox environment before going live.",
    },
    {
      value: "dev-4",
      question: "Is cNGN regulated?",
      answer:
        "Complete documentation, code samples, and use cases are available in our developer portal.",
    },
    {
      value: "dev-5",
      question: "How is cNGN different from other stablecoins?",
      answer:
        "Join our developer community for support, updates, and collaboration opportunities.",
    },
  ],
  "Business & Partnership": [
    {
      value: "business-1",
      question: "What is cNGN ?",
      answer:
        "We offer partnership opportunities for exchanges, payment processors, and financial institutions.",
    },
    {
      value: "business-2",
      question: "How does cNGN work?",
      answer:
        "Enterprise solutions include dedicated support, custom integration, and volume discounts.",
    },
    {
      value: "business-3",
      question: "Who can use cNGN?",
      answer:
        "White-label solutions are available for businesses wanting to offer cNGN services.",
    },
    {
      value: "business-4",
      question: "Is cNGN regulated?",
      answer:
        "Contact our partnerships team to discuss custom solutions for your business needs.",
    },
    {
      value: "business-5",
      question: "How is cNGN different from other stablecoins?",
      answer:
        "We provide comprehensive onboarding and ongoing support for all business partners.",
    },
  ],
};

export const blockchains = [
  {
    name: "Assetchain",
    icon: "/assets/icon/assetchain.svg",
    color: "bg-blue-500",
  },
  {
    name: "Ethereum Blockchain",
    icon: "/assets/icon/ethereum.svg",
    color: "bg-gray-600",
  },
  {
    name: "Polygon Blockchain",
    icon: "/assets/icon/polygon.svg",
    color: "bg-purple-600",
  },
  {
    name: "Base Blockchain",
    icon: "/assets/icon/base.svg",
    color: "bg-blue-400",
  },
  {
    name: "Binance Blockchain",
    icon: "/assets/icon/binance.svg",
    color: "bg-yellow-500",
  },
  {
    name: "Bantu Blockchain",
    icon: "/assets/icon/bantu.svg",
    color: "bg-orange-500",
  },
  {
    name: "Tron Blockchain",
    icon: "/assets/icon/tron.svg",
    color: "bg-red-600",
  },
];

type Audit = {
  company: string;
  date: string;
  icon: string;
};

export type Year = "2025" | "2024" | "2023";

export const auditData: Record<Year, Audit[]> = {
  "2025": [
    {
      company: "Certik Audit",
      date: "December 2024",
      icon: "/assets/icon/certik.svg",
    },
    {
      company: "FailSafe Audit",
      date: "May 2025",
      icon: "/assets/icon/failsafe.svg",
    },
    {
      company: "Certik Audit",
      date: "December 2024",
      icon: "/assets/icon/certik.svg",
    },
    {
      company: "FailSafe Audit",
      date: "May 2025",
      icon: "/assets/icon/failsafe.svg",
    },
    {
      company: "Certik Audit",
      date: "December 2024",
      icon: "/assets/icon/certik.svg",
    },
    {
      company: "FailSafe Audit",
      date: "May 2025",
      icon: "/assets/icon/failsafe.svg",
    },
  ],
  "2024": [
    {
      company: "Certik Audit",
      date: "December 2023",
      icon: "/assets/icon/certik.svg",
    },
    {
      company: "FailSafe Audit",
      date: "May 2023",
      icon: "/assets/icon/failsafe.svg",
    },
  ],
  "2023": [
    {
      company: "Certik Audit",
      date: "December 2022",
      icon: "/assets/icon/certik.svg",
    },
    {
      company: "FailSafe Audit",
      date: "May 2022",
      icon: "/assets/icon/failsafe.svg",
    },
  ],
};

export const blogPosts = [
  {
    id: 1,
    category: "Research",
    categoryColor: "text-brand2-primary",
    date: "March 14, 2025",
    title: "Quick Guide to Adding cNGN to Your Wallet",
    excerpt:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    author: "cNGN team",
    featured: true,
  },
  {
    id: 2,
    category: "Research",
    categoryColor: "text-brand2-primary",
    date: "March 14, 2025",
    title: "Quick Guide to Adding cNGN to Your Wallet",
    excerpt:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has",
    author: "cNGN team",
    featured: false,
  },
  {
    id: 3,
    category: "Blog",
    categoryColor: "text-semantic-success-primary",
    date: "March 14, 2025",
    title: "Quick Guide to Adding cNGN to Your Wallet",
    excerpt:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has",
    author: "cNGN team",
    featured: false,
  },
];

export const allBlogPosts = [
  {
    id: 1,
    image: "/assets/images/blog2.png",
    category: "Resource",
    categoryColor: "text-brand2-primary",
    date: "March 14, 2025",
    title: "Quick Guide to Adding cNGN to Your Wallet",
    excerpt:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    author: "cNGN team",
  },
  {
    id: 2,
    image: "/assets/images/blog1.png",
    category: "Resource",
    categoryColor: "text-brand-primary",
    date: "March 14, 2025",
    title: "Quick Guide to Adding cNGN to Your Wallet",
    excerpt:
      "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.",
    author: "cNGN team",
  },
];

export const logos = [
  {
    id: 1,
    name: "cNGN Logo - Dark with Text",
    bgColor: "bg-white",
    image: "/assets/icon/cngn.svg",
  },
  {
    id: 2,
    name: "cNGN Logo - Purple with Text",
    bgColor: "bg-white",
    image: "/assets/icon/cngn.svg",
  },
  {
    id: 3,
    name: "cNGN Logo - White with Text",
    bgColor: "bg-neutral-disabled",
    image: "/assets/icon/cngn.svg",
  },
  {
    id: 4,
    name: "cNGN Icon - Dark",
    bgColor: "bg-white",
    image: "/assets/icon/cngn.svg",
  },
  {
    id: 5,
    name: "cNGN Icon - Purple",
    bgColor: "bg-white",
    image: "/assets/icon/cngn.svg",
  },
  {
    id: 6,
    name: "cNGN Icon - White",
    bgColor: "bg-neutral-disabled",
    image: "/assets/icon/cngn.svg",
  },
];

export const colors = [
  {
    id: 1,
    name: "Lavender Indigo",
    rgb: "RGB (136,89,235)",
    hex: "#8859EB",
    bgColor: "bg-brand-primary",
  },
  {
    id: 2,
    name: "Antique Brass",
    rgb: "RGB (202,153,117)",
    hex: "#CA9975",
    bgColor: "bg-brand2-primary",
  },
  {
    id: 3,
    name: "Emerald",
    rgb: "RGB (71,211,129)",
    hex: "#47D381",
    bgColor: "bg-semantic-success-primary",
  },
];

export const tokenMapping = [
  {
    id: 1,
    name: "cNGN X Assetchain",
    image: "/assets/images/cngn_assetchain.png",
  },
  {
    id: 2,
    name: "cNGN X Bantu",
    image: "/assets/images/cngn_bantu.png",
  },
  {
    id: 3,
    name: "cNGN X BSC",
    image: "/assets/images/cngn_bsc.png",
  },
  {
    id: 4,
    name: "cNGN X Ethereum",
    image: "/assets/images/cngn_ethereum.png",
  },
  {
    id: 5,
    name: "cNGN X Base",
    image: "/assets/images/cngn_base.png",
  },
  {
    id: 6,
    name: "cNGN X Polygon",
    image: "/assets/images/cngn_polygon.png",
  },
];

export const platformsTwo = [
  {
    id: 1,
    name: "Blockradar.co",
    logo: "/assets/images/blockrader.png",
    bgColor: "bg-green-500",
    tags: ["Infrastructure"],
    description: "Wallet as a Service Infrastructure for stablecoins.",
    url: "https://blockradar.co",
  },
  {
    id: 2,
    name: "Quidax.io",
    logo: "/assets/images/quidax.png",
    bgColor: "bg-blue-600",
    tags: ["Platform"],
    description:
      "Regulated crypto exchange, with API for business and startups.",
    url: "https://quidax.io",
  },
  {
    id: 3,
    name: "Busha.io",
    logo: "/assets/images/busha.png",
    bgColor: "bg-gray-900",
    tags: ["Platform"],
    description:
      "Regulated digital asset exchange, also has API, widgets for businesses",
    url: "https://busha.io",
  },
  {
    id: 4,
    name: "Xend.finance",
    logo: "/assets/images/xend.png",
    bgColor: "bg-gray-200",
    textColor: "text-blue-600",
    tags: ["Platform"],
    description:
      "Real-World Asset marketplace, money market and Yield Saving exchange",
    url: "https://xend.finance",
  },
  {
    id: 5,
    name: "Roqqu.com",
    logo: "/assets/images/roqqu.png",
    bgColor: "bg-gradient-to-br from-purple-600 to-purple-800",
    tags: ["Platform"],
    description:
      "Cryptocurrency exchange with concierge service, has API for business and startups",
    url: "https://roqqu.com",
  },
  {
    id: 6,
    name: "Useazza.com",
    logoText: "USEAZZA",
    bgColor: "bg-blue-700",
    tags: ["Platform"],
    description:
      "WhatsApp-based, AI-powered crypto wallet and decentralized on/off-ramp",
    url: "https://useazza.com",
  },
  {
    id: 7,
    name: "Paycrest.io",
    logo: "/assets/images/paycrest.png",
    bgColor: "bg-gray-900",
    tags: ["Platform"],
    description:
      "Decentralized payment routing protocol for on/off-ramp of fiat and stablecoins",
    url: "https://paycrest.io",
  },
  {
    id: 8,
    name: "Azawire.io",
    logo: "/assets/images/azawire.png",
    bgColor: "bg-gray-900",
    tags: ["Platform"],
    description:
      "Offers services such as stablecoin payment cards, virtual account & crypto exchange",
    url: "https://azawire.io",
  },
  {
    id: 9,
    name: "No Blocks",
    logoText: "NB",
    bgColor: "bg-indigo-600",
    tags: ["Liquidity"],
    description:
      "Decentralized liquidity aggregation protocol for seamless token swaps",
    url: "https://liquidityhub.io",
  },
  {
    id: 10,
    name: "Bantu Pay",
    logoText: "BP",
    bgColor: "bg-emerald-600",
    tags: ["Infrastructure"],
    description:
      "Cross-chain bridge infrastructure enabling seamless asset transfers",
    url: "https://chainconnect.io",
  },
  {
    id: 11,
    name: "Ultra",
    logoText: "U",
    bgColor: "bg-cyan-600",
    tags: ["Liquidity"],
    description: "Automated market maker with concentrated liquidity pools",
    url: "https://swiftpool.io",
  },
  {
    id: 12,
    name: "Pancake Swap",
    logoText: "PS",
    bgColor: "bg-rose-600",
    tags: ["Infrastructure"],
    description: "Managed blockchain node infrastructure as a service",
    url: "https://nodemaster.io",
  },
];

export const benefitsTwo = [
  {
    id: 1,
    title: "Real-Time Naira Access",
    description:
      "Enable Instant NGN<>cNGN Deposits And Withdrawals, Giving Users Faster Access To Funds Without Relying On Slow Banking Rails.",
  },
  {
    id: 2,
    title: "Minimized FX Exposure",
    description:
      "Reduce Volatility Risk And Delays In Foreign Exchange Conversion By Operating With A 1:1 Naira-Pegged Stable Asset.",
  },
  {
    id: 3,
    title: "Boost Liquidity with Stability",
    description:
      "Enhance Platform Liquidity Using CNGN — A Fully Transparent And Reserve-Backed Digital Naira.",
  },
  {
    id: 4,
    title: "No Chargebacks. No Bottlenecks.",
    description:
      "Prevent Payment Reversals And Eliminate Delays Caused By Traditional Financial Systems.",
  },
  {
    id: 5,
    title: "Unlock Local Trading Potential",
    description:
      "Tap Into The Growing Demand For Naira Pairs And Empower Users With Seamless, Stable Local Market Access.",
  },
];

export const benefitsThree = [
  {
    id: 1,
    title: "Launch With Stability",
    description:
      "Offer a Naira-backed stablecoin that unlocks onchain features, real-time payments, and seamless local settlement.",
  },
  {
    id: 2,
    title: "Improve Liquidity Access",
    description:
      "Give users instant access to cNGN across chains — reducing banking reliance and increasing transactional reach.",
  },
  {
    id: 3,
    title: "Boost Liquidity with Stability",
    description:
      "From savings apps, Remittance, to crypto wallets, cNGN provides a reliable currency rail for African fintech innovation.",
  },
];

export const slides = [
  {
    id: 1,
    title: "Join the Future of African Finance",
    description:
      "Be part of the trusted network driving digital currency adoption and financial innovation across the continent.",
  },
  {
    id: 2,
    title: "Native Liquidity Integration",
    description:
      "Seamlessly integrate cNGN into your exchange infrastructure to support fast, stable NGN flows and onchain operations.",
  },
  {
    id: 3,
    title: "Co-Marketing & Incentives",
    description:
      "Unlock growth opportunities through ecosystem campaigns, user education, and liquidity rewards.",
  },
];

export const codeExamples = {
  SDK: `{
"status": 200,
"message": "Transaction fetched successfully",
"data": {
  "action": "mint",
  "receivableAddress":
    "0xb6845997Ba9FBD3BB3e45ed5972479c0f7711fe5",
  "transactionId": "c46a5f10-de39-4afb-b539-
    ed5b134a0fcd",
  "reference": "SDK-456198239930",
  "status": "confirmed"
}
}`,
  BRIDGE: `{
"status": 200,
"message": "Bridge transfer initialized
  successfully",
"data": {
  "sourceChain": "Ethereum",
  "destinationChain": "BNB Chain",
  "receivableAddress":
    "0xb6845997Ba9FBD3BB3e45ed5972479c0f7711fe5",
  "transactionId": "c46a5f10-de39-4afb-b539-
    ed5b134a0fcd",
  "reference": "BRG-456198239930",
  "estimatedArrival": "2-5 minutes"
}
}`,
  SWAP: `{
"status": 200,
"message": "Swap successfully",
"data": {
  "fromToken": "cNGN",
  "toToken": "USDC",
  "amountSwapped": "1000",
  "receivableAddress":
    "0xb6845997Ba9FBD3BB3e45ed5972479c0f7711fe5",
  "transactionId": "c46a5f10-de39-4afb-b539-
    ed5b134a0fcd",
  "reference": "SWP-456198239930"
}
}`,
};

export const companies = [
  {
    id: 1,
    name: "Convexity",
    logo: "/assets/images/convexity.png",
    bg: "bg-white/30",
    description:
      "Convexity Technologies is a Nigerian company that provides turnkey blockchain solutions and consultancy services for enterprises and government bodies. It was founded in 2020 and has its headquarters in Abuja. Convexity has developed various blockchain-based applications for different sectors, such as humanitarian aid, financial inclusion, and digital currency. It has also received funding from UNICEF and partnered with the Red Cross and the Central Bank of Nigeria. Convexity also offers blockchain training and education for business owners and executives. Convexity aims to be the leading blockchain hub in Africa and beyond.",
    website: "#",
    linkedin: "#",
    twitter: "#",
  },
  {
    id: 2,
    name: "Interstellar",
    logo: "/assets/images/interstellar.png",
    bg: "bg-white/20",
    description:
      "Interstellar Technologies is a technology company that powers critical blockchain infrastructure for digital payments and financial institutions in Africa. It was founded in 2020 and has its headquarters in Lagos, Nigeria. Interstellar has developed various blockchain-based applications for different critical sectors.",
    website: "#",
    linkedin: "#",
    twitter: "#",
  },
  {
    id: 3,
    name: "ALPHAGEEK",
    logo: "/assets/images/alphageeks.png",
    bg: "bg-white/10",
    description:
      "Alpha-Geek Technologies Nigeria Limited is an IT company with expertise in cybersecurity, web3, and project management. Alpha-Geek is led by Oluwaseun Dania, CEO of Tradefada Exchange. Alpha-Geek's invested in Finna Protocol, Flincap, Rocket Global, Patricia Technologies, Strata.ly etc. Alpha-Geek has committed to act as liquidity providers for cNGN etc.",
    website: "#",
    linkedin: "#",
    twitter: "#",
  },
];
