import Link from "next/link";
import CinematicStory from "@/components/CinematicStory";

export default function CampaignExperience() {
  return (
    <main className="campaign-page">
      <header className="campaign-header">
        <Link className="campaign-brand" href="/" aria-label="BRANDPILOT home">
          <span className="campaign-brand-mark" aria-hidden="true">B</span>
          <span>BRANDPILOT</span>
        </Link>
        <p className="campaign-header-title">A study in arrival</p>
        <Link className="campaign-workspace" href="/workspace">
          The studio <span aria-hidden="true">↗</span>
        </Link>
      </header>

      <CinematicStory />

      <footer className="campaign-footer">
        <Link className="campaign-footer-brand" href="/">BRANDPILOT</Link>
        <p>Images © Oskar Bakke / Mercedes-Benz Photopass, 1024 px previews. Confirm image and talent clearances before publishing. Independent concept; not affiliated with Mercedes-Benz Group AG.</p>
        <Link href="/workspace">Explore the studio <span aria-hidden="true">↗</span></Link>
      </footer>
    </main>
  );
}
