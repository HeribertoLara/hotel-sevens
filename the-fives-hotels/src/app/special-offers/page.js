"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Header from "../../components/Header/Header";
import Menu from "../../components/Menu/Menu";
import styles from "./specialOffers.module.scss";
import offers from "./offersData";

export default function SpecialOffersPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [visibleCards, setVisibleCards] = useState(() => offers.map(() => false));
  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const index = Number(entry.target.dataset.index);
          if (entry.isIntersecting) {
            setVisibleCards((prev) => {
              if (prev[index]) return prev;
              const next = [...prev];
              next[index] = true;
              return next;
            });
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.25,
      }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {!isOpen ? (
        <Header isOpen={isOpen} setIsOpen={setIsOpen} />
      ) : (
        <Menu isOpen={isOpen} setIsOpen={setIsOpen} />
      )}

      <main className={styles.page}>
        <header className={styles.header}>
          <p className={styles.kicker}>Special offers</p>
          <h1 className={styles.heading}>Discover exclusive perks for your next stay</h1>
          <p className={styles.subheading}>
            Packages crafted for groups, early bookings, and family getaways. Choose the option that best fits your trip.
          </p>
        </header>

        <section className={styles.cards}>
          {offers.map((offer, index) => (
            <article
              key={offer.id}
              data-index={index}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`${styles.card} ${visibleCards[index] ? styles.cardVisible : styles.cardHidden}`}
            >
              <div className={styles.imageWrap}>
                <Image
                  src={offer.image}
                  alt={offer.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 420px"
                  className={styles.image}
                  priority={index === 0}
                />
              </div>
              <div className={styles.cardBody}>
                <p className={styles.cardKicker}>{offer.kicker}</p>
                <h2 className={styles.cardTitle}>{offer.title}</h2>
                <p className={styles.cardDescription}>{offer.description}</p>
                <ul className={styles.meta}>
                  <li>
                    <Image src="/assets/CALENDAR.svg" width={18} height={18} alt="Calendar" />
                    <span>{offer.reserveText}</span>
                  </li>
                  <li>
                    <Image src="/assets/CALENDAR.svg" width={18} height={18} alt="Calendar" />
                    <span>{offer.travelText}</span>
                  </li>
                </ul>
                <Link href={`/special-offers/${offer.id}`} className={styles.cta}>
                  {offer.cta}
                </Link>
              </div>
            </article>
          ))}
        </section>
      </main>
    </>
  );
}
