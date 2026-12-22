// A line follower the way a real one works: it does not know where the line is, it only has a bar of
// reflectance sensors. Each sensor reads how much of its spot is over the black line, the readings
// become one position (the same weighted average a QTR or TCRT5000 array uses), PID turns that into a
// speed difference between the two motors, and the motors take a moment to reach the new speed.
// All lengths are millimetres, speeds mm/s, time seconds.

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));

/** Black tape on competition tracks is usually 19 mm (3/4 inch) wide. */
export const LINE_WIDTH = 19;

/** Car kinds, with the usual sizes of the kits sold in Egypt (typical values, not one shop's datasheet). */
export const CAR_PRESETS = {
  kit2wd: {
    label: "2WD acrylic kit",
    note: "2 TT gear motors 1:48, 65 mm wheels, a ball caster, 3 IR sensors (TCRT5000). The most common starter kit.",
    body: "plate", length: 210, width: 135, wheels: 2, wheelDiameter: 65, wheelTrack: 150, wheelX: -45,
    sensors: 3, pitch: 18, sensorAhead: 110, spot: 4, maxSpeed: 650, lag: 0.12, skid: 1, sensitivity: 50,
    gains: { kp: 0.55, ki: 0, kd: 0.05, speed: 45 }
  },
  kit4wd: {
    label: "4WD kit",
    note: "4 TT gear motors on two plates. The wheels slide sideways to turn (skid steering), so it turns slower.",
    body: "plate", length: 255, width: 150, wheels: 4, wheelDiameter: 65, wheelTrack: 155, wheelX: 0,
    sensors: 5, pitch: 16, sensorAhead: 150, spot: 4, maxSpeed: 650, lag: 0.18, skid: 1.6, sensitivity: 50,
    gains: { kp: 0.7, ki: 0, kd: 0.08, speed: 40 }
  },
  diy2: {
    label: "DIY kit, 2 light sensors",
    note: "The cheap solder-it-yourself kit: two LDR and LED pairs, small geared motors. The line runs between the two sensors.",
    body: "round", length: 95, width: 95, wheels: 2, wheelDiameter: 42, wheelTrack: 80, wheelX: -10,
    sensors: 2, pitch: 26, sensorAhead: 55, spot: 6, maxSpeed: 300, lag: 0.1, skid: 1, sensitivity: 40,
    gains: { kp: 0.6, ki: 0, kd: 0.03, speed: 45 }
  },
  fast8: {
    label: "Fast racer, 8 sensors",
    note: "N20 1000 rpm motors, 32 mm wheels and a QTR-8 bar (9.5 mm between sensors). The board is the chassis.",
    body: "arrow", length: 150, width: 110, wheels: 2, wheelDiameter: 32, wheelTrack: 95, wheelX: -45,
    sensors: 8, pitch: 9.5, sensorAhead: 95, spot: 3, maxSpeed: 1500, lag: 0.05, skid: 1, sensitivity: 55,
    gains: { kp: 0.8, ki: 0, kd: 0.06, speed: 40 }
  },
  round5: {
    label: "Small round robot",
    note: "A 95 mm round robot with 5 sensors under the front edge, like the small classroom robots.",
    body: "round", length: 95, width: 95, wheels: 2, wheelDiameter: 32, wheelTrack: 85, wheelX: 0,
    sensors: 5, pitch: 10, sensorAhead: 40, spot: 3, maxSpeed: 800, lag: 0.06, skid: 1, sensitivity: 55,
    gains: { kp: 0.7, ki: 0, kd: 0.04, speed: 45 }
  }
};

/** Track shapes. Every one is a closed loop, so the car keeps doing laps. */
export const TRACKS = {
  oval: "Oval",
  wavy: "Wavy loop",
  eight: "Figure 8",
  square: "Square corners",
  zigzag: "Zigzag"
};

function resample(points, step = 5) {
  const out = [];
  for (let i = 0; i < points.length; i += 1) {
    const [ax, ay] = points[i];
    const [bx, by] = points[(i + 1) % points.length];
    const n = Math.max(1, Math.round(Math.hypot(bx - ax, by - ay) / step));
    for (let k = 0; k < n; k += 1) out.push([ax + ((bx - ax) * k) / n, ay + ((by - ay) * k) / n]);
  }
  return out;
}

function arc(cx, cy, r, from, to, n = 48) {
  return Array.from({ length: n }, (_, i) => {
    const a = from + ((to - from) * i) / n;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  });
}

