"use client";

import { WorkspaceProvider } from "@/components/WorkspaceState";
import WorkspaceShell from "@/components/WorkspaceShell";
import "./workspace-controls.css";
import "./workspace-experience.css";

export default function WorkspaceLayout({ children }: { children: React.ReactNode }) {
  return <WorkspaceProvider><WorkspaceShell>{children}</WorkspaceShell></WorkspaceProvider>;
}
