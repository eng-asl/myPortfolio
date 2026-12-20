import publicationFeed from "./publications.json";
import {
  Course,
  Education,
  Experience,
  ExpertiseItem,
  Profile,
  Project,
  Publication,
  PublicationSource,
  TechnologyGroup,
  Tutorial,
  WorkingMethodItem
} from "@/types/portfolio";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
const asset = (pathname: string): string => `${basePath}${pathname}`;

export const profile: Profile = {
  name: "Ahmed Ibrahim Asl",
  role: "Embedded Systems & IoT R&D Engineer",
  label: "END-TO-END HARDWARE & IOT R&D",
  headline:
    "I turn uncertain product requirements into tested hardware, firmware, and connected software.",
  summary:
    "One accountable R&D workflow across schematic design, PCB layout, embedded firmware, and companion mobile or web software.",
  location: "Egypt, based between Al Mahala Al Kobra and Alexandria; available for remote collaboration.",
  availability: "Open to selected embedded systems, IoT, and robotics collaborations",
  portrait: asset("/images/profilePicture/profile3.png"),
  portraits: [
    { src: asset("/images/profilePicture/profile1.jpg"), alt: "Portrait of Ahmed Ibrahim Asl in a dark jacket" },
    { src: asset("/images/profilePicture/profile2.jpg"), alt: "Portrait of Ahmed Ibrahim Asl outdoors" },
    { src: asset("/images/profilePicture/profile3.png"), alt: "Professional portrait of Ahmed Ibrahim Asl" }
  ],
  cv: asset("/cv/Ahmed_Ibrahim_Asl_CV.pdf"),
  scholar: "https://scholar.google.com/citations?user=o72gFwkAAAAJ&hl=en",
  scholarId: "o72gFwkAAAAJ",
  orcid: "https://orcid.org/0009-0001-4557-3641",
  researchCv: asset("/cv/Ahmed_Ibrahim_Asl_CV_Research.pdf"),
  // Web3Forms endpoint and public access key for the contact form (the key only routes mail to the owner's inbox).
  contactFormAction: "https://api.web3forms.com/submit",
  contactFormKey: "0dcb6c6d-225c-4516-ae59-804d03b3b25a",
  email: "aassal950@gmail.com",
  phone: "+20 106 816 3322",
  whatsapp: "https://wa.me/201068163322",
  socials: [
    { label: "GitHub", href: "https://github.com/eng-asl" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/eng-asl/"
    },
    {
      label: "Google Scholar",
      href: "https://scholar.google.com/citations?user=o72gFwkAAAAJ&hl=en"
    },
    { label: "ORCID", href: "https://orcid.org/0009-0001-4557-3641" },
    { label: "TryHackMe", href: "https://tryhackme.com/p/MRH0N3Y" },
    { label: "Behance", href: "https://www.behance.net/ahmedassal3" },
    { label: "YouTube", href: "https://www.youtube.com/@eng-asl" }
  ]
};

export const education: Education[] = [
  {
    credential: "Master’s studies in Mechatronics — in progress; first qualifying semester completed",
    institution: "Mansoura University",
    period: "February 2026 – June 2028 (expected)"
  },
  {
    credential: "Bachelor of Applied Science in Communication and Telecom Engineering — GPA 3.661",
    institution: "",
    period: "October 2020 – June 2025"
  }
];

export const expertise: ExpertiseItem[] = [
  {
    index: "01",
    title: "IoT System Architecture",
    description:
      "Sensor networks and device-to-cloud data paths using ESP32, Python, and PlatformIO."
  },
  {
    index: "02",
    title: "Electronics & Hardware Design",
    description:
      "Schematics, PCB layout, component selection, hardware bring-up, and board-level debugging in KiCad."
  },
  {
    index: "03",
    title: "Embedded Firmware",
    description:
      "C and C++ firmware for Arduino, ESP32, ESP8266, and AVR-based devices."
  },
  {
    index: "04",
    title: "Image Processing, ML & AI",
    description:
      "Computer vision pipelines, leaf-disease detection, and sensor-fusion systems using Python and Jetson hardware."
  },
  {
    index: "05",
    title: "Security & Information Security",
    description:
      "Network and physical attack-surface analysis for hardware and software interfaces, and legal cybersecurity challenge labs."
  },
  {
    index: "06",
    title: "Cross-Platform Development",
    description:
      "Flutter applications that turn device state into clear controls and feedback."
  },
  {
    index: "07",
    title: "UI/UX & Graphic Design",
    description:
      "Interface and visual systems for engineering tools, mobile products, and technical content."
  },
  {
    index: "08",
    title: "Video Editing",
    description:
      "Technical lessons and event stories edited in Premiere Pro and DaVinci Resolve."
  }
];

export const technologies: string[] = [
  "IoT",
  "Flutter",
  "ESP32 & ESP8266",
  "C / C++",
  "KiCad",
  "Python",
  "HTML & CSS",
  "Arduino",
  "Square Line Studio",
  "PlatformIO",
  "Linux",
  "Networking"
];

export const toolkitHeading: string = "Tools collected along the way";
export const toolkitIntro: string =
  "I did not learn these tools to complete a checklist. Each one entered my toolkit because a project, failure, or unanswered question required it.";

