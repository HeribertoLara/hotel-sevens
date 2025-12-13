import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import "./PreCheckin.css";

export default function PreCheckin({ scroll }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);
  const closeDropdown = () => setIsOpen(false);

  return (
    <section className="pre__checkin">
      <button
        type="button"
        className={
          scroll ? "header__menu border__left-black" : "header__menu border__left-white"
        }
        onClick={toggleDropdown}
        aria-expanded={isOpen}
      >
        <p className={scroll ? "" : "color__white"}>PRE-CHECK-IN</p>
        <Image
          className={`fill__white ${isOpen ? "rotated" : ""}`}
          src="/assets/arrow_bread_crumb.svg"
          alt="Arrow bread crumb"
          width={10}
          height={10}
        />
      </button>
      {/* Dropdown */}
      {isOpen && (
        <ul className="dropdown" role="menu">
          <li>
            <Link
              href="/pre-checkin/the-sevens-beach-hotel-residences"
              onClick={closeDropdown}
              role="menuitem"
            >
              The sevens Beach Hotel & Residences
            </Link>
          </li>
          <li>
            <Link
              href="/pre-checkin/the-sevens-oceanfront-puerto-morelos"
              onClick={closeDropdown}
              role="menuitem"
            >
              The sevens Oceanfront Puerto Morelos
            </Link>
          </li>
        </ul>
      )}
    </section>
  );
}
