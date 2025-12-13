import Navigation from "../../components/Navigation/Navigation";
import Link from "next/link";
import Image from "next/image";
import styles from "./precheckinLanding.module.scss";

const hotels = [
  {
    id: "beach",
    name: "The Sevens Beach Hotel & Residences",
    description: "Start your pre-check-in to speed up your arrival in Playa del Carmen.",
    href: "/pre-checkin/the-sevens-beach-hotel-residences",
    image: "/assets/experience-group.png",
  },
  {
    id: "oceanfront",
    name: "The Sevens Oceanfront Puerto Morelos",
    description: "Share your details before arrival for a seamless check-in at Puerto Morelos.",
    href: "/pre-checkin/the-sevens-oceanfront-puerto-morelos",
    image: "/assets/ocean.avif",
  },
];

export default function PreCheckinLanding() {
  return (
    <>
      <Navigation />

      <main className={styles.page}>
        <header className={styles.header}>
          <p className={styles.kicker}>Pre-check-in</p>
          <h1 className={styles.heading}>Speed up your arrival, choose your hotel</h1>
          <p className={styles.subheading}>
            Complete your pre-check-in at the hotel you&apos;ll visit to reduce wait times when you arrive.
          </p>
        </header>

        <section className={styles.cards}>
          {hotels.map((hotel) => (
            <article key={hotel.id} className={styles.card}>
              <div className={styles.imageWrap}>
                <Image
                  src={hotel.image}
                  alt={hotel.name}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className={styles.image}
                />
              </div>
              <div className={styles.cardBody}>
                <h2>{hotel.name}</h2>
                <p>{hotel.description}</p>
                <Link href={hotel.href} className={styles.cta}>
                  Go to pre-check-in
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
