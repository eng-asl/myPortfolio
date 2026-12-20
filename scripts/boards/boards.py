"""Circuit tables for the 3D boards. Each part: ref, library:footprint, x, y, rotation, value, {pad: net}.

lock-hmi and lock-ecu follow the Proteus file and firmware in github.com/eng-asl/Door-Lock-System-Avr32.
Parts Proteus leaves out (supply caps, reset pull-ups, LCD contrast) are added, as any real board needs them.
"""
R = "Resistor_THT:R_Axial_DIN0207_L6.3mm_D2.5mm_P10.16mm_Horizontal"
C = "Capacitor_THT:C_Disc_D4.3mm_W1.9mm_P5.00mm"
CP = "Capacitor_THT:CP_Radial_D6.3mm_P2.50mm"
R0805 = "Resistor_SMD:R_0805_2012Metric"
C0805 = "Capacitor_SMD:C_0805_2012Metric"
LED = "LED_SMD:LED_0805_2012Metric"
TB2 = "TerminalBlock_Phoenix:TerminalBlock_Phoenix_MKDS-1,5-2-5.08_1x02_P5.08mm_Horizontal"
TB3 = "TerminalBlock_Phoenix:TerminalBlock_Phoenix_MKDS-1,5-3-5.08_1x03_P5.08mm_Horizontal"
HOLE = "MountingHole:MountingHole_3.2mm_M3"
BUTTON = "Button_Switch_THT:SW_PUSH_6mm"
DIP40 = "Package_DIP:DIP-40_W15.24mm"


def header(n, socket=False):
    kind = "PinSocket" if socket else "PinHeader"
    return f"Connector_{kind}_2.54mm:{kind}_1x{n:02d}_P2.54mm_Vertical"


def holes(w, h, inset=4):
    spots = [(inset, inset), (w - inset, inset), (inset, h - inset), (w - inset, h - inset)]
    return [(f"H{i + 1}", HOLE, x, y, 0, "", {}) for i, (x, y) in enumerate(spots)]


def atmega(nets):
    return {10: "+5V", 30: "+5V", 11: "GND", 31: "GND", 9: "RESET", 32: "AREF", **nets}


NODE = {
    "size": (84, 56), "radius": 3, "title": ("ASL NODE", 24, 51.5),
    "parts": [
        ("U1", "RF_Module:ESP32-WROOM-32E", 50, 12.9, 0, "ESP32-WROOM-32E",
         {1: "GND", 2: "+3V3", 3: "EN", 15: "GND", 38: "GND", 39: "GND", 24: "LED", 25: "BOOT", 26: "SENSE", 27: "DRIVE",
          33: "SDA", 36: "SCL", 34: "RXD", 35: "TXD"}),
        ("J1", "Connector_USB:USB_C_Receptacle_GCT_USB4125-xx-x_6P_TopMnt_Horizontal", 42, 52.6, 0, "USB-C",
         {"A5": "CC1", "B5": "CC2", "A9": "+5V", "B9": "+5V", "A12": "GND", "B12": "GND", "SH": "GND"}),
        ("R1", R0805, 35, 45, 90, "5k1", {1: "CC1", 2: "GND"}),
        ("R2", R0805, 49, 45, 90, "5k1", {1: "CC2", 2: "GND"}),
        ("U2", "Package_TO_SOT_SMD:SOT-223-3_TabPin2", 24, 34, 0, "AMS1117-3.3", {1: "GND", 2: "+3V3", 3: "+5V"}),
        ("C1", "Capacitor_SMD:CP_Elec_6.3x5.4", 23, 44, 0, "22uF", {1: "+5V", 2: "GND"}),
        ("C2", "Capacitor_SMD:CP_Elec_6.3x5.4", 24, 24, 0, "22uF", {1: "+3V3", 2: "GND"}),
        ("C3", C0805, 36.5, 13, 90, "100nF", {1: "+3V3", 2: "GND"}),
        ("R3", R0805, 36.5, 19, 90, "10k", {1: "EN", 2: "+3V3"}),
        ("C4", C0805, 36.5, 25, 90, "1uF", {1: "EN", 2: "GND"}),
        ("R4", R0805, 65, 25, 90, "10k", {1: "BOOT", 2: "+3V3"}),
        ("SW1", "Button_Switch_SMD:SW_SPST_PTS645Sx43SMTR92", 60, 45, 0, "RESET", {1: "EN", 2: "GND"}),
        ("SW2", "Button_Switch_SMD:SW_SPST_PTS645Sx43SMTR92", 72, 45, 0, "BOOT", {1: "BOOT", 2: "GND"}),
        ("D1", LED, 60, 37, 0, "STATUS", {1: "GND", 2: "LEDA"}),
        ("R5", R0805, 53, 37, 0, "1k", {1: "LED", 2: "LEDA"}),
        ("J2", header(4), 79, 26, 0, "UART", {1: "GND", 2: "+3V3", 3: "TXD", 4: "RXD"}),
        ("J3", header(4), 79, 11, 0, "DISPLAY", {1: "GND", 2: "+3V3", 3: "SCL", 4: "SDA"}),
        ("J4", TB3, 8, 12, 270, "SENSOR", {1: "+3V3", 2: "SENSE", 3: "GND"}),
        ("J5", TB2, 8, 32, 270, "LOAD", {1: "+5V", 2: "OUT"}),
        ("Q1", "Package_TO_SOT_SMD:SOT-23", 15, 47, 0, "2N7002", {1: "GATE", 2: "GND", 3: "OUT"}),
        ("R6", R0805, 41, 37, 0, "100R", {1: "DRIVE", 2: "GATE"}),
        ("R7", R0805, 33, 37, 90, "10k", {1: "GATE", 2: "GND"}),
        ("D2", "Diode_SMD:D_SMA", 16, 40, 90, "SS14", {1: "+5V", 2: "OUT"}),
        *holes(84, 56),
    ],
}

