"use client";

import { Bars3BottomRightIcon, Sun, Moon } from "@heroicons/react/24/outline";
import { HiOutlineX } from "react-icons/hi";
import { LucideIcon } from "lucide-react";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<string>("dark");
  const pathname = usePathname();

  useEffect(() => {
    if (localStorage.theme === "dark" || (!("theme" in localStorage) && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
      setTheme("dark");
      document.documentElement.classList.add("dark");
    } else {
      setTheme("light");
      document.documentElement.classList.remove("dark");
    }
  }, []);

  const toggleTheme = () => {
    if (theme === "dark") {
      setTheme("light");
      document.documentElement.classList.remove("dark");
      localStorage.theme = "light";
    } else {
      setTheme("dark");
      document.documentElement.classList.add("dark");
      localStorage.theme = "dark";
    }
  };

  const links = [
    { href: "/", label: "Home" },
    { href: "/features", label: "Features" },
    { href: "/security", label: "Security" },
    { href: "/about", label: "About" },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <div className="hidden xl:block">
        <section className="w-full bg-card rounded-full flex items-center justify-between px-6 py-3 border border-border shadow-sm">
          {/* Logo */}
          <div className="flex items-center gap-1">
            <h1 className="text-2xl font-bold text-primary">savewise</h1>
          </div>

          {/* Nav Links */}
          <div className="flex items-center">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <h1
                  className={`text-xl px-5 py-2 rounded-full cursor-pointer transition-colors ${
                    pathname === link.href ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                  }`}
                >
                  {link.label}
                </h1>
              </Link>
            ))}
          </div>

          {/* Auth & Toggle */}
          <div className="flex items-center gap-4">
            <Link href="/signup">
              <h1 className="text-xl cursor-pointer text-muted-foreground hover:text-foreground">Get Started Free</h1>
            </Link>
            <Link href="/login">
              <button className="px-7 py-3 rounded-full bg-primary text-primary-foreground text-xl cursor-pointer font-medium border border-transparent hover:shadow-md transition-shadow">Sign In</button>
            </Link>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-secondary text-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
          </div>
        </section>
      </div>

      {/* Mobile & Tablet Navbar */}
      <div className="xl:hidden w-[97%] mx-auto bg-card px-6 py-4 flex justify-between items-center rounded-full border border-border shadow-sm">
        <div className="flex items-center gap-2">
          <h1 className="text-xl font-bold text-primary">savewise</h1>
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-secondary text-foreground hover:bg-accent"
          >
            {theme === "dark" ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
          <button
            onClick={() => setMenuOpen(true)}
            className="text-foreground p-2 rounded-full bg-primary text-primary-foreground"
            aria-label="Open menu"
          >
            <Bars3BottomRightIcon className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Overlay */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="fixed inset-0 bg-black/50 z-40"
        />
      )}

      {/* Sidebar Menu */}
      <div
        className={`fixed top-0 z-[1000] right-0 h-full w-64 bg-card text-foreground px-6 py-6 transform transition-transform duration-300 ease-in-out border-l border-border ${
          menuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Close Button */}
        <button
          onClick={() => setMenuOpen(false)}
          className="text-foreground text-3xl mb-6 hover:text-primary transition-colors"
        >
          <HiOutlineX />
        </button>

        {/* Menu Items */}
        <div className="flex flex-col gap-4">
          {links.map((link) => (
            <Link key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
              <h1
                className={`text-lg cursor-pointer px-3 py-2 rounded-full transition-colors ${
                  pathname === link.href ? "bg-secondary text-foreground" : "text-muted-foreground hover:bg-secondary hover:text-foreground"
                }`}
              >
                {link.label}
              </h1>
            </Link>
          ))}

          <hr className="border-border my-4" />
          <Link href="/signup" onClick={() => setMenuOpen(false)}>
            <h1 className="text-lg cursor-pointer px-3 py-2 rounded-full text-muted-foreground hover:bg-secondary hover:text-foreground">Get Started Free</h1>
          </Link>
          <Link href="/login" onClick={() => setMenuOpen(false)}>
            <button className="w-full py-3 rounded-full bg-primary text-primary-foreground text-lg font-medium border border-transparent hover:shadow-md transition-shadow">
              Sign In
            </button>
          </Link>
          <button
            onClick={toggleTheme}
            className="flex items-center gap-2 p-3 rounded-full mt-4 bg-secondary text-foreground hover:bg-accent transition-colors"
          >
            <span className="text-sm">{theme === "dark" ? "Light" : "Dark"} Mode</span>
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </>
  );
};

export default Navbar;
