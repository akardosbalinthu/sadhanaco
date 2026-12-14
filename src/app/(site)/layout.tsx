import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Ambient } from "@/components/ambient";
import { IntroSignupSection } from "@/components/intro-signup";
import { ExitIntent } from "@/components/exit-intent";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      {/* Az „Ugrás a tartalomra” link célja; a tabIndex miatt a fókusz is ide kerül, így a következő Tab már a tartalomban folytatódik. */}
      <div id="tartalom" tabIndex={-1} className="mx-auto max-w-5xl px-6 focus:outline-none">
        {children}
      </div>
      <IntroSignupSection />
      <SiteFooter />
      <Ambient />
      <ExitIntent />
    </>
  );
}
