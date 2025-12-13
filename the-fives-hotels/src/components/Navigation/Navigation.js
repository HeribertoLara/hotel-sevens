"use client";
import { useState } from "react";
import Header from "../Header/Header";
import Menu from "../Menu/Menu";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  return !isOpen ? (
    <Header isOpen={isOpen} setIsOpen={setIsOpen} />
  ) : (
    <Menu isOpen={isOpen} setIsOpen={setIsOpen} />
  );
}
