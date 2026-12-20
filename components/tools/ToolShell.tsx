import React from "react";
import { ToolHeader } from "@/components/tools/ToolHeader";
import { ToolDirectAnswer, ToolSearchHook, ToolSearchSchema } from "@/components/tools/ToolSearchHook";

export function ToolShell({ slug, title, description, children }: { slug?: string, title: string, description: string, children: React.ReactNode }) {
  return (
    <section className="tool-page asl-workbench-shell">
      <ToolHeader title={title} summary={description} />
      {slug ? <ToolSearchSchema slug={slug} /> : null}
      <div className="tool-grid" data-tool-body>
        {children}
      </div>
      {slug ? <><ToolDirectAnswer slug={slug} /><ToolSearchHook slug={slug} /></> : null}
    </section>
  );
}
