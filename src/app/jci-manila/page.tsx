import type { Metadata } from "next";
import Image from "next/image";
import { SectionLabel } from "@/components/ui/SectionLabel";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Trophy, Award } from "lucide-react";
import imgAreaconTeam from "@/assets/jci/areacon-2019-champion-team.jpg";
import imgAreaconStage from "@/assets/jci/areacon-2019-stage.jpg";
import imgNatconAssembly from "@/assets/jci/natcon-2019-general-assembly.jpg";
import imgNatconStage from "@/assets/jci/natcon-2019-stage.jpg";
import imgJciGrandSlam from "@/assets/media-speaking/jci-grand-slam-november-2026.jpg";

export const metadata: Metadata = {
  title: "Myles Yeo Tan | JCI Manila Achievements, Leadership, and Public Speaking Champion Philippines",
  description:
    "Discover the JCI Manila achievements of Myles Yeo Tan — 2019 JCI Area 2 Public Speaking Champion, NATCON 1st Runner-Up, 2026 JCI Grand Slammer, and Project Chairman of the Grand Slam Mission for Clark 2026. A decade-long record of leadership, training, ONTO projects, Sea of Life, and community-building within JCI Philippines.",
  keywords: [
    "Myles Yeo Tan JCI Manila",
    "Myles Tan JCI Philippines",
    "JCI Manila achievements",
    "JCI Manila leader Philippines",
    "JCI Philippines member achievements",
    "Sea of Life JCI",
    "JCI public speaking champion Philippines",
    "JCI Area 2 speech contest champion 2019",
    "JCI AreaCon 2019 public speaking winner",
    "JCI Philippines National Convention 2019 runner-up",
    "JCI NATCON 2019 public speaking",
    "JCI Manila Area 2 Convention speech contest",
    "Marco Polo Hotel Ortigas speech contest",
    "Myles Yeotan public speaking champion",
    "JCI Philippines NATCON Naga City 2019",
    "71st JCI Philippines National Convention public speaking",
    "Clark 2026 JCI World Congress Philippines",
    "Grand Slam Mission Clark 2026",
    "Myles Tan Clark 2026 Project Chairman",
    "The Asian Pearl JCI Manila feature",
    "Myles Tan JCI Grand Slammer",
    "2026 JCI Manila Grand Slammers",
    "JCI Grand Slam Award 2026",
    "JCI World Congress 2026 bid Philippines",
  ],
  alternates: {
    canonical: "/jci-manila",
  },
  openGraph: {
    title: "Myles Yeo Tan | JCI Manila Achievements, Leadership, and Public Speaking Champion Philippines",
    description:
      "2019 JCI Area 2 Public Speaking Champion, NATCON 1st Runner-Up, 2026 JCI Grand Slammer, and Project Chairman of the Grand Slam Mission for Clark 2026. A decade-plus record of leadership, service, and community impact within JCI Manila and JCI Philippines.",
    url: "https://mylesyeotan.com/jci-manila",
    type: "profile",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Myles Yeo Tan JCI Manila public speaking champion and leader in JCI Philippines",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Myles Yeo Tan | JCI Manila Achievements, Leadership, and Public Speaking Champion Philippines",
    description:
      "2019 JCI Area 2 Public Speaking Champion, NATCON 1st Runner-Up, 2026 JCI Grand Slammer, and Project Chairman of the Grand Slam Mission for Clark 2026. A decade-plus record of leadership, service, and community impact within JCI Manila and JCI Philippines.",
    images: ["/og-image.jpg"],
  },
};