KEYS = [("7", "8", "9", "/"), ("4", "5", "6", "x"), ("1", "2", "3", "-"), ("C", "0", "=", "+")]
HMI = {
    "size": (124, 102), "radius": 3, "title": ("ASL LOCK / KEYPAD", 91, 97),
    "parts": [
        ("LCD1", "Display:WC1602A", 14, 10, 0, "LM016L",
         {1: "GND", 2: "+5V", 3: "VO", 4: "LCD_RS", 5: "GND", 6: "LCD_E", 11: "LCD_D4", 12: "LCD_D5", 13: "LCD_D6", 14: "LCD_D7", 15: "BLA", 16: "GND"}),
        ("U1", DIP40, 100, 20, 0, "ATMEGA32",
         atmega({40: "ROW1", 39: "ROW2", 38: "ROW3", 37: "ROW4", 36: "COL1", 35: "COL2", 34: "COL3", 33: "COL4",
                 26: "LCD_D4", 27: "LCD_D5", 28: "LCD_D6", 29: "LCD_D7", 14: "TX", 15: "RX", 16: "BTN_RESET", 20: "LCD_RS", 21: "LCD_E"})),
        *[(f"SW{r * 4 + c + 1}", BUTTON, 14 + c * 15, 48 + r * 13.2, 0, KEYS[r][c], {1: f"ROW{r + 1}", 2: f"COL{c + 1}"}) for r in range(4) for c in range(4)],
        ("SW17", BUTTON, 78, 74, 0, "SET PASS", {1: "+5V", 2: "BTN_RESET"}),
        ("R3", R, 76, 86, 0, "10k", {1: "BTN_RESET", 2: "GND"}),
        ("R5", R, 80, 48, 0, "10k", {1: "RESET", 2: "+5V"}),
        ("R6", R, 80, 54, 0, "100R", {1: "+5V", 2: "BLA"}),
        ("RV1", "Potentiometer_THT:Potentiometer_Bourns_3296W_Vertical", 88, 64, 0, "10k", {1: "+5V", 2: "VO", 3: "GND"}),
        ("C1", C, 102, 77, 0, "100nF", {1: "+5V", 2: "GND"}),
        ("C2", C, 102, 84, 0, "100nF", {1: "AREF", 2: "GND"}),
        ("J1", header(4), 104, 8, 90, "LINK", {1: "+5V", 2: "GND", 3: "TX", 4: "RX"}),
        *holes(124, 102),
    ],
}

ECU = {
    "size": (112, 78), "radius": 3, "title": ("ASL LOCK / CONTROL", 60, 73),
    "parts": [
        ("U2", DIP40, 14, 14, 0, "ATMEGA32",
         atmega({22: "SCL", 23: "SDA", 14: "RX", 15: "TX", 3: "BUZZ", 4: "MOTOR1", 5: "MOTOR2"})),
        ("U5", "Package_DIP:DIP-8_W7.62mm", 42, 14, 0, "24C08", {1: "GND", 2: "GND", 3: "GND", 4: "GND", 5: "SDA", 6: "SCL", 7: "GND", 8: "+5V"}),
        ("R1", R, 56, 12, 0, "4k7", {1: "SCL", 2: "+5V"}),
        ("R2", R, 56, 17, 0, "4k7", {1: "SDA", 2: "+5V"}),
        ("U4", "Package_DIP:DIP-16_W7.62mm", 62, 34, 0, "L293D",
         {1: "MOTOR1", 2: "MOTOR1", 3: "M_A", 4: "GND", 5: "GND", 6: "M_B", 7: "MOTOR2", 8: "+5V", 12: "GND", 13: "GND", 16: "+5V"}),
        ("J2", TB2, 101, 38, 90, "MOTOR", {1: "M_A", 2: "M_B"}),
        ("J3", TB2, 101, 22, 90, "5V IN", {1: "+5V", 2: "GND"}),
        ("BUZ1", "Buzzer_Beeper:Buzzer_12x9.5RM7.6", 82, 58, 0, "BUZZER", {1: "+5V", 2: "BUZC"}),
        ("Q1", "Package_TO_SOT_THT:TO-92_Inline", 68, 64, 0, "2N2222", {1: "GND", 2: "BASE", 3: "BUZC"}),
        ("R4", R, 46, 64, 0, "1k", {1: "BUZZ", 2: "BASE"}),
        ("R5", R, 42, 30, 270, "10k", {1: "RESET", 2: "+5V"}),
        ("C1", C, 42, 48, 0, "100nF", {1: "+5V", 2: "GND"}),
        ("C2", C, 42, 55, 0, "100nF", {1: "AREF", 2: "GND"}),
        ("C3", CP, 80, 14, 0, "220uF", {1: "+5V", 2: "GND"}),
        ("J1", header(4), 18, 72, 90, "LINK", {1: "+5V", 2: "GND", 3: "TX", 4: "RX"}),
        *holes(112, 78),
    ],
}


