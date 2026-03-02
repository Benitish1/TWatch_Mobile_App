# TWatch - Your Shield in Every Situation 🛡️

TWatch is a community-driven safety and emergency response mobile application built with React Native and Expo. It empowers users to stay safe by providing real-time alerts, easy incident reporting, and quick access to emergency services.

## 🚨 Key Features

- **One-Tap Emergency SOS**: Instant alerts to emergency services and pre-configured emergency contacts.
- **Incident Reporting**: Effortlessly report safety incidents with descriptions, categories, and precise locations.
- **Nearby Alerts**: Stay informed with real-time notifications about safety concerns and incidents in your immediate area.
- **Safety Tips**: Access a curated library of expert safety advice, guides, and best practices for various situations.
- **Personal Safety Profile**: Manage your emergency contacts, view your report history, and customize your safety settings.
- **Interactive Map**: Visualize nearby alerts and incidents on a dynamic map for better situational awareness.

## 🛠️ Tech Stack

- **Framework**: [React Native](https://reactnative.dev/) with [Expo](https://expo.dev/)
- **Navigation**: [React Navigation](https://reactnavigation.org/) (Stack & Bottom Tabs)
- **UI Components**: Custom components with `expo-linear-gradient` and `react-native-reanimated` for smooth animations.
- **Styling**: Standard React Native StyleSheet with a centralized theme.
- **State Management**: React Context API.

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v16 or newer recommended)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Expo Go](https://expo.dev/client) app installed on your physical device (iOS/Android) or an emulator.

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd TWatch-Mobile
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the App

Start the Expo development server:

```bash
npm start
```

- **Android**: Press `a` in the terminal or use an Android emulator.
- **iOS**: Press `i` in the terminal or use an iOS simulator.
- **Web**: Press `w` to run in the browser.
- **Physical Device**: Scan the QR code displayed in the terminal using the Expo Go app.

## 📁 Project Structure

```text
src/
├── components/     # Reusable UI components (Buttons, Inputs, Cards)
├── constants/      # App constants like theme, colors, and layout
├── navigation/     # Navigation configuration (Auth & Main stacks)
└── screens/        # Main application screens
    ├── auth/       # Authentication flow (Login, SignUp, OTPScreen)
    └── main/       # Main app features (Welcome, Emergency, Report, Profile)
```
