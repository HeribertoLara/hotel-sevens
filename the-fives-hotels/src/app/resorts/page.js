"use client";
import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header/Header";
import Menu from "../../components/Menu/Menu";
import resorts from "./resortsData";
import styles from "./resortsIndex.module.scss";

export default function ResortsIndexPage() {
  const [isOpen, setIsOpen] = useState(false);
  const list = useMemo(() => resorts, []);

  return (
    <>
      {!isOpen ? <Header isOpen={isOpen} setIsOpen={setIsOpen} /> : <Menu isOpen={isOpen} setIsOpen={setIsOpen} />}

      <main className={styles.page}>
        <section className={styles.hero}>
          <p className={styles.kicker}>Resorts</p>
          <h1>Explore The Sevens properties</h1>
          <p>Browse every destination and jump into details for rooms, amenities, and inspiration images.</p>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>All locations</p>
            <h2>Choose your resort</h2>
            <p className={styles.meta}>Preview the vibe, then open each page for galleries and room highlights.</p>
          </div>

          <div className={styles.grid}>
            {list.map((resort) => (
              <article key={resort.slug} className={styles.card}>
                <div className={styles.image}>
                  <Image
                    src={resort.heroImage}
                    alt={resort.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 420px"
                    style={{ objectFit: "cover" }}
                    priority={resort.slug === "the-sevens-beach-hotel-residences"}
                  />
                </div>
                <div className={styles.body}>
                  <p className={styles.kicker}>Resort</p>
                  <h3>{resort.name}</h3>
                  <p className={styles.meta}>{resort.location}</p>
                  <p className={styles.description}>{resort.description}</p>
                  <Link href={`/resorts/${resort.slug}`} className={styles.cta}>
                    View details
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