/** The centre line of a track, as points about 5 mm apart, centred on 0, going anticlockwise. */
export function trackPoints(shape) {
  const loop = (n, f) => Array.from({ length: n }, (_, i) => f((i / n) * Math.PI * 2));
  switch (shape) {
    case "wavy":
      return resample(loop(720, (t) => {
        const r = 1 + 0.16 * Math.sin(5 * t);
        return [760 * r * Math.cos(t), 430 * r * Math.sin(t)];
      }));
    case "eight":
      return resample(loop(720, (t) => [820 * Math.sin(t), 430 * Math.sin(2 * t)]));
    case "square":
      return resample([[-650, -400], [650, -400], [650, 400], [-650, 400]]);
    case "zigzag": {
      const top = [];
      for (let i = 0; i <= 8; i += 1) top.push([500 - i * 125, i % 2 ? 300 : 420]);
      return resample([[-500, -380], [500, -380], ...arc(500, 20, 400, -Math.PI / 2, Math.PI / 2).slice(1), ...top, ...arc(-500, 20, 400, Math.PI / 2, Math.PI * 1.5).slice(1)]);
    }
    default:
      return resample([[-550, -350], [550, -350], ...arc(550, 0, 350, -Math.PI / 2, Math.PI / 2).slice(1), [550, 350], [-550, 350], ...arc(-550, 0, 350, Math.PI / 2, Math.PI * 1.5).slice(1)]);
  }
}

