export const TERMINAL_COMMANDS = {
  help: `Available Engineering Commands:
  • whoami           - Display engineering background, degree & availability
  • about            - Engineering philosophy & bottom-up approach
  • projects         - List flagship & additional engineering projects
  • imu              - Inspect IMU Indoor Navigation architecture & telemetry
  • skills           - Tiered skills (Core / Complementary / Exploring)
  • hardware         - Hardware platforms & bench instrumentation
  • research         - IIT Ropar AMR Lab research internship summary
  • status           - Current learning tracks & Summer 2027 availability
  • scope            - Display ASCII oscilloscope signal trace
  • debug            - Run embedded systems diagnostic checklist
  • debug log        - Show verified project debugging journal
  • solve            - Display 7-stage engineering problem protocol
  • github           - Open-source firmware repositories
  • contact          - Email, LinkedIn, GitHub & location
  • sudo make coffee - Attempt automated lab coffee brew protocol
  • clear            - Clear terminal screen history`,

  whoami: `Jayant Chopra
Role: Embedded Systems & Electronics Engineer
Education: Pre-final-year B.Tech. ECE @ LNMIIT Jaipur (Aug 2024 – May 2028)
CGPA: 8.06 / 10 | Location: Mumbai / Jaipur, India
Internship: Research Intern @ AMR Lab, IIT Ropar (Summer 2026)
Availability: Open to Summer 2027 research & industry internships
Motto: LEARN → BUILD → MEASURE → DEBUG → REPEAT`,

  about: `Engineering Philosophy:
"I enjoy understanding systems from the ground up — from reading datasheets
and configuring microcontroller peripherals to developing drivers,
debugging hardware, and validating performance through measurements.

I may not know the solution yet. I know how to find it, implement it, and validate it."`,

  projects: `Flagship Case Studies:
  1. STM32 ST7789 SPI-DMA Display Driver
     [STM32F446RE + SPI2 DMA | ~340ms -> ~56ms (~6.1× speedup, ~83.5% cut)]
  2. Universal Voltage Bias Controller for RIS — IIT Ropar AMR Lab
     [74HC595 + IRLML6344 + DAC7578 + LM324 + Altium 2-Layer PCB | 171.6 mA]
  3. IMU-Based Indoor Navigation System (Active Prototype)
     [ESP32 FreeRTOS + MPU-6050 + Madgwick + ZUPT + ST7789 DMA + STM32 HC-05]
  4. Multi-Purpose Digital Clock using STM32F446RE
     [Internal RTC + 32.768 kHz LSE Crystal + 4-Bit HD44780 LCD + FSM]
  5. HC-SR04 Ultrasonic Sensor Driver (v1 Completed)
     [STM32F446RE @ 180 MHz + TIM2 1 MHz Timebase + Modular .c/.h API]
  6. STM32 HAL From Scratch (stm_learning_notes)
     [Manual Boot, HAL/MSP Split, SysTick, GPIO AF, UART, RCC Clocks]

Additional Builds:
  • LoRa Network | Microstrip Band-Stop Filter (−66 dB @ 1 GHz)
  • Encoder-Based Motor Control | 8051 Digital Dice`,

  imu: `IMU-BASED INDOOR NAVIGATION SYSTEM [github.com/Jayant-devs/imu-indoor-navigation]
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Status      : Active Hardware Prototype · Bench Validating
Handheld MCU: ESP32-WROOM-32D (Dual-Core FreeRTOS, 2S Li-ion UPS 3A)
  • Core 1 (Pri 5, 200 Hz): MPU-6050 14B burst @ 100 kHz I²C (±2g, ±500 dps)
    -> Madgwick AHRS (effBeta) -> NWU Gravity Removal -> Hysteresis ZUPT
    -> 2D Planar Dead-Reckoning -> portMUX snapshot + TrailSPSCQueue
  • Core 0 (Pri 2, ~25 FPS): ST7789 240×320 via ping-pong SPI3 DMA (20 MHz)
  • Core 0 (Pri 1, 20 Hz):   Bluetooth Classic SPP (52-byte v2 CRC-8 frame)

Receiver Bridge: STM32F446RE Nucleo-64 + HC-05 (UART4 PA0/PA1 @ 38,400 bps)
  • Register-level UART4 ISR -> 512B Ring Buffer -> Sliding CRC-8 Parser
  • ST-Link USART2 (115,200 bps): 1 Hz Dashboard & 20 Hz CSV Capture

Field Validation (walking_2.txt):
  • 3,936 packets (204.6 KB) | 0 CRC errors | 0 version/UART4 errors
  • 24/24 s (100%) ZUPT desk lock | 170.5°–178.8° 180° U-turn yaw accuracy
  • Next Milestone: Per-axis accel zero-g calibration + custom 2-layer PCB`,

  hardware: `HARDWARE PLATFORMS & LAB BENCH:
  STM32F446RE (ARM Cortex-M4)   [IMPLEMENTED] SPI-DMA, TIM2, RTC, UART4 ISR
  ESP32-WROOM-32D + MPU-6050    [VALIDATING]  FreeRTOS 200 Hz AHRS + ZUPT + ST7789
  74HC595 + IRLML6344 + DAC7578 [VALIDATED]   IIT Ropar Mixed-Signal + 2-Layer PCB
  HC-05 Bluetooth Classic SPP   [VALIDATED]   52B v2 Binary Telemetry @ 38,400 bps
  Lab Bench Equipment           [ACTIVE]      Oscilloscope, Logic Analyzer, DMM, FG`,

  skills: `Tiered Capabilities:
  [A. Core]          STM32F446RE, ARM Cortex-M4, C, Embedded C, Python, UART,
                     SPI, I²C, GPIO, Timers, Interrupts, DMA, RTC, ADC, PWM,
                     FSMs, STM32CubeIDE, STM32CubeMX, Keil µVision, Git
  [B. Complementary] Circuit Design, Basic 2-Layer PCB (Altium Designer),
                     MOSFETs, Op-Amps, Shift Registers, Oscilloscope, Logic
                     Analyzer, ESP32, ESP8266, Arduino, 8051, MQTT, HTTP, Wi-Fi,
                     LoRa, MATLAB/Simulink, Motor Encoders, C++ / Assembly
  [C. Exploring]     FreeRTOS, Embedded Linux, ARM Cortex-M Depth, Sensor
                     Fusion, IMU Motion Estimation, Edge AI / TinyML, Robotics`,

  research: `IIT ROPAR RESEARCH INTERNSHIP (JUNE 2026 – AUGUST 2026):
  Lab: AMR Lab, Department of Electrical Engineering
  Mentor: Prof. Ashwani Sharma
  Project: Universal Mixed-Signal Voltage Bias Controller for RIS
  Contributions:
  • PIN-diode switching circuitry using 74HC595 shift registers & IRLML6344 MOSFETs
  • Contributed to 2-layer PCB design in Altium Designer + assembly & soldering
  • Integrated Arduino UNO, DAC7578, and LM324 mixed-signal stages
  • Validated 171.6 mA active-channel current across 20 PIN diodes
    (overall team analog bias voltage up to 23.7 V)`,

  rf: `PREVIOUS EXPOSURE NOTE:
  RF & microwave work reflects internship hardware support (IIT Ropar mixed-signal
  bias controller) and an LNMIIT hands-on workshop (Microstrip Band-Stop Filter:
  HFSS + PCB fabrication + NanoVNA ~−66 dB @ 1 GHz).
  Primary career direction: Embedded Systems, Firmware & Hardware–Software Integration.`,

  status: `CURRENT FOCUS & AVAILABILITY:
  > Open to Summer 2027 research & industry internships
  > Validating IMU-Based Indoor Navigation (per-axis accel cal + custom PCB)
  > Exploring FreeRTOS, Embedded Linux, Cortex-M architecture & Edge AI

  LEARN → BUILD → MEASURE → DEBUG → REPEAT`,

  scope: `DIGITAL STORAGE OSCILLOSCOPE — SPI2 DMA TRACE [CH1: SCK // CH2: CS]
  CH1 (22.5 MHz):  _-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-
  CH2 (CS ACTIVE): ‾‾‾‾\\____________________________________/‾‾‾‾
  V_pp = 3.32 V | Full 240×320 Frame: ~56 ms (~6.1× vs Polled SPI)`,

  debug: `DIAGNOSTIC PROTOCOL:
  [PASS] STM32F446RE SPI2 DMA1 Stream 4 @ ~22.5 MHz Verified (~56 ms)
  [PASS] Internal RTC LSE 32.768 kHz Locked (Shadow Register Sequence OK)
  [PASS] TIM2 Configured @ 1 MHz (1 µs) for HC-SR04 Driver
  [PASS] ESP32 → HC-05 → STM32 UART4 52B CRC-8 Link (3,936 Pkts / 0 CRC Err)
  [WARN] IMU Breadboard I²C Crosstalk -> Custom 2-Layer PCB Planned`,

  'debug log': `VERIFIED PROJECT DEBUGGING JOURNAL:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[IMU NAV | SPI-TO-I²C BREADBOARD CROSSTALK & YAW DT LOSS]
  Symptom : Z = −10 m/s² spikes at 400 kHz I²C & −17°..−22° U-turn yaw loss.
  Root    : GPIO 23 (20 MHz MOSI) coupled into GPIO 22 (SCL); failed I²C
            reads discarded dt before validation & ±250 dps saturated.
  Fix     : Dropped I²C to 100 kHz + sanity checks; anchored dt strictly
            inside valid readSensor() calls + switched to ±500 dps.
  Result  : 0 I²C errors at 200.0 Hz in Boot 3; 170.5°–178.8° 180° U-turns.

[ST7789 | RGB565 BYTE ORDER]
  Symptom : Inverted colors over STM32 SPI2 DMA.
  Root    : Little-endian Cortex-M4 memory vs. big-endian 8-bit GRAM stream.
  Fix     : Pre-swapped 16-bit pixel bytes prior to DMA transmit.
  Result  : ~56 ms full-screen refresh (~6.1× faster than ~340 ms polled).

[RIS CONTROLLER | FLOATING MOSFET GATE]
  Symptom : Unintended PIN diode conduction during MCU power-up.
  Root    : Floating IRLML6344 gate lines prior to shift-register output init.
  Fix     : Integrated hardware gate pull-down resistors.
  Result  : Deterministic OFF state at boot; 171.6 mA verified active bias.
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,

  solve: `7-STAGE ENGINEERING METHODOLOGY:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
[01] DEFINE      → Map constraints, interfaces, and electrical limits
[02] INVESTIGATE → Read datasheets, reference manuals, and registers
[03] PROTOTYPE   → Build the smallest experiment to isolate the variable
[04] MEASURE     → Instrument with scope, logic analyzer, DMM, or UART logs
[05] DEBUG       → Trace root cause instead of patching symptoms
[06] IMPLEMENT   → Refactor into modular, non-blocking drivers
[07] VALIDATE    → Test edge cases, benchmarks, and document limitations
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,

  github: `GitHub Repositories (@Jayant-devs):
  • STM32-ST7789-Driver:               https://github.com/Jayant-devs/STM32-ST7789-Driver
  • imu-indoor-navigation:             https://github.com/Jayant-devs/imu-indoor-navigation
  • multi-purpose-digital-clock-stm32: https://github.com/Jayant-devs/multi-purpose-digital-clock-stm32
  • stm32-hcsr04-driver:              https://github.com/Jayant-devs/stm32-hcsr04-driver
  • stm_learning_notes:                https://github.com/Jayant-devs/stm_learning_notes
  • LoRa-network:                      https://github.com/Jayant-devs/LoRa-network
  • Profile:                           https://github.com/Jayant-devs`,

  contact: `Contact & Links:
  • Email:     jayantchopra.dev@gmail.com
  • LinkedIn:  https://www.linkedin.com/in/jayantchopra/
  • GitHub:    https://github.com/Jayant-devs
  • Portfolio: https://jayant-chopra.web.app/
  • Location:  Mumbai / Jaipur, India
  • Status:    Open to Summer 2027 internships`,

  'sudo make coffee': `Permission denied.

Engineer must measure, debug, and validate hardware first.
☕ [Lab Coffee Maker: In Standby Mode]`,
};
