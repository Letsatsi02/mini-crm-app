import React, { useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { useSelector, useDispatch } from 'react-redux';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import MainTabNavigator from './MainTabNavigator';
import { getToken, getUser } from '../utils/storage';
import { setCredentials } from '../features/auth/authSlice';
import { ThemeProvider } from '../contexts/ThemeContext';

const Stack = createStackNavigator();

export default function AppNavigator() {
  const auth = useSelector(s => s.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    (async () => {
      const token = await getToken();
      const user = await getUser();
      if (token) dispatch(setCredentials({ token, user }));
    })();
  }, []);

  return (
    <ThemeProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {auth.token ? (
            <Stack.Screen name="Main" component={MainTabNavigator} />
          ) : (
            <>
              <Stack.Screen name="Login" component={LoginScreen} />
              <Stack.Screen name="Register" component={RegisterScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </ThemeProvider>
  );
}