/** Distance from a point to the nearest piece of line. */
export function distanceToLine(points, x, y) {
  let best = Infinity;
  for (let i = 0; i < points.length; i += 1) {
    const [ax, ay] = points[i];
    const [bx, by] = points[(i + 1) % points.length];
    const dx = bx - ax, dy = by - ay;
    const t = clamp(((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1), 0, 1);
    const d = (x - ax - t * dx) ** 2 + (y - ay - t * dy) ** 2;
    if (d < best) best = d;
  }
  return Math.sqrt(best);
}

/** Where each sensor sits, across the bar, from right (-) to left (+). */
export function sensorOffsets(count, pitch) {
  return Array.from({ length: count }, (_, i) => (i - (count - 1) / 2) * pitch);
}

/** The white floor is not perfectly white: dust, joints and printing give each 1 cm patch its own grey. */
function grain(x, y) {
  const h = Math.sin(Math.floor(x / 10) * 127.1 + Math.floor(y / 10) * 311.7) * 43758.5453;
  return (h - Math.floor(h)) ** 3 * 0.22;
}

/** One sensor: how much of its round spot is over the line, 0 to 1, on top of the grey of the floor. */
function readSensor(distance, spot, floor, noise) {
  const cover = clamp((LINE_WIDTH / 2 + spot - distance) / (2 * spot), 0, 1);
  return clamp(0.04 + floor + cover * 0.9 + noise, 0, 1);
}

/** Real PID code smooths the D term, or every flicker of a sensor kicks the motors. */
const D_FILTER = 0.04;

export function createLineFollowerEngine() {
  let state;
  let seed = 1;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296 - 0.5;
  };

  // Like a person putting the car down: the sensor bar goes on the line, the car points along it.
  const start = (points, ahead = 100) => {
    const [ax, ay] = points[0];
    let j = 1;
    while (j < points.length / 2 && Math.hypot(points[j][0] - ax, points[j][1] - ay) < ahead) j += 1;
    const [bx, by] = points[j];
    seed = 1;
    state = {
      timeSec: 0, x: ax, y: ay, heading: Math.atan2(by - ay, bx - ax),
      left: 0, right: 0, integral: 0, previous: 0, slope: 0, lastSeen: 0,
      index: 0, travelled: 0, lapStart: 0, laps: [], lost: 0, offFor: 0,
      readings: [], seen: [], position: 0, error: 0, history: []
    };
  };
  start(trackPoints("oval"));

  return {
    /**
     * Puts the car on the start of a track.
     * @param {number[][]} [points]
     * @param {{ sensorAhead: number }} [car]
     */
    reset(points = trackPoints("oval"), car = CAR_PRESETS.kit2wd) { start(points, car.sensorAhead); },

    /**
     * Sensitivity (0 to 100) sets how little light change counts as "line": high sees the line from
     * further away, and at the top it also starts to see the grey of the floor.
     */
    step({ dt, points, car, kp, ki, kd, speed }) {
      const offsets = sensorOffsets(car.sensors, car.pitch);
      const cos = Math.cos(state.heading), sin = Math.sin(state.heading);
      const ax = state.x + cos * car.sensorAhead, ay = state.y + sin * car.sensorAhead;
      const threshold = 1 - car.sensitivity / 100;

      // 1. Read the bar. Left of the car is +90 degrees from the heading.
      let sum = 0, weight = 0;
      state.readings = offsets.map((offset) => {
        const sx = ax - sin * offset, sy = ay + cos * offset;
        return readSensor(distanceToLine(points, sx, sy), car.spot, grain(sx, sy), random() * 0.06);
      });
      state.seen = state.readings.map((value) => value > threshold);
      state.readings.forEach((value, i) => {
        if (!state.seen[i]) return;
        const w = value - threshold;
        sum += w * offsets[i];
        weight += w;
      });

      // 2. One number: where the line is under the bar, -1 (right end) to +1 (left end).
      const half = Math.max(car.pitch / 2, ((car.sensors - 1) * car.pitch) / 2);
      let position;
      if (weight > 0) {
        position = clamp(sum / weight / half, -1, 1);
        state.lastSeen = position;
      } else if (car.sensors > 2 && Math.abs(state.lastSeen) > 0.6) {
        position = Math.sign(state.lastSeen) * 1.3;   // gone past the last sensor: keep turning that way
      } else {
        position = 0;                                   // between the sensors (a 2-sensor car) or lost in the middle
      }
      state.position = position;

      // 3. PID on the position. The output is the speed difference, as a share of the top speed.
      state.integral = clamp(state.integral + position * dt, -2, 2);
      state.slope += ((position - state.previous) / dt - state.slope) * (1 - Math.exp(-dt / D_FILTER));
      state.previous = position;
      const turn = kp * position + ki * state.integral + kd * state.slope;
      const base = (speed / 100) * car.maxSpeed;
      const wantLeft = clamp(base - turn * car.maxSpeed, -car.maxSpeed, car.maxSpeed);
      const wantRight = clamp(base + turn * car.maxSpeed, -car.maxSpeed, car.maxSpeed);

      // 4. Motors reach the new speed after a short lag, then the wheels move the car.
      const a = 1 - Math.exp(-dt / car.lag);
      state.left += (wantLeft - state.left) * a;
      state.right += (wantRight - state.right) * a;
      const forward = (state.left + state.right) / 2;
      state.heading += ((state.right - state.left) / (car.wheelTrack * car.skid)) * dt;
      state.x += forward * Math.cos(state.heading) * dt;
      state.y += forward * Math.sin(state.heading) * dt;
      state.timeSec += dt;

      // 5. The true distance between the sensor bar and the line, for the chart, and lap timing.
      state.error = distanceToLine(points, ax, ay);
      let best = state.index, bestD = Infinity;
      for (let k = -40; k <= 40; k += 1) {
        const i = (state.index + k + points.length) % points.length;
        const d = (points[i][0] - state.x) ** 2 + (points[i][1] - state.y) ** 2;
        if (d < bestD) { bestD = d; best = i; }
      }
      let moved = best - state.index;
      if (moved > points.length / 2) moved -= points.length;
      if (moved < -points.length / 2) moved += points.length;
      state.index = best;
      state.travelled += moved;
      if (state.travelled >= points.length) {
        state.travelled -= points.length;
        state.laps.push(state.timeSec - state.lapStart);
        state.lapStart = state.timeSec;
      }

      // 6. Far from the line for a second: it left the track. Put it back on the start.
      state.offFor = state.error > 160 ? state.offFor + dt : 0;
      if (state.offFor > 1) {
        const { lost, laps, timeSec, history } = state;
        start(points, car.sensorAhead);
        Object.assign(state, { lost: lost + 1, laps, timeSec, lapStart: timeSec, history });
      }
      return state;
    },
    pushHistory(sample) {
      state.history.push(sample);
      if (state.history.length > 300) state.history.shift();
    },
    getState() { return state; }
  };
}

export function calculateLineFollowerMetrics({ history, laps = [], lost = 0 }) {
  const recent = history.slice(-30);
  const averageAbsError = recent.length ? recent.reduce((sum, s) => sum + Math.abs(s.error), 0) / recent.length : 0;
  const maxAbsError = recent.reduce((max, s) => Math.max(max, Math.abs(s.error)), 0);
  return { averageAbsError, maxAbsError, bestLap: laps.length ? Math.min(...laps) : null, lost };
}
