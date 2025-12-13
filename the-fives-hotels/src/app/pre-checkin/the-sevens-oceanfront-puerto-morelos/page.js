import Navigation from "../../../components/Navigation/Navigation";
import styles from "../precheckin.module.css";

export default function OceanfrontPreCheckinPage() {
  return (
    <>
      <Navigation />

      <main className={styles.page}>
        <section
          className={styles.hero}
          style={{
            backgroundImage:
              "linear-gradient(120deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.35)), url('/assets/ocean.avif')",
          }}
        >
          <div className={styles.heroContent}>
            <span className={styles.badge}>Pre-check-in</span>
            <h1 className={styles.title}>The Sevens Oceanfront Puerto Morelos</h1>
            <p className={styles.subtitle}>Leave your details to enjoy a quick, line-free arrival.</p>
          </div>
        </section>

        <section className={styles.card}>
          <h2>Guest information</h2>
          <p>
            Enter the basic information to start your check-in. This screen is for demonstration only; we won&apos;t send
            data to any system.
          </p>

          <form className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="nombre-ocean">Full name</label>
              <input id="nombre-ocean" name="name" type="text" placeholder="e.g. John Smith" autoComplete="name" />
            </div>

            <div className={styles.field}>
              <label htmlFor="email-ocean">Email</label>
              <input
                id="email-ocean"
                name="email"
                type="email"
                placeholder="your.email@example.com"
                autoComplete="email"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="reserva-ocean">Reservation number</label>
              <input
                id="reserva-ocean"
                name="reservation"
                type="text"
                placeholder="e.g. #TFH-654321"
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
