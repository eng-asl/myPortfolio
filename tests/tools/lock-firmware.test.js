import test from "node:test";
import assert from "node:assert/strict";
import { ENTER, LockFirmware } from "../../components/model3d/lockFirmware.ts";

const lock = () => {
  const firmware = new LockFirmware(() => {});
  const type = (keys) => [...keys, ENTER].forEach((key) => firmware.press(key));
  return { firmware, type };
};

test("create a password, log in, then open and close the door", () => {
  const { firmware, type } = lock();
  assert.equal(firmware.state.lines[0], "Set New Password");
  type("1234");
  type("1234");
  assert.equal(firmware.state.lines[0], "Door, ON-1|OFF-0");
  type("1");
  assert.equal(firmware.state.doorOpen, true);
  type("0");
  assert.equal(firmware.state.doorOpen, false);
  type("00");
  assert.equal(firmware.state.lines[0], "Enter Password:");
});

test("the third wrong password locks the system, then it recovers", (context) => {
  context.mock.timers.enable({ apis: ["setTimeout"] });
  const { firmware, type } = lock();
  type("1234");
  type("1");
  type("2");
  assert.equal(firmware.state.alarm, false);
  type("3");
  assert.equal(firmware.state.alarm, true);
  firmware.press("1");
  context.mock.timers.tick(4000);
  assert.equal(firmware.state.alarm, false);
  type("1234");
  assert.equal(firmware.state.lines[0], "Door, ON-1|OFF-0");
});

test("the password can only be changed after a login", () => {
  const { firmware, type } = lock();
  type("1234");
  firmware.changePassword();
  assert.equal(firmware.state.lines[0], "Enter Password:");
  type("1234");
  firmware.changePassword();
  type("55555");
  type("00");
  type("55555");
  assert.equal(firmware.state.lines[0], "Door, ON-1|OFF-0");
});
