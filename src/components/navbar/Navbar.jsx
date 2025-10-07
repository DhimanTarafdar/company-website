"use client"

import Link from 'next/link'
import { usePathname } from "next/navigation"
import { Button } from '../ui/button'
import { AnimatedThemeToggler } from '../ui/animated-theme-toggler'
import BrandLogo from '../common/BrandLogo'

export default function Navbar() {
    const pathname = usePathname()

    const linkClass = (path) =>
        `text-base font-medium transition-colors ${pathname === path
            ? "text-foreground border-b-2 border-foreground "   // ✅ Active state
            : "text-muted-foreground hover:text-foreground"
        }`

    return (
        <nav className="w-full fixed z-50 top-8">
            <div className="max-w-screen-xl mx-auto px-4 py-3 rounded-xl bg-background/80 backdrop-blur-sm shadow-lg flex items-center justify-between transition-all duration-300 border border-border">
                {/* navbar left/ brand logo section */}
                <div>
                    <BrandLogo></BrandLogo>
                </div>

                {/* navbar center */}
                <div className='flex justify-center items-center gap-6'>
                    <Link className={linkClass("/")} href="/">Home</Link>
                    <Link className={linkClass("/projects")} href="/projects">Projects</Link>
                    <Link className={linkClass("/contact-us")} href="/contact-us">Contact us</Link>
                </div>

                {/* navbar right */}
                <div className='flex justify-center items-center gap-3'>
                    <AnimatedThemeToggler></AnimatedThemeToggler>
                    <Link href="/contact-us">
                        <Button>Free Consultation</Button>
                    </Link>
                </div>
            </div>
        </nav>
    )
}
