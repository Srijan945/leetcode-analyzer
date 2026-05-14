"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { UserButton } from "@clerk/nextjs";
import { motion } from "framer-motion";
import {
  Brain,
  CreditCard,
  LayoutDashboard,
  LineChart,
  Menu,
  Settings,
  Sparkles,
  Target,
  Upload,
} from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/upload", label: "Upload Solution", icon: Upload },
  { href: "/flashcards", label: "Flashcards", icon: CreditCard },
  { href: "/revision", label: "Revision Queue", icon: Brain },
  { href: "/practice", label: "Practice", icon: Target },
  { href: "/analytics", label: "Analytics", icon: LineChart },
  { href: "/settings", label: "Settings", icon: Settings },
] as const;

function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground md:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-5" />
      </SheetTrigger>
      <SheetContent side="left" className="w-64 p-0">
        <div className="flex h-14 items-center gap-2 border-b px-4">
          <Sparkles className="size-5 text-primary" />
          <span className="font-semibold">RevDSA</span>
        </div>
        <NavLinks onNavigate={() => setOpen(false)} />
      </SheetContent>
    </Sheet>
  );
}

function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col gap-0.5 p-2">
      {nav.map(({ href, label, icon: Icon }) => {
        const active = pathname === href || pathname.startsWith(`${href}/`);
        return (
          <Link key={href} href={href} onClick={onNavigate}>
            <span
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                active
                  ? "bg-primary/15 text-primary"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
              )}
            >
              <Icon className="size-4 shrink-0 opacity-80" />
              {label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="mesh-bg relative min-h-screen">
      <div className="flex min-h-screen">
        <aside className="glass-strong hidden w-60 shrink-0 flex-col border-r border-white/10 md:flex">
          <div className="flex h-14 items-center gap-2 border-b border-white/10 px-4">
            <Sparkles className="size-5 text-primary" />
            <span className="font-semibold tracking-tight">RevDSA</span>
          </div>
          <ScrollArea className="flex-1">
            <NavLinks />
          </ScrollArea>
          <Separator className="opacity-50" />
          <div className="p-3 text-xs text-muted-foreground">
            Spaced repetition for LeetCode patterns.
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col">
          <header className="glass sticky top-0 z-40 flex h-14 items-center justify-between gap-3 border-b border-white/10 px-4 md:px-6">
            <div className="flex items-center gap-2 md:hidden">
              <MobileNav />
              <span className="font-semibold tracking-tight">RevDSA</span>
            </div>
            <div className="hidden md:block" />
            <div className="flex items-center gap-1">
              <ThemeToggle />
              <UserButton />
            </div>
          </header>

          <motion.main
            initial={false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="flex-1 p-4 md:p-8"
          >
            <div className="mx-auto max-w-6xl">{children}</div>
          </motion.main>
        </div>
      </div>
    </div>
  );
}
