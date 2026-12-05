import { SiteFooter, SiteHeader } from "@/components/site-header";
import { Ambient } from "@/components/ambient";
import { IntroSignupSection } from "@/components/intro-signup";
import { ExitIntent } from "@/components/exit-intent";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <div className="mx-auto max-w-5xl px-6">{children}</div>
      <IntroSignupSection />
      <SiteFooter />
      <Ambient />
      <ExitIntent />
    </>
  );
}
