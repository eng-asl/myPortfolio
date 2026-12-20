import Link from "next/link";
import type { ReactNode } from "react";

type ToolHeaderProps = {
  title: string;
  summary?: ReactNode;
  backHref?: string;
  backLabel?: string;
  children?: ReactNode;
};

/** The one header every tool uses. It stays under 100px on a laptop so the tool itself gets the screen. */
export function ToolHeader({ title, summary, backHref = "/tools/", backLabel = "All tools", children }: ToolHeaderProps) {
  return (
    <header className="tool-head tool-header">
      <div className="tool-head-row">
        <h1>{title}</h1>
        <Link className="tool-head-back" href={backHref}>{backLabel}</Link>
      </div>
      {summary ? <p className="tool-head-summary">{summary}</p> : null}
      {children}
    </header>
  );
}
