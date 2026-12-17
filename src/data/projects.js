import imuNavOverview from '../assets/imu_nav_overview.jpg';
import imuNavZupt from '../assets/imu_nav_zupt.jpg';
import imuNavStm32Hc05 from '../assets/imu_nav_stm32_hc05.jpg';

import st7789DemoImage from '../assets/st7789_demo_image.jpg';
import st7789FpsResult from '../assets/st7789_fps_result.png';
import st7789SpiConfig from '../assets/st7789_spi_config.png';
import st7789DemoVideo from '../assets/st7789_demo.mp4';

import risDualPcbBench from '../assets/ris_dual_pcb_bench.jpg';
import risPcbAnnotated from '../assets/ris_pcb_annotated.jpg';
import risSchematicMosfet from '../assets/ris_schematic_mosfet.png';

import clockLcd from '../assets/clock_lcd.jpg';
import clockHardwareSetup from '../assets/clock_hardware_setup.jpg';
import clockSchematic from '../assets/clock_schematic.png';

export const projectsData = [
  {
    id: 'st7789-driver',
    number: '01',
    categoryTag: 'Embedded Firmware',
    domain: 'STM32F446RE / SPI2 / DMA / Display Driver',
    title: 'STM32 ST7789 SPI-DMA Display Driver',
    institution: 'Independent Embedded Firmware Project',
    role: 'Firmware & Driver Developer',
    status: 'IMPLEMENTED & BENCHMARKED',
    summary:
      'High-performance bare-metal/HAL display driver for ST7789 240×320 IPS TFT on STM32F446RE, reducing full-screen fill time from ~340 ms to ~56 ms (~6.1× speedup, ~83.5% latency reduction) using non-blocking SPI2 DMA.',
    technologies: ['STM32F446RE', 'Embedded C', 'SPI2', 'DMA1 Stream 4', 'STM32 HAL', 'ST7789 RGB565', 'Logic Analyzer'],
    coverImage: st7789DemoImage,
    demoVideo: st7789DemoVideo,
    demoVideoCaption: 'Hardware demo of STM32F446RE driving the 240×320 ST7789 IPS TFT display using SPI2 DMA (~56 ms full-screen fill, 18 ms sub-window image frame render).',
    gallery: [
      {
        src: st7789DemoImage,
        title: 'STM32F446RE + ST7789 Hardware Bench Setup',
        caption: 'Nucleo-F446RE wired over SPI2 (PB13 SCK, PB15 MOSI, PA8 CS, PC5 DC, PC6 RST) to the 2.4-inch 240×320 ST7789 TFT panel on breadboard.',
      },
      {
        src: st7789FpsResult,
        title: 'Measured Serial Benchmark Output (55 ms / 18 ms)',
        caption: 'Live USART serial benchmark capture reporting 55 ms full-screen fill and 18 ms 213×120 image frame render (~55 FPS window rate) with SPI2 prescaler 2.',
      },
      {
        src: st7789SpiConfig,
        title: 'STM32CubeMX SPI2 & DMA Configuration',
        caption: 'Full-duplex master SPI2 configuration in STM32CubeMX (8-bit Motorola format, MSB first, software NSS) paired with DMA TX acceleration.',
      },
    ],
    problem:
      'Standard blocking SPI display routines stall the ARM Cortex-M4 CPU during screen refreshes. A full 240×320 RGB565 frame requires 153.6 KB of data. Blocking polled SPI took ~340 ms per full-screen fill (~3 FPS), making interactive telemetry and graphics unresponsive.',
    approach:
      'Engineered an asynchronous DMA-driven SPI2 pipeline with prescaler optimization (~22.5 MHz SPI clock), corrected 16-bit RGB565 big-endian byte-order formatting for native 8-bit DMA streaming, and exposed clean windowed graphics primitives.',
    contributions: [
      'Studied the ST7789 controller datasheet and STM32F446RE Reference Manual to map SPI2 and DMA1 Stream 4 registers.',
      'Designed and implemented modular .c/.h driver APIs decoupling HAL SPI/DMA transport from pixel and shape primitives.',
      'Diagnosed little-endian vs. big-endian RGB565 color byte inversion and calibrated vendor-specific MADCTL/RAM offsets.',
      'Benchmarked polled vs. 11.25 MHz DMA vs. 22.5 MHz DMA frame fill durations using hardware timing instrumentation.',
    ],
    architecture: [
      'Physical Layer: SPI2 (PB13 SCK + PB15 MOSI) clocked up to ~22.5 MHz on STM32F446RE',
      'Control Signals: Hardware Chip Select (PA8 CS), Data/Command (PC5 DC), Reset (PC6 RST)',
      'DMA Engine: DMA1 Stream 4 Channel 0 configured for Memory-to-Peripheral non-blocking transfers',
      'Pixel Pipeline: RGB565 endianness byte-swap formatting for zero-CPU-stall transmission',
    ],
    circuitSnippet: `// ST7789 Non-Blocking Windowed DMA Frame Fill
void ST7789_FillRect_DMA(uint16_t x1, uint16_t y1, uint16_t x2, uint16_t y2, uint16_t color) {
    ST7789_SetAddressWindow(x1, y1, x2, y2);
    uint32_t totalPixels = (uint32_t)(x2 - x1 + 1) * (uint32_t)(y2 - y1 + 1);

    // Pre-swap RGB565 color bytes for big-endian ST7789 GRAM over 8-bit SPI DMA
    uint16_t swapped = (uint16_t)((color >> 8) | (color << 8));
    FillDMAStripBuffer(swapped, totalPixels);

    ST7789_DC_DATA();
    ST7789_CS_LOW();
    HAL_SPI_Transmit_DMA(&hspi2, (uint8_t *)frameBuffer, totalPixels * 2U);
}`,
    measurements: [
      { label: 'Initial Polled SPI Fill', value: '~340 ms', detail: 'CPU-blocking baseline (~3 FPS)' },
      { label: 'Optimized DMA @ 22.5 MHz', value: '~56 ms', detail: '~6.1× speedup (~83.5% fill reduction)' },
      { label: 'Image Window (213×120)', value: '18 ms', detail: '~55 FPS sub-frame render; 110 ms @ 11.25 MHz full fill' },
    ],
    debugging: [
      'RGB565 byte-order inversion: ARM Cortex-M4 little-endian memory layout swapped high/low color bytes when streamed over 8-bit SPI DMA; solved by pre-swapping 16-bit color words.',
      'Display offset & orientation mismatch: 240×320 ST7789 glass panels vary in column/row GRAM offsets; calibrated MADCTL (ST7789_ROTATION 2) and CASET/RASET shifts.',
      'DMA completion race conditions: Polling busy flags caused premature CS de-assertion; switched to SPI DMA TxCpltCallback ISR synchronization.',
    ],
    lessons: [
      'Mastering DMA bus arbitration and decoupling peripheral throughput from CPU cycles on ARM Cortex-M4.',
      'Accounting for SPI rise-time degradation and breadboard signal integrity at high clock prescalers.',
      'Designing clean, portable driver abstractions that later scaled directly to ESP-IDF SPI3 ping-pong DMA.',
    ],
    limitations: [
      'Breadboard jumper wiring caps practical signal integrity around 20–22.5 MHz; higher SPI rates require shorter PCB traces.',
      'Future improvement: partial dirty-rectangle tracking and dual ping-pong strip buffers on STM32 for zero-tearing animations.',
    ],
    tags: ['STM32', 'DMA', 'ST7789', 'SPI', 'Embedded C', 'Performance Benchmark'],
    github: 'https://github.com/Jayant-devs/STM32-ST7789-Driver',
    demo: null,
    accent: '#06b6d4',
    badge: 'FLAGSHIP FIRMWARE · ~6.1× SPEEDUP',
    footerStatus: '✓ IMPLEMENTED & BENCHMARKED FIRMWARE',
    featured: true,
    featuredMetric: { before: '~340 ms', after: '~56 ms', speedup: '~6.1×' },
  },
  {
    id: 'ris-bias-controller',
    number: '02',
    categoryTag: 'Electronics Research',
    domain: 'Mixed-Signal Hardware / 2-Layer PCB / Embedded Control',
    title: 'Universal Voltage Bias Controller for RIS',
    institution: 'AMR Lab, Department of Electrical Engineering, IIT Ropar',
    role: 'Research Intern (Mentor: Prof. Ashwani Sharma)',
    status: 'HARDWARE VALIDATED · INTERNSHIP',
    summary:
      'Design, Altium two-layer PCB implementation, assembly, and hardware validation of a mixed-signal PIN-diode switching and bias controller for Reconfigurable Intelligent Surfaces (RIS).',
    technologies: ['Altium Designer', '2-Layer PCB', '74HC595', 'IRLML6344 MOSFET', 'Arduino UNO', 'DAC7578', 'LM324'],
    coverImage: risDualPcbBench,
    gallery: [
      {
        src: risDualPcbBench,
        title: 'Dual Mixed-Signal & Digital Switching PCBs',
        caption: 'Assembled milled hardware boards on the IIT Ropar bench: left board houses 3× DAC7578 12-bit octal I²C DACs, I²C multiplexer, and LM324 op-amps; right board houses cascaded SN74HC595N shift registers and bias resistors.',
      },
      {
        src: risPcbAnnotated,
        title: 'Annotated 74HC595 Switching & Resistor Stage',
        caption: 'Hardware callout view highlighting SN74HC595N shift register sockets, MOSFET gate pull-down resistors, and bottom-side current-limiting resistors (20 Ω labeled on test board).',
      },
      {
        src: risSchematicMosfet,
        title: 'Altium Designer MOSFET Switching Schematic',
        caption: 'Schematic snippet showing IRLML6344 N-channel MOSFETs (Q17–Q20) with pull-down gate resistors (R37–R40), +5V bias resistors (R17–R20), and PINE1/PINE2 header outputs.',
      },
    ],
    problem:
      'Reconfigurable Intelligent Surface (RIS) unit cells require reliable, independent digital and analog biasing of PIN-diode elements while avoiding floating MOSFET gates, thermal stress, and mixed-signal crosstalk on compact hardware.',
    approach:
      'Contributed to a mixed-signal bias control architecture combining cascaded SN74HC595N serial-in parallel-out shift registers driving low-gate-threshold IRLML6344 N-channel MOSFET switches alongside Arduino UNO, DAC7578, and LM324-based analog bias stages.',
    contributions: [
      'Designed and implemented the PIN-diode switching stage using 74HC595 shift registers and IRLML6344 MOSFETs.',
      'Contributed to two-layer PCB layout implementation using Altium Designer.',
      'Worked with Arduino UNO, DAC7578 I²C DACs, I²C multiplexing, and LM324 op-amp mixed-signal bias circuitry.',
      'Executed component soldering, hardware assembly, bring-up checks, fault debugging, and experimental bench testing.',
    ],
    architecture: [
      'Digital Control Bus: Arduino UNO SPI/GPIO data & latch driving cascaded SN74HC595N shift registers',
      'Switching Stage: IRLML6344 MOSFETs with gate pull-down protection preventing floating conduction at boot',
      'Mixed-Signal Analog Stage: Multi-channel DAC7578 12-bit octal DACs via I²C mux paired with LM324 op-amp stages',
      'Bias Validation Load: 20-diode test group driven with precision series current-limiting resistors',
    ],
    circuitSnippet: `// Cascaded Shift-Register Switching Logic (PIN-Diode Bias Stage)
// Arduino UNO GPIO/Clock -> 74HC595 Shift Registers -> IRLML6344 Gate -> PIN Diode Group

void RIS_LatchSwitchingPattern(const uint8_t *pattern, uint8_t numRegisters) {
    digitalWrite(LATCH_PIN, LOW);
    for (int i = numRegisters - 1; i >= 0; i--) {
        shiftOut(DATA_PIN, CLOCK_PIN, MSBFIRST, pattern[i]);
    }
    // Simultaneous latch update across all MOSFET gate drivers
    digitalWrite(LATCH_PIN, HIGH);
}`,
    measurements: [
      { label: 'Active PIN-Diode Current', value: '171.6 mA', detail: 'Measured across group of 20 PIN diodes' },
      { label: 'Analog Bias Voltage', value: 'Up to 23.7 V', detail: 'Overall team mixed-signal result' },
      { label: 'Hardware Implementation', value: '2-Layer PCBs', detail: 'Altium Designer + milled bench assembly' },
    ],
    debugging: [
      'Unintended diode conduction at MCU boot: Floating MOSFET gates powered up in an indeterminate region; resolved by integrating dedicated hardware gate pull-down resistors.',
      'Mixed-signal PCB routing & crosstalk: Tightly packed bias traces required ground return care and systematic continuity/isolation checks prior to full power-up.',
      'Channel-by-channel verification: Profiled rail voltage and forward current across the 20-diode group using bench DMMs and power supplies to confirm consistent bias delivery.',
    ],
    lessons: [
      'Translating schematic concepts into fabricated two-layer PCBs, SMD/THT soldering, and safe staged power-up protocols.',
      'Debugging MOSFET gate behavior and mixed-signal interactions between digital shift registers and analog op-amp/DAC stages.',
      'Documenting experimental results clearly in a collaborative university research lab environment.',
    ],
    limitations: [
      'Basic two-layer PCB topology constrains high-density routing when scaling further; larger arrays benefit from 4-layer stackups with dedicated power/ground planes.',
      'Future improvement: automated per-channel current sensing and closed-loop firmware fault monitoring.',
    ],
    tags: ['IIT Ropar', 'Mixed-Signal Hardware', '74HC595', 'IRLML6344', 'Altium 2-Layer PCB', 'Hardware Testing'],
    github: null,
    demo: null,
    accent: '#10b981',
    badge: 'RESEARCH INTERNSHIP · IIT ROPAR',
    footerStatus: '✓ HARDWARE VALIDATED · IIT ROPAR AMR LAB',
    featured: false,
  },
  {
    id: 'imu-indoor-navigation',
    number: '03',
    categoryTag: 'Embedded Systems & Robotics',
    domain: 'ESP32 FreeRTOS / MPU-6050 / Sensor Fusion / STM32 Telemetry',
    title: 'IMU-Based Indoor Navigation System',
    institution: 'Independent Embedded & Sensor Fusion Build',
    role: 'System Architect, Embedded Firmware & Hardware Integrator',
    status: 'ACTIVE PROTOTYPE · BENCH VALIDATING',
    summary:
      'Untethered 200 Hz inertial navigation unit on dual-core ESP32-WROOM-32D running Madgwick AHRS, hysteresis ZUPT, and 2D dead-reckoning with a 25 FPS ST7789 SPI-DMA trajectory display and a 52-byte Bluetooth SPP telemetry bridge to STM32F446RE.',
    technologies: ['ESP32-WROOM-32D', 'FreeRTOS', 'MPU-6050 (I²C)', 'Madgwick AHRS', 'ZUPT', 'ST7789 SPI DMA', 'HC-05 Bluetooth SPP', 'STM32F446RE UART4'],
    coverImage: imuNavOverview,
    gallery: [
      {
        src: imuNavOverview,
        title: 'Untethered Handheld Node (NAV-2D + UPS Power)',
        caption: 'Top-down bench prototype showing ESP32-WROOM-32D, MPU-6050 (GY-521), SW1 control button, ST7789 240×320 TFT rendering NAV-2D trajectory (Pts:264, FPS:25), and HW-465ABC 2S Li-ion 3A UPS boost board.',
      },
      {
        src: imuNavZupt,
        title: 'Live ZUPT Stationary Lock on Hardware Display',
        caption: 'ST7789 HUD showing real-time ZUPT status badge active with velocity clamped to 0.00 m/s, planar Z locked at +0.000 m, and 284 trajectory vertices plotted.',
      },
      {
        src: imuNavStm32Hc05,
        title: 'STM32F446RE + HC-05 Wireless Telemetry Bridge',
        caption: 'Nucleo-F446RE receiver wired to HC-05 Bluetooth Classic module on UART4 (PA0/PA1 @ 38,400 bps), decoding 52-byte CRC-8 binary telemetry frames to PC CSV/dashboard.',
      },
    ],
    problem:
      'Estimating displacement in GPS-denied indoor spaces via IMU double integration (p ∝ ½·b_a·t²) suffers from quadratic position drift caused by accelerometer bias, tilt/gravity leakage, and missed samples during wireless transmission.',
    approach:
      'Architected a dual-core FreeRTOS navigation unit on ESP32 (200 Hz MPU-6050 sampling, adaptive acceleration-gated Madgwick AHRS, NWU DCM gravity removal, hysteresis ZUPT, and 2D planar kinematics) paired with an STM32F446RE + HC-05 wireless diagnostic bridge for untethered walk capture.',
    contributions: [
      'Wrote the MPU-6050 I²C driver with verified register readback, bus-recovery timeouts, stillness-gated calibration, and ±500 dps gyro scaling.',
      'Implemented Core 1 (200 Hz, Pri 5) Madgwick AHRS + entry/exit hysteresis ZUPT + planar dead-reckoning communicating lock-free via portMUX snapshots and TrailSPSCQueue.',
      'Ported ping-pong SPI3 DMA (20 MHz, dual 15,360 B strip buffers) to drive the 240×320 ST7789 NAV-2D trajectory HUD at ~25 FPS on Core 0.',
      'Designed the 52-byte v2 CRC-8 binary protocol over HC-05 Bluetooth SPP and built the STM32F446RE register-level UART4 ISR + 512 B ring buffer + 20 Hz CSV analyzer.',
    ],
    architecture: [
      'Core 1 (Pri 5, 200 Hz): Contiguous 14-byte MPU-6050 burst over 100 kHz I²C0 → Madgwick quaternion fusion → NWU gravity removal → Hysteresis ZUPT → 2D trapezoidal integration',
      'Inter-Core Sync: <2 µs portMUX telemetry snapshot + lock-free epoch-tagged TrailSPSCQueue feeding the UI renderer',
      'Core 0 (Pri 2, ~25 FPS): Ping-pong SPI3_HOST DMA blitting a 224×160 8-bit indexed trajectory map + dirty-string HUD to ST7789',
      'Wireless Bridge (20 Hz): ESP32 Bluetooth SPP Master → HC-05 → STM32F446RE UART4 register ISR (38,400 bps) → 52B CRC-8 sliding parser → 115,200 bps ST-Link dashboard/CSV',
    ],
    circuitSnippet: `// Core 1 Planar Dead-Reckoning + Hysteresis ZUPT Step (200 Hz)
if (is_stationary) {
    // Zero-Velocity Update: clamp velocity & residual accel on sustained quiet window
    state_.vx = state_.vy = state_.vz = 0.0f;
    state_.ax = state_.ay = state_.az = 0.0f;
    prev_vx_ = prev_vy_ = 0.0f;
    state_.zupt_count++;
} else {
    float cur_vx = clamp(state_.vx + 0.5f * (cur_ax + prev_ax_) * dt, MAX_VEL_MPS);
    float cur_vy = clamp(state_.vy + 0.5f * (cur_ay + prev_ay_) * dt, MAX_VEL_MPS);
    float dp_x   = 0.5f * (cur_vx + prev_vx_) * dt;
    float dp_y   = 0.5f * (cur_vy + prev_vy_) * dt;
    state_.px += dp_x; state_.py += dp_y;
    state_.path_length += sqrtf(dp_x * dp_x + dp_y * dp_y);
}`,
    measurements: [
      { label: 'Wireless Telemetry Link', value: '3,936 Pkts / 0 CRC Err', detail: '204.6 KB over HC-05 with 0 UART4/version errors' },
      { label: 'Desk-Idle ZUPT Stability', value: '24/24 s (100% Lock)', detail: '0.000 m drift & 170.5°–178.8° 180° U-turn yaw' },
      { label: 'Acquisition & Display', value: '200.0 Hz / ~25 FPS', detail: '0 I²C errors in Boot 3; 20 MHz SPI3 ping-pong DMA' },
    ],
    debugging: [
      '433 MHz ASK → Bluetooth SPP pivot: Early Arduino Nano + VirtualWire 4b/6b link took 144 ms/frame (~4–5 Hz, ~95% motion loss); upgraded to ESP32 + 52-byte binary SPP.',
      'SPI-to-I²C breadboard crosstalk: Adjacent GPIO 23 (20 MHz MOSI) coupled glitches into GPIO 22 (I²C SCL), causing Z = −10 m/s² spikes; mitigated by dropping I²C to 100 kHz with burst sanity checks.',
      'U-turn yaw under-reading (−17° to −22°): Failed I²C reads were overwriting lastSampleUs before read validation and saturating ±250 dps; anchored dt strictly to valid reads and switched to ±500 dps.',
      'Standing ZUPT flicker & SPI host mismatch: Added asymmetric entry/exit ZUPT hysteresis (125 ms enter / 35 ms exit), switched ESP32 display to SPI3_HOST (VSPI) @ 20 MHz, and relocated TRIGGER_PIN to GPIO 27.',
    ],
    lessons: [
      'Quantifying real-world inertial drift and why ZUPT hysteresis + attitude stability govern dead-reckoning accuracy.',
      'Designing deterministic dual-core FreeRTOS pipelines with lock-free SPSC queues and hardware SPI DMA.',
      'Using wireless STM32 CSV instrumentation to isolate firmware vs. physical wiring faults during untethered walks.',
    ],
    limitations: [
      'Breadboard jumper crosstalk still causes intermittent I²C stalls on some power-ups; permanent fix requires a dedicated 2-layer PCB separating I²C (GPIO 21/22) from SPI (GPIO 18/23).',
      'Straight 4.0–4.2 m walk tests currently under-read (best Walk 8: 3.018 m P2D / 3.380 m path) due to initial launch pitch shift and scalar 1g-norm accel calibration lacking per-axis zero-g offset removal.',
      'Active next milestone: per-axis accelerometer zero-g calibration, magnetometer/EKF yaw heading fusion, and custom PCB fabrication.',
    ],
    tags: ['ESP32', 'FreeRTOS', 'MPU-6050', 'Madgwick AHRS', 'ZUPT', 'ST7789 DMA', 'STM32F446RE', 'HC-05'],
    github: 'https://github.com/Jayant-devs/imu-indoor-navigation',
    demo: null,
    accent: '#3b82f6',
    badge: 'ACTIVE BUILD · HARDWARE & V2 VALIDATED',
    footerStatus: 'ACTIVE PROTOTYPE · BENCH VALIDATING',
    featured: true,
  },
  {
    id: 'digital-clock-stm32',
    number: '04',
    categoryTag: 'Embedded Firmware',
    domain: 'STM32F446RE / RTC / FSM / HD44780 LCD',
    title: 'Multi-Purpose Digital Clock using STM32',
    institution: 'Independent Embedded Systems Project',
    role: 'Embedded Firmware Developer',
    status: 'COMPLETED',
    summary:
      'Multi-mode embedded clock and stopwatch on STM32F446RE built around the hardware RTC peripheral clocked by an external 32.768 kHz LSE quartz crystal, 4-bit HD44780 LCD driver, and a non-blocking finite state machine.',
    technologies: ['STM32F446RE', 'ARM Cortex-M4', 'Internal RTC', '32.768 kHz LSE', 'HD44780 16×2 LCD', 'Finite State Machine', 'Embedded C'],
    coverImage: clockLcd,
    gallery: [
      {
        src: clockLcd,
        title: 'Live Clock & Menu Interface on 16×2 LCD',
        caption: 'Powered STM32F446RE Nucleo driving the HD44780 16×2 LCD in 4-bit mode, displaying live HH:MM:SS RTC time and MODE>SW>SET navigation prompt.',
      },
      {
        src: clockHardwareSetup,
        title: 'Nucleo-F446RE, Buttons & Contrast Potentiometer Setup',
        caption: 'Complete breadboard assembly showing STM32F446RE, three tactile mode/start/reset push buttons, contrast potentiometer, and 4-bit LCD wiring.',
      },
      {
        src: clockSchematic,
        title: 'Circuit Wiring & Pin-Mapping Schematic',
        caption: 'System schematic illustrating 4-bit LCD data/control lines, active-LOW button inputs, contrast potentiometer, and power rail connections.',
      },
    ],
    problem:
      'Delivering responsive multi-modal navigation (Live Clock, Millisecond Stopwatch, and Time-Setting) on a character LCD without blocking MCU execution or introducing timekeeping jitter.',
    approach:
      'Configured the STM32F446RE internal RTC with a 32.768 kHz Low-Speed External (LSE) oscillator and built a non-blocking FSM managing 4-bit LCD nibbles, cursor states, and debounced tactile push buttons.',
    contributions: [
      'Configured RCC/LSE clock domain and STM32 internal RTC registers for accurate 24-hour timekeeping with backup domain support.',
      'Wrote a custom 4-bit GPIO driver (PA10 RS, PB3 EN, PB5/PB4/PB10/PA8 D4–D7) for the HD44780 16×2 LCD with startup animation.',
      'Implemented a hierarchical Finite State Machine (Clock, Stopwatch, Settings) and HAL_GetTick()-based button debouncing with long-press support.',
    ],
    architecture: [
      'Timebase Engine: Internal hardware RTC driven by 32.768 kHz LSE quartz crystal',
      'Display Interface: HD44780 16×2 character LCD interfaced via 4-bit parallel GPIO mode (PA10, PB3, PB5, PB4, PB10, PA8)',
      'Input Subsystem: Active-LOW push buttons (PB9 Mode, PB8 Start/Stop, PC0 Reset) with software debouncing',
      'UI State Machine: [1] Live HH:MM:SS Clock, [2] Millisecond Stopwatch, [3] Field-by-Field Time Set',
    ],
    circuitSnippet: `// RTC Shadow Register Safe Read Sequence (STM32 HAL)
void RTC_GetTime_Formatted(char *timeStr) {
    RTC_TimeTypeDef sTime = {0};
    RTC_DateTypeDef sDate = {0};

    // Reading Date immediately after Time unlocks RTC shadow registers
    HAL_RTC_GetTime(&hrtc, &sTime, RTC_FORMAT_BIN);
    HAL_RTC_GetDate(&hrtc, &sDate, RTC_FORMAT_BIN);

    snprintf(timeStr, 17, "%02d:%02d:%02d", sTime.Hours, sTime.Minutes, sTime.Seconds);
}`,
    measurements: [
      { label: 'Timebase Oscillator', value: '32.768 kHz LSE', detail: 'Dedicated low-drift external quartz crystal' },
      { label: 'Stopwatch Resolution', value: 'Millisecond', detail: 'SysTick-synchronized elapsed counter' },
      { label: 'Operating Modes', value: '3 FSM States', detail: 'Live Clock, Stopwatch, Time-Setting' },
    ],
    debugging: [
      'RTC shadow register lock: Calling HAL_RTC_GetTime() without HAL_RTC_GetDate() froze displayed seconds; fixed per STM32F446 reference manual unlock sequence.',
      'Contact bounce artifacts: Mechanical button chatter triggered multi-step mode jumps; resolved via HAL_GetTick() state-verified debounce filtering.',
      'HD44780 nibble timing: Satisfied datasheet setup/hold and execution windows for reliable 4-bit initialization.',
    ],
    lessons: [
      'Working directly with STM32 RTC prescalers, shadow registers, and backup domains.',
      'Structuring clean, scalable finite state machines for responsive embedded user interfaces.',
    ],
    limitations: [
      'Uses software-timed microsecond delays for 4-bit LCD strobes; future improvements include alarm/buzzer alerts, LDR auto-brightness, and low-power sleep modes.',
    ],
    tags: ['STM32', 'RTC', 'HD44780 LCD', 'FSM', 'Debounce', 'Embedded C'],
    github: 'https://github.com/Jayant-devs/multi-purpose-digital-clock-stm32',
    demo: null,
    accent: '#f59e0b',
    badge: 'COMPLETED FIRMWARE · RTC & FSM',
    footerStatus: '✓ COMPLETED HARDWARE & FIRMWARE',
    featured: true,
  },
  {
    id: 'hc-sr04-driver',
    number: '05',
    categoryTag: 'Embedded Firmware',
    domain: 'STM32F446RE @ 180 MHz / TIM2 / Datasheet Driver',
    title: 'HC-SR04 Ultrasonic Sensor Driver',
    institution: 'Independent Embedded Driver Project',
    role: 'Firmware Developer',
    status: 'VERSION 1 COMPLETED',
    summary:
      'Reusable datasheet-driven ultrasonic distance driver for STM32F446RE running at 180 MHz, using TIM2 configured with a 1 MHz microsecond timebase, timeout safeguards, modular .c/.h structure, and UART debugging.',
    technologies: ['STM32F446RE (180 MHz)', 'TIM2 (1 MHz)', 'Microsecond Timing', 'Modular .c/.h', 'UART Debugging', 'Embedded C'],
    problem:
      'Measuring ultrasonic echo pulse widths accurately without inaccurate software delay loops or hanging the microcontroller when targets are out of range.',
    approach:
      'Configured STM32F446RE at 180 MHz with TIM2 prescaled to a 1 MHz (1 µs) counter timebase. Generated compliant 10 µs trigger pulses, measured echo high duration with bounded timeouts, and structured reusable .c/.h driver APIs verified over UART.',
    contributions: [
      'Configured RCC clock tree to 180 MHz and prescaled TIM2 for exact 1 µs tick resolution from APB1.',
      'Architected a reusable, modular .c/.h driver with timeout guards against open-air echo stalls.',
      'Validated pulse timing and distance calibration interactively via USART2 serial telemetry.',
    ],
    architecture: [
      'System Clock & Timebase: STM32F446RE @ 180 MHz; TIM2 prescaled to 1 MHz (1 µs per count)',
      'Trigger Stage: 10 µs active-high GPIO activation pulse',
      'Echo Capture: Microsecond elapsed count with bounded timeout escape counters',
      'Diagnostics: Formatted distance telemetry streamed over UART for bench verification',
    ],
    circuitSnippet: `// HC-SR04 Microsecond Driver (TIM2 @ 1 MHz)
float HCSR04_ReadDistance_CM(void) {
    HAL_GPIO_WritePin(TRIG_PORT, TRIG_PIN, GPIO_PIN_SET);
    TIM2_DelayUs(10);
    HAL_GPIO_WritePin(TRIG_PORT, TRIG_PIN, GPIO_PIN_RESET);

    uint32_t waitStart = __HAL_TIM_GET_COUNTER(&htim2);
    while (!HAL_GPIO_ReadPin(ECHO_PORT, ECHO_PIN)) {
        if ((__HAL_TIM_GET_COUNTER(&htim2) - waitStart) > 50000U) return -1.0f;
    }

    uint32_t echoStart = __HAL_TIM_GET_COUNTER(&htim2);
    while (HAL_GPIO_ReadPin(ECHO_PORT, ECHO_PIN)) {
        if ((__HAL_TIM_GET_COUNTER(&htim2) - echoStart) > 25000U) break;
    }
    uint32_t pulse_us = __HAL_TIM_GET_COUNTER(&htim2) - echoStart;
    return (pulse_us * 0.0343f) * 0.5f;
}`,
    measurements: [
      { label: 'Core Clock / Timer', value: '180 MHz / 1 µs', detail: 'TIM2 configured at 1 MHz tick rate' },
      { label: 'Trigger Specification', value: '10 µs Pulse', detail: 'Datasheet-compliant ultrasonic burst' },
      { label: 'Driver Packaging', value: 'Modular .c / .h', detail: 'Timeout-protected Version 1 API' },
    ],
    debugging: [
      'Missing echo lockup: Sound directed into open space left the echo line low indefinitely; resolved with strict microsecond counter timeouts.',
      'APB1 timer clock doubling rule: Verified STM32F446RE timer clock multiplier (2× APB1 when APB1 prescaler != 1) so TIM2 ran accurately at 1 MHz.',
    ],
    lessons: [
      'Deriving exact timer prescalers from the STM32F446RE clock tree rather than relying on trial-and-error.',
      'Defensive embedded driver design with timeout bounds and clean public headers.',
    ],
    limitations: [
      'Version 1 polls the echo GPIO level while measuring pulse duration; CPU sits busy for up to ~25 ms per reading.',
      'Planned v2 upgrade: hardware TIM2 Input Capture + interrupt-driven non-blocking echo measurement.',
    ],
    tags: ['STM32', 'TIM2', '180 MHz', 'HC-SR04', 'Datasheet Driver', 'Embedded C'],
    github: 'https://github.com/Jayant-devs/stm32-hcsr04-driver',
    demo: null,
    accent: '#8b5cf6',
    badge: 'VERSION 1 COMPLETED · DRIVER DESIGN',
    footerStatus: '✓ VERSION 1 COMPLETED · DATASHEET DRIVER',
    featured: false,
  },
  {
    id: 'stm32-hal-scratch',
    number: '06',
    categoryTag: 'Fundamentals',
    domain: 'STM32 HAL / Manual Build / Clocks & Interrupts',
    title: 'STM32 HAL From Scratch',
    institution: 'First-Principles Embedded Documentation',
    role: 'Embedded Systems Learner & Author',
    status: 'ONGOING REFERENCE REPO',
    summary:
      'Hands-on learning repository focused on building STM32 HAL projects manually from first principles without relying blindly on CubeMX-generated boilerplate—covering startup, MSP init, SysTick, alternate functions, UART, and clock trees.',
    technologies: ['STM32F446RE', 'STM32 HAL', 'Manual Project Structure', 'SysTick & NVIC', 'GPIO Alternate Functions', 'RCC Clocks', 'UART'],
    problem:
      'Auto-generated IDE templates hide how startup code, MSP callbacks, peripheral clocks, SysTick interrupts, and GPIO alternate-function multiplexers actually initialize the microcontroller.',
    approach:
      'Constructed minimal STM32 firmware structures manually from datasheet and HAL source code—writing explicit HAL_Init(), HAL_MspInit(), clock tree configuration, interrupt handlers, and UART drivers step by step.',
    contributions: [
      'Documented manual STM32 firmware directory layout, startup vector flow, and HAL/MSP initialization split.',
      'Implemented explicit peripheral clock gating, GPIO Alternate Function (AF) setup, SysTick timebase, and NVIC priorities.',
      'Built clean, readable UART and interrupt examples serving as personal and community reference notes.',
    ],
    architecture: [
      'Boot & Runtime: Vector table → Reset_Handler → SystemInit → main() → HAL_Init() / HAL_MspInit()',
      'Clocking: Explicit RCC oscillator, PLL multiplier/divider, and AHB/APB bus clock enabling',
      'Interrupts: SysTick_Handler (HAL_IncTick) and peripheral IRQ routing via NVIC',
      'Peripherals: Manual GPIO Mode/Pull/AF configuration and UART initialization without opaque wrappers',
    ],
    circuitSnippet: `// Manual HAL + MSP Initialization Split (No CubeMX Boilerplate)
void HAL_UART_MspInit(UART_HandleTypeDef *huart) {
    if (huart->Instance == USART2) {
        __HAL_RCC_USART2_CLK_ENABLE();
        __HAL_RCC_GPIOA_CLK_ENABLE();

        GPIO_InitTypeDef gpio = {0};
        gpio.Pin       = GPIO_PIN_2 | GPIO_PIN_3;
        gpio.Mode      = GPIO_MODE_AF_PP;
        gpio.Alternate = GPIO_AF7_USART2;
        HAL_GPIO_Init(GPIOA, &gpio);
    }
}`,
    measurements: [
      { label: 'Core Coverage', value: '7+ Subsystems', detail: 'HAL, MSP, SysTick, IRQ, GPIO AF, UART, RCC' },
      { label: 'Design Approach', value: 'Zero Auto-Gen', detail: 'Manual bottom-up initialization' },
      { label: 'Purpose', value: 'First Principles', detail: 'Reference notes & clean starter code' },
    ],
    debugging: [
      'Silent peripheral failures before clock enable: Writing peripheral registers prior to __HAL_RCC_*_CLK_ENABLE() has no effect; reinforced strict clock-first sequencing.',
      'Missing SysTick increment in custom builds: HAL_Delay() hangs indefinitely unless SysTick_Handler invokes HAL_IncTick().',
    ],
    lessons: [
      'Full mental model of how STM32CubeHAL separates generic driver state from MCU-specific MSP hardware hooks.',
      'Faster root-cause debugging across all subsequent STM32 driver and telemetry builds.',
    ],
    limitations: [
      'Living educational repository; continuously expanded as deeper ARM Cortex-M and LL/register-level modules are explored.',
    ],
    tags: ['STM32', 'HAL Internals', 'SysTick', 'RCC Clocks', 'UART', 'First Principles'],
    github: 'https://github.com/Jayant-devs/stm_learning_notes',
    demo: null,
    accent: '#14b8a6',
    badge: 'FIRST PRINCIPLES · STM32 INTERNALS',
    footerStatus: '✓ ACTIVE REFERENCE REPOSITORY',
    featured: false,
  },
];

