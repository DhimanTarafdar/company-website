"use client";
import { useTheme } from "next-themes";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
    Card,
    CardContent,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

import { MagicCard } from "../ui/magic-card";

export function ContactRightCard() {
    const { theme } = useTheme(); // get current theme (light/dark)

    return (
        <Card className="w-full border-none p-0 shadow-none">
            <MagicCard
                // 262626
                gradientColor={theme === "dark" ? "#ffffff" : "#D9D9D955"}
                className="p-0"
            >
                {/* Card content section */}
                <CardContent className="p-8 space-y-6">
                    {/* Contact form */}
                    <form className="flex flex-col space-y-6">
                        {/* Full Name field */}
                        <div className="grid gap-2 w-full">
                            <Label htmlFor="fullName">আপনার নাম</Label>
                            <Input
                                id="fullName"
                                type="text"
                                placeholder="আপনার নাম লিখুন"
                                name="fullName"
                                className="h-9 w-full rounded-md border bg-transparent px-3 py-1 shadow-xs focus-visible:ring-[3px]"
                            />
                        </div>

                        {/* Email Address field */}
                        <div className="grid gap-2 w-full">
                            <Label htmlFor="email">ইমেইল অ্যাড্রেস

                            </Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder="আপনার ইমেইল লিখুন।"
                                name="email"
                                className="h-9 w-full rounded-md border bg-transparent px-3 py-1 shadow-xs focus-visible:ring-[3px]"
                            />
                        </div>

                        {/* Phone Number field */}
                        <div className="grid gap-2 w-full">
                            <Label htmlFor="phone number">মোবাইল নাম্বার</Label>
                            <Input
                                id="phone"
                                type="phone"
                                placeholder="এখানে আপনার সঠিক মোবাইল নাম্বার লিখুন। আমরা এই নাম্বারে আপনার সাথে যোগাযোগ করব ইন শা আল্লাহ"
                                name="phone"
                                className="h-9 w-full rounded-md border bg-transparent px-3 py-1 shadow-xs focus-visible:ring-[3px]"
                            />
                        </div>

                        {/* Message textarea field */}
                        <div className="grid gap-2 w-full">
                            <Label htmlFor="message">আপনার মেসেজ</Label>
                            <Textarea
                                id="message"
                                placeholder="আপনি যে বিষয়ে যোগাযোগ করতে চান তা নিয়ে লিখুন ।"
                                name="message"
                                className="min-h-16 w-full rounded-md border bg-transparent px-3 py-2 shadow-xs focus-visible:ring-[3px]"
                            />
                        </div>

                        {/* Submit button */}
                        <Button
                            type="submit"
                            className="w-full h-9 px-4 py-2 mt-2 group flex items-center gap-2 shadow-xs bg-light-green hover:bg-light-green-hover cursor-pointer"
                        >
                            {/* Button text and icon */}
                            <div className="inline-flex items-center gap-2">
                                Send Message
                                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </div>
                        </Button>
                    </form>
                </CardContent>
            </MagicCard>
        </Card>
    );
}