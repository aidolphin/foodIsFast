"use client";
import { usePathname } from "next/navigation";
import { Header, TopBar } from "./header";
import { Footer } from "./footer";

export function ChromeTop() {
  const pathname = usePathname();
  if (pathname === "/admin" || pathname === "/login") return null;
  return (
    <>
      <TopBar />
      <Header />
    </>
  );
}

export function ChromeBottom() {
  const pathname = usePathname();
  if (pathname === "/admin" || pathname === "/login") return null;
  return <Footer />;
}
