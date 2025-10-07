"use client"
import { Card, CardDescription, CardHeader, CardTitle } from '../ui/card'
import Image from 'next/image'
import { MagicCard } from '../ui/magic-card'
import { useTheme } from 'next-themes'

export default function ProjectCard() {
    const { theme } = useTheme()

    return (
        <a
            href="https://yourwebsite.com" // 👉 your external site link here
            target="_blank"
            rel="noopener noreferrer"
            className="block cursor-pointer transition-transform duration-300 hover:-translate-y-2"
        >
            {/* ✅ Image section */}
            <div className="relative max-w-sm h-72 rounded-t-2xl overflow-hidden">
                <Image
                    src="/images/project-images/edu-genius_irqoc9.webp"
                    alt="Edu Genius Project"
                    fill
                    className="object-cover"
                />
            </div>

            {/* ✅ Card body */}
            <Card className="w-full max-w-sm p-0 shadow-none border-none">
                <MagicCard
                    gradientColor={theme === 'dark' ? '#262626' : '#D9D9D955'}
                    className="p-0 rounded-t-none border-t-0 [mask-image:linear-gradient(to_bottom,transparent_0,black_6%,black_100%)]"
                >
                    <CardHeader className="p-4 border-t-0">
                        <CardTitle className="text-lg">Edu Genius</CardTitle>
                        <CardDescription className="text-sm">
                            AI-Powered Course Management System for personalized learning,...
                        </CardDescription>
                    </CardHeader>
                </MagicCard>
            </Card>
        </a>
    )
}