export const additionalProjects = [
  {
    id: 'lora-network',
    title: 'LoRa Network',
    category: 'Wireless Embedded',
    description: 'Wireless embedded networking exploration focusing on long-range sub-GHz packet exchange and embedded node communication.',
    tags: ['LoRa', 'Wireless Nodes', 'Embedded C'],
    github: 'https://github.com/Jayant-devs/LoRa-network',
    accent: '#3b82f6',
  },
  {
    id: 'microstrip-bandstop-filter',
    title: 'Microstrip Band-Stop Filter',
    category: 'Workshop · Previous RF Exposure',
    description: 'Hands-on workshop project involving HFSS electromagnetic simulation, PCB fabrication, and NanoVNA measurements—achieving ~−66 dB rejection at 1 GHz.',
    tags: ['HFSS', 'PCB Fabrication', 'NanoVNA', '~−66 dB @ 1 GHz'],
    github: null,
    accent: '#06b6d4',
  },
  {
    id: 'encoder-motor-control',
    title: 'Encoder-Based Motor Control',
    category: 'Academic Control Systems',
    description: 'Academic project involving rotary encoder interfacing, motor speed measurement, closed-loop feedback control, and MATLAB/Simulink modeling.',
    tags: ['Encoders', 'Feedback Control', 'MATLAB / Simulink'],
    github: null,
    accent: '#10b981',
  },
  {
    id: '8051-digital-dice',
    title: '8051 Digital Dice',
    category: 'Microcontroller Fundamentals',
    description: '8051 microcontroller-based seven-segment display application implementing button-triggered digital dice logic in low-level firmware.',
    tags: ['8051', '7-Segment Display', 'GPIO / Assembly'],
    github: null,
    accent: '#f59e0b',
  },
];

export const experimentalConcepts = [
  {
    id: 'forge-ai',
    title: 'Forge — Personal AI Engineering Assistant',
    category: 'Software / AI Engineering Tooling',
    status: 'UNDER DEVELOPMENT',
    description:
      'A personal AI-powered engineering assistant built with Python and Flask, exploring local, cloud, and hybrid model architectures—maintained as a secondary exploration alongside embedded firmware.',
    tags: ['Python', 'Flask', 'Hybrid AI Models'],
    accent: '#8b5cf6',
  },
  {
    id: 'deskmate-focus',
    title: 'DeskMate Focus',
    category: 'Intelligent Embedded Devices / Edge AI',
    status: 'CONCEPT STAGE',
    description:
      'Proposed multimodal intelligent desktop companion combining embedded hardware, IoT connectivity, and lightweight Edge AI sensing.',
    tags: ['Edge AI', 'IoT Hardware', 'Concept Architecture'],
    accent: '#06b6d4',
  },
];
