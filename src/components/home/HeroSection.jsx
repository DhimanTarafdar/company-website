"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AnimatedShinyText } from "../ui/animated-shiny-text";
import { Plus } from "lucide-react";


export default function HeroSection() {
    return (
        <section className="max-w-screen-xl mx-auto flex flex-col justify-center items-center px-4 lg:px-0 mt-28 md:mt-36">
            {/* Title + Description */}
            <div className="flex flex-col justify-center items-center space-y-6 max-w-3xl text-center">
                <h1 className="text-5xl sm:text-5xl lg:text-6xl font-semibold leading-tight">
                    <AnimatedShinyText className="!text-foreground">
                        আপনার ব্যবসার{" "}
                        <span className="text-light-green">বিক্রয় বৃদ্ধির </span>
                        জন্য স্মার্ট ওয়েবসাইট সমাধান
                    </AnimatedShinyText>
                </h1>

                <p className="text-xl text-muted-foreground">
                    আমরা ব্যবসা ও ব্যক্তিগত প্রয়োজন অনুযায়ী কার্যকর ওয়েবসাইট তৈরি করি। আপনি
                    নতুন উদ্যোক্তা হোন বা প্রতিষ্ঠিত প্রতিষ্ঠান, আমাদের সমাধান আপনার অনলাইন
                    উপস্থিতিকে আরও শক্তিশালী করে তুলবে—ইন শা আল্লাহ।
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6 mt-6">
                    <Link href="/contact-us" className="cursor-pointer">
                        <Button
                            size="lg"
                            className="bg-light-green hover:bg-light-green-hover text-lg w-full sm:w-auto cursor-pointer"
                        >
                            <Plus className="mr-2 h-5 w-5" />
                            Start Project
                        </Button>

                    </Link>
                    <Link href="/projects" className="w-full sm:w-auto">
                        <Button
                            size="lg"
                            variant="outline"
                            className="font-semibold w-full sm:w-auto"
                        >
                            <AnimatedShinyText className="!text-lg !text-light-green cursor-pointer">
                                Explore Our Projects →
                            </AnimatedShinyText>
                        </Button>
                    </Link>
                </div>
            </div>
        </section>
    );
}
