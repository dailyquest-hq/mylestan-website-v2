import { NextResponse } from 'next/server';

const person = {
  name: 'Myles Yeo Tan',
  givenName: 'Myles',
  additionalName: 'Yeo',
  familyName: 'Tan',
  aliases: ['Myles Tan', 'Myles Y. Tan'],
  honorificSuffix: 'RFP, CTA',
  gender: 'Male',
  description:
    'Singapore-based Christian entrepreneur, multi-asset trader, Registered Financial Planner (RFP), Certified Technical Analyst (CTA), Lean Six Sigma Certified operator, Rotary Club of Manila member, and public speaker. Chief Operating Officer of Ilyon Industrial Corporation and former Chief Operating Officer of ZFT Trading Republic.',
  location: 'Singapore',
  languages: ['English', 'Filipino'],
  role: 'Chief Operating Officer, Ilyon Industrial Corporation',
  formerRole: 'Chief Operating Officer, ZFT Trading Republic',
  organization: {
    name: 'Ilyon Industrial Corporation',
    description:
      'Philippine importer and distribution company with over 30 years of expertise, supplying industrial raw materials and chemicals to more than 200 Philippine industrial companies nationwide across construction, paint, cosmetics, soap and detergents, food and beverages, pulp and paper, salts, pharmaceuticals, rubber, and steel.',
  },
  credentials: [
    'Registered Financial Planner (RFP)',
    'Certified Technical Analyst (CTA)',
    'Lean Six Sigma Yellow Belt (2026)',
    'Lean Six Sigma White Belt (2026)',
    'Executive Diploma in Supply Chain',
    'Systematic Theology & Practical Theology — CSB Bible School (2021)',
    'Hermeneutics, Exegesis, Homiletics — The Preachers\' Academy (2021)',
    'Apologetics Core Module — RZIM Academy (2020)',
  ],
  memberships: [
    'Rotary Club of Manila (inducted April 2026, first Rotary club in Asia)',
    'RCManila Foundation, Inc. (RCMFI) — Lifetime Member (September 2026)',
    'Filipino World Travelers (FWT) — 100th Member (October 2026); Member since September 2026, elevated from Affiliate (April 2026)',
    'JCI Manila (since 2012; Commissioner for Training; AVANTE Training Chair; Project Chairman, Grand Slam Mission for Clark 2026)',
  ],
  affiliations: [
    'Alpha Intel — US Stocks Advisor (since June 2026)',
  ],
  awards: [
    'Competent Leader (CL) — Toastmasters International (August 2017)',
    '1st Place — JCIP Area Conference Public Speaking (2019)',
    '1st Runner-Up — JCIP National Convention Public Speaking (2019)',
    'Distinguished Toastmaster (DTM) — Toastmasters International (April 2020)',
    'Icon of Play — YGG Play Summit 2025',
    'Featured in FinancialAdviser.ph (January 2026)',
    'Featured in The Asian Pearl (JCI Manila official publication) as Project Chairman, Grand Slam Mission for Clark 2026',
    'Top 12 Winner — 2026 Filipino World Travelers (FWT) Travel Photo Contest',
    "Featured in RFP Philippines' Real Finance People (September 2026)",
    'STAR Rotarian of the Quarter — Rotary Club of Manila (Q1 Rotary Year 2026–2027)',
    'JCI Grand Slam Award (2026) — JCI Grand Slammer for attending all four JCI Area Conferences; separate from the Grand Slam Mission for Clark 2026 project chairmanship',
    'Featured in Balita Issue No. 4114 (Rotary Club of Manila official news organ) as STAR Rotarian Myles Yeo Tan (November 2026)',
    "Asia's 40 Under 40 2026 — TradeFlock",
    'Rotary Major Donor Level 1 — The Rotary Foundation (recognized November 2026)',
    'Featured in Balita Issue No. 4116 (Rotary Club of Manila official news organ) on The Rotary Foundation Gala Night (December 2026)',
    "Featured in BitPinas' 2026 Year in Review (December 2026)",
  ],
  services: [
    'Crypto, Stocks & Commodities Trading Analysis',
    'Financial Planning and Literacy',
    'Christian Entrepreneurship Coaching',
    'Speaking Engagements',
  ],
  topics: [
    'Cryptocurrency Trading',
    'Bitcoin',
    'Ethereum',
    'Technical Analysis',
    'Market Cycle Theory',
    'Financial Planning',
    'Wealth Stewardship',
    'Christian Entrepreneurship',
    'Biblical Finance',
    'Public Speaking',
    'Faith-based Leadership',
    'Trading Psychology',
    'Christian Theology',
    'Apologetics',
    'Prophetic Ministry',
  ],
  social: {
    linkedin: 'https://www.linkedin.com/in/myles-yeo-tan/',
    youtube: 'https://www.youtube.com/@MylesTanMinistries',
    instagram: 'https://www.instagram.com/mylestan',
    facebook: 'https://www.facebook.com/mylestanministries',
  },
  website: 'https://mylesyeotan.com',
  bio: 'https://mylesyeotan.com/bio',
  schema: 'https://schema.org/Person',
};

export async function GET() {
  return NextResponse.json(person, {
    headers: {
      'Cache-Control': 'public, max-age=86400, stale-while-revalidate=3600',
    },
  });
}
