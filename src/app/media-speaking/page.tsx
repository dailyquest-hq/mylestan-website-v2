"use client";

import Image, { StaticImageData } from "next/image";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import Link from "next/link";
import { Play, Calendar, MapPin, CheckCircle, Globe, ArrowUpRight } from "lucide-react";

// Assets
import imgSpeaker from "@/assets/home/about-large.jpg";

// Media appearances
import imgBNC from "@/assets/media-speaking/BNC.jpg";
import imgZFT from "@/assets/media-speaking/zft-coo.jpg";
import imgSTAConference from "@/assets/media-speaking/sta-conference.jpg";
import imgCtaWebinar from "@/assets/media-speaking/cta-webinar-april-2026.jpg";
import imgAlphaIntel from "@/assets/media-speaking/alpha-intel-us-stocks-advisor-june-2026.jpg";
import imgCcfDavaoAngpao from "@/assets/media-speaking/ccf-davao-more-than-an-angpao-july-2026.jpg";
import imgKnowYourMoney from "@/assets/media-speaking/know-yourself-know-your-money-august-2026.jpg";
import imgFwtPhotoContest from "@/assets/media-speaking/fwt-travel-photo-contest-august-2026.jpg";
import imgStarRotarian from "@/assets/about/star-rotarian-of-the-quarter-certificate-october-2026.jpg";
import imgJciGrandSlam from "@/assets/media-speaking/jci-grand-slam-november-2026.jpg";
import imgBalita from "@/assets/media-speaking/balita-rotary-club-manila-issue-4114-november-2026.jpg";
import imgTradeFlockPoster from "@/assets/media-speaking/tradeflock-asia-40-under-40-poster-november-2026.jpg";
import imgMajorDonor from "@/assets/media-speaking/rotary-major-donor-level-1-november-2026.jpg";
import imgBalita4116 from "@/assets/media-speaking/balita-rotary-club-manila-issue-4116-december-2026.jpg";
import imgBitPinas from "@/assets/media-speaking/bitpinas-year-in-review-card-december-2026.jpg";
import imgRfpRealFinancePeople from "@/assets/media-speaking/rfp-real-finance-people-card-september-2026.jpg";
import imgFinancialAdviser from "@/assets/media-speaking/financial-adviser-cta-january-2026.jpg";
import imgBeyondLimits from "@/assets/media-speaking/beyond-limits-art-exhibit-october-2026.jpg";
import imgPaloKontraPolio from "@/assets/media-speaking/palo-kontra-polio-october-2026.jpg";

