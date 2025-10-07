import React from "react";
import {Linkedin, Facebook } from "lucide-react";
import BrandLogo from "../common/BrandLogo";
import Link from "next/link";

// WhatsApp Icon SVG
const WhatsappIcon = (props) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="21"
        height="21"
        fill="currentColor"
        viewBox="0 0 16 16"
        {...props}
    >
        <path d="M13.601 2.326A7.85 7.85 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.9 7.9 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.9 7.9 0 0 0 13.6 2.326zM7.994 14.521a6.6 6.6 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.56 6.56 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592m3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.73.73 0 0 0-.529.247c-.182.198-.691.677-.691 1.654s.71 1.916.81 2.049c.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232"></path>
    </svg>
);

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
                                href="https://www.linkedin.com/in/tariqul-dev"
                            >
                                <Linkedin className="w-6 h-6" strokeWidth={2} />
                            </a>
                            <a
                                target="_blank"
                                className="text-red transition-all duration-300 hover:-translate-y-1"
                                aria-label="Visit our Facebook page"
                                href="https://facebook.com/tariqul2984"
                            >
                                <Facebook className="w-6 h-6" strokeWidth={2} />
                            </a>
                            <a
                                className="text-red transition-all duration-300 hover:-translate-y-1"
                                aria-label="Visit our whatsapp group"
                                href="https://chat.whatsapp.com/G62FiyRWJnN8zSvNhfmMhY"
                            >
                                <WhatsappIcon className="text-red" />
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
                                    href="https://edugenius.tariqul.dev"
                                >
                                    Edu Genius
                                </a>
                            </li>
                            <li>
                                <a
                                    target="_blank"
                                    className="hover:text-light py-1 transition-colors"
                                    href="https://projoss.com/web_development/"
                                >
                                    Projoss - Web Development
                                </a>
                            </li>
                            <li>
                                <a
                                    target="_blank"
                                    className="hover:text-light py-1 transition-colors"
                                    href="http://pixoranest.com"
                                >
                                    Pixoranest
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