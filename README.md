# Mini CRM (Expo React Native)

This repository contains a minimal CRM mobile app skeleton built with React Native (Expo), Redux Toolkit and a JSON Server mock backend.

## Setup
1. Install dependencies
   ```bash
   npm install
   ```
2. Start the mock API
   ```bash
   npm run server
   ```
3. Start the app
   ```bash
   npm start
   ```

Open the Expo app on your phone or emulator.

## Notes
- Auth is mocked by querying /users in db.json — in production swap this for a proper auth endpoint.
- Token persistence uses AsyncStorage.
- Charts use react-native-chart-kit (requires react-native-svg).

## Bonus
- Form validation uses Formik + Yup
- Example unit test with @testing-library/react-native
