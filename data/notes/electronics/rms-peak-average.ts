import type { SecurityNoteEntry } from "@/types/security-notes";

export const rmsPeakAverageNote: SecurityNoteEntry = {
  "slug": "rms-peak-average",
  "folderSlug": "electronics",
  "folderTitle": "Electronics",
  "title": "RMS, Peak, and Average Values",
  "summary": "Understand average, peak and effective voltage, then derive why a sine wave has an RMS value of its peak divided by the square root of two.",
  "publishedAt": "2026-12-06",
  "updatedAt": "2026-12-06",
  "difficulty": "Fundamentals",
  "readingTime": 5,
  "lab": "rms",
  "tags": [
    "Electronics",
    "AC",
    "RMS",
    "Signals"
  ],
  "protocolBadge": "AC signals",
  "ports": "Not applicable",
  "daemon": "Not applicable",
  "quickFacts": [],
  "diagrams": [
    {
      "id": "values",
      "partId": "values",
      "figLabel": "Waveform",
      "title": "Mean, peak and RMS on a sine wave",
      "summary": "",
      "keyPoints": [],
      "imageSrc": "/media/notes/electronics/rms-peak-average/values-shaded.svg",
      "mobileImageSrc": "/media/notes/electronics/rms-peak-average/values-shaded-mobile.svg",
      "swapPath": "public/media/notes/electronics/rms-peak-average/values-shaded.svg",
      "alt": "A sine wave with gold-shaded positive areas marked plus and blue-shaded negative areas marked minus. The equal areas cancel, giving Mean (Average) = 0. Peak and RMS levels are labelled."
    },
    {
      "id": "phase-shift",
      "partId": "why-root-two",
      "figLabel": "Waveform",
      "title": "Sine and cosine phase shift",
      "summary": "",
      "keyPoints": [],
      "imageSrc": "/media/notes/electronics/rms-peak-average/phase-shift.svg",
      "mobileImageSrc": "/media/notes/electronics/rms-peak-average/phase-shift-mobile.svg",
      "swapPath": "public/media/notes/electronics/rms-peak-average/phase-shift.svg",
      "alt": "Equal-amplitude sine and cosine waves. Cosine peaks at 0 degrees, sine peaks at 90 degrees, showing a quarter-cycle phase shift."
    },
    {
      "id": "half-wave-area",
      "partId": "half-wave-average",
      "figLabel": "Average",
      "title": "Area and average of a half-wave rectified sine",
      "summary": "",
      "keyPoints": [],
      "imageSrc": "/media/notes/electronics/rms-peak-average/half-wave-area.svg",
      "mobileImageSrc": "/media/notes/electronics/rms-peak-average/half-wave-area-mobile.svg",
      "swapPath": "public/media/notes/electronics/rms-peak-average/half-wave-area.svg",
      "alt": "A half-wave rectified sine has shaded positive area A theta from zero to pi and zero voltage from pi to two pi. Dividing the area by two pi gives V average = V peak / pi."
    }
  ],
  "inspectors": {},
  "references": [],
  "parts": [
    {
      "id": "values",
      "shortTitle": "Peak, RMS, and Mean (Average)",
      "title": "Peak, RMS, and Mean (Average)",
      "intro": "",
      "diagramIds": [
        "values"
      ],
      "blocks": [
        {
          "type": "paragraph",
          "text": "**Peak:** The maximum magnitude measured from zero. For a sine wave with no DC offset, the positive and negative peaks are equal in magnitude. We use Vp for the non-negative peak amplitude."
        },
        {
          "type": "paragraph",
          "text": "**RMS (Root Mean Square):** The effective AC value that produces the same average heating power as an equivalent DC value across the same resistance."
        },
        {
          "type": "equation",
          "tex": "V_{\\mathrm{RMS}}=\\sqrt{\\operatorname{Mean}(v^2)}"
        },
        {
          "type": "paragraph",
          "text": "Square the values, take their mean, then take the square root. Squaring makes both halves contribute positively, so a zero mean voltage can still deliver power."
        },
        {
          "type": "paragraph",
          "text": "**Mean (Average), Vavg:** The sum of all values divided by their count. For a continuous waveform, it is the signed area under the curve divided by the interval length. Over a complete cycle, a sine wave with no DC offset has a mean of zero because equal positive and negative areas cancel."
        },
        {
          "type": "equation",
          "tex": "V_{\\mathrm{avg}}=\\operatorname{Mean}(v)"
        },
        {
          "type": "paragraph",
          "text": "**Note:** The average voltage is simply the mathematical mean of the voltage waveform, whereas RMS represents its effective heating value. They are two different measurements."
        },
        {
          "type": "diagram-embed",
          "diagramIds": [
            "values"
          ],
          "hideSummary": true
        }
      ]
    },
    {
      "id": "half-wave-average",
      "shortTitle": "Half-wave average",
      "title": "Average of a half-wave rectified sine",
      "intro": "A half-wave rectifier keeps the positive half of a sine wave and sets the negative half to zero. Its average over a complete cycle is therefore positive.",
      "diagramIds": [
        "half-wave-area"
      ],
      "blocks": [
        {
          "type": "diagram-embed",
          "diagramIds": [
            "half-wave-area"
          ],
          "hideSummary": true
        },
        {
          "type": "paragraph",
          "text": "The mean is the signed area under the waveform divided by the interval length. In time, one complete cycle has period T:"
        },
        {
          "type": "equation",
          "tex": "V_{\\mathrm{avg}}=\\frac{1}{T}\\int_0^T v(t)\\,dt"
        },
        {
          "type": "paragraph",
          "text": "Use the phase angle θ = ωt to calculate the same average over 0 to 2π. The angular interval is 2π radians, while the time period is T = 2π/ω."
        },
        {
          "type": "equation",
          "tex": "V_{\\mathrm{avg}}=\\frac{1}{2\\pi}\\int_0^{2\\pi}v(\\theta)\\,d\\theta"
        },
        {
          "type": "paragraph",
          "text": "Only the interval from 0 to π contributes area. From π to 2π, the rectified waveform is zero. For peak amplitude Vp:"
        },
        {
          "type": "equation",
          "tex": "A_\\theta=\\int_0^\\pi V_p\\sin\\theta\\,d\\theta"
        },
        {
          "type": "equation",
          "tex": "A_\\theta=V_p[-\\cos\\theta]_0^\\pi"
        },
        {
          "type": "equation",
          "tex": "A_\\theta=V_p(1-(-1))=2V_p"
        },
        {
          "type": "paragraph",
          "text": "Divide this angular area by the full-cycle interval:"
        },
        {
          "type": "equation",
          "tex": "\\boxed{V_{\\mathrm{avg}}=\\frac{A_\\theta}{2\\pi}=\\frac{2V_p}{2\\pi}=\\frac{V_p}{\\pi}}"
        },
        {
          "type": "paragraph",
          "text": "For the original sine wave with no DC offset, the negative area cancels the positive area and the full-cycle mean is zero. The result Vp/π applies to a half-wave rectified sine wave."
        }
      ]
    },
    {
      "id": "why-root-two",
      "shortTitle": "Why √2?",
      "title": "Why √2?",
      "intro": "Sine and cosine have the same waveform with a 90° phase shift.",
      "diagramIds": [
        "phase-shift"
      ],
      "blocks": [
        {
          "type": "diagram-embed",
          "diagramIds": [
            "phase-shift"
          ],
          "hideSummary": true
        },
        {
          "type": "paragraph",
          "text": "Their squared values therefore have equal means over a complete cycle."
        },
        {
          "type": "paragraph",
          "text": "Start with the identity:"
        },
        {
          "type": "equation",
          "tex": "\\sin^2\\theta+\\cos^2\\theta=1"
        },
        {
          "type": "paragraph",
          "text": "Take the mean of both sides:"
        },
        {
          "type": "equation",
          "tex": "\\operatorname{Mean}(\\sin^2\\theta)+\\operatorname{Mean}(\\cos^2\\theta)=1"
        },
        {
          "type": "paragraph",
          "text": "Call each of these equal means X:"
        },
        {
          "type": "equation",
          "tex": "X=\\operatorname{Mean}(\\sin^2\\theta)=\\operatorname{Mean}(\\cos^2\\theta)"
        },
        {
          "type": "paragraph",
          "text": "Then:"
        },
        {
          "type": "equation",
          "tex": "X+X=1"
        },
        {
          "type": "equation",
          "tex": "2X=1\\quad\\Rightarrow\\quad X=\\frac12"
        },
        {
          "type": "paragraph",
          "text": "Therefore:"
        },
        {
          "type": "equation",
          "tex": "\\boxed{\\operatorname{Mean}(\\sin^2\\theta)=\\frac12}"
        }
      ],
      "titleMath": "\\text{Why }\\sqrt{2}\\text{?}"
    },
    {
      "id": "sinusoidal-voltage",
      "shortTitle": "Apply it to a sinusoidal voltage",
      "title": "Apply it to a sinusoidal voltage",
      "intro": "Let Vp be the peak amplitude and ω the angular frequency. Take the mean over a complete cycle.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "equation",
          "tex": "v(t)=V_p\\sin(\\omega t)"
        },
        {
          "type": "equation",
          "tex": "V_{\\mathrm{RMS}}=\\sqrt{\\operatorname{Mean}\\!\\left(V_p^2\\sin^2(\\omega t)\\right)}"
        },
        {
          "type": "paragraph",
          "text": "Since Vp is constant, its square can be taken outside the mean:"
        },
        {
          "type": "equation",
          "tex": "V_{\\mathrm{RMS}}=\\sqrt{V_p^2\\times\\frac12}"
        },
        {
          "type": "equation",
          "tex": "\\boxed{V_{\\mathrm{RMS}}=\\frac{V_p}{\\sqrt2}}"
        },
        {
          "type": "equation",
          "tex": "\\boxed{V_p=\\sqrt2\\,V_{\\mathrm{RMS}}}"
        },
        {
          "type": "paragraph",
          "text": "The √2 relationship applies to a sine wave with no DC offset. For another waveform, use the mean of its squared values."
        }
      ]
    },
    {
      "id": "acoustics",
      "shortTitle": "Where it also appears",
      "title": "Where it also appears",
      "intro": "The same RMS calculation is used for time-varying quantities such as sound pressure.",
      "diagramIds": [],
      "blocks": [
        {
          "type": "paragraph",
          "text": "In acoustics, RMS sound pressure describes the effective magnitude over a measurement interval. A sinusoidal pressure signal also has an RMS amplitude equal to its peak divided by √2. The heating-power interpretation above concerns voltage across a resistance."
        }
      ]
    }
  ]
};
