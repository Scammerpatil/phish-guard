import { IconShield, IconMenu2 } from "@tabler/icons-react";
import Link from "next/link";
import ThemeToggler from "./ThemeToggler";

const Navbar = () => {
  return (
    <nav className="navbar bg-base-100 sticky top-0 z-50 shadow-md px-10">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
            <IconMenu2 size={24} />
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {["about", "features", "contact"].map((section) => (
              <li key={section}>
                <Link href={`#${section}`} className="capitalize btn btn-ghost">
                  {section}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <Link href="/" className="btn btn-ghost text-xl font-bold">
          <IconShield size={28} className="text-primary" />
          PhishGuard
        </Link>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1">
          {["about", "features", "contact"].map((section) => (
            <li key={section}>
              <Link href={`#${section}`} className="capitalize btn btn-ghost">
                {section}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="navbar-end lg:flex gap-2">
        <ThemeToggler />
        <Link href="/login" className="btn btn-outline btn-secondary">
          Login
        </Link>
        <Link href="/signup" className="btn btn-primary">
          Sign Up
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
