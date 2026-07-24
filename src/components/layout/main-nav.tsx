"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export function MainNav() {
  const pathname = usePathname();

  const navItems = [
    { name: "Home", href: "/" },
    { name: "Builder", href: "/builder" },
    { name: "Templates", href: "/templates" },
  ];

  return (
    <nav className="flex items-center gap-2.5 sm:gap-6 text-xs sm:text-sm font-medium">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "transition-colors hover:text-foreground/80",
              isActive ? "text-foreground font-semibold" : "text-foreground/60"
            )}
          >
            {item.name}
          </Link>
        );
      })}
    </nav>
  );
}
