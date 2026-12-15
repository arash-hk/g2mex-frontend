/**
 * Case studies (COPY.md › Work). Text comes from the team's own case studies on g2mex.com, lightly edited
 * (sentence case, no durations, no placeholder Location / Industry / Launch, no unverified results or testimonials).
 * Client names are not used. TODO before launch: confirm each client is fine with their product appearing on screens.
 * Generated from the old pages; edit here.
 */

export type WorkImage = { src: string; w: number; h: number; alt: string };
export type Challenge = { title: string; sub: string; heading: string; body: string; friction: string; tags: readonly string[] };
export type Project = {
  slug: string;
  name: string;
  headline: string;
  line: string;
  services: readonly string[];
  overview: readonly string[];
  cover: WorkImage;
  hero: WorkImage;
  gallery: readonly WorkImage[];
  scope: readonly { name: string; items: readonly string[] }[];
  challenges: readonly Challenge[];
};

export const projects: readonly Project[] = [
  {
    "slug": "gold-backed-finance",
    "name": "Gold-Backed Finance Platform",
    "headline": "Making digital gold legible.",
    "line": "A gold-backed finance platform combining borrowing, AI arbitrage, and a connected portfolio dashboard.",
    "services": [
      "Product Design",
      "Branding",
      "Development"
    ],
    "overview": [
      "This project presents gold-backed borrowing, AI arbitrage, and planned perpetual trading in one ecosystem, helping users see where their gold sits, what they can act on, and when principal becomes available.",
      "The selected designs combine a public landing page with a connected-wallet dashboard, package catalog, investment history, and principal-return details."
    ],
    "cover": {
      "src": "/work/gold-backed-finance/gallery-1.webp",
      "w": 1395,
      "h": 755,
      "alt": "Gold package screens on two phones"
    },
    "hero": {
      "src": "/work/gold-backed-finance/overview.webp",
      "w": 2000,
      "h": 809,
      "alt": "Gold portfolio dashboard on a laptop"
    },
    "gallery": [
      {
        "src": "/work/gold-backed-finance/approach.webp",
        "w": 2000,
        "h": 596,
        "alt": "Gold withdrawal form on a phone"
      },
      {
        "src": "/work/gold-backed-finance/gallery-3.webp",
        "w": 1395,
        "h": 1540,
        "alt": "Gold perpetual trading chart on a monitor"
      },
      {
        "src": "/work/gold-backed-finance/delivery-1.webp",
        "w": 894,
        "h": 800,
        "alt": "Brand sign on a concrete building"
      },
      {
        "src": "/work/gold-backed-finance/cta.webp",
        "w": 1395,
        "h": 824,
        "alt": "Gold perpetual trading screen on a desktop monitor"
      }
    ],
    "scope": [
      {
        "name": "Research",
        "items": [
          "Test comprehension of Active Pool, GGold, profit, and principal repayment.",
          "Investigate how users compare packages and interpret release eligibility.",
          "Audit financial claims, terminology, and transaction-recovery needs."
        ]
      },
      {
        "name": "Strategy",
        "items": [
          "Organize discovery, package selection, monitoring, and return details into one information architecture.",
          "Define financial-unit conventions and a release-state and action matrix.",
          "Prioritize dashboard summaries and keep detailed records for drill-down views."
        ]
      },
      {
        "name": "Design",
        "items": [
          "Align landing, dashboard, package cards, and detail views through reusable patterns.",
          "Specify loading, empty, wallet-rejection, and transaction-failure states.",
          "Validate package comparison and withdrawal decisions before handoff."
        ]
      }
    ],
    "challenges": [
      {
        "title": "Product availability",
        "sub": "Lending, arbitrage and a coming-soon trading offer",
        "heading": "Proposition, products, onboarding, then FAQs",
        "body": "The landing page leads with the proposition, then trust content, product explanations, onboarding steps, and FAQs. The app shifts emphasis to balances, actions, and financial records instead of teaching the whole model inside the daily dashboard.",
        "friction": "The landing page had to explain three offers without presenting them as equally available.",
        "tags": [
          "Clear proposition",
          "Product explainers",
          "Onboarding steps"
        ]
      },
      {
        "title": "Financial density",
        "sub": "Balances, earnings, pools and principal on one surface",
        "heading": "Named balances with actions beside each asset",
        "body": "Overview cards surface named balances, and the Assets panel places Withdraw, Swap, Transfer, and package actions beside the related asset categories. Pool composition and principal-return summaries add a broader view without replacing the records.",
        "friction": "Gold weight, dollar equivalents, percentages, and timestamps compete for attention and need consistent labels.",
        "tags": [
          "Named balances",
          "Asset actions",
          "Pool summary"
        ]
      },
      {
        "title": "Release decisions",
        "sub": "Renew, withdraw, wait, or inspect a completed record",
        "heading": "Filtered journeys and package-level detail",
        "body": "Investment Journey filters separate All, Normal, and Campaign records, and Principal Return Details repeats package-level progress beneath an overview, so each release decision can be explored from overview to detail.",
        "friction": "Release records carry different decisions, and normal investments and campaigns share one timeline.",
        "tags": [
          "Journey filters",
          "Release actions",
          "Package detail"
        ]
      }
    ]
  },
  {
    "slug": "collaborative-legal-workspace",
    "name": "Collaborative Legal Workspace",
    "headline": "From legal text to collective decisions.",
    "line": "A collaborative legal workspace for structured text, amendment proposals, and community decisions.",
    "services": [
      "Product Design",
      "Branding",
      "Animation",
      "Development"
    ],
    "overview": [
      "This project brings structured legal text, amendment proposals, and community participation into one workspace, so readers can move from a paragraph to its discussion and proposed changes.",
      "Readers can move from a document's chapters and paragraphs into focused discussions and proposed changes."
    ],
    "cover": {
      "src": "/work/collaborative-legal-workspace/overview.webp",
      "w": 2000,
      "h": 809,
      "alt": "Legal workspace landing page on a desktop monitor"
    },
    "hero": {
      "src": "/work/collaborative-legal-workspace/overview.webp",
      "w": 2000,
      "h": 809,
      "alt": "Legal workspace landing page on a desktop monitor"
    },
    "gallery": [
      {
        "src": "/work/collaborative-legal-workspace/approach.webp",
        "w": 2000,
        "h": 596,
        "alt": "Legal workspace landing page on a phone"
      },
      {
        "src": "/work/collaborative-legal-workspace/gallery-3.webp",
        "w": 1395,
        "h": 1540,
        "alt": "Legal workspace source view with document outline"
      },
      {
        "src": "/work/collaborative-legal-workspace/gallery-2.webp",
        "w": 1395,
        "h": 755,
        "alt": "Legal workspace landing page on a phone in hand"
      },
      {
        "src": "/work/collaborative-legal-workspace/gallery-1.webp",
        "w": 1395,
        "h": 755,
        "alt": "Legal workspace app icon on a phone home screen"
      },
      {
        "src": "/work/collaborative-legal-workspace/cta.webp",
        "w": 1395,
        "h": 840,
        "alt": "Legal workspace business card on a stone block"
      }
    ],
    "scope": [
      {
        "name": "Research",
        "items": [
          "Map the needs of readers, amendment contributors, and custodians.",
          "Identify friction when tracing proposals back to their source paragraphs.",
          "Test comprehension of process stages, expertise labels, and contributor rankings."
        ]
      },
      {
        "name": "Strategy",
        "items": [
          "Define the relationship between documents, paragraphs, amendments, and proposals.",
          "Establish stage-specific tasks, permissions, and decision criteria.",
          "Prioritize source context and proposal comparison over secondary activity."
        ]
      },
      {
        "name": "Design",
        "items": [
          "Develop consistent navigation, document views, and proposal-card patterns.",
          "Design amendment management, contributor profiles, and ranking surfaces.",
          "Validate dense layouts, status visibility, and recovery states before handoff."
        ]
      }
    ],
    "challenges": [
      {
        "title": "Sustained reading",
        "sub": "Legal text competing with discussions and proposals",
        "heading": "Document outline and stable sidebar destinations",
        "body": "The design separates reading, contribution, and process management instead of placing every task in one workspace. A persistent sidebar provides stable destinations, while the source view uses a document outline to anchor detailed reading.",
        "friction": "Long legal documents need focused reading, while discussions and proposals compete for attention across nested chapters.",
        "tags": [
          "Document outline",
          "Stable sidebar",
          "Focused reading"
        ]
      },
      {
        "title": "Amendment context",
        "sub": "Source, proposal, feedback and decision in one view",
        "heading": "Original wording above every discussion",
        "body": "Paragraph-level amendment views keep an excerpt of the source above the discussion, so the original wording stays available while contributors evaluate changes. Repeated proposal cards give authorship, text, status, and feedback fixed places.",
        "friction": "Amendment details combine source context, proposal content, feedback, and decision information on one long page.",
        "tags": [
          "Source excerpts",
          "Proposal cards",
          "Inline feedback"
        ]
      },
      {
        "title": "Process and standing",
        "sub": "Stages, tasks and rankings without overload",
        "heading": "Stage progression and personal tasks ahead of proposals",
        "body": "The management view puts process progression and personal tasks ahead of the broader proposal collection. Profiles group expertise and participation records, giving contributors a separate place to understand their standing.",
        "friction": "The management view adds stages, personal tasks, proposals, and comments; rankings must not imply that popularity means correctness.",
        "tags": [
          "Stage timeline",
          "Personal tasks",
          "Expertise badges"
        ]
      }
    ]
  },
  {
    "slug": "ai-trading-companion",
    "name": "AI Trading Companion",
    "headline": "Trade with clarity.",
    "line": "An AI-powered trading companion with community insights and reward experiences.",
    "services": [
      "Product Design",
      "Branding",
      "Development"
    ],
    "overview": [
      "This project helps traders make data-informed decisions rather than react to fear, greed, and market noise, pairing AI-powered signals with a connected account, community, and rewards experience.",
      "The product presents AI-powered trading signals alongside a connected experience for account information, referrals, rankings, and promotional rewards."
    ],
    "cover": {
      "src": "/work/ai-trading-companion/approach.webp",
      "w": 1376,
      "h": 768,
      "alt": "A phone in hand showing the trading companion's landing screen"
    },
    "hero": {
      "src": "/work/ai-trading-companion/approach.webp",
      "w": 1376,
      "h": 768,
      "alt": "A phone in hand showing the trading companion's landing screen"
    },
    "gallery": [
      {
        "src": "/work/ai-trading-companion/gallery-3.webp",
        "w": 1395,
        "h": 1540,
        "alt": "Trading overview chart and referral card"
      },
      {
        "src": "/work/ai-trading-companion/delivery-3.webp",
        "w": 920,
        "h": 800,
        "alt": "Trading overview card and mobile menu"
      },
      {
        "src": "/work/ai-trading-companion/cta.webp",
        "w": 1395,
        "h": 840,
        "alt": "Trading campaign page on a desktop monitor"
      }
    ],
    "scope": [
      {
        "name": "Research",
        "items": [
          "Explore traders' needs around emotional decision-making, trust, and information overload.",
          "Map account, referral, ranking, and reward-participation journeys.",
          "Audit financial terminology, mobile navigation, and information-density requirements."
        ]
      },
      {
        "name": "Strategy",
        "items": [
          "Organize the experience into four destinations: account overview, community, rankings, and campaigns.",
          "Prioritize summary metrics, referral access, and campaign eligibility information.",
          "Define shared navigation, reusable content patterns, and responsive behavior."
        ]
      },
      {
        "name": "Design",
        "items": [
          "Develop the desktop and mobile marketing experience with clear entry points.",
          "Build reusable navigation, cards, charts, ranking rows, and campaign modules.",
          "Refine hierarchy, content consistency, accessibility, and interaction states before handoff."
        ]
      }
    ],
    "challenges": [
      {
        "title": "Brand vs. product focus",
        "sub": "A trading promise vs. a community-centred product",
        "heading": "Promise, benefits, product preview, then FAQ",
        "body": "The marketing experience introduces the promise, explains benefits, previews product areas, and follows with roadmap and FAQ content, so AI capabilities are explained step by step instead of all at once.",
        "friction": "The landing page had to explain AI capabilities without overwhelming newcomers or implying guaranteed financial outcomes.",
        "tags": [
          "Value promise",
          "Product preview",
          "Roadmap and FAQ"
        ]
      },
      {
        "title": "Information density",
        "sub": "Profile, income, referral and ranking data in one account",
        "heading": "Persistent navigation and two-level rankings",
        "body": "A persistent sidebar provides a stable orientation point, and summary cards separate high-level information from profile details. Rankings pair a top-three podium with a structured table for quick recognition and deeper comparison.",
        "friction": "Each account area needed its own hierarchy, while the leaderboard balanced an expressive podium with a denser table.",
        "tags": [
          "Persistent sidebar",
          "Summary cards",
          "Podium and table"
        ]
      },
      {
        "title": "Content accuracy",
        "sub": "Campaign rules, mixed units and placeholder content",
        "heading": "Reward, requirement, progress and action in one sequence",
        "body": "Campaign cards repeat a predictable sequence of reward, requirement, explanation, progress, and action, so each task is easy to scan. Reused navigation, key-value groups, tabs, and countdowns give the product a foundation for consistent expansion.",
        "friction": "Identical campaign timestamps, mixed token and currency units, and placeholder metrics made content validation a pre-launch task.",
        "tags": [
          "Campaign cards",
          "Key-value groups",
          "Countdowns"
        ]
      }
    ]
  },
  {
    "slug": "website-trust-platform",
    "name": "Website Trust Platform",
    "headline": "Clarity before you click.",
    "line": "A responsive website-trust platform combining AI-assisted analysis, domain intelligence, and community reviews.",
    "services": [
      "Product Design",
      "Branding",
      "Animation",
      "Development"
    ],
    "overview": [
      "This project helps people assess unfamiliar websites before sharing personal information or making a purchase, bringing a trust score, supporting evidence, and community reviews into one view.",
      "Users enter a domain to get a trust score, supporting signals, an AI-generated explanation, and technical website information."
    ],
    "cover": {
      "src": "/work/website-trust-platform/overview.webp",
      "w": 1376,
      "h": 768,
      "alt": "Website trust app on a phone held in a hand"
    },
    "hero": {
      "src": "/work/website-trust-platform/overview.webp",
      "w": 1376,
      "h": 768,
      "alt": "Website trust app on a phone held in a hand"
    },
    "gallery": [
      {
        "src": "/work/website-trust-platform/approach.webp",
        "w": 2820,
        "h": 840,
        "alt": "Smart Scanning Powered by AI banner"
      },
      {
        "src": "/work/website-trust-platform/gallery-2.webp",
        "w": 1395,
        "h": 755,
        "alt": "AI explanation of a trust score"
      },
      {
        "src": "/work/website-trust-platform/cta.webp",
        "w": 1395,
        "h": 840,
        "alt": "Website trust rating indicators"
      },
      {
        "src": "/work/website-trust-platform/delivery-2.webp",
        "w": 920,
        "h": 800,
        "alt": "AI assistant robot mascot"
      },
      {
        "src": "/work/website-trust-platform/gallery-1.webp",
        "w": 1395,
        "h": 755,
        "alt": "Shield and phone security illustration"
      }
    ],
    "scope": [
      {
        "name": "Research",
        "items": [
          "Investigate how users judge unfamiliar websites and which signals they trust.",
          "Audit competing trust-checking tools for clarity, transparency, and mobile usability.",
          "Test comprehension of scores, technical terminology, and conflicting evidence."
        ]
      },
      {
        "name": "Strategy",
        "items": [
          "Map the journey from domain entry to assessment and review submission.",
          "Establish an information hierarchy: verdict, evidence, technical facts, community feedback.",
          "Define loading, unavailable-result, FAQ, and review-moderation states."
        ]
      },
      {
        "name": "Design",
        "items": [
          "Develop responsive homepage and assessment layouts for desktop and mobile.",
          "Standardize inputs, buttons, evidence lists, fact rows, and feedback dialogs.",
          "Validate readability, mobile scrolling, and consistency across result states."
        ]
      }
    ],
    "challenges": [
      {
        "title": "Explaining trust",
        "sub": "A prominent score that could read like a guarantee",
        "heading": "Verdict, evidence, technical facts, then reviews",
        "body": "The assessment follows a summary-first, evidence-next hierarchy. A prominent domain-entry field sets a clear starting action, and the results page leads with the domain, trust gauge, and positive-versus-negative signals before an AI summary.",
        "friction": "The “80 / Very High” score needed supporting context so users would not mistake an assessment for certainty.",
        "tags": [
          "Trust gauge",
          "AI summary",
          "Domain entry"
        ]
      },
      {
        "title": "Conflicting signals",
        "sub": "Positive technical indicators vs. negative community feedback",
        "heading": "Distinct evidence lists and community review cards",
        "body": "Categorized fact navigation and repeated key-value rows give technical records a predictable structure, while review cards add a separate community perspective. Green and red evidence cues keep positive and negative signals apart.",
        "friction": "AI explanations, risk indicators, registration details, and reviews compete for attention on a long results page.",
        "tags": [
          "Evidence cues",
          "Fact rows",
          "Review cards"
        ]
      },
      {
        "title": "Mobile and journey states",
        "sub": "Long single-column mobile results",
        "heading": "Loading, unavailable and submission-confirmation states",
        "body": "Mobile layouts preserve the desktop reading sequence. Dedicated loading, unavailable-result, and submission-confirmation screens explain the journey states that a long results page would otherwise leave open.",
        "friction": "Desktop evidence panels and technical data become a lengthy mobile page, increasing navigation and scanning demands.",
        "tags": [
          "Loading state",
          "Unavailable result",
          "Review approval"
        ]
      }
    ]
  },
  {
    "slug": "nft-discovery-minting",
    "name": "NFT Discovery & Minting",
    "headline": "Discover art. Mint with clarity.",
    "line": "A responsive NFT discovery, minting, and referral experience.",
    "services": [
      "Product Design",
      "Branding",
      "Development"
    ],
    "overview": [
      "This project brings digital-art discovery and wallet-based minting into one responsive experience, helping collectors know what to do next without technical tasks overwhelming discovery.",
      "Collectors can explore artwork, review mint availability, and learn the connect, confirm, receive sequence before committing."
    ],
    "cover": {
      "src": "/work/nft-discovery-minting/gallery-2.webp",
      "w": 1395,
      "h": 755,
      "alt": "NFT minting site on a tablet"
    },
    "hero": {
      "src": "/work/nft-discovery-minting/gallery-2.webp",
      "w": 1395,
      "h": 755,
      "alt": "NFT minting site on a tablet"
    },
    "gallery": [
      {
        "src": "/work/nft-discovery-minting/gallery-1.webp",
        "w": 1395,
        "h": 755,
        "alt": "NFT collection cards"
      },
      {
        "src": "/work/nft-discovery-minting/gallery-3.webp",
        "w": 1395,
        "h": 1540,
        "alt": "NFT mint screen on a phone"
      },
      {
        "src": "/work/nft-discovery-minting/delivery-2.webp",
        "w": 920,
        "h": 800,
        "alt": "Featured NFT artwork"
      },
      {
        "src": "/work/nft-discovery-minting/delivery-3.webp",
        "w": 920,
        "h": 800,
        "alt": "NFT artwork and tablet previews"
      },
      {
        "src": "/work/nft-discovery-minting/approach.webp",
        "w": 2820,
        "h": 840,
        "alt": "NFT mint, menu, and access-denied dialogs"
      },
      {
        "src": "/work/nft-discovery-minting/cta.webp",
        "w": 1395,
        "h": 840,
        "alt": "Collectible cards with a campaign progress card"
      }
    ],
    "scope": [
      {
        "name": "Research",
        "items": [
          "Map collector questions around wallet access, minting, referrals, and withdrawals.",
          "Audit the supplied desktop, tablet, and mobile screens for content and state coverage.",
          "Identify trust gaps in transaction language, access restrictions, and placeholder content."
        ]
      },
      {
        "name": "Strategy",
        "items": [
          "Prioritize the journey: discover artwork, connect wallet, mint, review feedback.",
          "Separate public discovery from wallet-dependent and administrator-only states.",
          "Define a shared component and responsive-state inventory across breakpoints."
        ]
      },
      {
        "name": "Design",
        "items": [
          "Establish hierarchy across the hero, mint guidance, collections, roadmap, and FAQs.",
          "Adapt navigation, account panels, and transaction dialogs into mobile sheets.",
          "Prepare validation scenarios for referral entry, withdrawal confirmation, and result clarity."
        ]
      }
    ],
    "challenges": [
      {
        "title": "Visual hierarchy",
        "sub": "Artwork and dark UI competing with the mint button",
        "heading": "A clear MINT entry with minted-supply context",
        "body": "The design anchors discovery in an artwork-led hero, a primary MINT action, and a separate roadmap action. A minted-versus-total count adds availability context, and a three-step “How to mint” sequence turns an unfamiliar process into a short mental model.",
        "friction": "Dark surfaces, violet emphasis, orange actions, and layered artwork compete with the minting entry point for attention.",
        "tags": [
          "MINT action",
          "Supply count",
          "3-step guide"
        ]
      },
      {
        "title": "Devices and roles",
        "sub": "Compact mobile space and restricted-access confusion",
        "heading": "Contained bottom sheets and distinct access alerts",
        "body": "Focused account panels separate referral management from public browsing, and distinct access messages tell a missing wallet connection apart from an administrator restriction. On mobile, bottom sheets contain minting, account, and withdrawal tasks.",
        "friction": "Referral inputs and disconnected-wallet vs. admin-only messages needed clear separation across desktop, tablet, and mobile.",
        "tags": [
          "Account panels",
          "Access alerts",
          "Bottom sheets"
        ]
      },
      {
        "title": "Transaction confidence",
        "sub": "Ambiguous “Yes / No” results and hash feedback",
        "heading": "Pending, failed, rejected and wrong-network states",
        "body": "Before release, generic “Yes / No” prompts give way to explicit action labels, and pending, failed, rejected, and wrong-network states are specified. These are recommendations from the review, not completed changes.",
        "friction": "Withdrawal confirmation, transaction hash copy icons, and generic result labels posed content and trust risks.",
        "tags": [
          "Action labels",
          "Outcome states",
          "Copy feedback"
        ]
      }
    ]
  },
  {
    "slug": "nft-membership-rewards",
    "name": "NFT Membership & Rewards Hub",
    "headline": "From wallet to rewards, one step at a time.",
    "line": "An NFT membership and rewards hub for wallet onboarding, membership activation, and community visibility.",
    "services": [
      "Product Design",
      "Branding",
      "Development"
    ],
    "overview": [
      "This project brings wallet access, NFT ownership, membership activation, and reward visibility into one interface, guiding users through each step without losing sight of account status.",
      "The dashboard previews distinguish disconnected visitors from connected users who still need to activate their accounts."
    ],
    "cover": {
      "src": "/work/nft-membership-rewards/overview.webp",
      "w": 1376,
      "h": 768,
      "alt": "NFT membership dashboard on a laptop"
    },
    "hero": {
      "src": "/work/nft-membership-rewards/overview.webp",
      "w": 1376,
      "h": 768,
      "alt": "NFT membership dashboard on a laptop"
    },
    "gallery": [
      {
        "src": "/work/nft-membership-rewards/approach.webp",
        "w": 1376,
        "h": 768,
        "alt": "NFT artwork"
      },
      {
        "src": "/work/nft-membership-rewards/gallery-3.webp",
        "w": 1395,
        "h": 1540,
        "alt": "NFT transfer screen on a phone"
      },
      {
        "src": "/work/nft-membership-rewards/delivery-1.webp",
        "w": 866,
        "h": 800,
        "alt": "NFT membership dashboard on a phone"
      },
      {
        "src": "/work/nft-membership-rewards/gallery-2.webp",
        "w": 1395,
        "h": 755,
        "alt": "Membership parent code and wallet cards"
      },
      {
        "src": "/work/nft-membership-rewards/gallery-1.webp",
        "w": 1395,
        "h": 755,
        "alt": "Shield and phone illustration"
      },
      {
        "src": "/work/nft-membership-rewards/cta.webp",
        "w": 1395,
        "h": 840,
        "alt": "NFT membership dashboard on a phone"
      }
    ],
    "scope": [
      {
        "name": "Research",
        "items": [
          "Map wallet familiarity, NFT terminology, and onboarding concerns.",
          "Audit entry points, activation dependencies, and reward-status comprehension.",
          "Establish desktop and mobile usability tasks for the core journey."
        ]
      },
      {
        "name": "Strategy",
        "items": [
          "Define the visitor, wallet-connected, activation-required, active journey.",
          "Organize navigation around Dashboard, Mint, Activation, NFTs, Community, and Rewards.",
          "Establish status messaging and financial-information hierarchy."
        ]
      },
      {
        "name": "Design",
        "items": [
          "Develop responsive onboarding, dashboard, and account-state layouts.",
          "Standardize navigation, metric cards, action buttons, and feedback patterns.",
          "Validate state transitions and prepare consistent handoff documentation."
        ]
      }
    ],
    "challenges": [
      {
        "title": "Multi-stage onboarding",
        "sub": "Wallet connection vs. account activation",
        "heading": "One primary action per state",
        "body": "Progressive access focuses attention on the next relevant task. A centered wallet-connection card gives visitors one primary action; an activation-required state then explains the next prerequisite instead of showing an empty dashboard.",
        "friction": "Wallet connection and account activation are separate requirements, so each message had to explain a different next step.",
        "tags": [
          "Wallet connection",
          "Activation state",
          "Single action"
        ]
      },
      {
        "title": "Reward clarity",
        "sub": "Claimable rewards vs. total withdrawn",
        "heading": "Claimable rewards beside the withdrawal action",
        "body": "For active users, the dashboard separates time-sensitive activity, rewards, account overview, and network statistics into readable groups. Claimable rewards sit beside a withdrawal action, while historical withdrawals stay a separate summary.",
        "friction": "NFT ownership, community activity, and reward balances compete for attention, and similar cards carry different meanings.",
        "tags": [
          "Reward cards",
          "Withdraw action",
          "Network stats"
        ]
      },
      {
        "title": "Mobile and contrast",
        "sub": "Compact navigation and low-contrast labels",
        "heading": "Consistent cards, actions and status styling",
        "body": "Dark surfaces, rounded cards, compact icons, and bright green primary actions repeat across devices. The hierarchy stays recognizable as navigation moves from the desktop sidebar to a mobile bottom bar, so users don't relearn the interface.",
        "friction": "Bottom navigation on mobile and muted text on dark surfaces put pressure on label clarity, contrast, and touch targets.",
        "tags": [
          "Bottom navigation",
          "Status styling",
          "Green actions"
        ]
      }
    ]
  }
];

export const projectBySlug = (slug: string) => projects.find((p) => p.slug === slug);

/** The three on the home page (Selected work), in order. */
export const featuredSlugs = ["gold-backed-finance", "collaborative-legal-workspace", "ai-trading-companion"] as const;
