import Image from "next/image";
import Link from "next/link";
import Hero from "@/components/Hero";
import DragScroller from "@/components/DragScroller";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Stats from "@/components/Stats";
import Testimonial from "@/components/Testimonial";
import Faq from "@/components/Faq";
import Stories from "@/components/Stories";
import Contact from "@/components/Contact";
import {
  BloomDecoration,
  BookIcon,
  CareIcon,
  MealIcon,
} from "@/components/Marks";

const pillars = [
  {
    num: "01",
    title: "Food",
    sub: "Nourish Every Child",
    desc: "Top-up school meals and ensure weekend nutrition kits for vulnerable families.",
    color: "blue",
    img: "/images/food.jpg",
    alt: "Children eating a meal together at school",
  },
  {
    num: "02",
    title: "Shelter",
    sub: "Build Safe Homes",
    desc: "Fund home repairs so children sleep safely under a secure roof.",
    color: "yellow",
    img: "/images/shelter.jpg",
    alt: "Two girls sitting together in their home",
  },
  {
    num: "03",
    title: "Clothes",
    sub: "Dress With Dignity",
    desc: "Provide seasonal kits, uniforms, footwear, and weather protection with dignity.",
    color: "green",
    img: "/images/clothes.jpg",
    alt: "Children holding new clothes, shoes and a school bag",
  },
  {
    num: "04",
    title: "Health",
    sub: "Heal With Care",
    desc: "Fund school screenings, referrals, and follow-up care.",
    color: "pink",
    img: "/images/health.jpg",
    alt: "A doctor checks a child's eyes at a school health camp",
  },
  {
    num: "05",
    title: "Education",
    sub: "Learn Without Limits",
    desc: "Power study rooms, books, and RTE access for uninterrupted learning.",
    color: "navy",
    img: "/images/education.jpg",
    alt: "Schoolchildren raising their hands in a classroom",
  },
  {
    num: "06",
    title: "Safety",
    sub: "Protect Every Child",
    desc: "Strengthen help desks and POCSO SOPs, route cases to 1098/112 when needed.",
    color: "sky",
    img: "/images/safety.jpg",
    alt: "Children drawing together at a community centre",
  },
];

