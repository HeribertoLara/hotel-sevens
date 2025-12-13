import Image from "next/image";
import Link from "next/link";
import Navigation from "../../../components/Navigation/Navigation";
import offers from "../offersData";
import styles from "./offerDetail.module.scss";

export function generateStaticParams() {
  return offers.map((offer) => ({ id: offer.id }));
}

export default function OfferDetailPage({ params }) {
  const offer = offers.find((item) => item.id === params.id);

  if (!offer) {
    return (
      <>
        <Navigation />
        <main className={styles.page}>
          <div className={styles.notFound}>
            <h1>Offer not found</h1>
            <Link href="/special-offers" className={styles.backButton}>
              Back to offers
            </Link>
          </div>
        </main>
      </>
    );
  }

  return (
    <>
      <Navigation />

      <main className={styles.page}>
        <section className={styles.hero}>
          <Image src={offer.heroImage} alt={offer.title} fill priority className={styles.heroImage} sizes="100vw" />
          <div className={styles.overlay} />
          <div className={styles.heroContent}>
            <p className={styles.kicker}>{offer.kicker}</p>
            <h1 className={styles.title}>{offer.title}</h1>
            <p className={styles.meta}>{offer.reserveText}</p>
            <p className={styles.meta}>{offer.travelText}</p>
            <div className={styles.navButtons}>
              <Link href="/special-offers" className={styles.secondaryButton}>
                Back to offers
              </Link>
              <Link href="/" className={styles.primaryButton}>
                Go to homepage
              </Link>
            </div>
          </div>
        </section>

        <section className={styles.content}>
          <div className={styles.copy}>
            <p>{offer.description}</p>
            <ul>
              {offer.details.map((detail, index) => (
                <li key={index}>{detail}</li>
              ))}
            </ul>
          </div>
          <aside className={styles.sidebar}>
            <div className={styles.box}>
              <p className={styles.label}>Book</p>
              <p className={styles.value}>{offer.reserveText}</p>
            </div>
            <div className={styles.box}>
              <p className={styles.label}>Travel</p>
              <p className={styles.value}>{offer.travelText}</p>
            </div>
            <a href="mailto:reservationsinfo@thesevenshotels.com" className={styles.primaryButton}>
              Contact us
            </a>
          </aside>
        </section>
      </main>
    </>
  );
}
