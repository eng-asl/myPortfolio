import { CalculatorFinder } from "./CalculatorFinder";
import { ToolHeader } from "./ToolHeader";
import { ToolDirectAnswer, ToolSearchHook, ToolSearchSchema } from "./ToolSearchHook";

export function CalculatorShell({ tool, children }) {
  return (
    <article className="tool-page asl-calculator-shell">
      <ToolHeader title={tool.title} summary={tool.summary} />
      <div className="shell">
        <ToolSearchSchema slug={tool.slug} />
      </div>

      <div className="tool-body shell" data-tool-body>{children}</div>

      <div className="shell">
        <ToolDirectAnswer slug={tool.slug} />
        <ToolSearchHook slug={tool.slug} />
      </div>

      <div className="shell tool-support-region">
        <CalculatorFinder activeSlug={tool.slug} />
      </div>

      <footer className="tool-credit shell">
        <p>
          The idea and the formulas came from{" "}
          <a href={tool.sourceUrl} target="_blank" rel="noreferrer">{tool.sourceLabel}</a>. Thank you.
        </p>
      </footer>
    </article>
  );
}