export const technologyGroups: TechnologyGroup[] = [
  {
    index: "01",
    title: "Embedded & Hardware",
    description:
      "Firmware, board-level development, hardware bring-up, and PCB workflows.",
    tools: ["ESP32 & ESP8266", "C / C++", "Arduino", "PlatformIO", "KiCad"]
  },
  {
    index: "02",
    title: "Connected Systems",
    description:
      "Device connectivity, networked infrastructure, automation, and technical computing.",
    tools: ["IoT", "Networking", "Linux", "Python"]
  },
  {
    index: "03",
    title: "Interfaces & Applications",
    description:
      "Cross-platform control surfaces and interfaces for connected engineering systems.",
    tools: ["Flutter", "HTML & CSS", "Square Line Studio"]
  },
  {
    index: "04",
    title: "Vision, ML & Security",
    description:
      "Image processing, machine learning experiments, and hardware and software security analysis.",
    tools: ["Python", "OpenCV", "Jetson Nano", "TryHackMe", "Kali Linux"]
  }
];

export const workingMethod: WorkingMethodItem[] = [
  {
    step: "01",
    en: { label: "Ask", description: "What should it do? What do you already have? What is stopping it? I ask these before I open any tool." },
    ar: { label: "بسأل", description: "المفروض يعمل إيه؟ عندك إيه جاهز؟ وإيه اللي موقّفه؟ بسأل ده قبل ما أفتح أي برنامج." }
  },
  {
    step: "02",
    en: { label: "Learn", description: "There is usually one part I don't know yet. I read about it and try it alone first, before anything depends on it." },
    ar: { label: "بتعلّم", description: "غالبًا فيه جزء لسه معرفوش. بقرا عنه وأجرّبه لوحده الأول، قبل ما أبني عليه حاجة." }
  },
  {
    step: "03",
    en: { label: "Build", description: "I start with the smallest version that works. Then I add one thing at a time, and write down what breaks." },
    ar: { label: "ببني", description: "ببدأ بأصغر نسخة شغالة. وبعدين بزوّد حاجة حاجة، وبكتب اللي بيقع." }
  },
  {
    step: "04",
    en: { label: "Test", description: "Does it do what you asked for? I check that, I try to break it, then I see if someone else can use it without me." },
    ar: { label: "بختبر", description: "بيعمل اللي طلبته؟ بتأكد من ده، وبحاول أوقّعه، وبعدين أشوف حد غيري يقدر يستخدمه من غيري ولا لأ." }
  }
];

export const coursesTaught: Course[] = [
  {
    title: "Satellite Communication",
    institution: "Delta University",
    description:
      "Undergraduate lectures and labs. Also gave the department's Scientific Day talk, \"A Peek into the World of Satellite Hacking\" (Dec 2025)."
  },
  {
    title: "Acoustics",
    institution: "Delta University",
    description: "Undergraduate lectures and laboratory instruction."
  },
  {
    title: "Digital and Logic Circuits",
    institution: "Delta University",
    description:
      "Rebuilt the outdated curriculum with the course professor around system-level design, so students reason about the logic of a whole circuit first. Wrote the new course book used in the lab and recorded a 7-part video lab series. A student 3-bit ALU built from logic ICs on a 2-layer PCB was the semester's best project.",
    href: "https://www.youtube.com/playlist?list=PLYt83m8l2mixN3QzpHG2rQrzKVBPwN4i4",
    actionLabel: "Watch the lab series"
  },
  {
    title: "Measurement and Sensors",
    institution: "Delta University",
    description:
      "Ran the lab with a prototype-first approach: student teams built working ESP32 systems early. Award winners included a smart IoT irrigation system (1st place) and a smart energy meter tracking voltage, current and power (2nd place)."
  },
  {
    title: "Analog Communication",
    institution: "Delta University",
    description:
      "Practical MATLAB labs that give students a structured first step into signal analysis. Supervised an RF motor-wear monitoring system (current, temperature, vibration) that won the course's best project.",
    href: "https://www.youtube.com/playlist?list=PLYt83m8l2mixe_1k4BWNVCg0HXdYx6BPw",
    actionLabel: "Watch the MATLAB series"
  },
  {
    title: "MATLAB Onramp",
    institution: "Recorded online course",
    description: "A guided introduction to MATLAB fundamentals for engineering calculations and visualization.",
    href: "https://www.youtube.com/playlist?list=PLYt83m8l2mixe_1k4BWNVCg0HXdYx6BPw",
    actionLabel: "Watch the course"
  }
];

