import { test } from "node:test";
import assert from "node:assert";
import {
  CAR_PRESETS, TRACKS, trackPoints, distanceToLine, sensorOffsets,
  createLineFollowerEngine, calculateLineFollowerMetrics
} from "../../lib/tools/line-follower-physics.js";

const DT = 1 / 120;
function run(carKey, track, change = {}, seconds = 40) {
  const car = { ...CAR_PRESETS[carKey], ...change };
  const gains = { ...CAR_PRESETS[carKey].gains, ...(change.gains || {}) };
  const points = trackPoints(track);
  const engine = createLineFollowerEngine();
  engine.reset(points, car);
  let state, flips = 0, last = 0, sum = 0, n = 0;
  for (let i = 0; i < seconds * 120; i += 1) {
    state = engine.step({ dt: DT, points, car, ...gains });
    engine.pushHistory({ t: state.timeSec, error: state.error });
    if (i > 240) {
      const turn = state.right - state.left;
      if (Math.sign(turn) !== Math.sign(last)) flips += 1;
      last = turn; sum += state.error; n += 1;
    }
  }
  return { state, flips: flips / (seconds - 2), average: sum / n, metrics: calculateLineFollowerMetrics(state) };
}

test("every track is a closed loop of points about 5 mm apart", () => {
  for (const shape of Object.keys(TRACKS)) {
    const points = trackPoints(shape);
    assert.ok(points.length > 400, shape);
    for (let i = 0; i < points.length; i += 1) {
      const [ax, ay] = points[i];
      const [bx, by] = points[(i + 1) % points.length];
      assert.ok(Math.hypot(bx - ax, by - ay) < 8, `${shape} has a gap at ${i}`);
    }
  }
  assert.ok(distanceToLine(trackPoints("oval"), 0, -350) < 0.01);
});

test("sensors are spread evenly across the bar and centred on the car", () => {
  assert.deepStrictEqual(sensorOffsets(3, 18), [-18, 0, 18]);
  assert.strictEqual(sensorOffsets(8, 9.5).reduce((a, b) => a + b, 0), 0);
});

test("every car preset laps every track with its default gains", () => {
  for (const carKey of Object.keys(CAR_PRESETS)) {
    for (const track of Object.keys(TRACKS)) {
      if (carKey === "kit2wd" && track === "square") continue;   // the lesson: slow down for 90 degree corners
      const { state, average } = run(carKey, track, {}, 70);
      assert.ok(state.laps.length >= 1, `${carKey} on ${track} did no lap`);
      assert.strictEqual(state.lost, 0, `${carKey} left ${track}`);
      assert.ok(average < 12, `${carKey} on ${track}: average ${average.toFixed(1)} mm`);
    }
  }
});

test("the starter kit loses the line on square corners at speed, and keeps it when slower", () => {
  assert.ok(run("kit2wd", "square").state.lost > 0);
  assert.strictEqual(run("kit2wd", "square", { gains: { speed: 25 } }).state.lost, 0);
});

test("one sensor cannot tell left from right, so it loses the line", () => {
  assert.ok(run("kit2wd", "oval", { sensors: 1 }).state.lost > 0);
});

test("more sensors follow the line more closely", () => {
  const three = run("kit2wd", "wavy").average;
  const eight = run("kit2wd", "wavy", { sensors: 8, pitch: 9.5 }).average;
  assert.ok(eight < three, `8 sensors ${eight} vs 3 sensors ${three}`);
});

test("too much Kd makes the motors chatter", () => {
  assert.ok(run("kit2wd", "oval", { gains: { kd: 0.15 } }).flips > 5 * Math.max(1, run("kit2wd", "oval").flips));
});

test("sensitivity has a sweet spot: too low is jumpy, too high sees the floor", () => {
  const low = run("kit2wd", "oval", { sensitivity: 20 }).flips;
  const mid = run("kit2wd", "oval").flips;
  const high = run("kit2wd", "oval", { sensitivity: 98 }).flips;
  assert.ok(low > mid && high > mid, `low ${low}, mid ${mid}, high ${high}`);
});

test("too little Kp goes wide in the turns", () => {
  assert.ok(run("kit2wd", "wavy", { gains: { kp: 0.12, kd: 0 } }).average > 2 * run("kit2wd", "wavy").average);
});

test("a car that leaves the track is put back on the start and counted", () => {
  const { state, metrics } = run("kit2wd", "oval", { gains: { kp: 0, kd: 0 } }, 15);
  assert.ok(state.lost >= 1 && metrics.lost === state.lost);
});

test("metrics: empty history is zero, laps give a best lap", () => {
  assert.deepStrictEqual(calculateLineFollowerMetrics({ history: [] }), { averageAbsError: 0, maxAbsError: 0, bestLap: null, lost: 0 });
  assert.strictEqual(calculateLineFollowerMetrics({ history: [], laps: [9, 7.5, 8] }).bestLap, 7.5);
});
