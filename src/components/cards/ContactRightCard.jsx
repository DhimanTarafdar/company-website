"use client";
import { useTheme } from "next-themes";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MagicCard } from "../ui/magic-card";

export function ContactRightCard() {
  const { theme } = useTheme(); // get current theme (light/dark)

  return (
    <Card className="w-full border-none p-0 shadow-none">
      <MagicCard
        gradientColor={theme === "dark" ? "#262626" : "#D9D9D955"}
        className="p-0"
      >
        {/* Card content section */}
        <CardContent className="p-8 space-y-6">
          {/* Contact form */}
          <form className="flex flex-col space-y-6">
            {/* Full Name field */}
            <div className="grid gap-2 w-full">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Full Name"
                name="fullName"
                className="h-9 w-full rounded-md border bg-transparent px-3 py-1 shadow-xs focus-visible:ring-[3px]"
              />
            </div>

            {/* Email Address field */}
            <div className="grid gap-2 w-full">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="Email Address"
                name="email"
                className="h-9 w-full rounded-md border bg-transparent px-3 py-1 shadow-xs focus-visible:ring-[3px]"
              />
            </div>

            {/* Phone Number field */}
            <div className="grid gap-2 w-full">
              <Label htmlFor="phone number">Phone Number</Label>
              <Input
                id="phone"
                type="phone"
                placeholder="01820912031"
                name="phone"
                className="h-9 w-full rounded-md border bg-transparent px-3 py-1 shadow-xs focus-visible:ring-[3px]"
              />
            </div>

            {/* Message textarea field */}
            <div className="grid gap-2 w-full">
              <Label htmlFor="message">Your Message</Label>
              <Textarea
                id="message"
                placeholder="Your Message"
                name="message"
                className="min-h-16 w-full rounded-md border bg-transparent px-3 py-2 shadow-xs focus-visible:ring-[3px]"
              />
            </div>

            {/* Submit button */}
            <Button
              type="submit"
              className="w-full h-9 px-4 py-2 mt-2 group flex items-center gap-2 shadow-xs hover:bg-primary/90"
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
