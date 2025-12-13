import Navigation from "../../components/Navigation/Navigation";
import Image from "next/image";
import styles from "../infoPage.module.scss";

const moments = [
  {
    title: "Oceanview ceremony",
    description: "Set the scene with the Caribbean as your backdrop and tailored decor.",
    icon: "/assets/view-icon.svg",
  },
  {
    title: "Catering & mixology",
    description: "Chef-driven menus and crafted cocktails to match your style.",
    icon: "/assets/taste-icon.svg",
  },
  {
    title: "Planning support",
    description: "On-site coordinators, vendor guidance, and timeline management.",
    icon: "/assets/SERVICE.svg",
  },
];

const packages = [
  {
    name: "Intimate elopement",
    details: ["Up to 20 guests", "Simple floral decor", "Sparkling toast"],
  },
  {
    name: "Beach celebration",
    details: ["Up to 80 guests", "Live music options", "Cocktail hour by the sea"],
  },
  {
    name: "Sky rooftop",
    details: ["Up to 120 guests", "Cityline views", "Custom lighting + DJ"],
  },
];

export default function WeddingsPage() {
  return (
    <>
      <Navigation />

      <main className={styles.page}>
        <section
          className={styles.hero}
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(0,0,0,0.45), rgba(0,0,0,0.35)), url('/assets/sand-and-sea-weddings.avif')",
          }}
        >
          <div className={styles.heroContent}>
            <p className={styles.kicker}>Weddings</p>
            <h1 className={styles.title}>Design a day as unique as your story</h1>
            <p className={styles.subtitle}>
              Beachfront vows, rooftop soirees, and flexible packages to bring your celebration to life.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Experiences</p>
            <h2 className={styles.title}>From &quot;yes&quot; to &quot;I do&quot;</h2>
            <p className={styles.subhead}>Highlights we can tailor to your taste and guest list.</p>
          </div>
          <div className={styles.cards}>
            {moments.map((item) => (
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
            <p className={styles.kicker}>Packages</p>
            <h2 className={styles.title}>Sample setups</h2>
            <p className={styles.subhead}>Conceptual options to spark ideas for your event.</p>
          </div>
          <div className={styles.cards}>
            {packages.map((pkg) => (
              <article key={pkg.name} className={styles.card}>
                <h3>{pkg.name}</h3>
                <p>Includes:</p>
                <ul>
                  {pkg.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
