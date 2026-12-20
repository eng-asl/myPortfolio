// The logic of github.com/eng-asl/Door-Lock-System-Avr32, both microcontrollers in one class.
// Same messages, same screens and same attempt counter as the two main.c files.
// One difference: the inside board prints "LOCKED" on its own screen; here the keypad screen shows it.

type Mode = "create" | "login" | "menu" | "change" | "alarm";

export const ENTER = "K"; // the ON/C key
const DIGITS = 5;
const ALARM_MS = 4000;

export interface LockState {
  lines: [string, string];
  doorOpen: boolean;
  alarm: boolean;
  /** Last message on the wire between the two boards. */
  message: string;
}

export class LockFirmware {
  private mode: Mode = "create";
  private typed = "";
  private password = "";
  private attempts = 2;
  private title = "Set New Password";
  private timer?: ReturnType<typeof setTimeout>;
  private doorOpen = false;
  private message = "N";

  private changed: (state: LockState) => void;

  constructor(changed: (state: LockState) => void) {
    this.changed = changed;
  }

  get state(): LockState {
    const second = this.mode === "menu" ? `SYS, OFF 00: ${this.typed}` : this.typed;
    return { lines: [this.title, this.mode === "alarm" ? "" : second], doorOpen: this.doorOpen, alarm: this.mode === "alarm", message: this.message };
  }

  press(key: string) {
    if (this.mode === "alarm") return;
    if (key === ENTER) this.submit();
    else if (this.mode === "menu") {
      if (this.typed.length < 2 && (key === "0" || key === "1")) this.typed += key;
    } else if (this.typed.length < DIGITS) this.typed += key;
    this.changed(this.state);
  }

  /** The separate button: only works after a correct login. */
  changePassword() {
    if (this.mode !== "menu") return;
    this.show("change", "Set New Password");
    this.changed(this.state);
  }

  stop() {
    clearTimeout(this.timer);
  }

  private show(mode: Mode, title: string) {
    this.mode = mode;
    this.title = title;
    this.typed = "";
  }

  private submit() {
    const { typed } = this;
    if (!typed) return;
    if (this.mode === "create") {
      this.password = typed;
      this.message = `C${typed}`;
      this.show("login", "Enter Password:");
    } else if (this.mode === "change") {
      this.password = typed;
      this.message = `H${typed}`;
      this.menu();
    } else if (this.mode === "login") {
      this.message = `L${typed}`;
      if (typed === this.password && this.attempts !== 0) this.menu();
      else if (this.attempts === 0) this.lockOut();
      else {
        this.attempts -= 1;
        this.show("login", "Wrong enter Pass");
      }
    } else if (this.mode === "menu") {
      this.message = `R${typed}`;
      if (typed === "00") this.show("login", "Enter Password:");
      else {
        this.doorOpen = typed[0] === "1";
        this.menu();
      }
    }
  }

  private menu() {
    this.show("menu", "Door, ON-1|OFF-0");
  }

  private lockOut() {
    this.show("alarm", "LOCKED");
    this.timer = setTimeout(() => {
      this.attempts = 3;
      this.show("login", "Enter Password:");
      this.changed(this.state);
    }, ALARM_MS);
  }
}
