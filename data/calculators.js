import { designTools, circuitGroup } from './design-tools.js';
const SOURCE_LABEL = "Last Minute Engineers";

const calculatorCatalog = [
  {
    slug: "ohms-law-calculator",
    title: "Ohm's Law Calculator",
    category: "Fundamentals",
    summary:
      "Enter two of voltage, current and resistance and get the third.",
    tags: ["Voltage", "Current", "Resistance"],
    sourceUrl: "https://lastminuteengineers.com/ohms-law-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "resistor-color-code-calculator",
    title: "Resistor Color Code Calculator",
    category: "Resistors",
    summary:
      "Click the bands or type the value. You get the resistance, the tolerance and the real range.",
    tags: ["Resistors", "Color code", "4-band"],
    sourceUrl: "https://lastminuteengineers.com/resistor-color-code-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "5-band-resistor-color-code-calculator",
    title: "5-Band Resistor Color Code Calculator",
    category: "Resistors",
    summary:
      "For precise resistors with five bands. Click the bands or type the value.",
    tags: ["Resistors", "Color code", "5-band"],
    sourceUrl: "https://lastminuteengineers.com/5-band-resistor-color-code-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "series-resistor-calculator",
    title: "Series Resistor Calculator",
    category: "Resistors",
    summary:
      "Add the resistors in your chain and get the total resistance.",
    tags: ["Resistors", "Series circuit"],
    sourceUrl: "https://lastminuteengineers.com/series-resistor-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "parallel-resistor-calculator",
    title: "Parallel Resistor Calculator",
    category: "Resistors",
    summary:
      "Add the resistors you connected side by side and get the total resistance.",
    tags: ["Resistors", "Parallel circuit"],
    sourceUrl: "https://lastminuteengineers.com/parallel-resistor-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "voltage-divider-calculator",
    title: "Voltage Divider Calculator",
    category: "Fundamentals",
    summary:
      "Enter the input voltage and two resistors to get the output voltage. Useful to read a 5 V sensor on a 3.3 V pin.",
    tags: ["Voltage divider", "Resistors"],
    sourceUrl: "https://lastminuteengineers.com/voltage-divider-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "rc-time-constant-calculator",
    title: "RC Time Constant Calculator",
    category: "Timing & Filters",
    summary:
      "Enter a resistor and a capacitor to see how fast the capacitor charges.",
    tags: ["RC circuit", "Capacitors", "Timing"],
    sourceUrl: "https://lastminuteengineers.com/rc-time-constant-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "555-timer-astable-circuit-calculator",
    title: "555 Timer Astable Circuit Calculator",
    category: "Timing & Filters",
    summary:
      "Enter two resistors and a capacitor to get the frequency and duty cycle of a 555 square wave.",
    tags: ["555 timer", "Astable", "Frequency"],
    sourceUrl: "https://lastminuteengineers.com/555-timer-astable-circuit-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "555-timer-monostable-circuit-calculator",
    title: "555 Timer Monostable Circuit Calculator",
    category: "Timing & Filters",
    summary:
      "Enter a resistor and a capacitor to get the length of one 555 pulse.",
    tags: ["555 timer", "Monostable", "Pulse width"],
    sourceUrl: "https://lastminuteengineers.com/555-timer-monostable-circuit-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "capacitive-reactance-calculator",
    title: "Capacitive Reactance Calculator",
    category: "Timing & Filters",
    summary:
      "Enter the capacitance and the frequency to see how much the capacitor opposes the AC current.",
    tags: ["Capacitors", "AC circuits", "Reactance"],
    sourceUrl: "https://lastminuteengineers.com/capacitive-reactance-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "led-series-resistor-calculator",
    title: "LED Series Resistor Calculator",
    category: "Fundamentals",
    summary:
      "Enter the supply, the LED voltage and the current to get the resistor that protects the LED.",
    tags: ["LED", "Resistors", "Current limiting"],
    sourceUrl: "https://lastminuteengineers.com/led-series-resistor-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "battery-life-calculator",
    title: "Battery Life Calculator",
    category: "Fundamentals",
    summary:
      "Enter the battery capacity and the load current to estimate how many hours it will run.",
    tags: ["Battery", "Power budget"],
    sourceUrl: "https://lastminuteengineers.com/battery-life-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "rms-voltage-calculator",
    title: "RMS Voltage Calculator",
    category: "Timing & Filters",
    summary:
      "Convert the peak voltage of a sine wave to RMS, which is the number printed on the wall socket.",
    tags: ["AC circuits", "RMS"],
    sourceUrl: "https://lastminuteengineers.com/rms-voltage-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "high-pass-filter-calculator",
    title: "High Pass Filter Calculator",
    category: "Timing & Filters",
    summary:
      "Enter a resistor and a capacitor to get the cutoff frequency. Signals above it pass.",
    tags: ["Filters", "RC circuit", "Cutoff frequency"],
    sourceUrl: "https://lastminuteengineers.com/high-pass-filter-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "low-pass-filter-calculator",
    title: "Low Pass Filter Calculator",
    category: "Timing & Filters",
    summary:
      "Enter a resistor and a capacitor to get the cutoff frequency. Signals below it pass.",
    tags: ["Filters", "RC circuit", "Cutoff frequency"],
    sourceUrl: "https://lastminuteengineers.com/low-pass-filter-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "op-amp-gain-calculator",
    title: "Op-Amp Gain Calculator",
    category: "Timing & Filters",
    summary:
      "Enter two resistors to get the gain of an inverting or non-inverting op-amp.",
    tags: ["Op-amp", "Gain", "Amplifier"],
    sourceUrl: "https://lastminuteengineers.com/op-amp-gain-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "capacitor-code-value-converter",
    title: "Capacitor Code-Value Converter",
    category: "Conversions",
    summary:
      "Type the three digits printed on a ceramic capacitor, like 104, and get its value.",
    tags: ["Capacitors", "Component codes"],
    sourceUrl: "https://lastminuteengineers.com/capacitor-code-value-converter/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "capacitance-conversion",
    title: "Capacitance Conversion",
    category: "Conversions",
    summary:
      "Convert between F, mF, µF, nF and pF.",
    tags: ["Capacitors", "Unit conversion"],
    sourceUrl: "https://lastminuteengineers.com/capacitance-conversion/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "temperature-conversion",
    title: "Temperature Conversion",
    category: "Conversions",
    summary:
      "Convert between Celsius, Fahrenheit and Kelvin.",
    tags: ["Temperature", "Unit conversion"],
    sourceUrl: "https://lastminuteengineers.com/temperature-conversion/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "decimal-binary-octal-hex-converter",
    title: "Decimal, Binary, Octal and Hex Converter",
    category: "Number Systems",
    summary:
      "Type a number in any base and see it in decimal, binary, octal and hex.",
    tags: ["Number bases", "Binary", "Hex"],
    sourceUrl: "https://lastminuteengineers.com/decimal-binary-octal-hex-converter/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "binary-bit-shift-calculator",
    title: "Binary Bit Shift Calculator",
    category: "Number Systems",
    summary:
      "Shift a binary number left or right and see how its value changes.",
    tags: ["Binary", "Bitwise"],
    sourceUrl: "https://lastminuteengineers.com/binary-bit-shift-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "ones-1s-complement-calculator",
    title: "One's Complement Calculator",
    category: "Number Systems",
    summary:
      "Flip every bit of a binary number and see the result.",
    tags: ["Binary", "Complement"],
    sourceUrl: "https://lastminuteengineers.com/ones-1s-complement-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "twos-2s-complement-calculator",
    title: "Two's Complement Calculator",
    category: "Number Systems",
    summary:
      "See how a computer stores a negative number in binary.",
    tags: ["Binary", "Complement", "Signed integers"],
    sourceUrl: "https://lastminuteengineers.com/twos-2s-complement-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "ascii-to-hex-converter",
    title: "ASCII to HEX Converter",
    category: "Number Systems",
    summary: "Type text and see the hex bytes the computer stores.",
    tags: ["ASCII", "Hex", "Text encoding"],
    sourceUrl: "https://lastminuteengineers.com/ascii-to-hex-converter/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "hex-to-ascii-converter",
    title: "HEX to ASCII Converter",
    category: "Number Systems",
    summary: "Paste hex bytes and read the text inside them.",
    tags: ["ASCII", "Hex", "Text encoding"],
    sourceUrl: "https://lastminuteengineers.com/hex-to-ascii-converter/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "log-base-2-calculator",
    title: "Log Base 2 Calculator",
    category: "Number Systems",
    summary:
      "Find how many times you double 1 to reach a number, and how many bits you need.",
    tags: ["Logarithms", "Binary"],
    sourceUrl: "https://lastminuteengineers.com/log-base-2-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "binary-calculator",
    title: "Binary Calculator",
    category: "Number Systems",
    summary:
      "Add, subtract, multiply or divide two binary numbers.",
    tags: ["Binary", "Arithmetic"],
    sourceUrl: "https://lastminuteengineers.com/binary-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "hex-calculator",
    title: "Hex Calculator",
    category: "Number Systems",
    summary:
      "Add, subtract, multiply or divide two hex numbers, like addresses and register values.",
    tags: ["Hex", "Arithmetic"],
    sourceUrl: "https://lastminuteengineers.com/hex-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "acceleration-calculator",
    title: "Acceleration Calculator",
    category: "Physics & Math",
    summary:
      "Enter the change in speed and the time to get the acceleration.",
    tags: ["Motion", "Physics"],
    sourceUrl: "https://lastminuteengineers.com/acceleration-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "force-mass-acceleration-calculator",
    title: "Force, Mass & Acceleration Calculator",
    category: "Physics & Math",
    summary:
      "Enter two of force, mass and acceleration and get the third.",
    tags: ["Motion", "Physics", "Newton's laws"],
    sourceUrl: "https://lastminuteengineers.com/force-mass-acceleration-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "speed-distance-time-calculator",
    title: "Speed Distance Time Calculator",
    category: "Physics & Math",
    summary:
      "Enter two of speed, distance and time and get the third.",
    tags: ["Motion", "Physics"],
    sourceUrl: "https://lastminuteengineers.com/speed-distance-time-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "wavelength-calculator",
    title: "Wavelength Calculator",
    category: "Physics & Math",
    summary:
      "Enter the wave speed and the frequency to get the length of one wave.",
    tags: ["Waves", "Physics", "RF"],
    sourceUrl: "https://lastminuteengineers.com/wavelength-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "frequency-to-period-calculator",
    title: "Frequency-to-Period Calculator",
    category: "Physics & Math",
    summary:
      "Convert frequency to period, or period to frequency.",
    tags: ["Waves", "Timing"],
    sourceUrl: "https://lastminuteengineers.com/frequency-to-period-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "percentage-change-calculator",
    title: "Percentage Change Calculator",
    category: "Physics & Math",
    summary:
      "Enter the old and the new value to see how much it went up or down.",
    tags: ["Math", "Percentages"],
    sourceUrl: "https://lastminuteengineers.com/percentage-change-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "square-root-calculator",
    title: "Square Root Calculator",
    category: "Physics & Math",
    summary: "Enter a number to get its square root.",
    tags: ["Math", "Roots"],
    sourceUrl: "https://lastminuteengineers.com/square-root-calculator/",
    sourceLabel: SOURCE_LABEL
  },
  {
    slug: "cube-root-calculator",
    title: "Cube Root Calculator",
    category: "Physics & Math",
    summary:
      "Enter a number to get its cube root. Negative numbers work too.",
    tags: ["Math", "Roots"],
    sourceUrl: "https://lastminuteengineers.com/cube-root-calculator/",
    sourceLabel: SOURCE_LABEL
  }
];

export const calculatorCategories = Object.freeze([
  "Fundamentals",
  "Resistors",
  "Circuit Design",
  "Control Design",
  "Power Conversion & Supplies",
  "Text & Encoding",
  "Conversions",
  "Number Systems",
  "Physics & Math"
]);

export const calculators = Object.freeze(
  [...calculatorCatalog, ...designTools].map((tool) => Object.freeze({
    ...tool,
    category: tool.category === 'Timing & Filters'
      ? (/555|filter|op-amp/.test(tool.slug) ? 'Circuit Design' : 'Fundamentals')
      : /^(ascii-to-hex|hex-to-ascii)/.test(tool.slug) ? 'Text & Encoding' : tool.category,
    group: tool.group || circuitGroup(tool.slug),
    visualKey: tool.slug
  }))
);
