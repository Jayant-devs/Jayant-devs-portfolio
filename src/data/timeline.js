export const timelineEvents = [
  {
    period: 'RESEARCH INTERNSHIP',
    year: 'JUNE 2026 – AUGUST 2026',
    title: 'AMR Lab, Department of Electrical Engineering — IIT Ropar',
    role: 'Research Intern · Mentor: Prof. Ashwani Sharma',
    badge: 'ELECTRONICS & MIXED-SIGNAL HARDWARE',
    description:
      'Contributed to a universal mixed-signal voltage bias controller for Reconfigurable Intelligent Surfaces (RIS). Designed PIN-diode switching circuitry using 74HC595 shift registers and IRLML6344 MOSFETs, contributed to 2-layer Altium PCB design, worked with Arduino UNO, DAC7578, and LM324 stages, and validated 171.6 mA across 20 PIN diodes (team analog bias up to 23.7 V).',
    tags: ['IIT Ropar', 'Mixed-Signal PCB', 'Altium Designer', '74HC595', 'IRLML6344', 'Hardware Validation'],
    accent: '#10b981',
    projectId: 'ris-bias-controller',
    hasCaseStudy: true,
  },
  {
    period: 'EMBEDDED FIRMWARE & SENSOR FUSION',
    year: '2025 – PRESENT',
    title: 'Independent STM32 Drivers & IMU Navigation System',
    role: 'Embedded Firmware & Hardware–Software Integrator',
    badge: 'STM32F446RE & ESP32 BUILDS',
    description:
      'Built datasheet-driven STM32F446RE drivers (ST7789 SPI-DMA achieving ~6.1× speedup from ~340 ms to ~56 ms, 32.768 kHz RTC Digital Clock, HC-SR04 TIM2 driver, and STM32 HAL from scratch) plus an untethered ESP32 + MPU-6050 indoor navigation unit streaming 52-byte CRC-8 frames to STM32 over HC-05.',
    tags: ['STM32F446RE', 'SPI-DMA', 'FreeRTOS', 'Madgwick AHRS', 'ZUPT', 'UART4 ISR'],
    accent: '#06b6d4',
    projectId: 'imu-indoor-navigation',
    hasCaseStudy: true,
  },
  {
    period: 'STUDENT LEADERSHIP',
    year: 'MAY 2025 – PRESENT',
    title: 'Training, Placement & Corporate Relations Cell — LNMIIT',
    role: 'Executive Member',
    badge: 'INSTITUTIONAL & CORPORATE RELATIONS',
    description:
      'Coordinating corporate outreach, industry recruitment drives, and institutional communication as an Executive Member of LNMIIT’s official placement and corporate relations cell.',
    tags: ['Corporate Relations', 'Institutional Coordination', 'Professional Communication'],
    accent: '#3b82f6',
    hasCaseStudy: false,
  },
  {
    period: 'TECHNICAL CLUB',
    year: 'NOVEMBER 2024 – MAY 2026',
    title: 'Phoenix Robotics & Embedded Systems Club — LNMIIT',
    role: 'Member',
    badge: 'ROBOTICS & EMBEDDED PROTOTYPING',
    description:
      'Explored electronics, microcontroller interfacing, sensor integration, and hands-on robotics builds inside LNMIIT’s student-led technical club.',
    tags: ['Robotics', 'Microcontrollers', 'Hardware Prototyping'],
    accent: '#f59e0b',
    hasCaseStudy: false,
  },
  {
    period: 'UNDERGRADUATE EDUCATION',
    year: 'AUGUST 2024 – MAY 2028 (EXPECTED)',
    title: 'The LNM Institute of Information Technology (LNMIIT), Jaipur',
    role: 'B.Tech. in Electronics & Communication Engineering · CGPA: 8.06 / 10',
    badge: 'PRE-FINAL-YEAR UNDERGRADUATE',
    description:
      'Relevant coursework: Microprocessors & Microcontrollers, Digital Electronics, Analog Electronics, Control Systems, Digital Signal Processing, Wireless Communication, and Data Structures & Algorithms.',
    tags: ['LNMIIT Jaipur', 'CGPA 8.06/10', 'Microcontrollers', 'Digital & Analog Electronics', 'DSP', 'Control Systems'],
    accent: '#8b5cf6',
    hasCaseStudy: false,
  },
];

export const certificationsAndWorkshops = [
  {
    title: 'Maven Silicon Online Course Certification',
    detail: 'Completed online technical coursework through Maven Silicon.',
    tag: 'CERTIFICATION',
  },
  {
    title: 'Exploring Microwave Realms — Industry–Academia Joint Hands-On Workshop',
    detail: 'LNMIIT hands-on workshop covering HFSS microstrip band-stop filter simulation, PCB fabrication, and NanoVNA testing (~−66 dB @ 1 GHz).',
    tag: 'HANDS-ON WORKSHOP · LNMIIT',
  },
  {
    title: 'Introductory Exploration of Zephyr RTOS',
    detail: 'Early exploratory study of Zephyr RTOS concepts alongside primary STM32 HAL & FreeRTOS work.',
    tag: 'EXPLORATION',
  },
];
