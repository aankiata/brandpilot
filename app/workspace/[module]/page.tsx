import { WorkspaceModulePage } from "@/components/WorkspacePages";

export default async function ModulePage({ params }: { params: Promise<{ module: string }> }) {
  const { module } = await params;
  return <WorkspaceModulePage moduleId={module} />;
}
