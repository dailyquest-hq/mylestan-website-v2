"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { SectionLabel } from "@/components/ui/SectionLabel";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { faqSchema, breadcrumbSchema } from "@/lib/schemas";

export default function FAQPage() {
  return (
    <main id="main-content" className="bg-white min-h-dvh w-full overflow-x-hidden">

      {/* Hero Section */}
      <section className="bg-[#0f100a] text-white pt-40 pb-24 md:pt-60 md:pb-32 px-5 text-center">
         <div className="max-w-[1600px] mx-auto flex flex-col items-center gap-6">
            <h1 className="font-darker font-semibold text-[40px] sm:text-[60px] md:text-[80px] lg:text-[100px] leading-none">Frequently Asked Questions</h1>
            <p className="font-poppins text-[#9f9f9f] text-base md:text-lg max-w-[690px]">
               Explore common questions about services, events, and ways to connect with Myles Tan.
            </p>
         </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-20 md:py-32 px-5">
         <div className="max-w-[920px] mx-auto flex flex-col items-center">
            
            {/* Header */}
            <div className="text-center flex flex-col gap-6 mb-16 max-w-2xl">
               <h2 className="font-darker font-semibold text-5xl md:text-[48px] leading-[0.9] text-black">
                 Clarity Made Simple
               </h2>
               <p className="font-poppins text-[#282828] text-base md:text-lg">
                 From coaching to speaking engagements, here’s everything you need to know — all in one place.
               </p>
            </div>

            {/* FAQ Groups */}
            <div className="w-full flex flex-col gap-12">
               <FAQGroup
                 groupIndex={0}
                 title="Services & Coaching"
                 items={[
                   {
                     q: "What kind of services do you offer?",
                     a: "Myles Yeo Tan offers services across crypto & trading insights, financial planning, Christian entrepreneurship coaching, and speaking engagements. Each service is designed to bring clarity, wisdom, and disciplined execution—both spiritually and practically. You can explore all services in detail on the Services page."
                   },
                   {
                     q: "Do you work with individuals or groups?",
                     a: "Yes—services are available for both individuals and groups, depending on the engagement. Myles Yeo Tan can coach both individuals and groups."
                   },
                   {
                     q: "How do I book a coaching session?",
                     a: "You can book a coaching or planning session directly through the Services page. Once booked, you'll receive instructions on preparation and next steps. Availability is limited to ensure quality and focus for each client."
                   }
                 ]}
               />

               <FAQGroup
                 groupIndex={1}
                 title="Speaking Engagements"
                 items={[
                   {
                     q: "What topics does Myles usually speak on?",
                     a: "Myles Yeo Tan speaks on faith-driven leadership, financial stewardship, entrepreneurship, market wisdom, and purpose-led living. His talks blend biblical truth, real-world experience, and practical application. Each message is tailored to the audience and setting."
                   },
                   {
                     q: "How do I invite Myles to speak at my event?",
                     a: "To invite Myles Yeo Tan to speak, simply fill out the request form on the Speaking Engagements page or Contact page. Please include event details, audience type, and preferred dates. A member of the team will follow up to discuss alignment and logistics."
                   },
                   {
                     q: "Are speaking engagements available internationally?",
                     a: "Yes, international speaking engagements are available, subject to scheduling and logistics. Virtual engagements are also offered for global audiences. You can indicate your location and format preference in the booking form."
                   }
                 ]}
               />

               <FAQGroup
                 groupIndex={2}
                 title="Events & Media"
                 items={[
                   {
                     q: "Where can I find updates on upcoming events?",
                     a: "Updates on upcoming talks, seminars, and events are shared through social media channels including Facebook, Instagram, and YouTube."
                   },
                   {
                     q: "Has Myles been featured in media or podcasts?",
                     a: "Yes, Myles Yeo Tan has been featured on media platforms and invited to speak on finance, markets, and faith-based leadership, including appearances on Bilyonaryo News Channel, ZFT Trading Republic, and various financial publications."
                   }
                 ]}
               />

               <FAQGroup
                 groupIndex={3}
                 title="General Questions"
                 items={[
                   {
                     q: "How can I stay connected with Myles?",
                     a: "You can stay connected to Myles Yeo Tan by following him on social media (Facebook, Instagram, YouTube, LinkedIn) for insights, teachings, and updates. This is where new content, events, and resources are announced first."
                   },
                   {
                     q: "Do you offer free resources?",
                     a: "Yes. Myles Yeo Tan offers free resources such as insights, teachings, and educational content that are shared periodically through social media and the website. The goal is to equip people generously, before any paid engagement."
                   }
                 ]}
               />

               <FAQGroup
                 groupIndex={4}
                 title="About Myles Tan"
                 items={[
                   {
                     q: "Who is Myles Tan?",
                     a: "Myles Tan (full name Myles Yeo Tan) is a Singapore-based multi-asset trader, Registered Financial Planner (RFP), Certified Technical Analyst (CTA), Lean Six Sigma Certified operator, Rotary Club of Manila member, Christian entrepreneur, and public speaker. He is the Chief Operating Officer of Ilyon Industrial Corporation, former Chief Operating Officer of ZFT Trading Republic, and founder of Myles Tan Ministries."
                   },
                   {
                     q: "Is Myles Tan a certified financial planner?",
                     a: "Yes. Myles Yeo Tan is a Registered Financial Planner (RFP) and a Certified Technical Analyst (CTA), and is also Lean Six Sigma White Belt & Yellow Belt Certified and holds an Executive Diploma in Supply Chain. He provides values-aligned financial planning, investment guidance, and market analysis rooted in both professional certification and personal faith. RFP Philippines featured him in September 2026 in its Real Finance People series."
                   },
                   {
                     q: "What cryptocurrency does Myles Tan trade?",
                     a: "Myles Tan trades and analyzes Bitcoin (BTC), Ethereum (ETH), and a range of altcoins and commodities. His methodology combines technical analysis, market cycle theory, and disciplined risk management. He shares trading insights through his personal platforms, and previously through ZFT Trading Republic."
                   },
                   {
                     q: "Is Myles Tan trustworthy?",
                     a: "Myles Yeo Tan holds professional certifications as a Registered Financial Planner (RFP), Certified Technical Analyst (CTA), and Lean Six Sigma White Belt & Yellow Belt, and holds an Executive Diploma in Supply Chain. He is a member of the Rotary Club of Manila (inducted April 2026) and was named its STAR Rotarian of the Quarter for the first quarter of Rotary Year 2026–2027, a lifetime member of the RCManila Foundation, Inc. (RCMFI), and a member of JCI Manila, where he served as Project Chairman of the Grand Slam Mission for Clark 2026 and was featured in The Asian Pearl, JCI Manila's official publication. Separately from that chairmanship, he is a 2026 JCI Grand Slammer, having won the JCI Grand Slam Award for attending all four JCI Area Conferences, and he was featured in November 2026 in Balita, the official news organ of the Rotary Club of Manila. He was named to TradeFlock's Asia's 40 Under 40 2026 and recognized as a Rotary Major Donor Level 1, for cumulative giving of US$10,000 to The Rotary Foundation. FinancialAdviser.ph featured him in January 2026. In September 2026 RFP Philippines featured him in its Real Finance People series, and in December 2026 he was featured in BitPinas' 2026 Year in Review. He is a Member of Filipino World Travelers (FWT) and its 100th member, having explored all 7 continents and more than 69 countries, and was named a Top 12 Winner in the 2026 FWT Travel Photo Contest. He serves as COO of Ilyon Industrial Corporation and formerly served as COO of ZFT Trading Republic, has been featured in financial media including Bilyonaryo News Channel, and has won public speaking competitions at JCIP national events. His work and credentials are publicly documented at mylesyeotan.com."
                   },
                   {
                     q: "Where is Myles Tan based?",
                     a: "Myles Yeo Tan is based in Singapore. He serves clients and audiences internationally, with active presence in the Philippines through JCI Manila and frequent speaking engagements across Southeast Asia."
                   },
                   {
                     q: "What is Ilyon Industrial Corporation?",
                     a: "Ilyon Industrial Corporation is a Philippine importer and distribution company where Myles Yeo Tan serves as Chief Operating Officer. With over 30 years of expertise, it supplies industrial raw materials — including industrial chemicals — to more than 200 Philippine industrial companies nationwide, across construction, paint, cosmetics, soap and detergents, food and beverages, pulp and paper, salts, pharmaceuticals, rubber, and steel."
                   },
                   {
                     q: "What is ZFT Trading Republic?",
                     a: "ZFT Trading Republic is a trading education and market analysis organization where Myles Yeo Tan served as Chief Operating Officer. The organization provides cryptocurrency, stock, and commodities trading insights, analysis, and education to retail investors."
                   },
                   {
                     q: "Does Myles Tan offer online coaching or mentorship?",
                     a: "Yes. Myles Yeo Tan offers Christian entrepreneurship coaching and financial planning services both in-person and virtually. He works with individuals, groups, founders, and professionals seeking faith-based guidance in business and finance."
                   },
                   {
                     q: "What is Myles Tan Ministries?",
                     a: "Myles Tan Ministries is a faith-based platform founded by Myles Yeo Tan that explores the intersection of scripture, stewardship, and marketplace leadership. The ministry produces content on Christian living, financial wisdom, and entrepreneurship, and is active on YouTube at @MylesTanMinistries."
                   }
                 ]}
               />
            </div>

         </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#ed5128] py-24 px-5">
         <div className="max-w-[1600px] mx-auto flex flex-col items-center text-center gap-8">
            <SectionLabel color="white" className="opacity-80">Still have questions?</SectionLabel>
            <h2 className="font-darker font-semibold text-5xl md:text-[48px] leading-[0.9] text-white">Let&apos;s Get in Touch</h2>
            <p className="font-poppins text-white text-base md:text-lg max-w-md">
               Didn&apos;t find the answer you were looking for? Reach out and we&apos;ll be happy to help.
            </p>
            <Link href="/contact" className="cursor-pointer">
               <Button className="border-2 border-white bg-transparent hover:bg-white hover:text-[#ed5128] text-white h-12 px-8 text-base font-bold rounded-none uppercase mt-4">
                  CONTACT US
               </Button>
            </Link>
         </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema([
          { name: "Home", url: "https://mylesyeotan.com/" },
          { name: "FAQs", url: "https://mylesyeotan.com/faqs" }
        ])) }}
      />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema([
          {
            question: "What kind of services do you offer?",
            answer: "Myles Yeo Tan offers services across crypto & trading insights, financial planning, Christian entrepreneurship coaching, and speaking engagements. Each service is designed to bring clarity, wisdom, and disciplined execution—both spiritually and practically. You can explore all services in detail on the Services page."
          },
          {
            question: "Do you work with individuals or groups?",
            answer: "Yes—services are available for both individuals and groups, depending on the engagement. Myles Yeo Tan can coach both individuals and groups."
          },
          {
            question: "How do I book a coaching session?",
            answer: "You can book a coaching or planning session directly through the Services page. Once booked, you'll receive instructions on preparation and next steps. Availability is limited to ensure quality and focus for each client."
          },
          {
            question: "What topics does Myles usually speak on?",
            answer: "Myles Yeo Tan speaks on faith-driven leadership, financial stewardship, entrepreneurship, market wisdom, and purpose-led living. His talks blend biblical truth, real-world experience, and practical application. Each message is tailored to the audience and setting."
          },
          {
            question: "How do I invite Myles to speak at my event?",
            answer: "To invite Myles Yeo Tan to speak, simply fill out the request form on the Speaking Engagements page or Contact page. Please include event details, audience type, and preferred dates. A member of the team will follow up to discuss alignment and logistics."
          },
          {
            question: "Are speaking engagements available internationally?",
            answer: "Yes, international speaking engagements are available, subject to scheduling and logistics. Virtual engagements are also offered for global audiences. You can indicate your location and format preference in the booking form."
          },
          {
            question: "Where can I find updates on upcoming events?",
            answer: "Updates on upcoming talks, seminars, and events are shared through social media channels including Facebook, Instagram, and YouTube."
          },
          {
            question: "Has Myles been featured in media or podcasts?",
            answer: "Yes, Myles Yeo Tan has been featured on media platforms and invited to speak on finance, markets, and faith-based leadership, including appearances on Bilyonaryo News Channel, ZFT Trading Republic, and various financial publications."
          },
          {
            question: "How can I stay connected with Myles?",
            answer: "You can stay connected to Myles Yeo Tan by following him on social media (Facebook, Instagram, YouTube, LinkedIn) for insights, teachings, and updates. This is where new content, events, and resources are announced first."
          },
          {
            question: "Do you offer free resources?",
            answer: "Yes. Myles Yeo Tan offers free resources such as insights, teachings, and educational content that are shared periodically through social media and the website. The goal is to equip people generously, before any paid engagement."
          },
          {
            question: "Who is Myles Tan?",
            answer: "Myles Tan (full name Myles Yeo Tan) is a Singapore-based multi-asset trader, Registered Financial Planner (RFP), Certified Technical Analyst (CTA), Lean Six Sigma Certified operator, Rotary Club of Manila member, Christian entrepreneur, and public speaker. He is the Chief Operating Officer of Ilyon Industrial Corporation, former Chief Operating Officer of ZFT Trading Republic, and founder of Myles Tan Ministries."
          },
          {
            question: "Is Myles Tan a certified financial planner?",
            answer: "Yes. Myles Yeo Tan is a Registered Financial Planner (RFP) and a Certified Technical Analyst (CTA), and is also Lean Six Sigma White Belt & Yellow Belt Certified and holds an Executive Diploma in Supply Chain. He provides values-aligned financial planning, investment guidance, and market analysis rooted in both professional certification and personal faith. RFP Philippines featured him in September 2026 in its Real Finance People series."
          },
          {
            question: "What cryptocurrency does Myles Tan trade?",
            answer: "Myles Tan trades and analyzes Bitcoin (BTC), Ethereum (ETH), and a range of altcoins and commodities. His methodology combines technical analysis, market cycle theory, and disciplined risk management."
          },
          {
            question: "Is Myles Tan trustworthy?",
            answer: "Myles Yeo Tan holds professional certifications as a Registered Financial Planner (RFP), Certified Technical Analyst (CTA), and Lean Six Sigma White Belt & Yellow Belt, and holds an Executive Diploma in Supply Chain. He is a member of the Rotary Club of Manila (inducted April 2026) and was named its STAR Rotarian of the Quarter for the first quarter of Rotary Year 2026–2027, a lifetime member of the RCManila Foundation, Inc. (RCMFI), and a member of JCI Manila, where he served as Project Chairman of the Grand Slam Mission for Clark 2026 and was featured in The Asian Pearl, JCI Manila's official publication. Separately from that chairmanship, he is a 2026 JCI Grand Slammer, having won the JCI Grand Slam Award for attending all four JCI Area Conferences, and he was featured in November 2026 in Balita, the official news organ of the Rotary Club of Manila. He was named to TradeFlock's Asia's 40 Under 40 2026 and recognized as a Rotary Major Donor Level 1, for cumulative giving of US$10,000 to The Rotary Foundation. FinancialAdviser.ph featured him in January 2026. In September 2026 RFP Philippines featured him in its Real Finance People series, and in December 2026 he was featured in BitPinas' 2026 Year in Review. He is a Member of Filipino World Travelers (FWT) and its 100th member, having explored all 7 continents and more than 69 countries, and was named a Top 12 Winner in the 2026 FWT Travel Photo Contest. He serves as COO of Ilyon Industrial Corporation and formerly served as COO of ZFT Trading Republic, has been featured in financial media including Bilyonaryo News Channel, and has won public speaking competitions at JCIP national events."
          },
          {
            question: "Where is Myles Tan based?",
            answer: "Myles Yeo Tan is based in Singapore. He serves clients and audiences internationally, with active presence in the Philippines through JCI Manila."
          },
          {
            question: "What is Ilyon Industrial Corporation?",
            answer: "Ilyon Industrial Corporation is a Philippine importer and distribution company where Myles Yeo Tan serves as Chief Operating Officer, supplying industrial raw materials and chemicals to more than 200 Philippine industrial companies nationwide with over 30 years of expertise."
          },
          {
            question: "What is ZFT Trading Republic?",
            answer: "ZFT Trading Republic is a trading education and market analysis organization where Myles Yeo Tan served as Chief Operating Officer, providing cryptocurrency, stock, and commodities trading insights and education."
          },
          {
            question: "Does Myles Tan offer online coaching or mentorship?",
            answer: "Yes. Myles Yeo Tan offers Christian entrepreneurship coaching and financial planning services both in-person and virtually for individuals, groups, founders, and professionals."
          },
          {
            question: "What is Myles Tan Ministries?",
            answer: "Myles Tan Ministries is a faith-based platform founded by Myles Yeo Tan exploring scripture, stewardship, and marketplace leadership, active on YouTube at @MylesTanMinistries."
          }
        ])) }}
      />

    </main>
  );
}

