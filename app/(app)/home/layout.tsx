"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useClerk, useUser } from "@clerk/nextjs";
import {
  ImageIcon,
  LayoutDashboardIcon,
  LogOutIcon,
  MenuIcon,
  Share2Icon,
  UploadIcon,
} from "lucide-react";

const sidebarItems = [
  {
    href: "/home",
    icon: LayoutDashboardIcon,
    label: "Dashboard",
    description: "Overview",
  },
  {
    href: "/home/social-share",
    icon: Share2Icon,
    label: "Social Share",
    description: "Resize presets",
  },
  {
    href: "/home/video-upload",
    icon: UploadIcon,
    label: "Video Upload",
    description: "Compress and store",
  },
];

export default function AppLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const pathname = usePathname();
  const { signOut } = useClerk();
  const { user } = useUser();

  const isItemActive = (href: string) => {
    if (href === "/home") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const activeItem =
    sidebarItems.find((item) => isItemActive(item.href)) ?? sidebarItems[0];

  const displayName =
    user?.fullName || user?.username || user?.emailAddresses[0]?.emailAddress;

  const handleSignOut = async () => {
    await signOut({ redirectUrl: "/sign-in" });
  };

  const avatarUrl = user?.imageUrl ?? "/favicon.ico";

  return (
    <div className="drawer lg:drawer-open bg-[#07131a] text-slate-100">
      <input
        id="sidebar-drawer"
        type="checkbox"
        className="drawer-toggle"
        checked={sidebarOpen}
        onChange={() => setSidebarOpen(!sidebarOpen)}
      />

      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute left-[-12rem] top-[-10rem] h-80 w-80 rounded-full bg-cyan-400/12 blur-3xl" />
        <div className="absolute bottom-[-14rem] right-[-10rem] h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(56,189,248,0.08),transparent_32%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_20%)]" />
      </div>

      <div className="drawer-content relative flex min-h-screen flex-col">
        <header className="sticky top-0 z-30 border-b border-white/10 bg-[#07131a]/80 backdrop-blur-xl">
          <div className="mx-auto flex h-20 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
            <div className="flex-none lg:hidden">
              <label
                htmlFor="sidebar-drawer"
                aria-label="Open navigation"
                className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-white transition hover:bg-white/10"
              >
                <MenuIcon className="h-5 w-5" />
              </label>
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-200/60">
                Cloud Workspace
              </p>
              <div className="mt-1 flex items-center gap-3">
                <h1 className="truncate text-xl font-semibold tracking-tight text-white sm:text-2xl">
                  {activeItem.label}
                </h1>
                <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300 sm:inline-flex">
                  {activeItem.description}
                </span>
              </div>
            </div>

            {user && (
              <div className="flex items-center gap-3">
                <div className="hidden items-center gap-3 rounded-full border border-white/10 bg-white/[0.06] px-3 py-2 sm:flex">
                  <div className="avatar">
                    <div className="h-10 w-10 rounded-full ring-2 ring-cyan-300/30 ring-offset-2 ring-offset-[#07131a]">
                      <Image
                        src={avatarUrl}
                        alt={displayName || "User"}
                        width={40}
                        height={40}
                        className="h-full w-full rounded-full object-cover"
                      />
                    </div>
                  </div>
                  <div className="max-w-[10rem] lg:max-w-[14rem]">
                    <p className="truncate text-sm font-medium text-white">
                      {displayName}
                    </p>
                    <p className="truncate text-xs text-slate-400">
                      Ready to create
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleSignOut}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-slate-200 transition hover:border-red-400/40 hover:bg-red-500/10 hover:text-white"
                  aria-label="Sign out"
                >
                  <LogOutIcon className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </header>

        <main className="relative flex-1">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
            <div className="min-h-[calc(100vh-10rem)] rounded-[28px] border border-white/10 bg-white/[0.04] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.35)] backdrop-blur-xl sm:p-6 lg:p-8">
              {children}
            </div>
          </div>
        </main>
      </div>

      <div className="drawer-side z-40">
        <label
          htmlFor="sidebar-drawer"
          className="drawer-overlay bg-slate-950/70 backdrop-blur-sm"
        ></label>

        <aside className="flex min-h-full w-80 flex-col border-r border-white/10 bg-[#08161d]/95 px-4 py-4 backdrop-blur-2xl">
          <Link
            href="/home"
            className="rounded-[28px] border border-white/10 bg-white/[0.05] p-4 shadow-[0_18px_50px_rgba(0,0,0,0.28)] transition hover:bg-white/[0.08]"
            onClick={() => setSidebarOpen(false)}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-300 via-teal-300 to-emerald-300 text-slate-950 shadow-[0_10px_30px_rgba(45,212,191,0.35)]">
                <ImageIcon className="h-7 w-7" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.35em] text-cyan-200/60">
                  Studio
                </p>
                <h2 className="mt-1 text-lg font-semibold tracking-tight text-white">
                  Cloudinary Showcase
                </h2>
                <p className="text-sm text-slate-400">
                  Your media creation dashboard
                </p>
              </div>
            </div>
          </Link>

          <div className="px-2 pb-3 pt-8 text-[11px] uppercase tracking-[0.3em] text-slate-500">
            Navigation
          </div>

          <ul className="flex flex-1 flex-col gap-2">
            {sidebarItems.map((item) => {
              const isActive = isItemActive(item.href);

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`group flex items-center gap-4 rounded-2xl border px-4 py-3 transition ${
                      isActive
                        ? "border-cyan-300/30 bg-gradient-to-r from-cyan-400/18 via-cyan-300/12 to-emerald-300/10 text-white shadow-[0_12px_30px_rgba(34,211,238,0.12)]"
                        : "border-transparent bg-white/[0.03] text-slate-300 hover:border-white/10 hover:bg-white/[0.07] hover:text-white"
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl transition ${
                        isActive
                          ? "bg-white/12 text-cyan-200"
                          : "bg-white/5 text-slate-300 group-hover:bg-white/10"
                      }`}
                    >
                      <item.icon className="h-5 w-5" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{item.label}</p>
                      <p className="truncate text-xs text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>

          {user && (
            <div className="mt-6 rounded-[26px] border border-white/10 bg-white/[0.05] p-4">
              <div className="flex items-center gap-3">
                <div className="avatar">
                  <div className="h-12 w-12 rounded-full ring-2 ring-cyan-300/25 ring-offset-2 ring-offset-[#08161d]">
                    <Image
                      src={avatarUrl}
                      alt={displayName || "User"}
                      width={48}
                      height={48}
                      className="h-full w-full rounded-full object-cover"
                    />
                  </div>
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-white">
                    {displayName}
                  </p>
                  <p className="truncate text-xs text-slate-400">
                    {user.emailAddresses[0]?.emailAddress}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleSignOut}
                className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-medium text-slate-100 transition hover:border-red-400/35 hover:bg-red-500/10 hover:text-white"
              >
                <LogOutIcon className="h-4 w-4" />
                Sign Out
              </button>
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