export const projects: Project[] = [
  {
    slug: "topwood-rfid-catalog", title: "Top Wood RFID Catalog", category: "Engineering & IoT", year: "2026",
    videos: [{ src: asset("/media/portfolio/showcase/topwood-rfid/highlight.mp4"), poster: asset("/media/portfolio/showcase/topwood-rfid/cover.webp"), caption: "Top Wood RFID Catalog: one-minute highlight" }],
    role: "Embedded Systems Engineer | ESP8266 Firmware | PCB Design | Web Portal",
    description: "Built the RFID system behind Top Wood's LTOP Interactive Catalog. A custom ESP8266 + RC522 board reads product cards and talks to the catalog over the local Wi-Fi network, so tapping a card opens that product straight away. The board serves its own setup portal for reading, writing and verifying cards and for Wi-Fi setup, and ships with a one-click Windows installer. I also designed a 3D-printable two-part enclosure for the board in SolidWorks: the board screws onto four standoffs at its real mounting holes, the lid carries the Top Wood name and a tap-card target over the RC522 antenna, and every KiCad 3D model was checked for clearance.",
    outcome: "Tap a card, the product opens in the catalog; cards written and verified in two taps",
    tags: ["ESP8266", "RC522 RFID", "C++", "KiCad", "SolidWorks", "Node.js", "Web portal", "Figma"],
    image: asset("/media/portfolio/showcase/topwood-rfid/board-render.webp"),
    gallery: [
      {src: asset("/media/portfolio/showcase/topwood-rfid/schematic.webp"), alt: "KiCad schematic of the Top Wood main board: 12 V input, LM2596 buck, AMS1117 3.3 V regulator, NodeMCU and RC522 header"},
      {src: asset("/media/portfolio/showcase/topwood-rfid/pcb-layout.webp"), alt: "KiCad PCB layout of the Top Wood main board, fully routed with power traces sized for the buck module"},
      {src: asset("/media/portfolio/showcase/topwood-rfid/pcb-3d.webp"), alt: "KiCad 3D view of the Top Wood main board with the NodeMCU, RC522 reader and LM2596 module fitted"},
      {src: asset("/media/portfolio/showcase/topwood-rfid/enclosure-closed.webp"), alt: "SolidWorks enclosure for the Top Wood reader, 118 x 94 x 29 mm: wood-tone lid engraved TOP WOOD with a tap-card target, setup button access and vents"},
      {src: asset("/media/portfolio/showcase/topwood-rfid/enclosure-exploded.webp"), alt: "Exploded view: lid lifted above the charcoal base holding the board, with every KiCad 3D model fitted"},
      {src: asset("/media/portfolio/showcase/topwood-rfid/enclosure-mounting.webp"), alt: "Empty base: four M3 standoffs on the board's real mounting holes for heat-set inserts, four corner bosses for the lid screws, and wire exits"},
      {src: asset("/media/portfolio/showcase/topwood-rfid/enclosure-open.webp"), alt: "Board screwed onto the standoffs inside the base, 2.2 mm below the lid, wires leaving beside the screw terminals"},
      {src: asset("/media/portfolio/showcase/topwood-rfid/portal.webp"), alt: "Top Wood setup portal on a tablet: card reader and card writer tabs"}
    ],
    links: [
      {label: "Watch the full demo on YouTube", href: "https://youtu.be/JlM_-ofcRd0", icon: "YouTube"},
      {label: "View interface design in Figma", icon: "Figma", href: "https://www.figma.com/design/jAvINNnQaUC2qPMKJCTXDA/Top-Wood-RFID-Portal?node-id=4-34&p=f"}
    ],
    testimonial: {
      quote: "تسلم اديك يا بشمهندس. البوردة وصلت وجربتها، والشغل ما شاء الله ممتاز وقراءة الكروت سريعة وثابتة جداً. تسلم إيدك على الشغل النظيف والمجهود الكبير، وهنتواصل سوا لو في اي فكرة جديدة قريب إن شاء الله. بالتوفيق.",
      quoteLang: "ar",
      translation: "Thank you, engineer. The board arrived and I tested it. The work is excellent, and card reading is fast and very stable. Thanks for the clean work and the great effort; we will be in touch soon for any new idea. All the best.",
      author: "Top Wood",
      context: "Client feedback on WhatsApp after testing the delivered board",
      proof: {src: asset("/media/portfolio/showcase/topwood-rfid/client-review.webp"), alt: "WhatsApp message from the Top Wood client praising the delivered RFID board"}
    },
    featured: false
  },
  {
    slug: "aqua-sync", title: "Aqua Sync 2.0.0", category: "Engineering & IoT", year: "",
    videos: [{ src: asset("/media/portfolio/showcase/aqua-sync/demo.mp4"), poster: asset("/media/portfolio/showcase/aqua-sync/demo-poster.webp"), caption: "Aqua Sync 2.0.0 prototype demonstration" }],
    role: "Embedded Systems Engineer | ESP32 Firmware Developer | CrowPanel HMI & OTA Integration",
    description: "Upgraded an existing ESP32-based Aqua Sync system by programming a 7-inch CrowPanel HMI to interface with 10 one-wire temperature sensors and a DHT sensor, connecting two embedded boards, and implementing OTA updates. Designed the interface in Figma before building the final UI in SquareLine Studio.",
    outcome: "Sensor monitoring, board-to-board integration, and OTA firmware updates",
    tags: ["ESP32", "CrowPanel HMI", "One-wire sensors", "DHT", "OTA", "Figma", "SquareLine Studio"],
    image: asset("/media/portfolio/showcase/aqua-sync/cover-asl-v1.webp"),
    imageNote: "AI-styled cover based on the prototype. Original hardware and screen photos below; not a wiring reference.",
    gallery: [{src: asset("/media/portfolio/showcase/aqua-sync/photos-1.webp"), alt: "Aqua Sync sensor boards connected to the 7-inch CrowPanel HMI"}],
    links: [{label: "View interface design in Figma", href: "https://www.figma.com/design/uSNevyW1fgwfgnIF2y8q0T/AquaSynq_Project?node-id=0-1&p=f"}],
    featured: false
  },
  {
    slug: "toolguard", title: "ToolGuard", category: "Engineering & IoT", year: "",
    role: "Hardware Programming | Mobile UI/UX Design | Flutter Development | Firebase Integration",
    description: "Designed and developed a prototype system to manage borrowing and returning shared tools. I handled hardware programming, mobile UI/UX design, full Flutter application development, and Firebase integration for real-time data storage and tracking. The system monitors tool availability, tracks borrowed items and overdue returns, and provides notifications through a clean mobile interface.",
    outcome: "Shared-tool availability, borrowing records, and overdue notifications",
    tags: ["Hardware prototype", "Flutter", "Firebase", "UI/UX"],
    image: asset("/media/portfolio/showcase/toolguard/cover-asl-v1.webp"),
    imageNote: "AI-styled cover based on the prototype. Original build photos below.",
    gallery: [
      {src: asset("/media/portfolio/showcase/toolguard/photos-1.webp"), alt: "ToolGuard tool rack with front LCD"},
      {src: asset("/media/portfolio/showcase/toolguard/photos-2.webp"), alt: "ToolGuard prototype with side-mounted card reader"}
    ],
    uiGallery: [{src: asset("/media/portfolio/showcase/toolguard/ui-1.webp"), alt: "ToolGuard availability dashboard, borrowing records, and notifications"}],
    featured: false
  },
  {
    slug: "fall-detection-system", title: "Fall Detection System", category: "Engineering & IoT", year: "",
    description: "A fall-detection prototype documented through a Raspberry Pi and relay setup, a computer-vision development demo, and a companion smart-home control interface with normal and alarm-locked device states.",
    outcome: "Prototype hardware, vision development, and device-control interface",
    tags: ["Raspberry Pi", "Computer vision", "Relay control", "Mobile UI"],
    image: asset("/media/portfolio/showcase/fall-detection/cover-asl-v1.webp"),
    imageNote: "AI-styled view of the prototype hardware. Original photos below; not a wiring reference or evidence of clinical performance.",
    gallery: [
      {src: asset("/media/portfolio/showcase/fall-detection/photos-1.webp"), alt: "Raspberry Pi connected to a four-channel relay module"},
      {src: asset("/media/portfolio/showcase/fall-detection/photos-2.webp"), alt: "Computer-vision development demo with object detection boxes"}
    ],
    uiGallery: [{src: asset("/media/portfolio/showcase/fall-detection/ui-1.webp"), alt: "Smart-home controls in normal and alarm-locked states"}],
    featured: false
  },
  {
    slug: "muscle-activity-monitoring", title: "Real-Time Muscle Activity Monitoring", category: "Engineering & IoT", year: "",
    description: "Developed a wearable muscle activity monitoring system using the MyoWare 2.0 EMG sensor and a custom Flutter mobile application for real-time visualization and analysis. Surface electrodes capture muscle signals, which stream to the app as live graphs and metrics including peak values, mean amplitude, and signal variability. Firebase provides real-time data synchronization and cloud storage.",
    outcome: "Wearable EMG sensing with live mobile graphs and signal metrics",
    tags: ["MyoWare 2.0", "EMG", "Flutter", "Firebase", "Wearable"],
    image: asset("/media/portfolio/showcase/muscle-monitoring/cover-asl-v1.webp"),
    imageNote: "AI-styled cover based on the wearable prototype. Original build photos below; not a medical certification or performance claim.",
    gallery: [
      {src: asset("/media/portfolio/showcase/muscle-monitoring/photos-1.webp"), alt: "Wearable muscle monitoring prototype with strap and enclosure"},
      {src: asset("/media/portfolio/showcase/muscle-monitoring/photos-2.webp"), alt: "Wearable EMG prototype showing surface electrodes"}
    ],
    uiGallery: [{src: asset("/media/portfolio/showcase/muscle-monitoring/ui-1.webp"), alt: "MyoMeter live signal graph and sensor metrics"}],
    featured: false
  },
  {
    slug: "mediamate",
    title: "MediaMate",
    category: "Engineering & IoT",
    year: "",
    description: "A medication dispenser prototype with a companion mobile interface for patient and doctor access, medication schedules, and adherence tracking.",
    outcome: "Connected dispenser and medication-management interface",
    tags: ["Hardware prototype", "Mobile UI", "Medication scheduling"],
    image: asset("/media/portfolio/showcase/mediamate/cover.webp"),
    imageNote: "AI-styled cover. Original build photos below.",
    gallery: [
      { src: asset("/media/portfolio/showcase/mediamate/photos-1.webp"), alt: "MediaMate original hardware photo 1" }
    ],
    uiGallery: [
      { src: asset("/media/portfolio/showcase/mediamate/ui-1.webp"), alt: "MediaMate original mobile interface 1" },
      { src: asset("/media/portfolio/showcase/mediamate/ui-2.webp"), alt: "MediaMate original mobile interface 2" },
      { src: asset("/media/portfolio/showcase/mediamate/ui-3.webp"), alt: "MediaMate original mobile interface 3" }
    ],
    featured: false
  },
  {
    slug: "smart-mosque-model",
    title: "Smart Mosque Model",
    category: "Engineering & IoT",
    year: "",
    description: "Applied IoT model for automatically managing mosque energy and ventilation.",
    outcome: "Physical IoT model with an Arabic companion app",
    tags: ["IoT", "Energy management", "Ventilation"],
    image: asset("/media/portfolio/showcase/smart-mosque/cover.webp"),
    imageNote: "AI-styled cover. Original build photos below.",
    gallery: [
      { src: asset("/media/portfolio/showcase/smart-mosque/photos-1.webp"), alt: "Smart Mosque Model original hardware photo 1" },
      { src: asset("/media/portfolio/showcase/smart-mosque/photos-2.webp"), alt: "Smart Mosque Model original hardware photo 2" },
      { src: asset("/media/portfolio/showcase/smart-mosque/photos-3.webp"), alt: "Smart Mosque Model original hardware photo 3" },
      { src: asset("/media/portfolio/showcase/smart-mosque/photos-4.webp"), alt: "Smart Mosque Model original hardware photo 4" },
      { src: asset("/media/portfolio/showcase/smart-mosque/photos-5.webp"), alt: "Smart Mosque Model front view with two displays" }
    ],
    uiGallery: [
      { src: asset("/media/portfolio/showcase/smart-mosque/ui-1.webp"), alt: "Smart Mosque Model original mobile interface 1" },
      { src: asset("/media/portfolio/showcase/smart-mosque/ui-2.webp"), alt: "Smart Mosque Model original mobile interface 2" },
      { src: asset("/media/portfolio/showcase/smart-mosque/ui-3.webp"), alt: "Smart Mosque Model original mobile interface 3" },
      { src: asset("/media/portfolio/showcase/smart-mosque/ui-4.webp"), alt: "Smart Mosque Model original mobile interface 4" }
    ],
    featured: false
  },
  {
    slug: "biovety-website",
    title: "Biovety International",
    category: "Web Development",
    year: "Client work",
    description: "Website redesign, catalogue structure, domain, hosting, and business email setup for a veterinary health business moving from its legacy Eurokem presence to the new BioVety identity.",
    outcome: "Client website completed, wider brand migration ongoing",
    tags: ["Web design", "Product catalogue", "Domain migration", "Hosting setup", "Business email"],
    image: "/media/portfolio/showcase/biovety/cover.webp",
    website: "biovety.com",
    links: [{ label: "Visit Biovety", href: "https://biovety.com/" }],
    featured: false
  },
  {
    slug: "miraj-academy-website",
    title: "Miraj Academy",
    category: "Web Development",
    year: "Client work",
    description: "Website design for technical training and engineering R&D, connecting visitors with services, engineering projects, courses, and learning resources.",
    outcome: "Engineering services and learning resources",
    tags: ["Web design", "Education", "Engineering"],
    image: "",
    website: "miraj.academy",
    links: [{ label: "Visit Miraj Academy", href: "https://miraj.academy/" }],
    featured: false
  },
  {
    slug: "amit-avr-autonomous-car",
    title: "AVR32 Autonomous Car",
    category: "Robotics / AMIT Graduation Project",
    year: "Nov 2024",
    description: "Graduation project for the AMIT Embedded Systems Diploma: an AVR-based autonomous car that detects and avoids obstacles using an ultrasonic sensor and servo motor.",
    outcome: "Obstacle detection and avoidance",
    tags: ["Embedded systems", "Ultrasonic", "Servo control"],
    image: asset("/media/portfolio/showcase/autonomous-car/cover.webp"),
    imageNote: "AI-styled cover. Original build photos below.",
    gallery: [
      { src: asset("/media/portfolio/showcase/autonomous-car/photos-1.webp"), alt: "AVR32 autonomous car original hardware photo 1" }
    ],
    featured: false
  },
  {
    slug: "agribot-architecture",
    title: "AgriBot Architecture",
    category: "Engineering & IoT",
    year: "2024",
    description:
      "An agricultural robot that combines crop selection, fertilizer recommendations, leaf-disease diagnosis, and remote device management through Firewire OTA.",
    outcome: "Joint first place / Delta Region Environmental Forum 2026",
    tags: ["Jetson Nano", "AI/ML", "IoT"],
    image: asset("/media/portfolio/showcase/agribot/cover.webp"),
    links: [{ label: "View award and certificates", href: "#agribot-award" }],
    uiGallery: [1, 2, 3, 4].map(index => ({src: asset(`/media/portfolio/showcase/agribot/ui-${index}.webp`), alt: `AgriBot original mobile interface collection ${index}`})),
    featured: true
  },
  {
    slug: "wireless-rov-control",
    title: "Wireless ROV Control System",
    category: "Engineering & IoT",
    year: "2024",
    description:
      "An ESP32 control system with NRF24L01+ radios for bidirectional telemetry and commands between an operator and a remotely operated vehicle.",
    outcome: "Bidirectional telemetry and control",
    tags: ["ESP32", "NRF24L01+", "ROV"],
    image: asset("/media/portfolio/showcase/wireless-rov/cover-asl-v1.png"),
    imageNote: "AI-styled project visualization based on the real ROV prototype. Original prototype and SolidWorks mechanical design are available below.",
    gallery: [
      {
        src: asset("/media/portfolio/showcase/wireless-rov/prototype.webp"),
        alt: "Original physical prototype of the wireless remotely operated vehicle"
      },
      {
        src: asset("/media/portfolio/showcase/wireless-rov/solidworks-design.webp"),
        alt: "SolidWorks mechanical design of the wireless remotely operated vehicle"
      }
    ],
    links: [
      {
        label: "Read the related Q1 Scientific Reports paper",
        href: "https://www.nature.com/articles/s41598-025-23281-8"
      }
    ],
    featured: true
  },
  {
    slug: "multi-mcu-security-lock",
    title: "Multi-MCU Security Lock",
    category: "Engineering & IoT",
    year: "2023",
    description:
      "A door lock with two microcontrollers. The keypad and the screen are outside the door. The password and the motor are inside. So if someone pulls the keypad off the wall, they still don't have the password. I wrote the drivers and both programs in C, and tested it as a simulation in Proteus.",
    outcome: "Wrong password three times, and the alarm goes on",
    tags: ["ATmega32", "Embedded C", "UART", "EEPROM", "Proteus simulation"],
    image: asset("/media/portfolio/showcase/security-lock/proteus-door-open.webp"),
    gallery: [
      { src: asset("/media/portfolio/showcase/security-lock/proteus-new-password.webp"), alt: "Original Proteus simulation: setting a new password" }
    ],
    links: [{ label: "Code and Proteus files on GitHub", href: "https://github.com/eng-asl/Door-Lock-System-Avr32", icon: "GitHub" }],
    featured: true
  },
  {
    slug: "megasumo-autonomous-robot",
    title: "MegaSumo Autonomous Robot",
    category: "Robotics",
    year: "2022",
    description:
      "A sumo robot that fights on its own, with no remote. Four ultrasonic sensors look for the other robot, one on each side. Four line sensors watch for the white edge, so it doesn't drive out of the ring. I wrote the code that decides where it goes.",
    outcome: "2nd in Egypt / Sumo Mega (Adult), Robot Challenge 2022",
    tags: ["Arduino", "Robotics", "Control"],
    image: asset("/media/portfolio/showcase/robotics-covers/megasumo-asl-v1.png"),
    imageNote: "AI-styled cover based on the original build photo. Original image below.",
    gallery: [{ src: asset("/media/optimized/project-megasumo.webp"), alt: "Original MegaSumo robot with metal wedge, ultrasonic sensors and battery holders" }],
    videos: [
      { src: asset("/media/portfolio/showcase/megasumo/megasumo-demo.mp4"), poster: asset("/media/portfolio/showcase/megasumo/megasumo-demo-poster.webp"), caption: "Bench test: the relays and the wheels" },
      { src: asset("/media/portfolio/showcase/megasumo/megasumo-demo-2.mp4"), poster: asset("/media/portfolio/showcase/megasumo/megasumo-demo-2-poster.webp"), caption: "The robot pushing a box" }
    ],
    links: [
      { label: "Robot code on GitHub", href: "https://github.com/eng-asl/MegaSumo-Nafisa", icon: "GitHub" },
      { label: "View competition result", href: "#dead-code-award" }
    ],
    featured: true
  },
  {
    slug: "firewire-enterprise-ota",
    title: "Firewire Enterprise OTA",
    category: "Engineering & IoT",
    year: "2024",
    description:
      "A remote firmware and hardware management platform for edge devices, with version tracking, device assignment, and health telemetry.",
    outcome: "Remote fleet management",
    tags: ["OTA", "Raspberry Pi", "IoT"],
    image: asset("/media/portfolio/showcase/firewire/cover-asl-v1.webp"),
    imageNote: "AI-styled monitor mockup based on the original dashboard. Original screenshot below; displayed device states are demo data.",
    gallery: [
      { src: asset("/media/portfolio/showcase/firewire/original-dashboard.png"), alt: "Original FireWire OTA dashboard showing three registered devices and zero online devices" }
    ],
    featured: false
  },
  {
    slug: "plant-care-ai",
    title: "Plant Care AI",
    category: "AI & Mobile",
    year: "2024",
    description:
      "A plant-monitoring system that combines soil and temperature sensing, leaf-disease detection, and a Flutter app.",
    outcome: "Sensor and vision data in one app",
    tags: ["Flutter", "AI Vision", "Sensors"],
    image: asset("/media/portfolio/showcase/plant-care/cover.webp"),
    imageNote: "AI-styled cover. Original build photos below.",
    gallery: [
      { src: asset("/media/portfolio/showcase/plant-care/photos-1.webp"), alt: "Plant Care AI original hardware photo 1" },
      { src: asset("/media/portfolio/showcase/plant-care/photos-2.webp"), alt: "Plant Care AI original hardware photo 2" },
      { src: asset("/media/portfolio/showcase/plant-care/photos-3.webp"), alt: "Plant Care AI original hardware photo 3" },
      { src: asset("/media/portfolio/showcase/plant-care/photos-4.webp"), alt: "Plant Care AI original hardware photo 4" },
      { src: asset("/media/portfolio/showcase/plant-care/photos-5.webp"), alt: "Plant Care AI original hardware photo 5" }
    ],
    uiGallery: [
      { src: asset("/media/portfolio/showcase/plant-care/ui-1.webp"), alt: "Plant Care AI original mobile interface 1" },
      { src: asset("/media/portfolio/showcase/plant-care/ui-2.webp"), alt: "Plant Care AI original mobile interface 2" }
    ],
    featured: false
  },
  {
    slug: "rocket-league-esp32",
    title: "Rocket League ESP32 Car",
    category: "Robotics",
    year: "2023",
    description:
      "A wireless ESP32 vehicle controlled with synchronized PS4 controller input over Bluetooth.",
    outcome: "Bluetooth vehicle control",
    tags: ["ESP32", "Bluetooth", "PS4"],
    image: asset("/media/portfolio/showcase/robotics-covers/rocket-league-asl-v1.png"),
    imageNote: "AI-styled cover showing the selected car from the original photo. Original image below.",
    gallery: [{ src: asset("/media/portfolio/showcase/robotics-covers/rocket-league-original-left.png"), alt: "Original Rocket League car with yellow camouflage controller, black chassis and foam bumpers" }],
    featured: false
  },
  {
    slug: "human-follower-car",
    title: "Human Follower Car",
    category: "Robotics",
    year: "2023",
    description:
      "A mobile robot that combines ultrasonic and vision sensing to detect and follow a moving person.",
    outcome: "Person-following control",
    tags: ["Vision", "Ultrasonic", "Motor control"],
    image: asset("/media/portfolio/showcase/robotics-covers/human-follower-asl-v5.png"),
    imageNote: "AI-generated visualization using the confirmed Arduino Uno, with illustrative cable management. Not a wiring reference or an exact build photograph; original frame below.",
    gallery: [{ src: asset("/media/optimized/project-human-follower.webp"), alt: "Original video frame of the Human Follower Car with black chassis, yellow wheels and exposed wiring" }],
    featured: false
  },
  {
    slug: "agribot-mobile-ui",
    title: "AgriBot Mobile App UI",
    category: "UI/UX & Design",
    year: "2024",
    description:
      "A mobile interface for monitoring AgriBot sensor data and controlling the graduation-project robot.",
    outcome: "Remote hardware control",
    tags: ["Figma", "Mobile UI", "IoT"],
    image: asset("/media/portfolio/showcase/agribot/ui-1.webp"),
    uiGallery: [1, 2, 3, 4].map(index => ({src: asset(`/media/portfolio/showcase/agribot/ui-${index}.webp`), alt: `AgriBot original mobile interface collection ${index}`})),
    featured: false
  },
  {
    slug: "dad4hire-mobile-ui",
    title: "Dad4Hire Mobile App UI",
    category: "UI/UX & Design",
    year: "2023",
    description:
      "Task flows and mobile interface design for the Dad4Hire concept developed with Google DSC at EELU.",
    outcome: "Mobile task flows",
    tags: ["Figma", "UX", "Mobile"],
    image: asset("/media/generated/placeholders/dad4hire-mobile-ui.svg"),
    featured: false
  },
  {
    slug: "dragons-battle-promo",
    title: "Dragons Battle Final Call",
    category: "Video",
    year: "2024",
    description:
      "A short competition-registration video edited with rapid cuts and typographic overlays.",
    outcome: "Event campaign asset",
    tags: ["Premiere Pro", "Motion", "Campaign"],
    image: asset("/media/generated/placeholders/dragons-battle-promo.svg"),
    featured: false
  }
];

