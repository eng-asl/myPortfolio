# RMS, Peak, and Average Values

> Understand average, peak and effective voltage, then derive why a sine wave has an RMS value of its peak divided by the square root of two.

- **Author:** [Ahmed Ibrahim Asl (ASL)](https://eng-asl.com/about/)
- **Canonical URL:** https://eng-asl.com/notes/electronics/rms-peak-average/
- **Markdown URL:** https://eng-asl.com/notes/electronics/rms-peak-average.md
- **Category:** Electronics
- **Published:** 2026-12-06
- **Updated:** 2026-12-06
- **Tags:** Electronics, AC, RMS, Signals

## Peak, RMS, and Mean (Average)

**Peak:** The maximum magnitude measured from zero. For a sine wave with no DC offset, the positive and negative peaks are equal in magnitude. We use Vp for the non-negative peak amplitude.

**RMS (Root Mean Square):** The effective AC value that produces the same average heating power as an equivalent DC value across the same resistance.

$$
V_{\mathrm{RMS}}=\sqrt{\operatorname{Mean}(v^2)}
$$

Square the values, take their mean, then take the square root. Squaring makes both halves contribute positively, so a zero mean voltage can still deliver power.

**Mean (Average), Vavg:** The sum of all values divided by their count. For a continuous waveform, it is the signed area under the curve divided by the interval length. Over a complete cycle, a sine wave with no DC offset has a mean of zero because equal positive and negative areas cancel.

$$
V_{\mathrm{avg}}=\operatorname{Mean}(v)
$$

**Note:** The average voltage is simply the mathematical mean of the voltage waveform, whereas RMS represents its effective heating value. They are two different measurements.

#### Diagram: Mean, peak and RMS on a sine wave

Illustration URL: https://eng-asl.com/media/notes/electronics/rms-peak-average/values-shaded.webp

Diagram description: A sine wave with gold-shaded positive areas marked plus and blue-shaded negative areas marked minus. The equal areas cancel, giving Mean (Average) = 0. Peak and RMS levels are labelled.

## Average of a half-wave rectified sine

A half-wave rectifier keeps the positive half of a sine wave and sets the negative half to zero. Its average over a complete cycle is therefore positive.

#### Diagram: Area and average of a half-wave rectified sine

Illustration URL: https://eng-asl.com/media/notes/electronics/rms-peak-average/half-wave-area.webp

Diagram description: A half-wave rectified sine has shaded positive area A theta from zero to pi and zero voltage from pi to two pi. Dividing the area by two pi gives V average = V peak / pi.

The mean is the signed area under the waveform divided by the interval length. In time, one complete cycle has period T:

$$
V_{\mathrm{avg}}=\frac{1}{T}\int_0^T v(t)\,dt
$$

Use the phase angle θ = ωt to calculate the same average over 0 to 2π. The angular interval is 2π radians, while the time period is T = 2π/ω.

$$
V_{\mathrm{avg}}=\frac{1}{2\pi}\int_0^{2\pi}v(\theta)\,d\theta
$$

Only the interval from 0 to π contributes area. From π to 2π, the rectified waveform is zero. For peak amplitude Vp:

$$
A_\theta=\int_0^\pi V_p\sin\theta\,d\theta
$$

$$
A_\theta=V_p[-\cos\theta]_0^\pi
$$

$$
A_\theta=V_p(1-(-1))=2V_p
$$

Divide this angular area by the full-cycle interval:

$$
\boxed{V_{\mathrm{avg}}=\frac{A_\theta}{2\pi}=\frac{2V_p}{2\pi}=\frac{V_p}{\pi}}
$$

For the original sine wave with no DC offset, the negative area cancels the positive area and the full-cycle mean is zero. The result Vp/π applies to a half-wave rectified sine wave.

## Why √2?

Sine and cosine have the same waveform with a 90° phase shift.

#### Diagram: Sine and cosine phase shift

Illustration URL: https://eng-asl.com/media/notes/electronics/rms-peak-average/phase-shift.webp

Diagram description: Equal-amplitude sine and cosine waves. Cosine peaks at 0 degrees, sine peaks at 90 degrees, showing a quarter-cycle phase shift.

Their squared values therefore have equal means over a complete cycle.

Start with the identity:

$$
\sin^2\theta+\cos^2\theta=1
$$

Take the mean of both sides:

$$
\operatorname{Mean}(\sin^2\theta)+\operatorname{Mean}(\cos^2\theta)=1
$$

Call each of these equal means X:

$$
X=\operatorname{Mean}(\sin^2\theta)=\operatorname{Mean}(\cos^2\theta)
$$

Then:

$$
X+X=1
$$

$$
2X=1\quad\Rightarrow\quad X=\frac12
$$

Therefore:

$$
\boxed{\operatorname{Mean}(\sin^2\theta)=\frac12}
$$

## Apply it to a sinusoidal voltage

Let Vp be the peak amplitude and ω the angular frequency. Take the mean over a complete cycle.

$$
v(t)=V_p\sin(\omega t)
$$

$$
V_{\mathrm{RMS}}=\sqrt{\operatorname{Mean}\!\left(V_p^2\sin^2(\omega t)\right)}
$$

Since Vp is constant, its square can be taken outside the mean:

$$
V_{\mathrm{RMS}}=\sqrt{V_p^2\times\frac12}
$$

$$
\boxed{V_{\mathrm{RMS}}=\frac{V_p}{\sqrt2}}
$$

$$
\boxed{V_p=\sqrt2\,V_{\mathrm{RMS}}}
$$

The √2 relationship applies to a sine wave with no DC offset. For another waveform, use the mean of its squared values.

## Where it also appears

The same RMS calculation is used for time-varying quantities such as sound pressure.

In acoustics, RMS sound pressure describes the effective magnitude over a measurement interval. A sinusoidal pressure signal also has an RMS amplitude equal to its peak divided by √2. The heating-power interpretation above concerns voltage across a resistance.
