import Navigation from "../../../components/Navigation/Navigation";
import styles from "../precheckin.module.css";

export default function BeachPreCheckinPage() {
  return (
    <>
      <Navigation />

      <main className={styles.page}>
        <section
          className={styles.hero}
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(0, 0, 0, 0.35), rgba(0, 0, 0, 0.35)), url('/assets/tfh-pool.png')",
          }}
        >
          <div className={styles.heroContent}>
            <span className={styles.badge}>Pre-check-in</span>
            <h1 className={styles.title}>The Sevens Beach Hotel & Residences</h1>
            <p className={styles.subtitle}>Share your details to speed up your arrival at the resort.</p>
          </div>
        </section>

        <section className={styles.card}>
          <h2>Guest information</h2>
          <p>
            Complete the following details to continue with pre-check-in. We won&apos;t store your data; this view is only
            to demonstrate the flow.
          </p>

          <form className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="nombre-beach">Full name</label>
              <input id="nombre-beach" name="name" type="text" placeholder="e.g. Ana Perez" autoComplete="name" />
            </div>

            <div className={styles.field}>
              <label htmlFor="email-beach">Email</label>
              <input
                id="email-beach"
                name="email"
                type="email"
                placeholder="your.email@example.com"
                autoComplete="email"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="reserva-beach">Reservation number</label>
              <input
                id="reserva-beach"
                name="reservation"
                type="text"
                placeholder="e.g. #TFH-123456"
                autoComplete="off"
              />
            </div>

            <button type="button" className={styles.cta}>
              Submit request
            </button>
          </form>

          <div className={styles.note}>This is a demo page to illustrate the pre-check-in flow.</div>
        </section>
      </main>
    </>
  );
}
