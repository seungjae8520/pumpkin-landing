import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { Problem } from "@/components/sections/Problem";
import { Solution } from "@/components/sections/Solution";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Comparison } from "@/components/sections/Comparison";
import { Story } from "@/components/sections/Story";
import { Pricing } from "@/components/sections/Pricing";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <HowItWorks />
        <Comparison />
        <Story />
        <Pricing />
        <FAQ />
        <FinalCTA />
      </main>

      {/* Footer */}
      <footer className="py-10 border-t border-border">
        <div className="mx-auto max-w-[1200px] px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-heading text-sm font-extrabold text-foreground">
              PUMP
            </span>
            <span className="font-heading text-sm font-semibold text-primary">
              KIN
            </span>
          </div>
          <p className="text-xs text-muted-foreground">
            &copy; 2026 PUMPKIN. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
