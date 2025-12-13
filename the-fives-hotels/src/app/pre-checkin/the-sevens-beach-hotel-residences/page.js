"use client";

import { useState } from "react";
import Header from "../../../components/Header/Header";
import Menu from "../../../components/Menu/Menu";
import styles from "../precheckin.module.css";

export const metadata = {
  title: "Pre-Check-In | The Sevens Beach Hotel & Residences",
  description: "Página de muestra para el pre-check-in del The Sevens Beach Hotel & Residences.",
};

export default function BeachPreCheckinPage() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {!isOpen ? (
        <Header isOpen={isOpen} setIsOpen={setIsOpen} />
      ) : (
        <Menu isOpen={isOpen} setIsOpen={setIsOpen} />
      )}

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
            <p className={styles.subtitle}>
              Comparte tus datos para agilizar tu llegada al resort.
            </p>
          </div>
        </section>

        <section className={styles.card}>
          <h2>Datos del huésped</h2>
          <p>
            Completa la siguiente información para continuar con el pre-check-in. No
            almacenaremos tus datos; esta vista es solo para mostrar el flujo.
          </p>

          <form className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="nombre-beach">Nombre completo</label>
              <input
                id="nombre-beach"
                name="nombre"
                type="text"
                placeholder="Ej. Ana Pérez"
                autoComplete="name"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="email-beach">Correo electrónico</label>
              <input
                id="email-beach"
                name="email"
                type="email"
                placeholder="tu.email@ejemplo.com"
                autoComplete="email"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="reserva-beach">Número de reserva</label>
              <input
                id="reserva-beach"
                name="reserva"
                type="text"
                placeholder="Ej. #TFH-123456"
                autoComplete="off"
              />
            </div>

            <button type="button" className={styles.cta}>
              Enviar solicitud
            </button>
          </form>

          <div className={styles.note}>
            Esta es una página de prueba para mostrar el flujo de pre-check-in.
          </div>
        </section>
      </main>
    </>
  );
}
