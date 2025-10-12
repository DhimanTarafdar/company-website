"use client"

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from "next/navigation"
import { Button } from '../ui/button'
import { AnimatedThemeToggler } from '../ui/animated-theme-toggler'
import BrandLogo from '../common/BrandLogo'
import { Menu, X } from 'lucide-react'

export default function Navbar() {
    const pathname = usePathname()
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    // ✅ FIX: State to control visibility and prevent any flicker
    const [isMounted, setIsMounted] = useState(false)

    // After the component mounts on the client, set isMounted to true.
    useEffect(() => {
        setIsMounted(true)
    }, [])

    // Close mobile menu on route change
    useEffect(() => {
        if (isMenuOpen) {
            setIsMenuOpen(false)
        }
    }, [pathname])

    // Prevent body scroll when mobile menu is open
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'auto';
        }
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, [isMenuOpen]);

    const desktopLinkClass = (path) =>
        `text-base font-medium transition-colors ${pathname === path
            ? "text-light-green border-b-2 border-light-green"
            : "text-muted-foreground hover:text-foreground"
        }`

    const mobileLinkClass = (path) =>
        `text-2xl font-medium transition-colors ${pathname === path
            ? "text-light-green"
            : "text-muted-foreground hover:text-foreground"
        }`

    const navLinks = [
        { href: "/", label: "হোম" },
        { href: "/projects", label: "প্রোজেক্টস" },
        { href: "/services", label: "সেবাসমূহ" },
        { href: "/pricing", label: "মূল্য পরিকল্পনা" },
        { href: "/contact-us", label: "যোগাযোগ" },
    ]

    // ✅ FIX: Render nothing on the server and during initial client render
    // This completely prevents any hydration mismatch or style flicker.
    if (!isMounted) {
        return null;
    }

    return (
        <>
            {/* The navbar will now fade in smoothly instead of flickering */}
            <nav className="w-full fixed z-50 top-0 lg:top-8 animate-fade-in">
                <div className="w-full max-w-screen-xl mx-auto px-4 py-3 lg:rounded-xl bg-background/80 backdrop-blur-sm shadow-lg flex items-center justify-between transition-all duration-300 border-b lg:border border-border">
                    <Link href="/">
                        <BrandLogo />
                    </Link>

                    <div className='hidden lg:flex items-center gap-6'>
                        {navLinks.map(link => (
                            <Link
                                key={`desktop-${link.href}`}
                                className={desktopLinkClass(link.href)}
                                href={link.href}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    <div className='hidden lg:flex items-center gap-3'>
                        <AnimatedThemeToggler />
                        <Link href="/contact-us">
                            <Button className="bg-light-green cursor-pointer hover:bg-light-green-hover text-lg">যোগাযোগ করুন</Button>
                        </Link>
                    </div>

                    <div className="lg:hidden">
                        <Button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            variant="ghost"
                            size="icon"
                            aria-label="Toggle Menu"
                        >
                            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </Button>
                    </div>
                </div>
            </nav>

            <div
                className={` lg:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-sm transition-transform duration-300 ease-in-out ${isMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                <div className="flex flex-col items-center justify-center h-full gap-8">
                    {navLinks.map(link => (
                        <Link
                            key={`mobile-${link.href}`}
                            href={link.href}
                            className={mobileLinkClass(link.href)}
                            onClick={() => setIsMenuOpen(false)}
                        >
                            {link.label}
                        </Link>
                    ))}
                    <div className='absolute bottom-20 flex flex-col items-center gap-6'>
                        <AnimatedThemeToggler />
                        <Link href="/contact-us" onClick={() => setIsMenuOpen(false)}>
                            <Button className="bg-light-green cursor-pointer hover:bg-light-green-hover text-lg px-8 py-6">যোগাযোগ করুন</Button>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    )
}