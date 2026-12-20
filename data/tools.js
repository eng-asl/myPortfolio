export const engineeringTools = [
  {
    id: "battery-estimator",
    title: "ESP32 Battery Life Estimator",
    description:
      "Choose a board and a battery, then see how long it runs with deep sleep.",
    href: "/tools/battery-estimator",
    icon: "BATTERY_SYS",
    highlight: "Hardware & power",
    coverImage: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/media/tools/tool-battery-estimator-v2.png`
  },
  {
    id: "sensor-code-generator",
    title: "Sensor Code Generator",
    description:
      "Choose a board and a sensor, set the pins, and copy the code for Arduino, PlatformIO or ESP-IDF.",
    href: "/tools/sensor-code-generator",
    icon: "CODE_GEN",
    highlight: "Firmware bring-up",
    coverImage: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/media/tools/tool-sensor-code-generator-v4.png`
  },
  {
    id: "pid-simulator",
    title: "PID Simulator",
    description:
      "Change Kp, Ki and Kd and watch a drone or a line follower react.",
    href: "/tools/pid-simulator",
    icon: "CONTROL_SYS",
    highlight: "Control systems",
    coverImage: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/media/tools/tool-pid-simulator-v4.png`
  },
  {
    id: "ai-script-generator",
    title: "AI Script Generator",
    description:
      "Choose the task, answer a few questions and take a full Python project for detection, sensor data or image classification.",
    href: "/tools/ai-script-generator",
    icon: "AI_GEN",
    highlight: "Edge ML",
    coverImage: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/media/tools/tool-ai-script-generator-v4.png`
  },
  {
    id: "security-command-builder",
    title: "Security Command Builder",
    description:
      "Choose a security tool, fill the options and copy the command with every flag explained. Only for systems you have permission to test.",
    href: "/tools/security-command-builder",
    icon: "SECURITY_CLI",
    highlight: "Authorized security",
    coverImage: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/media/tools/tool-security-mission-v4.png`
  },
  {
    id: "gradify",
    title: "Gradify: GPA & Graduation Planner",
    description:
      "Calculate your GPA, plan the grades you need and check your university's grading scale. Delta Engineering students can import a transcript.",
    href: "/tools/gradify",
    icon: "GRADIFY",
    category: "Academic planning",
    highlight: "Delta tested",
    coverImage: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/media/tools/variations/gradify-desktop-v1.png`
  }
];