const digitalLogicLab: Tutorial = {
  title: "Digital and Logic Laboratory",
  description:
    "Laboratory sessions on digital electronics, logic gates, and circuit implementation.",
  tags: ["Electronics", "Digital Logic"],
  image: "https://img.youtube.com/vi/B80aGV47fhw/maxresdefault.jpg",
  href: "https://www.youtube.com/playlist?list=PLYt83m8l2mixN3QzpHG2rQrzKVBPwN4i4"
};

const matlabSeries: Tutorial = {
  title: "Matlab Basics",
  description:
    "Lessons on Matlab programming for engineering calculations, data visualization, and algorithms.",
  tags: ["Matlab", "Engineering"],
  image: "https://img.youtube.com/vi/hD-5lLwu4TM/maxresdefault.jpg",
  href: "https://www.youtube.com/playlist?list=PLYt83m8l2mixe_1k4BWNVCg0HXdYx6BPw"
};

export const tutorials: Tutorial[] = [
  {
    title: "Embedded System Workshop L1",
    description:
      "A workshop on embedded hardware, digital logic, and C/C++ fundamentals.",
    tags: ["C/C++", "Digital Logic", "Architecture"],
    image: asset("/media/optimized/tutorial-embedded-workshop.webp"),
    href: "https://youtube.com/playlist?list=PLzFyd8nPA2MyZav2MILCrSjpu92iy4PC4&si=twUFB8WvJpBhWeN2"
  },
  digitalLogicLab,
  matlabSeries,
  {
    title: "Learn Cisco Packet Tracer",
    description:
      "Network design, configuration, and troubleshooting exercises in Cisco Packet Tracer.",
    tags: ["Networking", "Cisco Packet Tracer"],
    image: "https://i.ytimg.com/vi/3AnSQQCfKXU/maxresdefault.jpg",
    href: "https://www.youtube.com/playlist?list=PLYt83m8l2miz9kJS0g82ghh3ffdRYjfZ1"
  }
];

