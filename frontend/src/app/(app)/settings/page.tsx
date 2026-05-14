"use client";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ThemeToggle } from "@/components/theme-toggle";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Settings</h1>
        <p className="mt-1 text-sm text-muted-foreground">Appearance and integration hints.</p>
      </div>
      <Card className="glass max-w-lg border-white/10">
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>Light, dark, or system</CardDescription>
        </CardHeader>
        <CardContent className="flex items-center justify-between gap-4">
          <Label htmlFor="theme">Theme</Label>
          <ThemeToggle />
        </CardContent>
      </Card>
      <Card className="glass max-w-lg border-white/10">
        <CardHeader>
          <CardTitle>Environment</CardTitle>
          <CardDescription>Frontend & backend keys (local)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">NEXT_PUBLIC_API_URL</code> — FastAPI
            origin (e.g. http://localhost:8000)
          </p>
          <Separator />
          <p>
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">NEXT_PUBLIC_CLERK_*</code> — Clerk
            publishable key & URLs
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
