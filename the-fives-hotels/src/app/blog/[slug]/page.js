import Link from "next/link";
import { notFound } from "next/navigation";
import Navigation from "../../../components/Navigation/Navigation";
import styles from "../blog.module.scss";
import { getPostBySlug, posts } from "../posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }) {
  const post = getPostBySlug(params.slug);
  if (!post) {
    return {
      title: "Blog | The Sevens Hotels",
      description: "Stories, tips, and inspiration from The Sevens Hotels.",
    };
  }

  return {
    title: `${post.title} | Blog | The Sevens Hotels`,
    description: post.excerpt,
  };
}

export default function BlogArticlePage({ params }) {
  const post = getPostBySlug(params.slug);

  if (!post) {
    notFound();
  }

  const formatDate = (value) =>
    new Date(value).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  return (
    <>
      <Navigation />

      <main className={styles.page}>
        <section
          className={styles.hero}
          style={{
            backgroundImage: `url('${post.hero}')`,
          }}
        >
          <div className={styles.heroContent}>
            <p className={styles.kicker}>{post.category}</p>
            <h1 className={styles.title}>{post.title}</h1>
            <div className={styles.articleMeta}>
              <span>{formatDate(post.date)}</span>
              <span aria-hidden="true">|</span>
              <span>{post.readingTime}</span>
            </div>
            <p className={styles.subtitle}>{post.excerpt}</p>
            <div className={styles.pillRow}>
              {post.tags.map((tag) => (
                <span key={tag} className={styles.tag}>
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </section>

        <article className={styles.article}>
          <div className={styles.articleHeader}>
            <Link href="/blog" className={styles.tag}>
              {"<"} Back to blog
            </Link>
          </div>

          <div className={styles.articleContent}>
            {post.body.map((block) => (
              <section key={block.heading} className={styles.articleSection}>
                <h2>{block.heading}</h2>
                {block.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </section>
            ))}
            <div className={styles.callout}>
              <strong>Takeaway:</strong> {post.takeaway}
            </div>
          </div>
        </article>
      </main>
    </>
  );
}
