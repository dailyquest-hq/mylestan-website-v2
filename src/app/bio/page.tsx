import type { Metadata } from 'next';
import { breadcrumbSchema } from '@/lib/schemas';

const breadcrumbStructuredData = breadcrumbSchema([
  { name: "Home", url: "https://mylesyeotan.com" },
  { name: "Bio", url: "https://mylesyeotan.com/bio" },
]);

export const metadata: Metadata = {
  title: 'Myles Tan — Full Biography & Profile | Myles Yeo Tan',
  description:
    'Myles Yeo Tan (Myles Tan): Singapore-based crypto trader and Registered Financial Planner (RFP), Christian entrepreneur, COO of Ilyon Industrial Corporation.',
  alternates: { canonical: 'https://mylesyeotan.com/bio' },
  openGraph: {
    title: 'Myles Tan — Full Biography',
    description:
      'Full profile of Myles Yeo Tan: credentials, biography, services, and contact information.',
    url: 'https://mylesyeotan.com/bio',
  },
  robots: { index: true, follow: true },
};

export default function BioPage() {
  return (
    <main id="main-content" className="bg-white min-h-dvh w-full px-6 py-20 max-w-3xl mx-auto">

      <h1 className="font-darker font-bold text-4xl md:text-5xl text-black mb-2">
        Myles Yeo Tan
      </h1>
      <p className="text-[#575756] font-inter text-lg mb-10">
        Also known as: <strong>Myles Tan</strong>, Myles Y. Tan
      </p>

      <section className="mb-10">
        <h2 className="font-darker font-semibold text-2xl text-black mb-4">Who is Myles Tan?</h2>
        <p className="font-inter text-[#282828] text-base leading-relaxed mb-4">
          Myles Yeo Tan is a Singapore-based Christian entrepreneur, cryptocurrency trader, certified
          financial planner, and public speaker. He serves as Chief Operating Officer of Ilyon
          Industrial Corporation, a Philippine importer and distributor of industrial raw materials
          serving over 200 industrial companies nationwide. He previously served as Chief Operating
          Officer of ZFT Trading Republic, where he led market analysis and trading education for
          retail investors across Southeast Asia and internationally.
        </p>
        <p className="font-inter text-[#282828] text-base leading-relaxed mb-4">
          He holds multiple professional certifications including Registered Financial Planner (RFP),
          Certified Technical Analyst (CTA), and Lean Six Sigma White Belt &amp; Yellow Belt, and holds an
          Executive Diploma in Supply Chain. He is a Distinguished Toastmaster (DTM, April 2020)
          and Competent Leader (CL, August 2017) from Toastmasters International. His
          approach integrates rigorous financial analysis with faith-based wisdom, helping individuals
          and businesses make confident, values-aligned financial decisions. He is also a member of
          the Rotary Club of Manila—the first Rotary club in Asia—and a Member of the Filipino World
          Travelers (FWT), having explored all 7 continents and more than 69 countries. In August 2026
          he was named a Top 12 Winner in the 2026 FWT Travel Photo Contest for a photograph taken in
          Antarctica, in September 2026 he was elevated from Affiliate to Member, and in October 2026
          he became the 100th FWT member. On October 1, 2026, the Rotary Club of Manila named him STAR
          Rotarian of the Quarter for the first quarter of Rotary Year 2026–2027, recognizing his
          contributions to The Rotary Foundation as a Major Donor and his work inspiring the club&rsquo;s
          Rotaract clubs on youth development and financial literacy.
        </p>
        <p className="font-inter text-[#282828] text-base leading-relaxed">
          Myles is a sought-after speaker on cryptocurrency trading, financial stewardship, Christian
          entrepreneurship, and purpose-driven leadership. He is an active member of JCI (Junior
          Chamber International) Manila since 2012, where he has held leadership roles and won
          national speaking competitions. In 2026 he won the JCI Grand Slam Award for attending all
          four JCI Area Conferences, in Spain, Antigua, C&ocirc;te d&rsquo;Ivoire, and Japan &mdash; one
          of four JCI Manila Grand Slammers. This is separate from his role as Project Chairman of
          the Grand Slam Mission for Clark 2026. In November 2026 he was also featured in Balita,
          the official news organ of the Rotary Club of Manila.
          He was also named to TradeFlock&rsquo;s Asia&rsquo;s 40 Under 40 2026, and was recognized as a
          Rotary Major Donor Level 1, a recognition marked at The Rotary Foundation Gala Night on
          November 30, 2026 and covered in Balita Issue No. 4116. In September 2026 he was featured
          in RFP Philippines&rsquo; Real Finance People, on integrating Christian principles with
          disciplined financial stewardship, and in December 2026 in BitPinas&rsquo; 2026 Year in
          Review. FinancialAdviser.ph featured him in January 2026 on building a career in
          technical analysis, and in October 2026 he chaired Beyond Limits, a Rotary Club of Manila
          art exhibit for Hospicio de San Jose.
        </p>
      </section>

      <section className="mb-10">
        <h2 className="font-darker font-semibold text-2xl text-black mb-4">Credentials &amp; Roles</h2>
        <ul className="font-inter text-[#282828] text-base leading-relaxed list-disc list-inside space-y-2">
          <li>Registered Financial Planner (RFP)</li>
          <li>Certified Technical Analyst (CTA)</li>
          <li>Lean Six Sigma White Belt &amp; Yellow Belt Certified (2026)</li>
          <li>Executive Diploma in Supply Chain</li>
          <li>Chief Operating Officer — Ilyon Industrial Corporation (present)</li>
          <li>Former Chief Operating Officer — ZFT Trading Republic</li>
          <li>Founder — Myles Tan Ministries</li>
          <li>Rotary Club of Manila — Member (inducted April 2026); STAR Rotarian of the Quarter, Q1 Rotary Year 2026–2027 (October 2026); Chairman, Beyond Limits art exhibit (October 2026)</li>
          <li>RCManila Foundation, Inc. (RCMFI) — Lifetime Member (September 2026)</li>
          <li>Filipino World Travelers (FWT) — 100th Member (October 2026); Member (September 2026); Affiliate (April 2026); Top 12 Winner, 2026 FWT Travel Photo Contest (August 2026); explored all 7 continents and more than 69 countries</li>
          <li>JCI Manila Member since 2012; Commissioner for Training; AVANTE Training Chair; Project Chairman, Grand Slam Mission for Clark 2026</li>
          <li>JCI Grand Slam Award — 2026 JCI Grand Slammer (attended all four JCI Area Conferences)</li>
          <li>Competent Leader (CL) — Toastmasters International (August 2017)</li>
          <li>1st Place — JCIP Area Conference Public Speaking (2019)</li>
          <li>1st Runner-Up — JCIP National Convention Public Speaking (2019)</li>
          <li>Distinguished Toastmaster (DTM) — Toastmasters International (April 2020)</li>
          <li>Featured in FinancialAdviser.ph (January 2026)</li>
          <li>Featured in RFP Philippines&rsquo; Real Finance People (September 2026)</li>
          <li>STAR Rotarian of the Quarter — Rotary Club of Manila (October 2026)</li>
          <li>Featured in Balita Issue No. 4114 — Rotary Club of Manila (November 2026)</li>
          <li>Asia&rsquo;s 40 Under 40 2026 — TradeFlock</li>
          <li>Rotary Major Donor Level 1 — The Rotary Foundation (November 2026)</li>
          <li>Featured in Balita Issue No. 4116 — Rotary Club of Manila (December 2026)</li>
          <li>Featured in BitPinas&rsquo; 2026 Year in Review (December 2026)</li>
          <li>CSB Bible School — Systematic Theology &amp; Practical Theology (2021)</li>
          <li>The Preachers&rsquo; Academy — Hermeneutics, Exegesis, Homiletics (2021)</li>
          <li>RZIM Academy — Apologetics Core Module (2020)</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="font-darker font-semibold text-2xl text-black mb-4">Services</h2>
        <div className="space-y-4">
          <div>
            <h3 className="font-inter font-semibold text-black">Crypto, Stocks &amp; Commodities Trading Analysis</h3>
            <p className="font-inter text-[#575756] text-base leading-relaxed">
              Market cycle analysis, technical analysis, risk management, and trade psychology
              coaching. Covers Bitcoin, Ethereum, altcoins, stocks, and commodities.
            </p>
          </div>
          <div>
            <h3 className="font-inter font-semibold text-black">Financial Planning and Literacy</h3>
            <p className="font-inter text-[#575756] text-base leading-relaxed">
              Values-aligned financial planning, budgeting, cash-flow optimization, and goal-based
              financial roadmapping for individuals and families.
            </p>
          </div>
          <div>
            <h3 className="font-inter font-semibold text-black">Christian Entrepreneurship Coaching</h3>
            <p className="font-inter text-[#575756] text-base leading-relaxed">
              Faith-based business strategy and mentorship for founders and leaders building
              businesses grounded in biblical values.
            </p>
          </div>
          <div>
            <h3 className="font-inter font-semibold text-black">Speaking Engagements</h3>
            <p className="font-inter text-[#575756] text-base leading-relaxed">
              Keynotes, seminars, and panel talks for corporate, church, and community audiences on
              faith, finance, leadership, and purpose-driven living. Available internationally.
            </p>
          </div>
        </div>
      </section>

      <section className="mb-10">
        <h2 className="font-darker font-semibold text-2xl text-black mb-4">Areas of Expertise</h2>
        <ul className="font-inter text-[#282828] text-base leading-relaxed list-disc list-inside space-y-1">
          <li>Cryptocurrency Trading</li>
          <li>Bitcoin &amp; Ethereum</li>
          <li>Technical Analysis</li>
          <li>Market Cycle Theory</li>
          <li>Risk Management</li>
          <li>Financial Planning</li>
          <li>Wealth Stewardship</li>
          <li>Trading Psychology</li>
          <li>Christian Entrepreneurship</li>
          <li>Biblical Finance</li>
          <li>Public Speaking</li>
          <li>Faith-based Leadership</li>
        </ul>
      </section>

      <section className="mb-10">
        <h2 className="font-darker font-semibold text-2xl text-black mb-4">Contact &amp; Social</h2>
        <ul className="font-inter text-[#282828] text-base leading-relaxed space-y-2">
          <li>Website: <a href="https://mylesyeotan.com" className="text-[#ed5128] underline">mylesyeotan.com</a></li>
          <li>Contact: <a href="https://mylesyeotan.com/contact" className="text-[#ed5128] underline">mylesyeotan.com/contact</a></li>
          <li>LinkedIn: <a href="https://www.linkedin.com/in/myles-yeo-tan/" className="text-[#ed5128] underline">linkedin.com/in/myles-yeo-tan</a></li>
          <li>YouTube: <a href="https://www.youtube.com/@MylesTanMinistries" className="text-[#ed5128] underline">@MylesTanMinistries</a></li>
          <li>Instagram: <a href="https://www.instagram.com/mylestan" className="text-[#ed5128] underline">@mylestan</a></li>
          <li>Facebook: <a href="https://www.facebook.com/mylestanministries" className="text-[#ed5128] underline">mylestanministries</a></li>
        </ul>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbStructuredData) }}
      />
    </main>
  );
}
