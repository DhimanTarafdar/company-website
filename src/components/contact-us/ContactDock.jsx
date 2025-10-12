"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Dock, DockIcon } from "@/components/ui/dock";
import { Icons } from "@/components/icons/Icons";

const DATA = {
  contact: {
    social: {
      Whatsapp: {
        name: "Whatsapp",
        url: "https://wa.me/8801646198633",
        tooltip: "Whatsapp এ মেসেজ করুন",
        icon: Icons.whatsapp,
      },
      // Email: {
      //   name: "Send Email",
      //   url: "mailto:munna.csehstu@gmail.com",
      //   tooltip: "Send me an Email",
      //   icon: Icons.email,
      // },
      Facebook: {
        name: "Facebook",
        url: "https://www.facebook.com/dhiman.tarafdar.2024",
        tooltip: "Facebook এ মেসেজ করুন",
        icon: Icons.facebook,
      },
    },
  },
};

export function ContactDock() {
  return (
    <div className="flex flex-col items-center justify-center">
      <TooltipProvider>
        <Dock direction="middle">
          {Object.entries(DATA.contact.social).map(([name, social]) => (
            <DockIcon key={name}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={social.url}
                    // Use target="_blank" only for non-mailto links
                    target={social.url.startsWith("mailto:") ? "_self" : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "size-12 rounded-full"
                    )}
                  >
                    <social.icon className="size-4" />
                  </a>
                </TooltipTrigger>
                <TooltipContent>
                  {/* Correctly access the tooltip property from the social object */}
                  <p>{social.tooltip}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}
        </Dock>
      </TooltipProvider>
    </div>
  );
}