import React from "react";
import { Linkedin, Facebook } from "lucide-react";
import BrandLogo from "../common/BrandLogo";
import Link from "next/link";
import { Icons } from "@/components/icons/Icons";
import BeginYourJourneySection from "../home/BeginYourJourneySection";
import { Card } from "../ui/card";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    const latestProjects = [
        {
            title: "School of Super Kids",
            url: "https://www.schoolofsuperkids.com"
        },
        {
            title: "Chill Gamer",
            url: "https://game-review-4919a.web.app/"
        },
        {
            title: "Gadget Heaven",
            url: "https://gadget-heaven-bd-101.surge.sh"
        },
        {
            title: "Dream 11 Cricket Team",
            url: "https://unique-malasada-3b206c.netlify.app"
        },
        {
            title: "Discount Pro",
            url: "https://discount-pro-200b8.web.app"
        },
    ]

    const quickLinks = [
        {
            title: "হোম",
            url: "/"
        },
        {
            title: "প্রোজেক্ট সূমুহ",
            url: "/projects"
        },
        {
            title: "সেবাসমূহ",
            url: "/services"
        },
        {
            title: "মূল্য পরিকল্পনা",
            url: "/pricing"
        },
        {
            title: "যোগাযোগ করুন",
            url: "/contact-us"
        },
    ]

    return (
        <div className="mt-28">
            {/* Begin you journey section */}
            <div className="mb-4 xl:mb-6">
                <BeginYourJourneySection></BeginYourJourneySection>
            </div>
            <div className="px-4 xl:px-0">
                <Card
                    className="w-full  py-4 px-4 xl:px-6 border-b-2 border-border bg-card rounded-md max-w-7xl mx-auto "
                >
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                        {/* Brand and Contact */}
                        <div className="flex flex-col !justify-start">
                            <BrandLogo></BrandLogo>
                            <div className="text-muted-foreground">
                                <p className="mt-2">Dinajpur, Bangladesh</p>
                                <p className="mt-2">+8801733-971153</p>
                            </div>

                            {/* Social Icons */}
                            <div className="mt-4 flex space-x-4">
                                <a
                                    className="text-red transition-all duration-300 hover:-translate-y-1"
                                    aria-label="Visit our whatsapp group"
                                    target="_blank"
                                    href="https://wa.me/8801646198633"
                                >
                                    <Icons.whatsapp className="text-muted-foreground hover:text-light-green-hover" />
                                </a>
                                <a
                                    target="_blank"
                                    className="text-red transition-all duration-300 hover:-translate-y-1 text-muted-foreground hover:text-blue-400"
                                    aria-label="Visit our Facebook page"
                                    href="https://www.facebook.com/dhiman.tarafdar.2024"
                                >
                                    <Facebook className="w-6 h-6" strokeWidth={2} />
                                </a>

                            </div>
                        </div>

                        {/* Latest Projects */}
                        <div className="flex flex-col">
                            <h5 className="text-light text-lg font-semibold text-muted-foreground">Latest Project</h5>
                            <ul className="space-y-1">

                                {
                                    latestProjects.map((latestProject, index) => {
                                        return <li key={index}>
                                            <Link
                                                target="_blank"
                                                className="hover:text-light-green  py-1 transition-colors text-muted-foreground"
                                                href={latestProject.url}
                                            >
                                                {latestProject.title}
                                            </Link>
                                        </li>

                                    })
                                }
                            </ul>
                        </div>

                        {/* Quick Links */}
                        <div className="flex flex-col">
                            <h5 className="text-light text-lg font-semibold text-muted-foreground">Quick Links</h5>
                            <ul className="space-y-1">
                                {
                                    quickLinks.map((quickLink, index) => {
                                        return <li key={index}>
                                            <Link
                                                className="hover:text-light-green  py-1 transition-colors text-muted-foreground"
                                                href={quickLink.url}
                                            >
                                                {quickLink.title}
                                            </Link>
                                        </li>
                                    })
                                }
                            </ul>
                        </div>
                    </div>

                    {/* Separator */}
                    <div
                        data-orientation="horizontal"
                        role="none"
                        data-slot="separator"
                        className="bg-border shrink-0 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-px my-4"
                    ></div>

                    {/* Copyright */}
                    <div>
                        <p className="text-center text-muted-foreground">
                            Copyright © {currentYear} All Rights Reserved to{" "}
                            <Link href="/" className="text-light-green-hover  font-semibold">
                                CodeWind Techologies LTD.
                            </Link>
                        </p>
                    </div>
                </Card>
            </div>

        </div>
    );
}