const faqs = [
  {
    q: "Where does my donation go?",
    a: "Every donation is assigned to one of the six pillars and to a district team that delivers it. The team reports on each rupee spent.",
    open: false,
  },
  {
    q: "How do you ensure transparency?",
    a: "Each project follows the Donate → Deliver → Verify → Report loop. Outputs are verified through invoices, school logs, or medical reports, and independently audited every quarter. You can track results anytime on our dashboard.",
    open: true,
  },
  {
    q: "Is my donation eligible for tax benefits?",
    a: "Donations made to the EBG Foundation are eligible for tax benefits under the rules that apply to registered charitable trusts. We send a receipt for every gift.",
    open: false,
  },
  {
    q: "Can I choose a specific district or pillar?",
    a: "Yes. You can direct your support to any pillar, such as Food, Shelter, or Clothes, and to the districts where it is needed most.",
    open: false,
  },
  {
    q: "What is your safeguarding policy?",
    a: "Every staff member and volunteer completes a background check. We require guardian consent, follow child-protection rules, and keep the details of every child private.",
    open: false,
  },
  {
    q: "Can I volunteer or partner with the program?",
    a: "Yes. We welcome volunteers, schools, doctors, and companies. Send us a message through the form below and our team will contact you.",
    open: false,
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

export default function Faq() {
  return (
    <section id="faqs" className="faq-section">
      <div className="container">
        <span className="eyebrow">Trust &amp; transparency</span>
        <h2 className="display">
          Frequently
          <br />
          Asked Questions
        </h2>

        <div className="faq-list">
          {faqs.map((item) => (
            <details key={item.q} className="faq-item" open={item.open}>
              <summary>{item.q}</summary>
              <p className="faq-answer">{item.a}</p>
            </details>
          ))}
        </div>
      </div>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  );
}