const safeguards = [
  {
    title: "EBG Foundation & Advisory Board",
    text: "Anchored by the EBG Foundation and guided by experts including educationists, pediatricians, child-rights lawyers, and community organizers",
    icon: "ebg",
  },
  {
    title: "Institutional Partnerships",
    text: "Collaborates with district education and health departments, Child Welfare Committees, police, and Childline to ensure seamless integration of efforts",
    icon: "book",
  },
  {
    title: "Child Safety Measures",
    text: "Implements mandatory background checks, guardian consent, and privacy safeguards across every program and partner touchpoint",
    icon: "care",
  },
  {
    title: "Community Ownership",
    text: "Trained local volunteers and mothers' groups lead every intervention so support stays close, consistent, and accountable",
    icon: "meal",
  },
];

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <SiteHeader />

      <main id="main">
        <Hero />

        {/* About */}
        <section id="about" className="about">
          <div className="container about-grid">
            <div className="about-copy">
              <span className="eyebrow">Who we are</span>
              <h2 className="display">
                Because
                <br />
                Childhood Should
                <br />
                Be Safe.
              </h2>
              <p>
                Children of Life is a non-commercial, evidence-based initiative
                by the EBG Foundation dedicated to improving the lives of
                children born in India after 2010.
              </p>
              <p>
                The program focuses on Food, Shelter, Clothes, Health, Education,
                and Safety to combat child hunger, support learning, and ensure
                well-being. Backed by EBG Group&apos;s CSR and a partner network,
                it will provide a unified support system with accountability.
              </p>
              <a className="btn btn-solid" href="#how-it-works">
                About Us
              </a>
            </div>

            <div className="about-media">
              <BloomDecoration className="about-bloom" />
              <div className="about-photo">
                <Image
                  src="/images/girls.jpg"
                  alt="Two girls smiling and holding each other"
                  width={1184}
                  height={880}
                  sizes="(max-width: 900px) 100vw, 50vw"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Pillars */}
        <section id="pillars" className="pillars">
          <div className="container">
            <div className="pillars-head">
              <div>
                <span className="eyebrow">Our six pillars</span>
                <h2 className="display">
                  Choose the
                  <br />
                  pillar that speaks to you.
                </h2>
                <p className="lead">
                  Every child&apos;s need is unique but every act of care
                  matters. Select one of the six essentials below and make it
                  stronger today.
                </p>
              </div>

              <div className="year-badge">
                <span className="year-label">
                  For
                  <br />
                  Every Child
                  <br />
                  Born After
                </span>
                <span className="year">2010</span>
              </div>
            </div>

            <div className="pillar-grid">
              {pillars.map((pillar) => (
                <article
                  key={pillar.title}
                  className={`pillar-card ${pillar.color}`}
                >
                  <div className="pillar-top">
                    <h3>{pillar.title}</h3>
                    <span className="pillar-num">{pillar.num}</span>
                  </div>
                  <p className="pillar-sub">{pillar.sub}</p>
                  <p className="pillar-desc">{pillar.desc}</p>
                  <div className="pillar-photo">
                    <Image
                      src={pillar.img}
                      alt={pillar.alt}
                      width={1392}
                      height={752}
                      sizes="(max-width: 900px) 100vw, 33vw"
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Objectives teaser */}
        <section id="objectives" className="objectives-teaser">
          <div className="container objectives-teaser-grid">
            <div>
              <span className="eyebrow">Objects of the trust</span>
              <h2 className="display">
                Sixty-three objectives.
                <br />
                One mission.
              </h2>
              <p className="lead objectives-teaser-copy">
                Our trust exists to serve people with dignity. The objectives
                cover spiritual life, education, health, safety, livelihood and
                the environment. Each one guides how we plan, spend and report.
              </p>
              <Link className="btn btn-solid" href="/objectives">
                Read all objectives
              </Link>
            </div>

            <ul className="objectives-list">
              <li>
                <span className="obj-teaser-num">01</span>
                <div>
                  <h3>Spiritual life</h3>
                  <p>
                    Prayer groups, house churches, meditation and spiritual
                    care for every family.
                  </p>
                </div>
              </li>
              <li>
                <span className="obj-teaser-num">02</span>
                <div>
                  <h3>Education and skills</h3>
                  <p>
                    Schools, study rooms, ITIs, skill centres, career guidance
                    and RTE support.
                  </p>
                </div>
              </li>
              <li>
                <span className="obj-teaser-num">03</span>
                <div>
                  <h3>Health and welfare</h3>
                  <p>
                    Medical camps, screenings, de-addiction, and care for
                    widows, orphans and persons with disabilities.
                  </p>
                </div>
              </li>
              <li>
                <span className="obj-teaser-num">04</span>
                <div>
                  <h3>Community and environment</h3>
                  <p>
                    Clean water, sanitation, tree planting, rural development
                    and legal awareness.
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Safeguard */}
        <section id="how-it-works" className="safeguard">
          <div className="container">
            <span className="eyebrow">How it works</span>
            <h2 className="display">
              Together,
              <br />
              We Safeguard Every Child
            </h2>
            <p className="lead narrow">
              From schools to state systems, Children of Life unites
              foundations, educators, health departments, and child-protection
              networks to deliver safety with trust.
            </p>

            <DragScroller className="safeguard-row">
              {safeguards.map((card) => (
                <article key={card.title} className="safeguard-card">
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                  <div className="safeguard-icon">
                    {card.icon === "ebg" && <span className="ebg-mark">EBG</span>}
                    {card.icon === "book" && <BookIcon />}
                    {card.icon === "care" && <CareIcon />}
                    {card.icon === "meal" && <MealIcon />}
                  </div>
                </article>
              ))}
            </DragScroller>
          </div>
        </section>

        {/* Doodles */}
        <section className="doodles" aria-hidden="true">
          <Image
            src="/images/doodles.jpg"
            alt=""
            width={1568}
            height={672}
            sizes="100vw"
            className="doodle-img"
          />
        </section>

        {/* EBG */}
        <section id="press" className="ebg">
          <div className="container">
            <div className="ebg-word">EBG</div>
            <p className="ebg-text">
              EBG Group is a fast-growing multi-sector conglomerate with a
              diversified presence across Mobility, Health, Realty, Lifestyle,
              Food, Services, Technology, and Education. From sustainable
              mobility to wellness, housing, and digital ventures, EBG builds
              brands that are innovative, inclusive, and future-ready.
            </p>
            <div className="ebg-bar">
              <p>
                From innovation to impact building a better world for every
                child.
              </p>
              <a className="btn btn-white" href="#about">
                Learn More
              </a>
            </div>
          </div>
        </section>

        <Stats />
        <Testimonial />
        <Faq />
        <Stories />
        <Contact />
      </main>

      <SiteFooter />
    </>
  );
}
