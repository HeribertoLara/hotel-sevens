"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "../../components/Header/Header";
import Menu from "../../components/Menu/Menu";
import styles from "./blog.module.scss";
import { postsIndex } from "./postsIndex";

export default function BlogPage() {
  const [isOpen, setIsOpen] = useState(false);
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");

  const sortedPosts = useMemo(
    () => [...postsIndex].sort((a, b) => new Date(b.date) - new Date(a.date)),
    []
  );

  const categories = useMemo(() => ["All", ...new Set(postsIndex.map((post) => post.category))], []);

  const filteredPosts = useMemo(() => {
    const term = search.trim().toLowerCase();

    return sortedPosts.filter((post) => {
      const matchesCategory = category === "All" || post.category === category;
      const haystack = `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase();
      const matchesSearch = term.length === 0 || haystack.includes(term);
      return matchesCategory && matchesSearch;
    });
  }, [category, search, sortedPosts]);

  const formatDate = (value) =>
    new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <>
      {!isOpen ? <Header isOpen={isOpen} setIsOpen={setIsOpen} /> : <Menu isOpen={isOpen} setIsOpen={setIsOpen} />}

      <main className={styles.page}>
        <section
          className={styles.hero}
          style={{
            backgroundImage:
              "url('/assets/banner-sense.png')",
          }}
        >
          <div className={styles.heroContent}>
            <p className={styles.kicker}>The Sevens</p>
            <h1 className={styles.title}>Stories, tips, and inspiration from our team</h1>
            <p className={styles.subtitle}>
              Quick reads to help you plan calmer arrivals, memorable meals, and easy days across our resorts.
            </p>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.sectionHeader}>
            <p className={styles.kicker}>Latest</p>
            <h2 className={styles.title}>Browse the blog</h2>
            <p className={styles.subhead}>Ten fresh articles crafted in English for guests planning their stay.</p>
          </div>

          <div className={styles.filters}>
            <div className={styles.filterControl}>
              <label htmlFor="category">Category</label>
              <select
                id="category"
                className={styles.select}
                value={category}
                onChange={(event) => setCategory(event.target.value)}
              >
                {categories.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div className={styles.filterControl}>
              <label htmlFor="search">Keywords</label>
              <input
                id="search"
                className={styles.search}
                type="search"
                placeholder="Search articles and tags"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          <div className={styles.cardGrid}>
            {filteredPosts.map((post, index) => (
              <Link key={post.slug} href={`/blog/${post.slug}`} className={styles.card}>
                <div className={styles.cardImage}>
                  <Image
                    src={post.hero}
                    alt={post.title}
                    fill
                    sizes="(min-width: 1024px) 33vw, 100vw"
                    priority={index === 0}
                    style={{ objectFit: "cover" }}
                  />
                </div>
                <p className={styles.kicker}>{post.category}</p>
                <h3>{post.title}</h3>
                <p className={styles.subhead}>{post.excerpt}</p>
                <div className={styles.cardMeta}>
                  <span>{formatDate(post.date)}</span>
                  <span aria-hidden="true">|</span>
                  <span>{post.readingTime}</span>
                </div>
                <div className={styles.pillRow}>
                  {post.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className={styles.tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </Link>
            ))}
            {filteredPosts.length === 0 && <p className={styles.subhead}>No articles match your filters yet.</p>}
          </div>
        </section>
      </main>
    </>
  );
}
