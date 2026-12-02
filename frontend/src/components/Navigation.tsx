import { useEffect, useRef, useState } from "react";
import { Link } from "react-router";
import {
  ArrowRightStartOnRectangleIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import Logo from "../assets/logo.svg?react";
import Avatar from "./Avatar";
import Button from "./Button";
import { buttonStyle } from "./buttonStyle";
import NavigationLink from "./NavigationLink";
import { navigationLinks } from "../config/config";
import { roleLabels, type User } from "../types/User";

interface NavigationArgs {
  // bez korisnika = gost
  user?: User;
  onLogout?: () => void;
}

// "Ivana Horvat Kos" → ["Ivana", "Horvat Kos"] za inicijale
function splitName(name: string) {
  const [firstName = "", ...rest] = name.trim().split(/\s+/);
  return { firstName, lastName: rest.join(" ") };
}

export default function Navigation({ user, onLogout }: NavigationArgs) {
  const initials = user ? splitName(user.name) : null;

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isMenuOpen]);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return (
    <>
      <header
        className={`sticky top-0 z-30 border-b border-slate-200 bg-white ${isMenuOpen ? "shadow-lg md:shadow-none" : ""}`}
      >
        <nav
          aria-label="Glavna navigacija"
          className="mx-auto flex h-14 max-w-7xl items-center gap-10 pr-1.5 pl-4 sm:px-8 md:h-16"
        >
          <Link to="/" aria-label="Autoškola – početna" className="rounded-lg">
            <Logo className="h-7 w-auto md:h-8" aria-hidden="true" />
          </Link>

          <ul className="hidden items-center gap-1 md:flex">
            {navigationLinks.map((link) => (
              <NavigationLink key={link.to} to={link.to}>
                {link.label}
              </NavigationLink>
            ))}
          </ul>

          <div className="ml-auto hidden items-center gap-4 md:flex">
            {user ? (
              <>
                <div className="flex items-center gap-2.5">
                  <Avatar
                    firstName={initials!.firstName}
                    lastName={initials!.lastName}
                  />
                  <div className="flex flex-col">
                    <span className="text-sm/5 font-semibold text-slate-900">
                      {user.name}
                    </span>
                    <span className="text-xs text-slate-500">
                      {roleLabels[user.role]}
                    </span>
                  </div>
                </div>
                <Button variant="secondary" onClick={onLogout}>
                  <ArrowRightStartOnRectangleIcon
                    className="size-4"
                    aria-hidden="true"
                  />
                  Odjava
                </Button>
              </>
            ) : (
              <Link to="/login" className={buttonStyle("primary")}>
                Prijava
              </Link>
            )}
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={isMenuOpen ? "Zatvori izbornik" : "Otvori izbornik"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsMenuOpen((open) => !open)}
            className={`ml-auto flex size-11 items-center justify-center rounded-lg text-slate-900 transition-colors hover:bg-slate-100 md:hidden ${isMenuOpen ? "bg-slate-100" : ""}`}
          >
            {isMenuOpen ? (
              <XMarkIcon className="size-6" aria-hidden="true" />
            ) : (
              <Bars3Icon className="size-6" aria-hidden="true" />
            )}
          </button>
        </nav>

        {isMenuOpen && (
          <div
            id="mobile-menu"
            className="flex flex-col gap-1 border-t border-slate-200 px-3 pt-2 pb-4 md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {navigationLinks.map((link) => (
                <NavigationLink
                  key={link.to}
                  to={link.to}
                  variant="mobile"
                  onClick={closeMenu}
                >
                  {link.label}
                </NavigationLink>
              ))}
            </ul>

            <div className="mt-2 border-t border-slate-200 px-3 pt-3">
              {user ? (
                <div className="flex items-center gap-3">
                  <Avatar
                    firstName={initials!.firstName}
                    lastName={initials!.lastName}
                    size="lg"
                  />
                  <div className="flex min-w-0 flex-1 flex-col">
                    <span className="truncate text-[15px] font-semibold text-slate-900">
                      {user.name}
                    </span>
                    <span className="text-[13px] text-slate-500">
                      {roleLabels[user.role]}
                    </span>
                  </div>
                  <Button
                    variant="secondary"
                    onClick={() => {
                      closeMenu();
                      onLogout?.();
                    }}
                  >
                    <ArrowRightStartOnRectangleIcon
                      className="size-4"
                      aria-hidden="true"
                    />
                    Odjava
                  </Button>
                </div>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className={`${buttonStyle("primary")} w-full`}
                >
                  Prijava
                </Link>
              )}
            </div>
          </div>
        )}
      </header>

      {isMenuOpen && (
        <div
          aria-hidden="true"
          onClick={closeMenu}
          className="fixed inset-0 z-20 bg-slate-900/40 md:hidden"
        />
      )}
    </>
  );
}
