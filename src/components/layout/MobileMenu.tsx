"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { site } from "@/content/site";
import { NavLinks } from "./NavLinks";

const MENU_ID = "mobile-menu";

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const container = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      button.current?.focus();
    };
    // Covers a tap elsewhere and tabbing past the last link.
    const closeOutside = (event: Event) => {
      if (event.target instanceof Node && !container.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [isOpen]);

  return (
    <nav ref={container} aria-label={site.navigation.label} className="lg:hidden">
      <Button
        ref={button}
        variant="quiet"
        className="-mr-3"
        aria-expanded={isOpen}
        aria-controls={MENU_ID}
        onClick={() => setIsOpen(!isOpen)}
      >
        {site.navigation.menuButton}
        <Icon name={isOpen ? "close" : "menu"} />
      </Button>
      <div
        id={MENU_ID}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-var(--header-height)-var(--action-bar-height))] overflow-y-auto border-b border-line bg-white px-4 py-3 shadow-glass sm:px-8"
      >
        <NavLinks
          listClassName="divide-y divide-line"
          linkClassName="py-3 text-lead"
          onNavigate={() => setIsOpen(false)}
        />
      </div>
    </nav>
  );
}
