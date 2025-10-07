"use client";

import React from "react";
import Link from "next/link";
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
        icon: Icons.whatsapp,
      },
      Email: {
        name: "Send Email",
        url: "mailto:munna.csehstu@gmail.com",
        icon: Icons.email,
      },
      GitHub: {
        name: "GitHub",
        url: "https://github.com/maruf-git",
        icon: Icons.github,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/md-maruf-ur-rahman-munna/",
        icon: Icons.linkedin,
      },
      Twitter: {
        name: "Twitter",
        url: "https://x.com/dhiman_cse22",
        icon: Icons.twitter,
      },
      Facebook: {
        name: "Facebook",
        url: "https://www.facebook.com/dhiman.tarafdar.2024",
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
                  <Link
                    href={social.url}
                    aria-label={social.name}
                    className={cn(
                      buttonVariants({ variant: "ghost", size: "icon" }),
                      "size-12 rounded-full"
                    )}
                  >
                    <social.icon className="size-4" />
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{name}</p>
                </TooltipContent>
              </Tooltip>
            </DockIcon>
          ))}
        </Dock>
      </TooltipProvider>
    </div>
  );
}