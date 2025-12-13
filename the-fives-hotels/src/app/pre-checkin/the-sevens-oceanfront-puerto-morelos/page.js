"use client";

import { useState } from "react";
import Header from "../../../components/Header/Header";
import Menu from "../../../components/Menu/Menu";
import styles from "../precheckin.module.css";

export const metadata = {
  title: "Pre-Check-In | The Sevens Oceanfront Puerto Morelos",
  description: "Página de muestra para el pre-check-in de The Sevens Oceanfront Puerto Morelos.",
};

export default function OceanfrontPreCheckinPage() {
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
              "linear-gradient(120deg, rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.35)), url('/assets/ocean.avif')",
          }}
        >
          <div className={styles.heroContent}>
            <span className={styles.badge}>Pre-check-in</span>
            <h1 className={styles.title}>The Sevens Oceanfront Puerto Morelos</h1>
            <p className={styles.subtitle}>
              Deja tus datos para que tu llegada sea rápida y sin filas.
            </p>
          </div>
        </section>

        <section className={styles.card}>
          <h2>Datos del huésped</h2>
          <p>
            Ingresa la información básica para adelantar tu registro. Esta pantalla es solo
            de demostración; no enviaremos la información a ningún sistema.
          </p>

          <form className={styles.form}>
            <div className={styles.field}>
              <label htmlFor="nombre-ocean">Nombre completo</label>
              <input
                id="nombre-ocean"
                name="nombre"
                type="text"
                placeholder="Ej. Juan Ramírez"
                autoComplete="name"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="email-ocean">Correo electrónico</label>
              <input
                id="email-ocean"
                name="email"
                type="email"
                placeholder="tu.email@ejemplo.com"
                autoComplete="email"
              />
            </div>

            <div className={styles.field}>
              <label htmlFor="reserva-ocean">Número de reserva</label>
              <input
                id="reserva-ocean"
                name="reserva"
                type="text"
                placeholder="Ej. #TFH-654321"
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