export default function MediaSpeakingPage() {
  return (
    <main id="main-content" className="bg-white min-h-dvh w-full overflow-x-hidden">

      {/* Hero Section */}
      <section className="bg-[#0f100a] text-white pt-40 pb-24 md:pt-60 md:pb-32 px-5 text-center">
         <div className="max-w-[1600px] mx-auto flex flex-col items-center gap-6">
            <h1 className="font-darker font-semibold text-[40px] sm:text-[60px] md:text-[80px] lg:text-[100px] leading-none">Press &amp; Awards</h1>
            <p className="font-poppins text-[#9f9f9f] text-base md:text-lg max-w-[690px]">
               Media features, speaking engagements, and recognitions across faith, finance, and purposeful leadership.
            </p>
         </div>
      </section>

      {/* Featured Video / Reel */}
      <section className="bg-black py-20 md:py-24 px-5">
         <div className="max-w-[1400px] mx-auto flex flex-col items-center gap-10">
            <div className="text-center">
               <h2 className="font-darker font-semibold text-4xl md:text-6xl text-white">Watch the 2024 Highlight Reel</h2>
               <p className="font-inter text-white/80 text-lg mt-4 max-w-xl mx-auto">
                  A compilation of key moments from the &quot;Kingdom Impact&quot; tour across Southeast Asia.
               </p>
            </div>
            <div className="relative w-full aspect-video overflow-hidden rounded-sm border border-white/10 shadow-2xl">
               <iframe
                  src="https://www.youtube-nocookie.com/embed/nZJeBBMlAjM"
                  title="Myles Yeo Tan — 2024 Highlight Reel"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="absolute inset-0 w-full h-full"
               />
            </div>
         </div>
      </section>

      {/* Latest Recognition */}
      <section className="bg-[#f5f5f5] py-20 md:py-32 px-5">
         <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-12 lg:gap-20 items-stretch">
            <div className="w-full lg:w-1/2 bg-[#0f100a] text-white p-10 md:p-14 flex flex-col justify-center gap-8 rounded-sm">
               <div className="grid grid-cols-2 gap-6">
                  <div className="flex flex-col gap-1">
                     <span className="font-darker font-semibold text-[64px] md:text-[88px] leading-none text-[#ed5128]">2026</span>
                     <span className="font-poppins text-sm uppercase tracking-wider text-white/70">Year in Review</span>
                  </div>
                  <div className="flex flex-col gap-1">
                     <span className="font-darker font-semibold text-[64px] md:text-[88px] leading-none text-[#ed5128]">2027</span>
                     <span className="font-poppins text-sm uppercase tracking-wider text-white/70">Outlook</span>
                  </div>
               </div>
               <div className="flex items-center gap-3 pt-6 border-t border-white/10">
                  <Globe size={20} className="text-[#ed5128]" />
                  <span className="font-poppins text-sm uppercase tracking-wider text-white/80">BitPinas · December 2026</span>
               </div>
            </div>
            <div className="w-full lg:w-1/2 flex flex-col gap-6 justify-center">
               <SectionLabel color="black">latest recognition</SectionLabel>
               <h2 className="font-darker font-semibold text-4xl md:text-[48px] leading-[0.95] text-black">
                  Featured in BitPinas&rsquo; 2026 Year in Review
               </h2>
               <p className="font-poppins text-[#575756] text-base md:text-lg leading-relaxed">
                  BitPinas, a Philippine crypto and blockchain news site, interviewed Myles Tan for its 2026 Year in Review on trading in dollars while measuring goals in pesos, with inflation high and the peso under pressure.
               </p>
               <p className="font-poppins text-[#575756] text-base md:text-lg leading-relaxed">
                  Looking to 2027, he plans to expand a practical crypto edition of his financial literacy program, focused on how investors prepare for 30% price swings in either direction, and to use AI to stress-test his own trade theses.
               </p>
               <Link
                  href="https://bitpinas.com/feature/2026-year-in-review-myles-tan/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 self-start"
               >
                  <Button className="bg-[#ed5128] hover:bg-[#d9401b] text-white rounded-none uppercase h-12 px-8 inline-flex items-center gap-2">
                     Read the BitPinas Feature <ArrowUpRight size={16} />
                  </Button>
               </Link>
            </div>
         </div>
      </section>

      {/* Recent Engagements */}
      <section className="py-20 md:py-32 px-5 bg-white">
         <div className="max-w-[1600px] mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
               <div className="flex flex-col gap-4">
                  <SectionLabel color="black">latest talks</SectionLabel>
                  <h2 className="font-darker font-semibold text-5xl md:text-[48px] leading-[0.9] text-black">
                     Recent Features & Interviews
                  </h2>
               </div>
               <div className="flex flex-col sm:flex-row gap-3">
                  <Link href="https://www.youtube.com/watch?v=GYb1q8tm36s&list=PL033hJEN0tRt2wQyz8KxKEu5xWhCKrDuI" target="_blank" rel="noopener noreferrer">
                     <Button className="bg-[#ed5128] hover:bg-[#d9401b] text-white rounded-none uppercase">
                        WATCH MYLES HERE
                     </Button>
                  </Link>
                  <Link href="https://www.youtube.com/@MylesTanMinistries" target="_blank" rel="noopener noreferrer">
                     <Button variant="outline" className="border-black text-black hover:bg-black hover:text-white rounded-none uppercase">
                        VIEW ALL ON YOUTUBE
                     </Button>
                  </Link>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               <VideoCard
                  image={imgBitPinas}
                  title="Myles Tan Featured in BitPinas’ 2026 Year in Review"
                  type="MEDIA FEATURE"
                  duration="DEC 2026"
                  url="https://bitpinas.com/feature/2026-year-in-review-myles-tan/"
                  description="“Trading in Dollars, Living in Pesos” (December 11, 2026): Myles on tracking returns in two currencies, preparing Filipinos for 30% crypto price swings, and using AI to stress-test his trades."
               />
               <VideoCard
                  image={imgBalita4116}
                  title="Myles Tan Featured in Balita Issue No. 4116"
                  type="MEDIA FEATURE"
                  duration="DEC 2026"
                  url="https://rcmanila.org/balita/4116/pagpugay-the-rotary-foundation-gala-night"
                  description="Featured in Balita Issue No. 4116 (December 3, 2026), the official news organ of the Rotary Club of Manila, attending “Pagpugay,” The Rotary Foundation Gala Night, with President Reggie Yu, where he was fêted for his Major Donor contribution."
               />
               <VideoCard
                  image={imgMajorDonor}
                  title="Recognized as Rotary Major Donor Level 1"
                  type="AWARD"
                  duration="NOV 2026"
                  url="/blogs/rotary-major-donor-level-1-rotary-club-of-manila-2026"
                  description="Recognized with the Rotary Major Donor Level 1 Award in his first year with the Rotary Club of Manila, honoring cumulative giving of US$10,000 to The Rotary Foundation."
               />
               <VideoCard
                  image={imgTradeFlockPoster}
                  title="Named to TradeFlock’s Asia’s 40 Under 40 2026"
                  type="MEDIA FEATURE"
                  duration="NOV 2026"
                  url="https://www.tradeflockasia.com/myles-yeo-tan-asias-40-under-40-2026/"
                  description="Honoured among Asia’s 40 Under 40 2026. His feature, “The Leadership Power of Letting Go,” is about one lesson: the more responsibility he gained, the more he had to give away."
               />
               <VideoCard
                  image={imgJciGrandSlam}
                  title="Myles Tan Wins the JCI Grand Slam Award"
                  type="AWARD"
                  duration="NOV 2026"
                  url="https://theasianpearl.com/%f0%9f%8c%8d%f0%9f%8f%86-from-manila-to-the-world-against-all-odds/"
                  description="A 2026 JCI Grand Slammer: attended all four JCI Area Conferences — in Spain, Antigua, Côte d’Ivoire, and Japan — as one of four JCI Manila members to complete the Grand Slam."
               />
               <VideoCard
                  image={imgBalita}
                  title="Myles Tan Featured in Balita Issue No. 4114"
                  type="MEDIA FEATURE"
                  duration="NOV 2026"
                  url="https://rcmanila.org/balita/4114/star-rotarian-myles-yeo-tan"
                  description="Profiled as “STAR Rotarian Myles Yeo Tan” in Balita Issue No. 4114 (November 12, 2026), the official news organ of the Rotary Club of Manila — an In Focus Q&A on faith, pickleball, and the fellowship that leads to meaningful service. Image: the issue cover."
               />
               <VideoCard
                  image={imgPaloKontraPolio}
                  title="Representing Rotary Club of Manila at Palo Kontra Polio"
                  type="COMMUNITY EVENT"
                  duration="OCT 2026"
                  url="https://rcmanila.org/balita/4112/rotary-club-of-manila-joins-palo-kontra-polio-of-rotary-district-3800"
                  description="Joined Palo Kontra Polio of Rotary District 3800, hosted by the Rotary Club of Marikina East at The Dink Loft, Marikina City, on October 24, 2026 — as covered in Balita Issue No. 4112."
               />
               <VideoCard
                  image={imgStarRotarian}
                  title="Named STAR Rotarian of the Quarter — Rotary Club of Manila"
                  type="AWARD"
                  duration="OCT 2026"
                  url="/blogs/star-rotarian-of-the-quarter-rotary-club-of-manila-2026"
                  description="Received the STAR Rotarian of the Quarter award for the first quarter of Rotary Year 2026–2027 — recognizing his contributions to The Rotary Foundation as a Major Donor and his work inspiring the club's Rotaract clubs on youth development and financial literacy."
               />
               <VideoCard
                  image={imgBeyondLimits}
                  title="Chairman of Beyond Limits, a Rotary Club of Manila Art Exhibit"
                  type="FUNDRAISER"
                  duration="OCT 2026"
                  url="https://rcmanila.org/events/beyond-limits-art-exhibit-2026"
                  description="Chaired the 5th Annual Art Exhibit of the Angels of Rendu (opening night October 1, 2026), a fundraiser of the Rotary Club of Manila and Hospicio de San Jose for the children’s physical therapy and rehabilitation facility."
               />
               <VideoCard
                  image={imgRfpRealFinancePeople}
                  title="Myles Tan Featured in RFP Philippines’ Real Finance People"
                  type="MEDIA FEATURE"
                  duration="SEP 2026"
                  url="https://rfp.ph/real-finance-people-myles-y-tan-rfp/"
                  description="Profiled by RFP Philippines in its Real Finance People series (September 24, 2026): Myles Y. Tan, RFP®, on controlling money instead of letting it control you, his 50/15/25/10 budget, and stewarding wealth as a spiritual decision. Image: the official RFP poster."
               />
               <VideoCard
                  image={imgFwtPhotoContest}
                  title="Named Top 12 Winner — 2026 FWT Travel Photo Contest"
                  type="AWARD"
                  duration="AUG 2026"
                  url="https://filipinoworldtravelers.com/activities/2026-fwt-travel-photo-contest/2026-winners"
                  description="Named one of the Top 12 Winners of the 2026 Filipino World Travelers Travel Photo Contest for a photograph taken in Antarctica — a lone figure in bright orange looking out over ice floes and snow-capped peaks, at the edge of the world."
               />
               <VideoCard
                  image={imgKnowYourMoney}
                  title="Know Yourself, Know Your Money — Rotary Club of Manila"
                  type="TALK RECAP"
                  duration="AUG 29 · 2:00 PM"
                  url="https://www.rivervalleyirregulars.com"
                  description="'Your Voice Matters' workshop — a two-part Rotary Youth & Vocational Service event at Zero Ten Park, Makati — Part 1 on DISC personality, leadership, communication and self-awareness; Part 2 on money habits, budgeting, responsible investing, market basics and cryptocurrency."
               />
               <VideoCard
                  image={imgCcfDavaoAngpao}
                  title="More Than an Angpao: Blessed to Be a Blessing — CCF FilChi Davao"
                  type="TALK RECAP"
                  duration="JUL 11 · 5:30 PM"
                  url="https://www.facebook.com/share/p/18M2HAiAgx/"
                  description="A special Bible study at the CCF Davao Center on blessing, biblical boundaries, generosity, and faithful stewardship — what Scripture truly teaches about wealth and Kingdom impact."
               />
               <VideoCard
                  image={imgAlphaIntel}
                  title="Welcomed as US Stocks Advisor at Alpha Intel"
                  type="ANNOUNCEMENT"
                  duration="JUN 2026"
                  url="https://www.facebook.com/photo?fbid=122168134622956785&set=a.122094931448956785"
                  description="Alpha Intel welcomes Myles Tan as its US Stocks Advisor — bringing market analysis, research, and guidance to help the community navigate the US stock market with greater confidence."
               />
               <VideoCard
                  image={imgCtaWebinar}
                  title="Crypto, Stocks, or Gold? — 2026 Market Outlook Webinar"
                  type="WEBINAR RECAP"
                  duration="1 hr"
                  url="https://www.facebook.com/share/p/1VRYJS5f4Z/"
                  description="Recap of the April 30, 2026 CTA webinar on where Filipino traders should position in a peso vs. dollar world — covering peso/dollar trends, crypto, stocks, gold, and global positioning."
               />
               <VideoCard
                  image={imgFinancialAdviser}
                  title="Myles Tan Featured in FinancialAdviser.ph"
                  type="MEDIA FEATURE"
                  duration="JAN 2026"
                  url="https://financialadviser.ph/how-early-trading-wins-a-crypto-breakthrough-and-cta-certification-helped-him-turn-technical-analysis-into-a-career-and-a-credible-voice-in-the-market/"
                  description="“From Trading Wins to CTA Certification” (January 5, 2026): how early stock trading, a crypto breakthrough and the Certified Technical Analyst certification built his career in technical analysis."
               />
               <VideoCard
                  image={imgBNC}
                  title="Bilyonaryo News Channel - Market Analysis"
                  type="MEDIA INTERVIEW"
                  duration="30 min"
                  url="https://www.youtube.com/watch?v=nZJeBBMlAjM"
                  description="In-depth market analysis covering crypto trends, trading strategies, and financial insights for Filipino investors."
               />
               <VideoCard
                  image={imgZFT}
                  title="ZFT Trading Republic - New COO Announcement"
                  type="CORPORATE FEATURE"
                  duration="15 min"
                  url="https://www.youtube.com/watch?v=GYb1q8tm36s"
                  description="Official announcement of Myles' appointment as Chief Operating Officer of ZFT Trading Republic."
               />
               <VideoCard
                  image={imgZFT}
                  title="ZFT Kingdom Playlist - Trading Republic Series"
                  type="EDUCATIONAL SERIES"
                  duration="Playlist"
                  url="https://www.youtube.com/watch?v=GYb1q8tm36s&list=PL033hJEN0tRt2wQyz8KxKEu5xWhCKrDuI"
                  description="Complete educational series covering trading fundamentals, market analysis techniques, and kingdom principles in finance."
               />
               <VideoCard
                  image={imgSTAConference}
                  title="STA Pathways to Success: Myles Y. Tan"
                  type="CONFERENCE TALK"
                  duration="45 min"
                  url="https://staphilippines.org/pathways-to-success-of-myles-y-tan-cta/"
                  description="Keynote talk on achieving success through technical analysis, faith-driven principles, and disciplined trading."
               />
            </div>
         </div>
      </section>

      {/* Signature Topics */}
      <section className="bg-[#f5f5f5] py-20 md:py-32 px-5">
         <div className="max-w-[1600px] mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            
            <div className="w-full lg:w-1/2 h-[500px] relative">
               <div className="absolute inset-0 bg-black rounded-sm translate-x-4 translate-y-4"></div>
               <Image src={imgSpeaker} alt="Myles Speaking" fill className="object-cover rounded-sm border border-gray-200" sizes="(max-width: 768px) 100vw, 50vw" />
            </div>

            <div className="w-full lg:w-1/2 flex flex-col gap-8">
               <SectionLabel color="black">signature topics</SectionLabel>
               <h2 className="font-darker font-semibold text-5xl md:text-[64px] leading-[0.9] text-black">
                  Messages That Move Hearts & Minds
               </h2>
               <p className="font-inter text-[#575756] text-lg leading-relaxed">
                  Myles delivers tailored messages for diverse audiences, blending biblical truth with practical professional insights.
               </p>

               <ul className="flex flex-col gap-4 mt-2">
                  <TopicItem title="Biblical Stewardship in a Crypto World" />
                  <TopicItem title="Building a Business on Kingdom Principles" />
                  <TopicItem title="Faith, Family, and Financial Freedom" />
                  <TopicItem title="The Entrepreneur’s Calling" />
               </ul>
            </div>

         </div>
      </section>

      {/* Speaking History */}
      <section className="py-20 md:py-32 px-5 bg-white">
         <div className="max-w-[1600px] mx-auto">
            <SectionLabel color="black" className="mb-12">speaking history</SectionLabel>

            <div className="flex flex-col border-t border-gray-200">
               <EventRow
                  date="JAN 2020"
                  title="Completed RZIM Academy Apologetics Core Module"
                  location="Virtual Program"
                  role="Graduate"
               />
               <EventRow
                  date="OCT 2020"
                  title="Invited to be Guest Speaker at Revelation City Church"
                  location="Manila, Philippines"
                  role="Guest Speaker"
                  url="https://www.youtube.com/watch?v=74K1HXLi53I"
               />
               <EventRow
                  date="NOV 2020"
                  title="Reinvited to be Guest Speaker at Revelation City Church"
                  location="Manila, Philippines"
                  role="Guest Speaker"
                  url="https://www.youtube.com/watch?v=Wh8kTarTS6A"
               />
               <EventRow
                  date="FEB 2021"
                  title="Invited to be Regular Speaker at Revelation City Church"
                  location="Manila, Philippines"
                  role="Regular Speaker"
                  url="https://www.youtube.com/watch?v=L7Xa2_V1_u4"
               />
               <EventRow
                  date="APR 2021"
                  title="Completed The Preachers' Academy under Pastor Stephen R. Prado"
                  location="Manila, Philippines"
                  role="Graduate"
               />
               <EventRow
                  date="DEC 2021"
                  title="Completed Systematic Theology at CSB Bible School"
                  location="Quezon City, Philippines"
                  role="Graduate"
               />
               <EventRow
                  date="OCT 2023"
                  title="Resource Speaker at Grace Christian College Senior High School"
                  location="Manila, Philippines"
                  role="Resource Speaker"
               />
               <EventRow
                  date="MARCH 2024"
                  title="Invited to be an Airdrop Resource Speaker by ZFT"
                  location="Manila, Philippines"
                  role="Resource Speaker"
                  url="https://www.facebook.com/photo?fbid=846900120783203&set=a.465969958876223"
               />
               <EventRow
                  date="MARCH 2025"
                  title="Appeared as Regular Speaker on The Trading Republic's YouTube"
                  location="Virtual Broadcast"
                  role="Regular Speaker"
               />
               <EventRow
                  date="JUNE 2025"
                  title="Appointed as ZFT Trading Republic COO"
                  location="Manila, Philippines"
                  role="Chief Operating Officer"
               />
               <EventRow
                  date="OCT 2025"
                  title="Faith for Financial Future Talk"
                  location="Manila, Philippines"
                  role="Speaker"
               />
               <EventRow
                  date="NOV 2025"
                  title="Bilyonaryo News Interview"
                  location="Virtual Broadcast"
                  role="Market Analyst"
                  url="https://www.youtube.com/watch?v=nZJeBBMlAjM"
               />
               <EventRow
                  date="NOV 2025"
                  title="Recognized as Icon of Play at YGG Play Summit 2025"
                  location="Manila, Philippines"
                  role="Featured Speaker / KOL"
               />
               <EventRow
                  date="JAN 2026"
                  title="Featured in FinancialAdviser.ph"
                  location="FinancialAdviser.ph · Philippines"
                  role="Interviewee"
                  url="https://financialadviser.ph/how-early-trading-wins-a-crypto-breakthrough-and-cta-certification-helped-him-turn-technical-analysis-into-a-career-and-a-credible-voice-in-the-market/"
               />
               <EventRow
                  date="MAR 2026"
                  title="Lean Six Sigma White Belt Certified"
                  location="Virtual Program"
                  role="Graduate"
               />
               <EventRow
                  date="MAR 2026"
                  title="Lean Six Sigma Yellow Belt Certified"
                  location="Virtual Program"
                  role="Graduate"
               />
               <EventRow
                  date="APR 2026"
                  title="Inducted into Rotary Club of Manila"
                  location="Manila Polo Club, Makati City"
                  role="Inductee"
               />
               <EventRow
                  date="APR 2026"
                  title="Speaker at “Crypto, Stocks, or Gold?” Webinar"
                  location="Virtual via Zoom"
                  role="Speaker"
                  url="https://www.facebook.com/share/p/1VRYJS5f4Z/"
               />
               <EventRow
                  date="APR 2026"
                  title="Named Filipino World Travelers Affiliate"
                  location="Philippines"
                  role="Affiliate"
                  url="https://filipinoworldtravelers.com/affiliates/list"
               />
               <EventRow
                  date="MAY 2026"
                  title="Featured in The Asian Pearl for Grand Slam Mission for Clark 2026"
                  location="JCI Manila · International"
                  role="Project Chairman"
                  url="https://theasianpearl.com/project-chairman-myles-tan-and-the-grand-slam-mission-for-clark-2026/"
               />
               <EventRow
                  date="JUN 2026"
                  title="Welcomed as US Stocks Advisor at Alpha Intel"
                  location="Online Community"
                  role="US Stocks Advisor"
                  url="https://www.facebook.com/photo?fbid=122168134622956785&set=a.122094931448956785"
               />
               <EventRow
                  date="JUL 2026"
                  title="Speaker at “More Than an Angpao: Blessed to Be a Blessing”"
                  location="CCF Davao Center, Davao City"
                  role="Guest Speaker"
                  url="https://www.facebook.com/share/p/18M2HAiAgx/"
               />
               <EventRow
                  date="AUG 2026"
                  title="Speaker at “Know Yourself, Know Your Money”"
                  location="Zero Ten Park, Makati City"
                  role="Resource Speaker"
                  url="https://www.rivervalleyirregulars.com"
               />
               <EventRow
                  date="AUG 2026"
                  title="Named Top 12 Winner — 2026 FWT Travel Photo Contest"
                  location="Global · Filipino World Travelers"
                  role="Top 12 Winner"
                  url="https://filipinoworldtravelers.com/activities/2026-fwt-travel-photo-contest/2026-winners"
               />
               <EventRow
                  date="SEP 2026"
                  title="Joined the RCManila Foundation as a Lifetime Member"
                  location="Rotary Club of Manila · Manila, Philippines"
                  role="Lifetime Member"
                  url="https://www.rotarymanila.org/"
               />
               <EventRow
                  date="SEP 2026"
                  title="Welcomed as a Member of Filipino World Travelers"
                  location="Global · Filipino World Travelers"
                  role="Member"
                  url="https://www.facebook.com/share/p/1JGrEQWTCw/"
               />
               <EventRow
                  date="SEP 2026"
                  title="Featured in RFP Philippines’ Real Finance People"
                  location="RFP Philippines · Philippines"
                  role="Featured RFP®"
                  url="https://rfp.ph/real-finance-people-myles-y-tan-rfp/"
               />
               <EventRow
                  date="OCT 2026"
                  title="Named STAR Rotarian of the Quarter — Rotary Club of Manila"
                  location="Fairmont Hotel Makati · Makati City"
                  role="STAR Rotarian of the Quarter"
                  url="https://www.rotarymanila.org/"
               />
               <EventRow
                  date="OCT 2026"
                  title="Chairman of “Beyond Limits” Art Exhibit"
                  location="LRI Design Plaza, Makati City"
                  role="Project Chairman"
                  url="https://rcmanila.org/events/beyond-limits-art-exhibit-2026"
               />
               <EventRow
                  date="OCT 2026"
                  title="Became the 100th Member of Filipino World Travelers"
                  location="Global · Filipino World Travelers"
                  role="100th Member"
                  url="https://www.facebook.com/share/p/1GvZia72hb/"
               />
               <EventRow
                  date="OCT 2026"
                  title="Represented Rotary Club of Manila at Palo Kontra Polio"
                  location="The Dink Loft, Marikina City"
                  role="Participant"
                  url="https://rcmanila.org/balita/4112/rotary-club-of-manila-joins-palo-kontra-polio-of-rotary-district-3800"
               />
               <EventRow
                  date="NOV 2026"
                  title="Featured in Balita Issue No. 4114 as STAR Rotarian"
                  location="Rotary Club of Manila · Manila, Philippines"
                  role="Featured Rotarian"
                  url="https://rcmanila.org/balita/4114/star-rotarian-myles-yeo-tan"
               />
               <EventRow
                  date="NOV 2026"
                  title="Won the JCI Grand Slam Award — All Four JCI Area Conferences"
                  location="Spain · Antigua · Côte d’Ivoire · Japan"
                  role="2026 JCI Grand Slammer"
                  url="https://theasianpearl.com/%f0%9f%8c%8d%f0%9f%8f%86-from-manila-to-the-world-against-all-odds/"
               />
               <EventRow
                  date="NOV 2026"
                  title="Named to TradeFlock’s Asia’s 40 Under 40 2026"
                  location="TradeFlock · Asia"
                  role="Honoree"
                  url="https://www.tradeflockasia.com/myles-yeo-tan-asias-40-under-40-2026/"
               />
               <EventRow
                  date="NOV 2026"
                  title="Recognized as Rotary Major Donor Level 1"
                  location="Intramuros · Manila, Philippines"
                  role="Major Donor"
                  url="/blogs/rotary-major-donor-level-1-rotary-club-of-manila-2026"
               />
               <EventRow
                  date="DEC 2026"
                  title="Featured in Balita Issue No. 4116"
                  location="Rotary Club of Manila · Manila, Philippines"
                  role="Featured Rotarian"
                  url="https://rcmanila.org/balita/4116/pagpugay-the-rotary-foundation-gala-night"
               />
               <EventRow
                  date="DEC 2026"
                  title="Featured in BitPinas’ 2026 Year in Review"
                  location="BitPinas · Philippines"
                  role="Interviewee"
                  url="https://bitpinas.com/feature/2026-year-in-review-myles-tan/"
               />
            </div>
         </div>
      </section>

      {/* CTA */}
      <section className="bg-[#ed5128] py-24 px-5 text-white">
         <div className="max-w-[1600px] mx-auto flex flex-col items-center text-center gap-8">
            <h2 className="font-darker font-semibold text-5xl md:text-[64px] leading-[0.9]">Invite Myles to Your Next Event</h2>
            <p className="font-poppins text-white/90 text-lg max-w-2xl">
               Whether it&apos;s a church service, corporate conference, or youth seminar, Myles brings a message of hope, wisdom, and empowerment.
            </p>
            <Link href="/contact" className="cursor-pointer">
               <Button className="bg-white text-[#ed5128] hover:bg-gray-100 h-14 px-10 text-lg font-bold rounded-none uppercase mt-4">
                  BOOK NOW
               </Button>
            </Link>
         </div>
      </section>

    </main>
  );
}