export const teachingHighlights: Tutorial[] = [
  {
    ...digitalLogicLab,
    title: "Digital Logic Circuits, rebuilt",
    description:
      "Redesigned the course with the course professor around system-level design, wrote its new course book and recorded this 7-part lab series.",
    tags: ["Curriculum Design", "Digital Logic", "Video Lab Series"],
    actionLabel: "Watch the lab series"
  },
  {
    title: "Smart Irrigation System, 1st place",
    description:
      "One of the ESP32 student prototypes I supervised in the Measurement and Sensors lab. Others won 2nd place (smart energy meter) and best project in Analog Communication (RF motor-wear monitor).",
    tags: ["ESP32", "IoT", "Student Prototype"],
    image: asset("/media/teaching/smart-irrigation-prototype.jpg"),
    href: "https://www.linkedin.com/in/eng-asl/details/experience/",
    actionLabel: "See the TA record"
  },
  {
    title: "IEEE IC-ESI'2026 finalist",
    description:
      "Co-supervised a low-cost Kinect V2 3D scanning system that reached the top 10 of 83 teams at the IEEE Egypt AP-S/MTT-S competition in Alexandria.",
    tags: ["Competition", "3D Scanning", "IEEE"],
    image: asset("/media/teaching/ic-esi-2026.jpg"),
    href: "https://new.deltauniv.edu.eg/AR/ReadNews/ic-esi/index",
    actionLabel: "Read the university article"
  },
  {
    title: "A Peek into the World of Satellite Hacking",
    description:
      "Speaker at the Electronics and Communications department Scientific Day, 1 Dec 2025, alongside Prof. Esam Hagras on 6G network security.",
    tags: ["Talk", "Satellite Communication", "Security"],
    image: asset("/media/teaching/scientific-day-poster.jpg"),
    href: "https://www.facebook.com/photo/?fbid=122300887958208146&set=a.122109489620208146",
    actionLabel: "View the faculty post"
  },
  {
    ...matlabSeries,
    title: "MATLAB for Analog Communication",
    description:
      "A 6-part series that gives students a structured first step into MATLAB and signal analysis.",
    tags: ["MATLAB", "Signals", "Video Series"],
    actionLabel: "Watch the series"
  }
];