const projects = [
  {
    title: "Sea of Life",
    category: "Environmental Initiative",
    description:
      "Another defining contribution of Myles Yeo Tan in JCI Manila is his involvement in Sea of Life, an environmentally relevant initiative connected to marine and underwater impact. As a PADI scuba diver, Myles brought both personal passion and environmental awareness into service by helping champion projects involving the planting of artificial domes underwater. This gave his JCI work a unique edge: combining leadership, sustainability, and hands-on action. In a country like the Philippines, where marine ecosystems matter deeply, this kind of project stands out as a meaningful expression of both civic responsibility and JCI values.",
  },
  {
    title: "ONTO Projects",
    category: "Cross-Chapter Leadership",
    description:
      "One of the most distinctive areas of Myles Tan's service in JCI Manila is his work on ONTO, a series of memorable and relationship-driven trips that helped deepen ties with sister chapters. These ONTO initiatives were more than social travel experiences. They helped strengthen brotherhood, improve collaboration, and open doors for future partnerships, joint projects, and recognition opportunities for the chapter. Through ONTO Cebu, ONTO Davao, ONTO CDO, ONTO Legazpi, and later international chapter-linking efforts such as ONTO Malaga, ONTO Antigua and ONTO Abidjan, Myles Yeo Tan helped create meaningful connections that supported the wider mission of JCI Manila and JCI Philippines.",
  },
  {
    title: "Grand Slam Mission for Clark 2026",
    category: "World Congress Campaign",
    description:
      "As Project Chairman, Myles led a global promotional campaign representing the Philippines' bid to host JCI World Congress 2026 in Clark, Pampanga. Traveling across continents — Malaga, Antigua, and Abidjan — the delegation built international relationships and presented Filipino hospitality on the world stage. The mission was featured in The Asian Pearl, JCI Manila's official publication, as a defining example of purposeful, authentic leadership.",
    url: "https://theasianpearl.com/project-chairman-myles-tan-and-the-grand-slam-mission-for-clark-2026/",
  },
  {
    title: "Commissioner for Training",
    category: "Chapter Role",
    description:
      "Appointed as Commissioner for Training, Myles took direct responsibility for member development within JCI Manila — shaping the skills, confidence, and leadership capacity of the chapter's membership through structured programs and mentorship.",
  },
  {
    title: "AVANTE Training Series",
    category: "Training & Development",
    description:
      "Myles chaired AVANTE — a flagship training program — as well as a Series of Seminars designed to elevate the professional and personal growth of JCI Manila members. His commitment to training reflects his broader belief that great organizations are built through people development.",
  },
];

const awards = [
  {
    year: "2019",
    event: "JCIP Area Conference",
    award: "1st Place Public Speaking Champion",
    Icon: Trophy,
  },
  {
    year: "2019",
    event: "JCIP National Convention",
    award: "1st Runner-Up Public Speaking Champion",
    Icon: Award,
  },
];

const trainingRoles = [
  "Commissioner for Training — JCI Manila",
  "Chair, AVANTE Training Program",
  "Chair, Series of Seminars",
  "Active in Metro Area Public Speaking Circuit",
];

const achievements = [
  "2026 JCI Grand Slammer — won the JCI Grand Slam Award for attending all four JCI Area Conferences",
  "Long-time JCI Manila member since 2012",
  "Active leadership and service record within JCI Philippines",
  "Led multiple ONTO initiatives that strengthened sister-chapter ties",
  "Helped champion Sea of Life environmental and underwater impact projects",
  "Served as Commissioner for Training",
  "Chaired AVANTE training and a Series of Seminars",
  "Active in Metro Area Public Speaking circuit",
  "2019 JCIP Area Conference — Public Speaking Champion",
  "2019 JCIP National Convention — Public Speaking 1st Runner-Up",
  "Consistent participation in major JCI Philippines conferences and conventions",
  "Represented JCI Manila at ASPAC and World Congress-related platforms",
  "Project Chairman, Grand Slam Mission for Clark 2026 — featured in The Asian Pearl, JCI Manila's official publication",
];

