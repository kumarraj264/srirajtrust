"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface NavItem {
  name: string;
  url: string;
  icon: LucideIcon;
}

interface NavBarProps {
  items: NavItem[];
  className?: string;
  inline?: boolean;
}

function getMatchedItemName(pathname: string, items: NavItem[]): string | null {
  const matched = items.find((item) =>
    item.url === "/"
      ? pathname === "/"
      : item.url !== "#" && pathname.startsWith(item.url)
  );
  return matched ? matched.name : null;
}

export function NavBar({ items, className, inline = false }: NavBarProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState<string | null>(() =>
    getMatchedItemName(pathname, items)
  );

  useEffect(() => {
    setActiveTab(getMatchedItemName(pathname, items));
  }, [pathname, items]);

  return (
    <div
      className={cn(
        inline
          ? "relative z-40 max-w-full"
          : "fixed bottom-0 sm:top-0 left-1/2 -translate-x-1/2 z-50 mb-6 sm:pt-6",
        className
      )}
    >
      <div className="flex items-center gap-1 2xl:gap-1.5 bg-[#EFF4F2]/90 border border-[#C7DBD4] backdrop-blur-lg py-1.5 px-2 rounded-full shadow-sm">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.name;

          return (
            <Link
              key={item.url}
              href={item.url}
              onClick={() => setActiveTab(item.name)}
              className={cn(
                "relative inline-flex items-center justify-center min-h-[44px] cursor-pointer whitespace-nowrap text-xs xl:text-[13px] 2xl:text-sm font-semibold px-3 xl:px-3.5 2xl:px-4 py-2 rounded-full transition-colors",
                "text-[#004D49]/80 hover:text-[#004D49] hover:bg-white/60",
                isActive && "bg-white text-[#005450] shadow-xs"
              )}
            >
              <span className="hidden md:inline">{item.name}</span>
              <span className="md:hidden">
                <Icon size={18} strokeWidth={2.5} />
              </span>
              {isActive && (
                <motion.div
                  layoutId={shouldReduceMotion ? undefined : "lamp"}
                  className="absolute inset-0 w-full bg-white rounded-full -z-10 shadow-xs ring-1 ring-[#DCE6E1]"
                  initial={false}
                  transition={
                    shouldReduceMotion
                      ? { duration: 0 }
                      : {
                          type: "spring",
                          stiffness: 300,
                          damping: 30,
                        }
                  }
                >
                  <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#005450] rounded-t-full">
                    <div className="absolute w-12 h-6 bg-[#005450]/20 rounded-full blur-md -top-2 -left-2" />
                    <div className="absolute w-8 h-6 bg-[#005450]/20 rounded-full blur-md -top-1" />
                    <div className="absolute w-4 h-4 bg-[#005450]/20 rounded-full blur-sm top-0 left-2" />
                  </div>
                </motion.div>
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
