# ✈️ PocketTrip

**Your travel companion, all in one place.**

PocketTrip is a mobile travel application built with React Native and Expo. It aims to make travel planning easier by bringing essential trip-planning tools and travel information together in one application.

## 🚀 Features

- 📍 Travel planning and destination organization
- 🧳 Manage your trips in one place
- 📅 Organize travel dates and schedules
- 📱 Mobile-friendly user interface
- ☁️ Expo Application Services (EAS) build support

*Note: Update this list as each feature is implemented in the application.*

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React Native | Mobile application development |
| Expo | Development and app tooling |
| TypeScript | Type-safe JavaScript |
| Expo Router | Application navigation (if configured) |
| Node.js | JavaScript runtime |
| EAS | Cloud builds and deployment |

## 📂 Project Structure

```text
PocketTrip/
├── app/                 # Application screens and routes
├── assets/              # Images, icons and other assets
├── components/          # Reusable UI components
├── constants/           # App constants and configuration
├── lib/                 # Utility functions and libraries
├── store/               # Application state management
├── types/               # TypeScript definitions
├── app.json             # Expo configuration
├── eas.json             # EAS build configuration
├── package.json         # Project dependencies
└── tsconfig.json        # TypeScript configuration
```

## ⚙️ Getting Started

### Prerequisites

- Node.js
- npm
- Git
- VS Code
- Expo Go (optional, for compatible development workflows)

### 1. Clone the repository

```bash
git clone https://github.com/Ameenkhalander/PocketTrip.git
```

### 2. Navigate to the project

```bash
cd PocketTrip
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npx expo start
```

Follow the terminal instructions to open the application on a simulator or compatible mobile device.

## ☁️ EAS Build

PocketTrip is intended to use Expo Application Services for cloud builds.

Install EAS CLI:

```bash
npm install -g eas-cli
```

Log in to Expo:

```bash
eas login
```

Configure EAS:

```bash
eas build:configure
```

Build for Android:

```bash
eas build --platform android
```

## 🗺️ Roadmap

- [ ] Complete the core mobile UI
- [ ] Implement trip management
- [ ] Add destination discovery
- [ ] Integrate travel-related APIs
- [ ] Improve application performance
- [ ] Test on Android devices
- [ ] Generate production builds using EAS

## 👨‍💻 Developer

**Mohammed Ameen Khalandar**

- GitHub: [@Ameenkhalander](https://github.com/Ameenkhalander)
- Project: [PocketTrip](https://github.com/Ameenkhalander/PocketTrip)

## 📄 License

This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

---

⭐ If you find this project interesting, consider giving the repository a star!