def channel(i):
    x, n = 15.5 + i * 17.5, i + 1
    return [
        (f"K{n}", "Relay_THT:Relay_SPDT_SANYOU_SRD_Series_Form_C", x, 22, 270, "SRD-05VDC", {1: f"COM{n}", 2: "+5V", 5: f"COIL{n}", 3: f"NO{n}", 4: f"NC{n}"}),
        (f"Q{n}", "Package_TO_SOT_THT:TO-92_Inline", x - 3, 49, 0, "S8050", {1: "GND", 2: f"B{n}", 3: f"COIL{n}"}),
        (f"R{n}", R0805, x - 4, 54, 0, "1k", {1: f"IN{n}", 2: f"B{n}"}),
        (f"D{n}", LED, x + 2, 54, 0, "LED", {1: f"L{n}", 2: f"IN{n}"}),
        (f"R{n + 4}", R0805, x + 2, 57.5, 0, "1k", {1: f"L{n}", 2: "GND"}),
        (f"D{n + 4}", "Diode_SMD:D_SOD-123", x + 5, 49, 90, "1N4148", {1: "+5V", 2: f"COIL{n}"}),
        (f"J{n}", TB3, x + 5.16, 8, 180, "OUT", {1: f"NO{n}", 2: f"COM{n}", 3: f"NC{n}"}),
    ]


RELAY = {
    "size": (84, 70), "radius": 1, "title": ("4 CHANNEL RELAY", 22, 66),
    "parts": [*[part for i in range(4) for part in channel(i)],
              ("J5", header(6), 46, 66, 90, "IN", {1: "GND", 2: "IN1", 3: "IN2", 4: "IN3", 5: "IN4", 6: "+5V"}),
              *holes(84, 70, 3)],
}

# Placement of an Arduino Uno R3, for looks only: no nets, so it is never routed.
UNO = {
    "size": (68.6, 53.4), "radius": 1, "title": ("UNO R3", 42, 20),
    "parts": [
        ("X1", "Connector_USB:USB_B_OST_USB-B1HSxx_Horizontal", 9.5, 17, 180, "", {}),
        ("X2", "Connector_BarrelJack:BarrelJack_Horizontal", 11, 45, 0, "", {}),
        ("ZU4", "Package_DIP:DIP-28_W7.62mm", 28.5, 41.5, 90, "ATMEGA328P", {}),
        ("J1", header(8, True), 27.94, 50.8, 90, "POWER", {}),
        ("J2", header(6, True), 50.8, 50.8, 90, "ANALOG", {}),
        ("J3", header(8, True), 45.72, 2.54, 90, "DIGITAL", {}),
        ("J4", header(10, True), 18.8, 2.54, 90, "DIGITAL", {}),
        ("U3", "Package_QFP:TQFP-32_7x7mm_P0.8mm", 26, 14, 45, "", {}),
        ("Y2", "Crystal:Crystal_HC49-4H_Vertical", 17, 22, 90, "", {}),
        ("C6", "Capacitor_SMD:CP_Elec_6.3x5.4", 18, 33, 90, "", {}),
        ("C7", "Capacitor_SMD:CP_Elec_6.3x5.4", 25.5, 25, 90, "", {}),
        ("U1", "Package_TO_SOT_SMD:SOT-223-3_TabPin2", 7, 32, 90, "", {}),
        ("SW", "Button_Switch_SMD:SW_SPST_PTS645Sx43SMTR92", 7, 4.5, 0, "", {}),
        ("ICSP", "Connector_PinHeader_2.54mm:PinHeader_2x03_P2.54mm_Vertical", 63.5, 24, 0, "", {}),
        ("ON", LED, 58, 15, 0, "", {}), ("L", LED, 35, 11, 0, "", {}),
    ],
}

BOARDS = {"asl-node": NODE, "lock-hmi": HMI, "lock-ecu": ECU, "relay-4ch": RELAY, "uno": UNO}
