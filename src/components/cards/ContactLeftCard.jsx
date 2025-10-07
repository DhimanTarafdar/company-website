"use client";
import { useTheme } from "next-themes";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { MagicCard } from "../ui/magic-card";
import { Mail, MapPin, PhoneCall as Phone } from "lucide-react";
import { ContactDock } from "../contact-us/ContactDock";

export function ContactLeftCard() {
  const { theme } = useTheme(); // get current theme (light/dark)

  return (
    <Card className="w-full border-none p-0 shadow-none">
      <MagicCard
        gradientColor={theme === "dark" ? "#262626" : "#D9D9D955"}
        className="p-0"
      >
        <div className="p-6 sm:p-8 lg:p-10 rounded-xl flex flex-col justify-between h-full">
          {/* Header section */}
          <div>
            <h3 className="text-xl sm:text-2xl font-semibold mb-4">
              Get in Touch
            </h3>
            <p className="text-sm sm:text-base mb-6">
              I’m excited to connect and discuss your next project. Reach out
              via email, phone, or the form, and I’ll get back to you promptly!
            </p>
          </div>

          {/* Contact info list */}
          <ul className="space-y-4">
            {/* Phone Number Item */}
            <li className="flex items-center text-sm sm:text-base lg:text-lg font-medium gap-3 group p-2 rounded-md transition-colors">
              <Phone className="w-5 h-5 flex-shrink-0" />
              <span className="break-words">+8801743892058</span>
            </li>

            {/* Email Item */}
            <li className="flex items-center text-sm sm:text-base lg:text-lg font-medium gap-3 group p-2 rounded-md transition-colors">
              <Mail className="w-5 h-5 flex-shrink-0" />
              <span className="break-words">contact@tariqul.dev</span>
            </li>

            {/* Location Item */}
            <li className="flex items-center text-sm sm:text-base lg:text-lg font-medium gap-3 group p-2 rounded-md transition-colors">
              <MapPin className="w-5 h-5 flex-shrink-0" />
              <span className="break-words">Pabna, Bangladesh</span>
            </li>
          </ul>

          {/* Social dock section */}
          <div className="flex items-center justify-center">
            <ContactDock />
          </div>
        </div>
      </MagicCard>
    </Card>
  );
}