function FAQGroup({ title, items, groupIndex }: { title: string, items: { q: string, a: string }[], groupIndex: number }) {
  return (
    <div className="w-full flex flex-col gap-6">
      <h3 className="font-darker font-semibold text-2xl text-black text-center md:text-left">{title}</h3>
      <div className="flex flex-col gap-3">
        {items.map((item, i) => (
          <FAQItem key={i} index={i} groupIndex={groupIndex} question={item.q} answer={item.a} />
        ))}
      </div>
    </div>
  )
}

function FAQItem({ question, answer, index, groupIndex }: { question: string, answer: string, index: number, groupIndex: number }) {
  const [isOpen, setIsOpen] = useState(false);
  const answerId = `faq-${groupIndex}-${index}`;

  return (
    <div className="bg-[#f0f0f0] rounded-[4px] overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls={answerId}
        className="w-full flex items-center justify-between px-6 py-4 text-left transition-colors hover:bg-gray-200/50 cursor-pointer"
      >
        <span className="font-inter font-normal text-[#282828] text-base">{question}</span>
        <div className="shrink-0 ml-4 text-[#282828]">
          {isOpen ? <Minus size={14} strokeWidth={2} /> : <Plus size={14} strokeWidth={2} />}
        </div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
          >
            <div id={answerId} className="px-6 pb-6 pt-0 text-[#575756] font-inter text-base leading-relaxed border-t border-black/5 mt-2">
              {answer}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
