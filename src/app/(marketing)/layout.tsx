"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const MarketingLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="bg-primary min-h-dvh">
      <Navbar />

      <main className="pt-25">
        {children}
      </main>

      <Footer />
    </div>
  )
}

export default MarketingLayout;