import React from "react";
import {Linkedin, Facebook } from "lucide-react";
import BrandLogo from "../common/BrandLogo";
import Link from "next/link";
import { Icons } from "@/components/icons/Icons";

export default function Footer() {
    const currentYear = new Date().getFullYear();
    return (
        <div className="py-8 px-4">
            <div
                className="w-full md:w-11/12 py-4 px-6 border-b-2 border-border bg-card rounded-md max-w-7xl mx-auto"
                style={{ opacity: 1, transform: "none" }}
            >
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-3">
                    {/* Brand and Contact */}
                    <div className="flex flex-col !justify-start">
                        <BrandLogo></BrandLogo>
                        <p className="mt-4">Dinajpur, Bangladesh</p>
                        <p className="mt-2">+8801733-971153</p>

                        {/* Social Icons */}
                        <div className="mt-4 flex space-x-4">
                            <a
                                target="_blank"
                                className="text-red transition-all duration-300 hover:-translate-y-1"
                                aria-label="Visit our LinkedIn page"
                                href="https://www.linkedin.com/in/md-maruf-ur-rahman-munna/"
                            >
                                <Linkedin className="w-6 h-6" strokeWidth={2} />
                            </a>
                            <a
                                target="_blank"
                                className="text-red transition-all duration-300 hover:-translate-y-1"
                                aria-label="Visit our Facebook page"
                                href="https://www.facebook.com/dhiman.tarafdar.2024"
                            >
                                <Facebook className="w-6 h-6" strokeWidth={2} />
                            </a>
                            <a
                                className="text-red transition-all duration-300 hover:-translate-y-1"
                                aria-label="Visit our whatsapp group"
                                href="https://wa.me/8801646198633"
                            >
                                <Icons.whatsapp className="text-red" />
                            </a>
                        </div>
                    </div>

                    {/* Latest Projects */}
                    <div className="flex flex-col">
                        <h5 className="text-light text-lg font-semibold">Latest Project</h5>
                        <ul className="space-y-1">
                            <li>
                                <a
                                    target="_blank"
                                    className="hover:text-light py-1 transition-colors"
                                    href="https://www.schoolofsuperkids.com/"
                                >
                                    School of Super Kids
                                </a>
                            </li>
                            <li>
                                <a
                                    target="_blank"
                                    className="hover:text-light py-1 transition-colors"
                                    href="https://game-review-4919a.web.app/"
                                >
                                    Chill Gamer
                                </a>
                            </li>
                            <li>
                                <a
                                    target="_blank"
                                    className="hover:text-light py-1 transition-colors"
                                    href="https://gadget-heaven-bd-101.surge.sh/purchase-history"
                                >
                                    Gadget Heaven
                                </a>
                            </li>
                            <li>
                                <a
                                    target="_blank"
                                    className="hover:text-light py-1 transition-colors"
                                    href="https://unique-malasada-3b206c.netlify.app/"
                                >
                                    Dream 11 Cricket Team
                                </a>
                            </li>
                             <li>
                                <a
                                    target="_blank"
                                    className="hover:text-light py-1 transition-colors"
                                    href="https://discount-pro-200b8.web.app/"
                                >
                                    Discount PRO
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Quick Links */}
                    <div className="flex flex-col">
                        <h5 className="text-light text-lg font-semibold">Quick Links</h5>
                        <ul className="space-y-1">
                            <li>
                                <Link className="hover:text-light py-1 transition-colors" href="/">
                                    Home
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="hover:text-light py-1 transition-colors"
                                    href="/projects"
                                >
                                    Projects
                                </Link>
                            </li>
                            <li>
                                <Link
                                    className="hover:text-light py-1 transition-colors"
                                    href="/contact-us"
                                >
                                    Contact Us
                                </Link>
                            </li>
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
                    <p className="text-center">
                        Copyright © {currentYear} All Rights Reserved to{" "}
                        <Link href="/" className="text-blue-400 font-semibold">
                            CodeWind Techologies LTD.
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
}