<div align="center">

# SpotCheck Gym

**Real-time gym equipment availability tracker with personal progress monitoring.**

![React Native](https://img.shields.io/badge/React%20Native-333?style=flat-square) ![Firebase](https://img.shields.io/badge/Firebase-333?style=flat-square) ![Google Maps API](https://img.shields.io/badge/Google%20Maps%20API-333?style=flat-square) ![Bluetooth Beacons](https://img.shields.io/badge/Bluetooth%20Beacons-333?style=flat-square)
![AI Powered](https://img.shields.io/badge/AI-Powered-blueviolet?style=flat-square)
![Type](https://img.shields.io/badge/Type-Mobile%20App-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-11%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

Gym members waste 20-30 minutes per session waiting for specific machines or arrive to find equipment broken/occupied, disrupting workout flow.

## Who Is This For?

Gym members at mid-to-large fitness centers


## Inspiration

Built based on trending product categories and market analysis of high-demand utility tools.


## Features

- **Submit live equipment status reports with wait time estimates (forms)**
- **Filter interactive floor maps by muscle group, equipment type, and real-time availability**
- **Track personal record progress with progressive overload calculations**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React Native | Core dependency |
| Firebase | Core dependency |
| Google Maps API | Core dependency |
| Bluetooth Beacons | Core dependency |
| Kimi K2.5 (NVIDIA) | AI/LLM integration |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- [Expo CLI](https://docs.expo.dev/get-started/installation/) (`npm install -g expo-cli`)
- Expo Go app on your phone ([iOS](https://apps.apple.com/app/expo-go/id982107779) / [Android](https://play.google.com/store/apps/details?id=host.exp.exponent))

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-spotcheck-gym.git
cd mvp-spotcheck-gym
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npx expo start
```

4. Scan the QR code with Expo Go (Android) or Camera app (iOS)

## Usage Guide

### Core Workflows

**1. Submit live equipment status reports with wait time estimates (forms)**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Filter interactive floor maps by muscle group, equipment type, and real-time availability**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Track personal record progress with progressive overload calculations**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

### AI Features

This app uses **Kimi K2.5** via NVIDIA API for intelligent processing.

To use AI features, add your NVIDIA API key:
```bash
# Create .env.local file
echo "NVIDIA_API_KEY=nvapi-your-key" > .env.local
```

Get a free API key at [build.nvidia.com](https://build.nvidia.com)


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ⚠️ Needs attention |
| Has demo data | ✅ Pass |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ⚠️ Needs attention |
| Has tab navigation | ⚠️ Needs attention |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 11/14**

## Project Structure

```
├── App.tsx                # Entry point
├── app.json              # Expo configuration
├── package.json          # Dependencies
├── assets/               # Images & fonts
└── src/
    ├── components/       # Reusable UI components
    ├── screens/          # App screens
    └── utils/            # Helper functions
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
