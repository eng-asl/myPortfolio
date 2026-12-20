import React from "react";

type ToolRangeProps = {
  id: string;
  name: string;
  label: string;
  unit?: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  sliderMin?: number;
  sliderMax?: number;
  disabled?: boolean;
  notice?: string;
  hint?: string;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
};

/** One setting on one row: name, slider, number and unit. The slider and the number change the same value. */
export function ToolRange({
  id, name, label, unit, value, min, max, step = 1, sliderMin = min, sliderMax = max,
  disabled, notice, hint, onChange, onBlur
}: ToolRangeProps) {
  return (
    <div className="tool-range" data-disabled={disabled ? "true" : undefined} title={hint}>
      <label htmlFor={id}>{label}</label>
      <input
        type="range" className="tool-slider" id={`${id}Slide`} name={name} aria-label={`${label} slider`}
        min={sliderMin} max={sliderMax} step={step} value={value} disabled={disabled} onChange={onChange}
      />
      <span className="tool-range-value">
        <input
          type="number" id={id} name={name} min={min} max={max} step={step} value={value} disabled={disabled}
          aria-describedby={notice ? `${id}-help` : undefined} onChange={onChange} onBlur={onBlur}
        />
        {unit ? <span>{unit}</span> : null}
      </span>
      {notice ? <p id={`${id}-help`} className="tool-input-notice">{notice}</p> : null}
    </div>
  );
}
