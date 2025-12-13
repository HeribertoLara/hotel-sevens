"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Header from "../../components/Header/Header";
import Menu from "../../components/Menu/Menu";
import styles from "./gallery.module.scss";

const galleryItems = [
  { src: "/assets/pool.avif", alt: "Oceanfront pool deck", label: "Pool deck" },
  { src: "/assets/weddings.avif", alt: "Beach wedding setup", label: "Weddings" },
  { src: "/assets/typeroom-desk.png", alt: "Suite workspace", label: "Suites" },
  { src: "/assets/taste-image.avif", alt: "Signature dining", label: "Dining" },
  { src: "/assets/cozy-living-rooms.avif", alt: "Cozy living room", label: "Residences" },
  { src: "/assets/pool-responsive.avif", alt: "Poolside lounger", label: "Sunrise swim" },
  { src: "/assets/experience-luxury.png", alt: "Resort exterior at dusk", label: "Resort" },
  { src: "/assets/ocean.avif", alt: "Caribbean ocean view", label: "Ocean" },
  { src: "/assets/experience-group.png", alt: "Friends enjoying drinks", label: "Groups" },
  { src: "/assets/experience-gastronomia.png", alt: "Gastronomy spread", label: "Cuisine" },
  { src: "/assets/experience-unique.png", alt: "Unique resort corner", label: "Details" },
  { src: "/assets/sand-and-sea-weddings.avif", alt: "Beach aisle", label: "Ceremony" },
];

function LazyTile({ item }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
          }
        });
      },
      { rootMargin: "150px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.tile}>
      {!visible && <div className={styles.placeholder}>Loading</div>}
      {visible && (
        <>
          <Image src={item.src} alt={item.alt} fill sizes="(min-width: 1024px) 33vw, 100vw" style={{ objectFit: "cover" }} />
          <span className={styles.caption}>{item.label}</span>
        </>
      )}
    </div>
  );
}

export default function GalleryPage() {
  const [isOpen, setIsOpen] = useState(false);
  const items = useMemo(() => galleryItems, []);

  return (
    <>
      {!isOpen ? <Header isOpen={isOpen} setIsOpen={setIsOpen} /> : <Menu isOpen={isOpen} setIsOpen={setIsOpen} />}

      <main className={styles.page}>
        <section
          className={styles.hero}
          style={{
            backgroundImage:
              "linear-gradient(140deg, rgba(0,0,0,0.35), rgba(0,0,0,0.45)), url('/assets/banner-sense.png')",
          }}
        >
          <div className={styles.heroContent}>
            <p className={styles.kicker}>Gallery</p>
            <h1 className={styles.title}>Glance around The Sevens</h1>
            <p className={styles.subtitle}>Explore suites, pools, restaurants, and wedding moments. Images load lazily as you scroll.</p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Highlights</p>
            <h2 className={styles.title}>Scroll to reveal</h2>
            <p className={styles.subtitle}>We only render tiles as they enter the viewport so your device stays fast.</p>
          </div>
          <div className={styles.grid}>
            {items.map((item) => (
              <LazyTile key={item.src} item={item} />
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
