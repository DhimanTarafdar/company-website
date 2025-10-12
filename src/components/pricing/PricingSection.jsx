"use client"
import React from 'react';
import { Highlighter } from "../ui/highlighter"
import { PricingCard } from "./PricingCard"
import SectionTitleDescription from '../common/SectionTitleDescription';

const plans = [
    {
        title: "স্টার্টার",
        price: "৯,৯৯৯",
        description: <>ব্যক্তিগত <Highlighter action="underline" color="#FF9800">পোর্টফোলিও</Highlighter> ওয়েবসাইটের জন্য</>,
        features: [
            "স্ট্যাটিক ওয়েবসাইট",
            "১-২ কাস্টম পেইজ",
            "মর্ডান ডিজাইন",
            "ফ্রি আপডেট (৩ মাস)",
            "লাইফটাইম ফ্রি কনসালটেশন",
            "রেসপন্সিভ ডিজাইন (মোবাইল, ট্যাব, ডেস্কটপ)",
            "দ্রুত ডেলিভারি (ন্যূনতম ২৪ ঘণ্টা)",
        ],
    },
    {
        title: "গ্রোথ",
        price: "২৯,৯৯৯",
        description: <><Highlighter action="underline" color="#FF9800">সুপারিশকৃত</Highlighter> ছোট ব্যবসা, স্কুল এবং উন্নত পোর্টফোলিওর জন্য।</>,
        features: [
            "ডাইনামিক ওয়েবসাইট",
            "৩-৫ কাস্টম পেইজ",
            "মর্ডান ডিজাইন",
            "মর্ডান অ্যাডমিন ড্যাশবোর্ড",
            "ফ্রি মেইনটেন্যান্স (৩ মাস)",
            "লাইফটাইম ফ্রি কনসালটেশন",
            "গুগল ম্যাপ ইন্টিগ্রেশন",
            "ওয়েবসাইট স্পিড অপটিমাইজেশন",
            "বেসিক SEO",
            "ডেলিভারি ৫-৭ দিন (ন্যূনতম)",
        ],
        mostPopular: true,
    },
    {
        title: "স্ট্যান্ডার্ড",
        price: "৪৪,৯৯৯",
        description: <>বর্ধিত ব্যবসা এবং <Highlighter action="underline" color="#FF9800">ই-কমার্স</Highlighter>র জন্য।</>,
        features: [
            "গ্রোথ প্ল্যানের সব সুবিধা, প্লাস:",
            "৫-৭ কাস্টম পেইজ",
            "ই-কমার্স সেটআপ",
            "বেসিক প্রতিযোগী গবেষণা",
            "প্রোডাক্ট/ফটো শো-কেস",
            "ফ্রি মেইনটেন্যান্স (৩ মাস)",
            "ফ্রি ডোমেইন (এক বছর)",
            "ফ্রি হোস্টিং (এক বছর)",
            "ডেলিভারি ৭-৯ দিন (ন্যূনতম)",
        ],
    },
    {
        title: "বিজনেস",
        price: "৭৪,৯৯৯",
        description: <>প্রতিষ্ঠিত ব্যবসা ও <Highlighter action="underline" color="#FF9800">পেশাদার</Highlighter> ই-কমার্সের জন্য।</>,
        features: [
            "স্ট্যান্ডার্ড প্ল্যানের সব সুবিধা, প্লাস:",
            "৭-১০ কাস্টম পৃষ্ঠা",
            "আধুনিক প্রোডাক্ট শো-কেস",
            "ফ্রি মেইনটেন্যান্স (এক বছর)",
            "ফ্রি প্রিমিয়াম হোস্টিং ( এক বছর)",
            "ভিআইপি সার্ভিস",
            "ডেলিভারি ৯-১৫ দিন (ন্যূনতম)",
        ],
    },
];

export function PricingSection() {
    return (
        <div className="max-w-screen-xl mx-auto mt-28 md:mt-36 px-4 xl:px-0">
            {/* pricing section title and des */}
            <SectionTitleDescription
                title={"আমাদের "}
                colorTitle={"মূল্য পরিকল্পনা"}
                des={"আপনার প্রয়োজন অনুযায়ী পরিকল্পনা বেছে নিন। আমাদের প্ল্যানগুলো সাশ্রয়ী, সহজ এবং কার্যকর হবে ইন শা আল্লাহ"}
            >
            </SectionTitleDescription>
            {/* pricing card container */}
            <div className="grid grid-cols-1 sm:grid-cols-2  lg:grid-cols-3  gap-4 xl:gap-6">
                {plans.map((plan) => (
                    <PricingCard key={plan.title} plan={plan} />
                ))}
            </div>
        </div>
    )
}