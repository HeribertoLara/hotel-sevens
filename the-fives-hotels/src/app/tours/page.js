import Navigation from "../../components/Navigation/Navigation";
import Image from "next/image";
import styles from "../infoPage.module.scss";

const outings = [
  {
    title: "Reef & snorkel",
    description: "Half-day boat tour with guides, gear, and refreshments included.",
    icon: "/assets/ocean.avif",
  },
  {
    title: "Cenote escape",
    description: "Cool off in crystal-clear cenotes with transportation and lunch.",
    icon: "/assets/pool-responsive.avif",
  },
  {
    title: "City & food walk",
    description: "Taste local favorites and explore hidden corners with a private guide.",
    icon: "/assets/taste-icon.svg",
  },
];

const tips = [
  "Flexible scheduling-morning or afternoon departures.",
  "Private or small-group options available.",
  "Ask for family-friendly routes and accessibility support.",
  "All experiences shown are conceptual/demo.",
];

export default function ToursPage() {
  return (
    <>
      <Navigation />

      <main className={styles.page}>
        <section
          className={styles.hero}
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(0,0,0,0.45), rgba(0,0,0,0.35)), url('/assets/ocean.avif')",
          }}
        >
          <div className={styles.heroContent}>
            <p className={styles.kicker}>Tours</p>
            <h1 className={styles.title}>Plan easy day trips from your resort</h1>
            <p className={styles.subtitle}>
              Snorkeling, cenotes, and culture-forward routes so you can explore at your own pace.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Ideas</p>
            <h2 className={styles.title}>Sample excursions</h2>
            <p className={styles.subhead}>Conceptual options to inspire your itinerary.</p>
          </div>
          <div className={styles.cards}>
            {outings.map((item) => (
              <article key={item.title} className={styles.card}>
                {item.icon.endsWith(".avif") ? (
                  <div className={styles.icon}>
                    <Image src={item.icon} alt={item.title} width={48} height={32} />
                  </div>
                ) : (
                  <Image src={item.icon} alt={item.title} width={28} height={28} className={styles.icon} />
                )}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Good to know</p>
            <h2 className={styles.title}>Plan with ease</h2>
            <p className={styles.subhead}>Details we can help arrange for your excursion days.</p>
          </div>
          <div className={styles.cards}>
            {tips.map((tip) => (
              <article key={tip} className={styles.card}>
                <h3>{tip}</h3>
                <p>Coordinate with concierge to customize timing, transport, and inclusions.</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
