import Navigation from "../../components/Navigation/Navigation";
import Image from "next/image";
import styles from "../infoPage.module.scss";

const experiences = [
  {
    title: "Signature rituals",
    description: "Detox massages, aromatherapy, and couples experiences designed to reset body and mind.",
    icon: "/assets/hear-icon.svg",
  },
  {
    title: "Hydrotherapy circuit",
    description: "Steam, sauna, contrast showers, and jacuzzis to prep for your treatment.",
    icon: "/assets/epic_black.png",
  },
  {
    title: "Wellness lounge",
    description: "Infusions, cold-pressed juices, and calm corners to extend your relaxation.",
    icon: "/assets/taste-icon.svg",
  },
];

const addOns = [
  "Yoga sunrise session",
  "Facial upgrades with natural botanicals",
  "Private cabana for two",
  "In-room spa menu",
];

export default function SpaPage() {
  return (
    <>
      <Navigation />

      <main className={styles.page}>
        <section
          className={styles.hero}
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(0,0,0,0.5), rgba(0,0,0,0.35)), url('/assets/sand-and-sea-weddings.avif')",
          }}
        >
          <div className={styles.heroContent}>
            <p className={styles.kicker}>Spa by The Sevens</p>
            <h1 className={styles.title}>Wellness to match your getaway</h1>
            <p className={styles.subtitle}>
              Tailored treatments, hydrotherapy, and calm lounges to unwind after beach days or city explorations.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Highlights</p>
            <h2 className={styles.title}>Curated experiences</h2>
            <p className={styles.subhead}>Sample services that set the tone for a restorative stay.</p>
          </div>
          <div className={styles.cards}>
            {experiences.map((item) => (
              <article key={item.title} className={styles.card}>
                <Image src={item.icon} alt={item.title} width={28} height={28} className={styles.icon} />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Extras</p>
            <h2 className={styles.title}>Make it your own</h2>
            <p className={styles.subhead}>Add-ons to personalize your spa day (conceptual content).</p>
          </div>
          <div className={styles.cards}>
            {addOns.map((item) => (
              <article key={item} className={styles.card}>
                <h3>{item}</h3>
                <p>Ask our concierge to arrange this upgrade for your visit.</p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
