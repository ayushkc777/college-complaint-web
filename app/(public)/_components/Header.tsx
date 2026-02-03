"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import ThemeToggle from "../../_components/ThemeToggle";

const NAV_LINKS = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
];

export default function Header() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname?.startsWith(href));

    return (
        <header className="sticky top-0 z-50 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-black/10 dark:border-slate-800">
            <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Global">
                <div className="flex h-16 items-center justify-between md:grid md:grid-cols-[1fr_auto_1fr] w-full">
                    {/* Left: Logo */}
                    <div className="flex items-center gap-2">
                        <Link href="/" className="flex items-center gap-2 group">
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-md bg-blue-600 text-white font-semibold">
                                C
                            </span>
                            <span className="text-base font-semibold tracking-tight text-slate-900 dark:text-slate-100 group-hover:opacity-80 transition-opacity">
                                College Complain
                            </span>
                        </Link>
                    </div>

                    {/* Center: Desktop Nav */}
                    <div className="hidden md:flex items-center gap-6 justify-self-center">
                        {NAV_LINKS.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className={
                                    "text-sm font-medium transition-colors hover:text-blue-600 dark:hover:text-blue-400 " +
                                    (isActive(link.href) ? "text-blue-600 dark:text-blue-400" : "text-slate-500 dark:text-slate-300")
                                }
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Right: Auth + Mobile Toggle */}
                    <div className="flex items-center gap-2 md:justify-self-end">
                        <div className="hidden sm:flex items-center gap-2">
                            <Link
                                href="/login"
                                className="h-9 px-3 inline-flex items-center justify-center rounded-md border border-blue-100 text-sm font-medium text-slate-600 hover:border-blue-200 hover:text-blue-600 transition-colors dark:border-slate-700 dark:text-slate-200"
                            >
                                Log in
                            </Link>
                            <Link
                                href="/register"
                                className="h-9 px-3 inline-flex items-center justify-center rounded-md bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-opacity"
                            >
                                Sign up
                            </Link>
                        </div>

                        {/* Theme toggle */}
                        <ThemeToggle />

                        {/* Mobile hamburger */}
                        <button
                            type="button"
                            onClick={() => setOpen((v) => !v)}
                            aria-label="Toggle menu"
                            aria-expanded={open}
                            className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-md border border-blue-100 text-slate-600 hover:border-blue-200 hover:text-blue-600 transition-colors dark:border-slate-700 dark:text-slate-200"
                        >
                            {open ? (
                                // Close icon
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                                    <path fillRule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clipRule="evenodd" />
                                </svg>
                            ) : (
                                // Hamburger icon
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                                    <path fillRule="evenodd" d="M3.75 5.25a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Zm0 6a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Zm0 6a.75.75 0 0 1 .75-.75h15a.75.75 0 0 1 0 1.5h-15a.75.75 0 0 1-.75-.75Z" clipRule="evenodd" />
                                </svg>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile panel */}
                <div className={"md:hidden overflow-hidden transition-[max-height] duration-300 " + (open ? "max-h-96" : "max-h-0")}>
                    <div className="pb-4 pt-2 border-t border-blue-100 dark:border-slate-800">
                        <div className="flex flex-col gap-2">
                            {NAV_LINKS.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setOpen(false)}
                                    className={
                                        "rounded-md px-2 py-2 text-sm font-medium transition-colors hover:bg-blue-50 dark:hover:bg-slate-800 " +
                                        (isActive(link.href) ? "text-blue-600 dark:text-blue-400" : "text-slate-600 dark:text-slate-300")
                                    }
                                >
                                    {link.label}
                                </Link>
                            ))}

                            <div className="mt-2 flex items-center gap-2">
                                <Link
                                    href="/login"
                                    className="flex-1 h-9 px-3 inline-flex items-center justify-center rounded-md border border-blue-100 text-sm font-medium text-slate-600 hover:border-blue-200 hover:text-blue-600 transition-colors dark:border-slate-700 dark:text-slate-200"
                                >
                                    Log in
                                </Link>
                                <Link
                                    href="/register"
                                    className="flex-1 h-9 px-3 inline-flex items-center justify-center rounded-md bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-opacity"
                                >
                                    Sign up
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    );
}
