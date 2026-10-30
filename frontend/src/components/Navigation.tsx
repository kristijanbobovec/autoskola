import Logo from "../assets/logo.svg?react";
import NavigationLink from "./NavigationLink";
import { navigationLinks } from "../config/config";

export default function Navigation() {
  return (
    <nav className="bg-white px-4 py-2 h-16 top-0 sticky flex items-center border-b-2 border-b-gray-100">
      <Logo />

      <ul className="flex ml-7 gap-6">
        {navigationLinks.map((link) => (
          <NavigationLink to={link.to}>{link.label}</NavigationLink>
        ))}
      </ul>
    </nav>
  );
}
