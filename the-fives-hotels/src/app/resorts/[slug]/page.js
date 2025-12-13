import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navigation from "../../../components/Navigation/Navigation";
import Faqs from "../../../components/Faqs/Faqs";
import resorts from "../resortsData";
import styles from "../resort.module.scss";

export default function ResortPage({ params }) {
  const resort = resorts.find((item) => item.slug === params.slug);

  if (!resort) {
    notFound();
  }

  return (
    <>
      <Navigation />

      <main className={styles.page}>
        <section
          className={styles.hero}
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.65) 100%), url(${resort.heroImage})`,
          }}
        >
          <div className={styles.heroTop}>
            <Link href="/" className={styles.backLink}>
              <Image src="/assets/prev_arrow.svg" width={18} height={18} alt="Back to home" />
              <span>Back to home</span>
            </Link>
          </div>
          <div className={styles.heroContent}>
            <p className={styles.kicker}>Resort</p>
            <h1>{resort.name}</h1>
            <p className={styles.location}>{resort.location}</p>
            <p className={styles.description}>{resort.description}</p>
          </div>
        </section>

        <section className={styles.gallery}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Gallery</p>
            <h2>A quick glance</h2>
            <p className={styles.subhead}>Sample images to inspire your next stay (mock data).</p>
          </div>
          <div className={styles.galleryGrid}>
            {resort.gallery.map((image) => (
              <div key={image} className={styles.galleryCard}>
                <Image
                  src={image}
                  alt={`${resort.name} gallery`}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  className={styles.galleryImage}
                />
              </div>
            ))}
          </div>
        </section>

        <section className={styles.amenities}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Amenities</p>
            <h2>What makes {resort.name} special</h2>
            <p className={styles.subhead}>Example services and icons to illustrate the experience.</p>
          </div>
          <div className={styles.amenitiesGrid}>
            {resort.amenities.map((item) => (
              <article key={item.title} className={styles.amenityCard}>
                <Image src={item.icon} width={28} height={28} alt={item.title} className={styles.amenityIcon} />
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.rooms}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Rooms</p>
            <h2>Featured categories</h2>
            <p className={styles.subhead}>Fictional examples of main categories available.</p>
          </div>
          <div className={styles.roomGrid}>
            {resort.rooms.map((room) => (
              <article key={room.name} className={styles.roomCard}>
                <h3>{room.name}</h3>
                <p className={styles.roomDescription}>{room.description}</p>
                <ul className={styles.perks}>
                  {room.perks.map((perk) => (
                    <li key={perk}>{perk}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.faqs}>
          <Faqs />
        </section>
      </main>
    </>
  );
}

export function generateStaticParams() {
  return resorts.map((resort) => ({ slug: resort.slug }));
}
