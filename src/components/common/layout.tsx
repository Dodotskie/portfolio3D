import type { ReactNode } from "react";
import { Footer } from "@/components/common/footer";
import { Header } from "@/components/common/header";

export function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-hidden bg-[#fbfbfd] font-sans text-[#151827]">
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
