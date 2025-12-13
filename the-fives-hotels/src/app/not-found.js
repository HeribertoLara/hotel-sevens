"use client";

import Link from "next/link";
import Header from "../components/Header/Header";
import Menu from "../components/Menu/Menu";
import { useState } from "react";
import styles from "./notFound.module.scss";

export default function NotFound() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {!isOpen ? (
        <Header isOpen={isOpen} setIsOpen={setIsOpen} />
      ) : (
        <Menu isOpen={isOpen} setIsOpen={setIsOpen} />
      )}

      <main className={styles.page}>
        <section className={styles.card}>
          <h1>404</h1>
          <p>Page not found</p>
          <p className={styles.subtext}>Sorry, we couldn&apos;t find the page you were looking for.</p>
          <div className={styles.actions}>
            <Link href="/" className={styles.primary}>
              Go to homepage
            </Link>
            <Link href="/special-offers" className={styles.secondary}>
              View offers
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
