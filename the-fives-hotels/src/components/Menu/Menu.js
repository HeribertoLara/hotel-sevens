"use client";
import Droplist from "../Droplist/Droplist";
import DoubleDropList from "../DoubleDropList/DoubleDropList";
import Link from "next/link";
import Image from "next/image";
import "./Menu.scss";

export default function Menu({ setIsOpen, isOpen }) {
  const menu = {
    title: "RESORTS",
    items: [
      {
        name: "THE SEVENS BEACH HOTEL & RESIDENCES",
        url: "/resorts/the-sevens-beach-hotel-residences",
      },
      {
        name: "THE SEVENS DOWNTOWN HOTEL & RESIDENCES",
        url: "/resorts/the-sevens-downtown-hotel-residences",
      },
      {
        name: "THE SEVENS OCEANFRONT PUERTO MORELOS",
        url: "/resorts/the-sevens-oceanfront-puerto-morelos",
      },
      {
        name: "THE BEACHFRONT BY THE SEVENS HOTELS",
        url: "/resorts/the-beachfront-by-the-sevens-hotels",
      },
      {
        name: "THE BEACHFRONT BY THE SEVENS HOTE",
        url: "/resorts/the-beachfront-by-the-sevens-hote",
      },
      {
        name: "DESTINATIONS",
        url: "/resorts/destinations",
      },
    ],
  };

  const restaurants = {
    title: "RESTAURANTS",
    items: [
      {
        name: "THE SEVENS BEACH HOTEL & RESIDENCES",

        restaurants: [
          {
            name: "AREZZO",
            url: "#",
            description: "Italian Cuisine",
          },
          {
            name: "BAR PALMAS",
            url: "#",
            description: "Bar",
          },
          {
            name: "BREEZE BURGUER",
            url: "#",
            description: "Burger Restaurant",
          },
          {
            name: "CANTINA 1910",
            url: "#",
            description: "Mexican Cuisine",
          },
          {
            name: "MESTIZO",
            url: "#",
            description: "Mexican Cuisine",
          },
          {
            name: "THE GIN BAR",
            url: "#",
            description: "Bar",
          },
          {
            name: "ZKY BAR",
            url: "#",
            description: "Bar",
          },
          {
            name: "FLAVOURS",
            url: "#",
            description: "International Cuisine",
          },
          {
            name: "OKA SUSHI",
            url: "#",
            description: "Japanese Cuisine",
          },
          {
            name: "KOH THAI - WOK CUISINE",
            url: "#",
            description: "Thai Cuisine",
          },
          {
            name: "SEA OLIVE - CUISINE DU SOLEIL",
            url: "#",
            description: "Mediterranean Cuisine",
          },
          {
            name: "AREZZO - ITALIAN RESTAURANT",
            url: "#",
            description: "Italian Cuisine",
          },
          {
            name: "NATURA - DAY CLUB AND GRILL",
            url: "#",
            description: "Grill",
          },
          {
            name: "LA BRASSERIE - BISTRO CUISINE",
            url: "#",
            description: "Bistro Cuisine",
          },
          {
            name: "LIZZARDS - HEALTHIER & BETTER",
            url: "#",
            description: "Healthy Food",
          },
          {
            name: "MARLEY COFFEE",
            url: "#",
            description: "Coffee Shop",
          },
        ],
      },
      {
        name: "THE SEVENS DOWNTOWN",

        restaurants: [
          {
            name: "EL TIGRE - CANTINA MEXICANA",
            url: "#",
            description: "Mexican Cantina",
          },
          {
            name: "MERCATTO",
            url: "#",
            description: "Italian Cuisine",
          },
          {
            name: "SEVENS ROOFTOP",
            url: "#",
            description: "Rooftop Restaurant",
          },
          {
            name: "LOLA - ROOFTOP RESTAURANT",
            url: "#",
            description: "Rooftop Restaurant",
          },
        ],
      },
      {
        name: "THE SEVENS OCEANFRONT",
        restaurants: [
          {
            name: "MANGLAR LOBBY BAR",
            url: "#",
            description: "Bar",
          },
          {
            name: "ROMARLEY BEACH HOUSE",
            url: "#",
            description: "Beach House",
          },
          {
            name: "K'IIN ROOFTOP",
            url: "#",
            description: "Rooftop",
          },
          {
            name: "ROMARLEY POOL BAR",
            url: "#",
            description: "Pool Bar",
          },
          {
            name: "AL MARE - COCINA ITALIANA",
            url: "#",
            description: "Italian Cuisine",
          },
        ],
      },
    ],
  };

  return (
    <section className="menu">
      <div className="menu__left-side">
        <button className="menu__x-button" onClick={() => setIsOpen(!isOpen)}>
          <Image
            src="/assets/close.svg"
            alt="Close Menu"
            width={20}
            height={20}
            className="menu__close-button-image"
          />
          <p>CLOSE</p>
        </button>
        <section className="header__language-mobile ">
            <a href="/" >
              <b>EN</b>
            </a>
        </section>
        <Droplist
          className="menu__droplist"
          name={menu.title}
          options={menu.items}
        />
        <Link className="menu__special-offers" href="/special-offers">
          <Image
            src="/assets/Descuento.svg"
            alt="Special Offers"
            width={25}
            height={25}
          />
          <p>SPECIAL OFFERS</p>
        </Link>
        <Link className="menu__special-offers menu__special-offers--plain" href="/pre-checkin">
          <p>PRE-CHECK-IN</p>
        </Link>
        <DoubleDropList
          key={restaurants.items.name}
          title={restaurants.title}
          items={restaurants.items}
        />
        <article className="menu__anclas">
          <Link className="menu__anchor" href="/spa">
            SPA BY THE SEVENS
          </Link>
          <Link className="menu__anchor" href="/weddings">
            WEDDINGS
          </Link>
      <Link className="menu__anchor" href="/tours">
        TOURS
      </Link>
    </article>
  </div>
      <div className="menu__rigth-side">
        <article className="menu__header">
          <Image
            src="/assets/logo.svg"
            alt="The SEVENS Hotels logo"
            width={170}
            height={110}
            className="menu__logo-white"
          />
          <section className="header__language ">
            <Link href="/" className="border__white">
              <b className="color__white">EN</b>
            </Link>
          </section>
          <section className="header__help">
            <button className={"border__white"}>
              <Image
                src="/assets/question-icon.svg"
                alt="Help icon"
                width={20}
                height={20}
              />
            </button>
          </section>
        </article>
        <section className="menu__body">
          <ul className="menu__sections">
            <li className="menu__section">
              <Link className="menu__section-link" href="/blog">
                BLOG
              </Link>
            </li>
            <li className="menu__section">
              <Link className="menu__section-link" href="/gallery">
                GALLERY
              </Link>
            </li>
          </ul>
          <article className="menu__contact">
            <h3 className="menu__contact-title">
              CONTACT US
            </h3>
            
            <a className=" menu__contact-phone" href="tel:+15550000000">
              <p className="color__white">USA & CAN:</p>
              <b className="color__white">+1 555-000-0000</b>
            </a>
            <a className="menu__contact-phone " href="tel:+525555555555">
              <p className="color__white">MEX:</p>
              <b className="color__white"> +52 55 5555 5555</b>
            </a>
            <a className="menu__contact-phone " href="tel:+34900000000">
              <p className="color__white">SPAIN TOOL FREE:</p>
              <b className="color__white"> +34 900 000 000</b>
            </a>
            <a className="menu__contact-phone " href="tel:+551155555555">
              <p className="color__white">BRAZIL TOOL FREE</p>
              <b className="color__white"> +55 11 5555 5555</b>
            </a>
            <a className="menu__contact-phone " href="tel:+525555555556">
              <p className="color__white">REST OF THE WORLD</p>
              <b className="color__white"> +52 55 5555 5556</b>
            </a>
            <address className="menu__contact-address">
            ACCESO XCALACOCO S/N. FRACC. EL LIMONAR 1, PLAYA DEL CARMEN, QUINTANA ROO, C.P. 77710

            </address>

            <a 
              className="menu__contact-email" href="reservationsinfo@thesevenshotels.com">
             
              <b className="color__white"> reservationsinfo@thesevenshotels.com</b>
            </a>
            
          </article>
        </section>
      </div>
    </section>
  );
}
