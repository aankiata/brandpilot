"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { modules } from "@/lib/content";
import { useWorkspace } from "@/components/WorkspaceState";

export default function WorkspaceShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { resetDemo } = useWorkspace();
  return (
    <div className="workspace-root">
      <div className="workspace-shell">
        <aside className="workspace-sidebar">
          <div className="workspace-brand"><Link href="/" className="brand"><span className="brand-mark">B</span><span>BRANDPILOT</span></Link></div>
          <div className="workspace-campaign"><span>Current campaign</span><strong>THE QUIET ARRIVAL</strong><span style={{ marginTop: 5 }}>Mercedes-Maybach EQS 680 SUV · concept</span></div>
          <nav className="workspace-nav" aria-label="Workspace modules">
            <Link href="/workspace" aria-label="Overview · Campaign command view" aria-current={pathname === "/workspace" ? "page" : undefined} className={pathname === "/workspace" ? "active" : ""}><span className="workspace-nav-num" aria-hidden="true">⌂</span><span className="workspace-nav-copy"><b>Overview</b><small>Campaign command view</small></span></Link>
            {modules.map((module) => (
              <Link key={module.id} href={`/workspace/${module.id}`} aria-label={`${module.number} · ${module.name}`} aria-current={pathname === `/workspace/${module.id}` ? "page" : undefined} className={pathname === `/workspace/${module.id}` ? "active" : ""}>
                <span className="workspace-nav-num" aria-hidden="true">{module.number}</span><span className="workspace-nav-copy"><b>{module.name}</b><small>{module.short}</small></span>
              </Link>
            ))}
          </nav>
          <div className="workspace-sidebar-bottom"><span className="pill review">Human review required</span><p>Independent concept prototype.<br/>Local state only · no AI service.</p></div>
        </aside>
        <main className="workspace-main">
          <header className="workspace-topbar">
            <div className="workspace-topbar-left"><span className="micro">Campaign engineering workspace</span><h1>THE QUIET ARRIVAL</h1></div>
            <div className="workspace-topbar-left workspace-topbar-actions"><span className="pill pending">Saved locally</span><button className="text-link" onClick={resetDemo}>Reset demo</button><Link href="/campaign/the-quiet-arrival" className="text-link">View campaign ↗</Link></div>
          </header>
          <div className="workspace-body">{children}<div className="route-footer"><span>BRANDPILOT · precision, presence in motion</span><span>Illustrative framework · not validated MBI guidance</span><Link href="/campaign/the-quiet-arrival">Campaign experience ↗</Link></div></div>
        </main>
      </div>
    </div>
  );
}
