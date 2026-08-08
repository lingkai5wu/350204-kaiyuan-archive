import { ArchiveSections } from "./components/archive-sections";
import { Hero, SiteFooter, SiteHeader } from "./components/site-frame";
import { SiteMotion } from "./interactive";

export default function Home() {
  return (
    <>
      <SiteMotion />
      <a className="skip-link" href="#content">跳至正文</a>
      <SiteHeader />
      <main>
        <Hero />
        <ArchiveSections />
      </main>
      <SiteFooter />
    </>
  );
}
