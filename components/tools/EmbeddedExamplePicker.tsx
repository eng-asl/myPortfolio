import React from "react";

interface EmbeddedExample {
  id: string;
  family: string;
  target: string;
  title: string;
  summary: string;
  params: Readonly<Record<string, unknown>>;
}

interface EmbeddedExamplePickerProps {
  examples: readonly EmbeddedExample[];
  activeExampleId: string;
  onSelect: (example: EmbeddedExample) => void;
}

export function EmbeddedExamplePicker({ examples, activeExampleId, onSelect }: EmbeddedExamplePickerProps) {
  return (
    <section className="embedded-examples" aria-labelledby="embedded-examples-title">
      <h2 id="embedded-examples-title">Start from an example</h2>
      <div className="embedded-example-grid">
        {examples.map((example) => (
          <button
            className={`embedded-example-card${activeExampleId === example.id ? " is-active" : ""}`}
            type="button"
            aria-pressed={activeExampleId === example.id}
            title={example.summary}
            onClick={() => onSelect(example)}
            key={example.id}
          >
            {example.title}
          </button>
        ))}
      </div>
    </section>
  );
}
