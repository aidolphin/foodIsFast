"use client";
import { usePathname } from "next/navigation";
import { Header, TopBar } from "./header";
import { Footer } from "./footer";

export function Chrome() {
  const pathname = usePathname();
  const hidden = pathname === "/admin" || pathname === "/login";
  if (hidden) return null;
  return (
    <>
      <TopBar />
      <Header />
      <Footer />
    </>
  );
}
