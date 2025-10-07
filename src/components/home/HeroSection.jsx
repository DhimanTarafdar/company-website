"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AnimatedShinyText } from "../ui/animated-shiny-text";
import { HeroVideoDialog } from "../ui/hero-video-dialog";

export default function HeroSection() {
    return (
        <div className="max-w-screen-xl mx-auto flex flex-col justify-center items-center min-h-[70vh]">
            {/* hero title section */}
            <div className="mt-12 mb-8 text-center">
                <h1 className="text-7xl font-bold text-primary">
                    Transform Your Idea into
                    <br />
                    <span className="text-5xl font-semibold text-primary">
                        Real World Applications
                    </span>
                </h1>
            </div>

            {/* hero circle and video section */}
            <div className="relative flex flex-col justify-center items-center">
                {/* hero circle section */}
                <div className="relative w-[800px] h-[800px] flex justify-center items-center">
                    {/* hero background circle  */}
                    <Image
                        src="/images/home-images/hero-circle.webp"
                        alt="Hero background circle"
                        fill
                        className="object-contain opacity-90"
                        priority
                    />
                    {/* explore our projects link */}
                    <Link href="/contact-us" className="absolute top-[165px] hover:scale-110 transition-transform">
                        <Button className="font-semibold cursor-pointer" variant="outline">
                            <AnimatedShinyText className="!font-bold !text-lg">
                                Explore Our Projects →
                            </AnimatedShinyText>
                        </Button>
                    </Link>
                </div>

                {/* hero video section */}
                <div className="absolute top-[30%] w-[956px] h-[586px] overflow-hidden flex justify-center items-center">
                    {/* video container background */}
                    <div className="absolute inset-0">
                        <Image
                            src="/images/home-images/hero-video-container.png"
                            alt="Hero background circle"
                            fill
                            className="object-contain"
                            priority
                        />
                    </div>
                    {/* video */}
                    <div className="relative z-10  top-[0%] ">
                        <HeroVideoDialog
                            animationStyle="from-center"
                            videoSrc="https://www.youtube.com/embed/D9N7qAyLofE?autoplay=1&modestbranding=1&rel=0"
                            thumbnailAlt="" // so that it does not show any text if failed to load video
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
