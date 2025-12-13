import React from "react";
import styles from "./footer.module.scss";
import Image from "next/legacy/image";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <section className={styles.contactSection}>
        <article className={styles.phone}>
          <ul>
            <li>
              <a href="tel:+15550000000">USA & CAN: +1 555-000-0000</a>
            </li>
            <li>
              <a href="tel:+525555555555">MEX: +52 55 5555 5555</a>
            </li>
            <li>
              <a href="tel:+34900000000">Spain Toll Free: +34 900 000 000</a>
            </li>
            <li>
              <a href="tel:+551155555555">Brazil Toll Free: +55 11 5555 5555</a>
            </li>
            <li>
              <a href="tel:+525555555556">
                Rest Of The World: +52 55 5555 5556
              </a>
            </li>
          </ul>

          <address>
            Acceso Xcalacoco S/N. Fracc. El Limonar 1, <br />
            Playa Del Carmen, Quintana Roo, C.P. 77710
          </address>
          <a
            className={styles.mail}
            href="mailto:reservationsinfo@thesevenshotels.com"
          >
            reservationsinfo@thesevenshotels.com
          </a>
        </article>
        <article className={styles.additionalInfoSection}>
          <ul>
            <li>
              <a href="#contact-us">Contact Us</a>
            </li>
            <li>
              <a href="#jobs-careers">Jobs & Careers</a>
            </li>
            <li>
              <a href="#site-map">Site Map</a>
            </li>
            <li>
              <a href="#privacy-policy">Privacy Policy</a>
            </li>
            <li>
              <a href="#best-price-guarantee">Best Price Guarantee</a>
            </li>
          </ul>
          <div className={styles.agenciesCompanies}>
            <div>
              <h3>AGENCIES</h3>
              <ul>
                <li>
                  <a href="#login-agencies">LOGIN AGENCIES</a>
                </li>
                <li>
                  <a href="#register-agencies">REGISTER AGENCIES</a>
                </li>
              </ul>
            </div>
            <div>
              <h3>COMPANIES</h3>
            </div>
          </div>
        </article>
      </section>
      {/* contact */}
      <section className={styles.stayConnected}>
        <h4>STAY CONNECTED WITH THE S HOTELS</h4>
        <div>
          <p>
            SUBSCRIBE AND STAY UP TO DATE WITH ALL OUR PROMOTIONS AND BENEFITS
          </p>
          <button className={styles.subscribeButton}>SUBSCRIBE</button>
        </div>
        <div className={styles.follow}>
          <h4>FOLLOW US</h4>
          <ul className={styles.socialLinks}>
            <li>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src="/assets/fb_icon.svg" width={20} height={20} alt="social"/>
              </a>
            </li>
            <li>
              <a
                href="https://www.instagram.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src="/assets/insta_icon.svg" width={20} height={20} alt="social"/>
              </a>
            </li>
            <li>
              <a
                href="https://www.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src="/assets/yt_icon.svg" width={20} height={20} alt="social"/>
              </a>
            </li>
            <li>
              <a
                href="https://www.twitter.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src="/assets/twt_icon.svg" width={20} height={20} alt="social" />
              </a>
            </li>
            <li>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image src="/assets/in_icon.svg" width={20} height={20} alt="social"/>
              </a>
            </li>
          </ul>
        </div>
      </section>
      <section className={styles.footerRigths}>
        <article className={styles.RigtsArticle}>
          <p className={styles.allRigths}>All Rights Reserved © 2024</p>
        </article>
      </section>
    </footer>
  );
}
