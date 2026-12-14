const stats = [
  {
    label: "Support",
    value: "9000",
    text: "Children across districts for education.",
  },
  {
    label: "Complete",
    value: "12000",
    text: "Health Screenings with referral follow-ups.",
  },
  {
    label: "Serve",
    value: "1.5 M",
    text: "Nutritious Meals, including pilot breakfasts and fruit additions.",
  },
  {
    label: "Assist",
    value: "500",
    text: "Families with legal protection and FIRs in 72 hours.",
  },
];

export default function Stats() {
  return (
    <section id="impact" className="stats">
      <div className="container">
        <div className="stats-head">
          <span className="eyebrow">Our impact</span>
          <h2 className="display">
            Transparent Progress
            <br />
            for Every Child
          </h2>
          <p className="stats-sub">
            Launching essential services in 90 days, achieving lasting outcomes
            in 12 months
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((stat) => (
            <article key={stat.label} className="stat-card">
              <h3 className="stat-label">{stat.label}</h3>
              <p className="stat-number">{stat.value}</p>
              <p className="stat-desc">{stat.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