export const experience: Experience[] = [
  {
    role: "Coding Instructor",
    organization: "iSchool",
    type: "Part-time",
    period: "Apr 2026 - Jun 2026",
    location: "Remote",
    description: "Taught coding in a remote, part-time instructor role, combining programming instruction with student support.",
    tags: ["Teaching", "Programming"]
  },
  {
    role: "Teaching Assistant",
    organization: "Delta University for Science and Technology",
    type: "Former full-time role",
    period: "Sep 2025 - Sep 2026",
    location: "Gamasa, Ad Daqahliyah, Egypt / On-site",
    description:
      "Taught undergraduate lectures and labs in Satellite Communication, Acoustics, Digital and Logic Circuits, Measurement and Sensors, and Analog Communication. Rebuilt the Digital Logic curriculum around system-level design and wrote its course book and video lab series. Supervised student ESP32 prototypes that won best-project awards (smart irrigation, energy metering, motor-wear monitoring), co-supervised a top-10 finalist of 83 teams at IEEE IC-ESI 2026, and spoke at the department's Scientific Day on satellite hacking.",
    tags: ["Curriculum Design", "Digital & Logic", "Sensors", "ESP32 Prototyping", "MATLAB", "Satellite Communication"]
  },
  {
    role: "Video Editor",
    organization: "Dragons",
    type: "Part-time",
    period: "Sep 2023 - Mar 2024",
    location: "Egypt / Remote",
    description:
      "Edited short videos covering team sessions and hackathons in Adobe Premiere Pro and DaVinci Resolve.",
    tags: ["Adobe Premiere Pro", "DaVinci Resolve", "Motion"]
  }
];

export const publicationSource: PublicationSource = {
  profileId: publicationFeed.profileId,
  profileUrl: publicationFeed.profileUrl,
  source: publicationFeed.source,
  lastSyncedAt: publicationFeed.lastSyncedAt
};

export const publications: Publication[] = publicationFeed.publications as Publication[];

export const publication: Publication & { description: string } = {
  ...publications[0],
  description: publications[0].venue
};