export default function JCIPage() {
  return (
    <main id="main-content" className="bg-white min-h-dvh w-full overflow-x-hidden">

      {/* Hero Section */}
      <section className="bg-[#0f100a] text-white pt-40 pb-24 md:pt-60 md:pb-32 px-5 text-center">
        <div className="max-w-[1600px] mx-auto flex flex-col items-center gap-6">
          <SectionLabel color="white">JCI Manila · JCI Philippines</SectionLabel>
          <h1 className="font-darker font-semibold text-[40px] sm:text-[60px] md:text-[80px] lg:text-[100px] leading-[0.95]">
            Myles Yeo Tan: JCI Manila Achievements, Leadership, and Service in the Philippines
          </h1>
          <p className="font-poppins text-[#9f9f9f] text-base md:text-lg max-w-[690px] leading-relaxed">
            Myles Yeo Tan JCI Manila — a decade-long record of leadership, service, and community impact built within one of the Philippines&apos; most respected young leaders&apos; organizations. As Myles Tan JCI Philippines member since 2012, his consistent presence across projects, training, and public speaking speaks for itself.
          </p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="bg-white text-[#282828] py-20 md:py-32 px-5">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">

            {/* Left: Copy */}
            <div className="w-full lg:w-[60%] flex flex-col gap-6">
              <SectionLabel color="orange">JCI Manila Leadership Journey</SectionLabel>
              <h2 className="font-darker font-semibold text-4xl md:text-[60px] leading-[0.9]">
                A Decade of Service Inside JCI Manila
              </h2>
              <div className="font-inter text-lg text-[#282828] leading-relaxed space-y-5">
                <p className="text-justify">
                  Myles Yeo Tan is a long-serving JCI Manila member whose leadership journey in JCI Philippines reflects years of active service, project chairmanship, training involvement, public speaking excellence, and chapter-building initiatives. As a member who joined the JCI movement in the Philippines in 2012, Myles has built a reputation not only as a business leader, but also as a committed Jaycee who has contributed meaningfully to the growth, brotherhood, and project culture of JCI Manila.
                </p>
                <p className="text-justify">
                  Throughout his years in JCI Manila, Myles Yeo Tan has taken on a wide range of leadership and project roles that demonstrate versatility, initiative, and long-term commitment. His body of work includes major involvement in ONTO projects, Sea of Life initiatives, training programs, seminars, public speaking, and chapter-to-chapter relationship building. These roles reflect the spirit of JCI Philippines leadership: developing young leaders who create positive change in their communities while building strong organizations and lasting networks.
                </p>
              </div>
            </div>

            {/* Right: Stat Cards */}
            <div className="w-full lg:w-[40%] grid grid-cols-2 gap-5">
              {[
                { value: "2012", label: "JCI Manila Member Since" },
                { value: "10+", label: "Years of Active Service" },
                { value: "ONTO", label: "Projects Led & Supported" },
                { value: "JCI PH", label: "National & Area Presence" },
              ].map(({ value, label }) => (
                <div
                  key={label}
                  className="bg-[#0f100a] text-white p-8 flex flex-col justify-center"
                >
                  <div className="font-darker font-bold text-5xl text-[#ed5128] mb-2 leading-none whitespace-nowrap">
                    {value}
                  </div>
                  <div className="font-inter text-sm text-white/60 leading-snug">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="bg-[#0f100a] text-white py-20 md:py-32 px-5">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col items-center text-center gap-6 mb-16">
            <SectionLabel color="white">ONTO Projects &amp; Chapter Roles</SectionLabel>
            <h2 className="font-darker font-semibold text-4xl md:text-[60px] leading-[0.9]">
              Projects That Shaped the Chapter
            </h2>
            <p className="font-poppins text-[#9f9f9f] text-base md:text-lg max-w-2xl leading-relaxed">
              From environmental service to training programs, Myles Yeo Tan&apos;s JCI Manila
              contributions span the full breadth of what it means to build a chapter.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {projects.map((project) => {
              const inner = (
                <div className="border border-white/10 p-8 hover:border-[#ed5128] transition-colors duration-300 h-full">
                  <div className="text-[#ed5128] text-sm font-inter font-semibold tracking-wider uppercase mb-3">
                    {project.category}
                  </div>
                  <h3 className="font-darker font-semibold text-2xl mb-4">{project.title}</h3>
                  <p className="font-inter text-white/60 leading-relaxed">{project.description}</p>
                </div>
              );
              return project.url ? (
                <Link key={project.title} href={project.url} target="_blank" rel="noopener noreferrer" className="block h-full">
                  {inner}
                </Link>
              ) : (
                <div key={project.title}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2026 JCI Grand Slam */}
      <section className="bg-[#f5f5f5] text-[#282828] py-20 md:py-32 px-5">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
            <div className="w-full lg:w-[55%] flex flex-col gap-6">
              <SectionLabel color="orange">JCI Grand Slam · 2026</SectionLabel>
              <h2 className="font-darker font-semibold text-4xl md:text-[56px] leading-[0.9]">
                Myles Tan, 2026 JCI Grand Slammer
              </h2>
              <div className="font-inter text-lg text-[#282828] leading-relaxed space-y-5">
                <p>
                  Myles Yeo Tan won the JCI Grand Slam Award in 2026 by attending all four JCI Area Conferences across every region of the world — in Spain, Antigua, Côte d&apos;Ivoire, and Japan.
                </p>
                <p>
                  The four 2026 JCI Manila Grand Slammers reported by The Asian Pearl are Luis Angelo &ldquo;LA&rdquo; Sevilla, Atty. Jerik Jacoba, Keon Chester Chan, and Myles Yeo Tan.
                </p>
                <p>
                  <strong>Grand Slammer status and project chairmanship are different things.</strong> The Grand Slam is earned by attending all four conferences. Project Chairman of the Grand Slam Mission for Clark 2026 is a separate leadership role Myles held in the campaign for JCI World Congress 2026.
                </p>
              </div>
              <Link href="https://theasianpearl.com/%f0%9f%8c%8d%f0%9f%8f%86-from-manila-to-the-world-against-all-odds/" target="_blank" rel="noopener noreferrer" className="self-start font-poppins font-bold text-sm uppercase tracking-wider text-[#ed5128] underline underline-offset-4">
                Read The Asian Pearl Story
              </Link>
            </div>
            <div className="w-full lg:w-[45%]">
              <div className="relative w-full aspect-[3/2] overflow-hidden">
                <Image
                  src={imgJciGrandSlam}
                  alt="JCI members holding JCI Grand Slam 2026 belts at a gathering"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AreaCon Championship Story */}
      <section className="bg-white text-[#282828] py-20 md:py-32 px-5">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

            {/* Left: Story */}
            <div className="w-full lg:w-[55%] flex flex-col gap-6">
              <SectionLabel color="orange">Area 2 Championship · September 6, 2019</SectionLabel>
              <h2 className="font-darker font-semibold text-4xl md:text-[56px] leading-[0.9]">
                How Myles Won the JCI Manila AreaCon 2019 Speech Contest
              </h2>
              <div className="font-inter text-lg text-[#282828] leading-relaxed space-y-5">
                <p>
                  On September 6, 2019, at the prestigious Marco Polo Hotel in Ortigas Center, Manila, Myles Yeotan stepped onto the stage as JCI Manila&apos;s representative at the JCI Area 2 Convention speech contest — and walked off as champion.
                </p>
                <p>
                  The JCI AreaCon speech contest is not just another speaking competition. It is one of the most competitive intra-organizational public speaking platforms in the Philippines, drawing the sharpest communicators from multiple JCI chapters across the area. Every chapter sends its best. Every contestant has already outperformed their peers at the local level. The bar is extraordinarily high.
                </p>
                <p className="font-semibold text-[#ed5128]">Myles cleared it.</p>
                <p>
                  Beating out representatives from competing JCI chapters across Area 2, Myles delivered a speech that stood above the rest — earning him first place, the championship title, and — most significantly — the right to represent JCI Manila on the national stage.
                </p>
                <p>
                  Winning the JCI AreaCon isn&apos;t just a trophy. It&apos;s a mandate. As Area 2 Champion, Myles was selected to represent JCI Manila at the JCI Philippines National Convention (NATCON) — the most prestigious gathering of JCI members in the country.
                </p>
                <p>
                  His victory at Marco Polo Ortigas was not just a personal milestone — it was a moment of pride for JCI Manila, for President Luis Angelo Sevilla, and for the entire 2019 Board of Directors who trusted Myles to carry their flag.
                </p>
                <blockquote className="border-l-4 border-[#ed5128] pl-6 italic text-[#282828]/70">
                  &ldquo;Thank you Lord for guiding me in today&apos;s areacon speech contest. All the praise, honor and glory goes to him.&rdquo;
                  <span className="block mt-2 not-italic font-semibold text-[#282828] text-base">— Myles Yeotan, September 6, 2019</span>
                </blockquote>
              </div>
            </div>

            {/* Right: Photos */}
            <div className="w-full lg:w-[45%] flex flex-col gap-5">
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={imgAreaconTeam}
                  alt="Myles Yeotan and JCI Manila team holding certificates at the JCI Area 2 Convention AreaCon 2019 speech contest"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={imgAreaconStage}
                  alt="Stage projection showing Myles Tan JCI Manila Champion at the 2019 AreaCon public speaking contest"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
              <div className="bg-[#0f100a] text-white p-6">
                <div className="font-inter text-[#ed5128] text-sm font-semibold tracking-wider uppercase mb-2">Result</div>
                <div className="font-darker font-bold text-3xl mb-1">1st Place Champion</div>
                <div className="font-inter text-white/60 text-sm">JCI Area 2 Convention · Marco Polo Hotel, Ortigas · September 6, 2019</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NATCON Runner-Up Story */}
      <section className="bg-[#0f100a] text-white py-20 md:py-32 px-5">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">

            {/* Left: Photos */}
            <div className="w-full lg:w-[45%] flex flex-col gap-5">
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={imgNatconAssembly}
                  alt="Myles Yeotan and JCI Manila team at the 71st JCI Philippines National Convention General Assembly in Naga City 2019"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
              <div className="relative w-full aspect-[4/3] overflow-hidden">
                <Image
                  src={imgNatconStage}
                  alt="JCI Manila Everybody Counts banner at the 2019 JCI Philippines National Convention NATCON"
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 45vw"
                />
              </div>
              <div className="bg-white text-[#282828] p-6">
                <div className="text-[#ed5128] text-sm font-inter font-semibold tracking-wider uppercase mb-2">Result</div>
                <div className="font-darker font-bold text-3xl mb-1">1st Runner-Up</div>
                <div className="font-inter text-[#282828]/60 text-sm">71st JCI Philippines NATCON · Avenue Plaza Hotel, Naga City · October 2019</div>
              </div>
            </div>

            {/* Right: Story */}
            <div className="w-full lg:w-[55%] flex flex-col gap-6">
              <SectionLabel color="white">National Convention · October 2019</SectionLabel>
              <h2 className="font-darker font-semibold text-4xl md:text-[56px] leading-[0.9]">
                From Manila to Naga City: 1st Runner-Up at the JCI Philippines National Convention
              </h2>
              <div className="font-inter text-lg text-white/80 leading-relaxed space-y-5">
                <p>
                  In October 2019, at the 71st JCI Philippines National Convention held at Avenue Plaza Hotel in Naga City, Camarines Sur, Myles Yeotan stood among the country&apos;s elite public speakers — and finished as 1st Runner-Up in the national public speaking competition.
                </p>
                <p>
                  The national convention brings together champions from every area across the Philippines. It is the ultimate proving ground for JCI public speaking talent. In a country of over 100 million people, finishing 1st Runner-Up at the national level places Myles among the top two public speakers in all of JCI Philippines for 2019.
                </p>
                <p>
                  Myles didn&apos;t arrive in Naga by accident. He had earned his place by winning the JCI Manila Area 2 Convention speech contest — beating out representatives from competing chapters across Metro Manila. He arrived carrying the trust and pride of his chapter, and he delivered.
                </p>
                <p>
                  His preparation included working with <span className="text-white font-semibold">Neb Perez</span>, a two-time Toastmasters Philippines Champion and one of the most accomplished speech coaches in the country — a partnership that gave Myles a structural edge in speech architecture to match his natural charisma and faith-driven discipline.
                </p>
                <p>
                  The national competition was organized by <span className="text-white font-semibold">National Public Speaking Chairwoman Angei Lacson Aurello</span>, whose meticulous coordination ensured the contest ran with the professionalism befitting a national-level event. Myles publicly acknowledged her work after the competition — generous in victory, grateful in recognition.
                </p>
                <blockquote className="border-l-4 border-[#ed5128] pl-6 italic text-white/60">
                  &ldquo;All the praise, glory and honor goes to God.&rdquo;
                  <span className="block mt-2 not-italic font-semibold text-white text-base">— Myles Yeotan, after placing 1st Runner-Up at NATCON 2019</span>
                </blockquote>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Speaking & Training Section */}
      <section className="bg-white text-[#282828] py-20 md:py-32 px-5">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">

            {/* Awards */}
            <div className="w-full lg:w-1/2 flex flex-col gap-6">
              <SectionLabel color="orange">Public Speaking Achievements</SectionLabel>
              <h2 className="font-darker font-semibold text-4xl md:text-[56px] leading-[0.9]">
                A Voice That Wins Recognition
              </h2>
              <p className="font-inter text-lg text-[#282828] leading-relaxed">
                His excellence in communication is also reflected in his public speaking achievements. Among the strongest accomplishments in his JCI record are his recognition as JCIP Area Conference 1st Place Public Speaking Champion in 2019 and JCIP National Convention 1st Runner-Up Public Speaking Champion in 2019. These honors reinforce the image of Myles Yeo Tan as a strong communicator, a persuasive leader, and an active contributor to the culture of excellence within JCI Manila and the broader JCI Philippines community.
              </p>
              <div className="flex flex-col gap-5 mt-4">
                {awards.map((award) => (
                  <div
                    key={award.event}
                    className="flex items-start gap-5 bg-[#f7f7f5] p-6"
                  >
                    <award.Icon size={40} className="text-[#ed5128] shrink-0 mt-1" strokeWidth={1.5} />
                    <div>
                      <div className="text-[#ed5128] text-sm font-inter font-semibold tracking-wider uppercase mb-1">
                        {award.year} · {award.event}
                      </div>
                      <div className="font-darker font-semibold text-xl">{award.award}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Training Roles */}
            <div className="w-full lg:w-1/2 flex flex-col gap-6">
              <SectionLabel color="orange">Training &amp; Development</SectionLabel>
              <h2 className="font-darker font-semibold text-4xl md:text-[56px] leading-[0.9]">
                Building Members, Building Leaders
              </h2>
              <p className="font-inter text-lg text-[#282828] leading-relaxed">
                Beyond projects, Myles Tan also made his mark in the area of training and leadership development, which sits at the heart of the JCI Manila and JCI Philippines experience. He served in roles such as Commissioner for Training, led AVANTE training, chaired a Series of Seminars, and became involved in Metro Area Public Speaking. These contributions show that his impact was not limited to organizing events — he also invested in helping fellow members grow in confidence, communication, and leadership capacity.
              </p>
              <ul className="flex flex-col gap-4 mt-4">
                {trainingRoles.map((role) => (
                  <li key={role} className="flex items-start gap-4">
                    <span className="mt-2 w-2 h-2 bg-[#ed5128] flex-shrink-0" />
                    <span className="font-inter text-lg text-[#282828]">{role}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="bg-[#ed5128] text-white py-20 md:py-32 px-5">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-32 items-start">

            {/* Left: Heading */}
            <div className="w-full lg:w-[40%] flex flex-col gap-6">
              <SectionLabel color="white">Key Achievements</SectionLabel>
              <h2 className="font-darker font-semibold text-4xl md:text-[56px] leading-[0.9]">
                Myles Yeo Tan — JCI Manila Achievements Highlights
              </h2>
              <p className="font-inter text-white/80 text-lg leading-relaxed">
                What makes the story of Myles Yeo Tan and JCI Manila compelling is that his achievements are not limited to one lane. He has been involved in community-oriented projects, environmental initiatives, training programs, public speaking, chapter bonding, and cross-chapter relationship building. That breadth makes him an example of the kind of member who helps shape chapter culture over the long run. In the context of JCI Philippines, this kind of service is valuable because it builds both people and institutions.
              </p>
            </div>

            {/* Right: List */}
            <div className="w-full lg:w-[60%]">
              <ul className="flex flex-col gap-4">
                {achievements.map((item) => (
                  <li key={item} className="flex items-start gap-4 border-b border-white/20 pb-4 last:border-0">
                    <span className="mt-2 w-2 h-2 bg-white flex-shrink-0" />
                    <span className="font-inter text-lg text-white/90 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Closing Section */}
      <section className="bg-white text-[#282828] py-20 md:py-32 px-5">
        <div className="max-w-[1600px] mx-auto">
          <div className="max-w-4xl mx-auto flex flex-col items-center text-center gap-8">
            <SectionLabel color="orange">Why This Record Matters</SectionLabel>
            <h2 className="font-darker font-semibold text-4xl md:text-[60px] leading-[0.9]">
              Service, Brotherhood, and a Legacy Built Inside JCI Manila
            </h2>
            <div className="flex flex-col gap-5 text-left font-inter text-lg text-[#282828] leading-relaxed">
              <p className="text-justify">
                Over the years, Myles has also represented the chapter through active participation in major conferences and conventions. His JCI record reflects involvement in the JCI Philippines National Convention, JCI Area Conference, ASPAC, and World Congress platforms — including a 2026 JCI Grand Slam and service as Project Chairman of the Grand Slam Mission for Clark 2026, a global campaign to bring JCI World Congress to the Philippines. Featured in The Asian Pearl, JCI Manila&apos;s official publication, the mission took Myles and the delegation across three continents to build relationships and rally international support for the Philippines&apos; bid. This kind of sustained engagement matters in JCI Manila, where contribution is measured not only by titles held, but by the consistency of presence, service, and chapter support over time.
              </p>
              <p className="text-justify">
                Today, the achievements of Myles Yeo Tan in JCI Manila form an important part of
                his broader leadership story. Known as a business executive, entrepreneur, and
                mentor, he has also built a meaningful legacy inside one of the most respected local
                organizations in JCI Philippines. His journey reflects service, initiative,
                brotherhood, sustainability, training, and leadership — values that continue to
                define both JCI Manila and the larger JCI movement in the Philippines.
              </p>
              <p className="text-justify">
                For those searching for Myles Tan JCI Manila, Myles Yeo Tan JCI Philippines, JCI
                Manila leaders, or JCI Philippines member achievements, this page stands as a
                record of a leader whose contributions have helped strengthen projects, members,
                and connections across the organization.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-black py-20 px-5 border-t border-white/10">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-left max-w-2xl">
            <h2 className="font-darker font-semibold text-4xl md:text-6xl text-white mb-4">
              Want to Connect with Myles?
            </h2>
            <p className="font-inter text-[#9f9f9f] text-lg">
              Reach out for speaking engagements, mentorship, or to learn more about his work in
              JCI Manila and beyond.
            </p>
          </div>
          <Link href="/contact" className="cursor-pointer">
            <Button className="bg-[#ed5128] hover:bg-[#d9401b] text-white h-14 px-8 text-lg font-bold rounded-none uppercase">
              GET IN TOUCH
            </Button>
          </Link>
        </div>
      </section>

    </main>
  );
}
