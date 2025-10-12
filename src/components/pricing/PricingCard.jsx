"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ShineBorder } from "../ui/shine-border";
import { CircleCheck, ShoppingCart } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";

export function PricingCard({ plan }) {
    return (
        <Card
            className={cn(
                "relative flex flex-col w-full overflow-hidden p-6",
                // Apply a standard border if it's not the most popular plan
                !plan.mostPopular && "border"
            )}
        >
            {/* Only render ShineBorder for the most popular plan */}
            {plan.mostPopular && (
                <ShineBorder shineColor={["#c1fb39", "#86bd06", "#86bd06"]} />
            )}

            {plan.mostPopular && (
                <div className="absolute top-0 right-0 bg-light-green text-black text-xs font-bold px-3 py-1 rounded-bl-lg">
                    Most Popular
                </div>
            )}

            <div className="flex-grow">
                <div className="flex flex-col justify-center items-center space-y-1 text-center">
                    <h1 className="text-4xl font-bold">{plan.title}</h1>
                    <p className="text-muted-foreground text-sm mt-2">{plan.description}</p>
                </div>

                <div className="text-center my-6">
                    <h2 className="text-3xl font-bold text-light-green">Starting from</h2>
                    <p className="text-4xl font-bold ">{plan.price} টাকা</p>
                </div>

                <div className="flex flex-col items-start w-full space-y-3">
                    {plan.features.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-base">
                            <CircleCheck className="text-light-green flex-shrink-0" size={20} />
                            <span>{feature}</span>
                        </div>
                    ))}
                </div>
            </div>

            <Link href="/contact-us">
                <Button
                    className="bg-light-green hover:bg-light-green-hover cursor-pointer text-lg mt-8 w-full"
                >
                    <ShoppingCart className="mr-2" />
                    কিনুন
                </Button>
            </Link>
        </Card>
    );
}