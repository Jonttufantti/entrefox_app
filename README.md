# EntreFox App

Cross-platform mobile application for EntreFox, built with **React Native**.

---

## Overview

EntreFox is a mobile application designed to support entrepreneurship. Originally a legacy project, I was responsible for restoring its functionality and implementing a language switch feature (Finnish and English) to improve accessibility.

---

## Getting Started

Follow these steps to set up the project locally.

### 1) Clone the repository

bash
git clone https://github.com/Jonttufantti/Portfolio
cd entrefox_app

### 2) Install all the packages

- Type in the terminal, such as cmd or PowerShell: npm i or npm install

### 3) Android Studio Setup (for Android development)

- Download Android Studio: https://developer.android.com/studio
- In SDK Manager, install at least Android 11.0 platform and Google Play services.
- In AVD Manager, create a virtual device (use one with Google Play if needed).
- Start the emulator to the home screen.

### 4) Expo

- Install Expo CLI if not already installed:
npx expo -h
- Press y to install

### 5) Start the app locally

- npm start
- Press a in the terminal to launch on the Android emulator, or scan the QR code with Expo Go on your phone.


## Developing

- You may want to prefill questionnaires in test.json.
- To load test.json into forms, uncomment lines 49–51 in contexts/FormContext.js.

## Running the App with Docker

Run the app without installing Node.js, npm, or Expo locally.

### Steps

1. Clone the repository:
git clone https://github.com/Jonttufantti/Portfolio
cd entrefox_app

2. Build and start the container:
docker-compose up --build

3. Open Expo DevTools in your browser: http://localhost:19002

4. Start the app:

Press a in the terminal to launch on the Android emulator (make sure your emulator is running in Android Studio).

Or open the QR code with Expo Go on your phone if you prefer.

5. Hot reload works automatically because the project folder is mounted inside the container.


## Common issues

- Emulator may freeze or crash — press the reset button in the top bar or open the Expo app in the emulator.

### NOTE

- If using real hardware, start locally with:
npx expo start --localhost --android