function VideoCard({ image, title, type, duration, url, description }: { image: StaticImageData, title: string, type: string, duration: string, url: string, description?: string }) {
   return (
      <Link href={url} target="_blank" rel="noopener noreferrer" className="flex flex-col gap-4 group cursor-pointer">
         <div className="relative w-full h-[240px] overflow-hidden bg-gray-900 rounded-sm">
            <Image src={image} alt={title} fill className="object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" sizes="(max-width: 768px) 100vw, 33vw" />
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center group-hover:bg-[#ed5128] transition-colors">
                  <Play size={20} className="fill-white text-white ml-1" />
               </div>
            </div>
            <div className="absolute bottom-3 right-3 bg-black/80 text-white text-xs px-2 py-1 rounded-sm font-inter">
               {duration}
            </div>
         </div>
         <div className="flex flex-col gap-2">
            <span className="font-poppins font-bold text-xs text-[#ed5128] tracking-wider uppercase">{type}</span>
            <h3 className="font-darker font-semibold text-2xl leading-none text-black group-hover:text-[#ed5128] transition-colors">{title}</h3>
            {description && (
               <p className="font-inter text-[#575756] text-sm leading-relaxed">{description}</p>
            )}
         </div>
      </Link>
   )
}

function TopicItem({ title }: { title: string }) {
   return (
      <div className="flex items-start gap-4">
         <div className="mt-1">
            <CheckCircle size={20} className="text-[#ed5128]" />
         </div>
         <span className="font-darker font-semibold text-2xl text-black">{title}</span>
      </div>
   )
}

function EventRow({ date, title, location, role, url }: { date: string, title: string, location: string, role: string, url?: string }) {
   const content = (
      <div className="flex flex-col md:flex-row md:items-center justify-between py-8 border-b border-gray-200 gap-4 hover:bg-gray-50 transition-colors px-4 cursor-pointer">
         <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-12 flex-1">
            <span className="font-poppins font-bold text-[#ed5128] w-40 shrink-0">{date}</span>
            <span className="font-darker font-semibold text-3xl text-black">{title}</span>
         </div>
         <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-12 text-[#575756] font-inter text-sm md:text-base">
            <div className="flex items-center gap-2 w-40">
               <MapPin size={18} /> {location}
            </div>
            <div className="flex items-center gap-2 w-40">
               <Calendar size={18} /> {role}
            </div>
         </div>
      </div>
   )

   if (url) {
      return (
         <Link href={url} target="_blank" rel="noopener noreferrer">
            {content}
         </Link>
      )
   }

   return content
}
