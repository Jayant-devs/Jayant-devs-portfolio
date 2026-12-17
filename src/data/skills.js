export const coreCapabilities = [
  {
    id: 'microcontrollers',
    title: 'Microcontrollers',
    description: 'Primary bare-metal and HAL target silicon used for peripheral driver and firmware engineering.',
    skills: ['STM32F446RE', 'ARM Cortex-M4'],
    accent: '#10b981',
  },
  {
    id: 'programming',
    title: 'Programming Languages',
    description: 'Core languages for deterministic firmware, driver abstractions, and host tooling.',
    skills: ['C', 'Embedded C', 'Python'],
    accent: '#06b6d4',
  },
  {
    id: 'firmware-dev',
    title: 'Firmware Development',
    description: 'Register and HAL-based peripheral configuration and modular driver architecture.',
    skills: ['Peripheral Configuration', 'Custom Sensor Drivers', 'HAL-Based Development', 'Modular .c / .h APIs'],
    accent: '#3b82f6',
  },
  {
    id: 'protocols',
    title: 'Communication Protocols',
    description: 'Synchronous and asynchronous wired buses used across sensors, displays, and debug links.',
    skills: ['UART / USART', 'SPI (DMA Accelerated)', 'I²C'],
    accent: '#10b981',
  },
  {
    id: 'peripherals',
    title: 'MCU Peripherals',
    description: 'Hardware-timed and memory-accelerated microcontroller blocks configured from datasheets.',
    skills: ['GPIO', 'Hardware Timers', 'Interrupts (NVIC)', 'DMA', 'Internal RTC', 'ADC', 'PWM'],
    accent: '#06b6d4',
  },
  {
    id: 'firmware-concepts',
    title: 'Firmware Concepts & Debugging',
    description: 'Deterministic execution structures and systematic datasheet-driven troubleshooting.',
    skills: ['Finite State Machines', 'Interrupt-Driven & Polling I/O', 'Peripheral Timing', 'UART Debugging', 'Hardware Troubleshooting', 'Datasheet-Based Design'],
    accent: '#f59e0b',
  },
  {
    id: 'dev-tools',
    title: 'Development Tools',
    description: 'Primary toolchains and version control workflows for STM32 and embedded C builds.',
    skills: ['STM32CubeIDE', 'STM32CubeMX', 'Keil µVision', 'Git & GitHub'],
    accent: '#3b82f6',
  },
];

export const complementaryExperience = [
  {
    id: 'hardware-pcb',
    title: 'Hardware & Basic PCB Design',
    description: 'Schematic capture, basic two-layer board layout, and mixed-signal switching circuits.',
    skills: ['Circuit Design', 'Basic 2-Layer PCB (Altium Designer)', 'MOSFET Switching', 'Op-Amps (LM324)', 'Shift Registers (74HC595)', 'Analog & Digital Circuitry'],
    accent: '#f59e0b',
  },
  {
    id: 'prototyping-lab',
    title: 'Prototyping & Lab Instrumentation',
    description: 'Hands-on assembly, soldering, and signal verification at the electronics bench.',
    skills: ['PCB Assembly & Soldering', 'Experimental Validation', 'Oscilloscope', 'Logic Analyzer', 'Digital Multimeter', 'Function Generator'],
    accent: '#10b981',
  },
  {
    id: 'platforms-iot',
    title: 'Other Platforms & Connected IoT',
    description: 'Multi-MCU prototyping and wireless telemetry nodes across Wi-Fi, Bluetooth, and sub-GHz.',
    skills: ['ESP32', 'ESP8266', 'Arduino', '8051', 'MQTT', 'HTTP', 'Wi-Fi', 'Bluetooth SPP (HC-05)', 'LoRa Basics'],
    accent: '#06b6d4',
  },
  {
    id: 'sim-control-extra',
    title: 'Control Systems, Simulation & Additional Code',
    description: 'Feedback control modeling and broader programming exposure.',
    skills: ['MATLAB', 'Simulink', 'Motor Speed & Encoder Interfacing', 'Feedback Control', 'C++', 'ARM & 8051 Assembly Exposure'],
    accent: '#8b5cf6',
  },
];

export const currentlyExploring = [
  {
    topic: 'FreeRTOS & Real-Time Firmware Architecture',
    focus: 'Multi-task scheduling, task priorities, lock-free SPSC queues, and deterministic critical sections.',
    tag: 'REAL-TIME OS',
  },
  {
    topic: 'Embedded Linux',
    focus: 'Building familiarity with Linux user/kernel interfaces, cross-compilation, and embedded device bring-up.',
    tag: 'EMBEDDED SYSTEMS',
  },
  {
    topic: 'ARM Cortex-M Architecture in Depth',
    focus: 'Interrupt latency, memory maps, bus matrices, DMA arbitration, and low-layer register control.',
    tag: 'SILICON ARCHITECTURE',
  },
  {
    topic: 'Sensor Fusion & Inertial Navigation',
    focus: 'Quaternion orientation estimation (Madgwick AHRS), gravity compensation, and bias calibration.',
    tag: 'INTELLIGENT SENSING',
  },
  {
    topic: 'IMU-Based Motion Estimation',
    focus: 'Zero-velocity updates (ZUPT), dead-reckoning drift suppression, and bench-validated trajectory tracking.',
    tag: 'NAVIGATION / ROBOTICS',
  },
  {
    topic: 'Edge AI & TinyML',
    focus: 'Running lightweight inference models close to physical sensors on resource-constrained MCUs.',
    tag: 'EDGE INTELLIGENCE',
  },
  {
    topic: 'Advanced Embedded Driver Architecture',
    focus: 'Non-blocking ping-pong DMA pipelines, verified register readbacks, and hardware abstraction layering.',
    tag: 'FIRMWARE DESIGN',
  },
  {
    topic: 'Firmware Testing & Optimization',
    focus: 'Host-side protocol/parser testing, stack/memory profiling, and latency benchmarking.',
    tag: 'RELIABILITY',
  },
  {
    topic: 'Robotics & Intelligent Embedded Devices',
    focus: 'Closed-loop sensing, actuation feedback, and autonomous hardware-software integration.',
    tag: 'ROBOTICS',
  },
];
