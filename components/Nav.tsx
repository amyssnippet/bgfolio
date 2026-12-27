"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { pages } from "@/data/nav";

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (open) menu.current?.showModal();
    else menu.current?.close();
  }, [open]);

  const current = (href: string) => (path === href ? ("page" as const) : undefined);

  return (
    <nav className="nav" aria-label="Main">
      <Link className="home" href="/" aria-current={current("/")}>
        Bhagyashree Gaikwad
      </Link>
      <ul>
        {pages.map((p) => (
          <li key={p.href}>
            <Link href={p.href} aria-current={current(p.href)}>
              {path === p.href && (
                <motion.span
                  layoutId="nav-pill"
                  className="nav-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              )}
              <span>{p.label}</span>
            </Link>
          </li>
        ))}
      </ul>
      <button type="button" className="menu-button" aria-expanded={open} onClick={() => setOpen(true)}>
        Menu
      </button>
      <dialog ref={menu} className="menu" aria-label="Menu" onClose={() => setOpen(false)}>
        <button type="button" className="menu-button" onClick={() => setOpen(false)}>
          Close
        </button>
        <ul>
          {[{ label: "Home", href: "/" }, ...pages].map((p) => (
            <li key={p.href}>
              <Link href={p.href} aria-current={current(p.href)} onClick={() => setOpen(false)}>
                {p.label}
              </Link>
            </li>
          ))}
        </ul>
      </dialog>
    </nav>
  );
}
