"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
// import { Button } from "@/components/global";
import { Container } from "./Container";
import clsx from "clsx";
import { Button } from "../ui/button";

export function Navbar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/products", label: "Products" },
  ];

  return (
    <header className="border-b bg-background/80 backdrop-blur">
      <Container className="flex items-center justify-between py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Shopaholic
        </Link>

        <nav className="flex items-center gap-4">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              <span
                className={clsx(
                  "text-sm font-medium transition-colors hover:text-primary",
                  pathname === link.href && "text-primary"
                )}
              >
                {link.label}
              </span>
            </Link>
          ))}

          <Button size="sm" className="ml-4">
            Login
          </Button>
        </nav>
      </Container>
    </header>
  );
}
