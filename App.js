//console.log("APP.JS IS LOADING");
import React, { useEffect, useRef } from 'react';
import { Animated } from 'react-native';
import { View, ActivityIndicator, Pressable} from 'react-native';
import { AuthProvider, useAuth } from './context/AuthProvider';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer, DefaultTheme, DarkTheme} from '@react-navigation/native';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import { Ionicons } from '@expo/vector-icons';
import { logout } from './services/authService';
import EditScreen from './screens/EditScreen';
import AdDetailsScreen from './screens/AdDetailsScreen';
import { ThemeProvider, useTheme } from './context/ThemeContext';

const Stack = createNativeStackNavigator();

function HeaderActions({ showLogout = false }) {
    const { isDark, colors, toggleTheme } = useTheme();

    const rotation = useRef(new Animated.Value(isDark ? 1 : 0)).current;

    useEffect(() => {
        Animated.timing(rotation, {
            toValue: isDark ? 1 : 0,
            duration: 350,
            useNativeDriver: true,
        }).start();
    }, [isDark]);

    const rotate = rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ['0deg', '180deg'],
    });

    return (
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18 }}>
            <Pressable onPress={toggleTheme}>
                <Animated.View style={{ transform: [{ rotate }] }}>
                    <Ionicons
                        name={isDark ? 'moon' : 'sunny'}
                        size={23}
                        color={colors.text}
                    />
                </Animated.View>
            </Pressable>

            {showLogout && (
                <Pressable onPress={logout}>
                    <Ionicons
                        name="log-out-outline"
                        size={24}
                        color={colors.text}
                    />
                </Pressable>
            )}
        </View>
    );
}

function AppNavigation() {
  const {user, loading} = useAuth();
  const { isDark, colors } = useTheme();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: colors.background }}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    )
  }

  const navigationTheme = {
        ...(isDark ? DarkTheme : DefaultTheme),
        colors: {
            ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
            background: colors.background,
            card: colors.card,
            text: colors.text,
            border: colors.border,
            primary: colors.primary,
        },
    };

  return (
    <NavigationContainer theme={navigationTheme}>
    <Stack.Navigator
      screenOptions={{
                    headerStyle: { backgroundColor: colors.card },
                    headerTintColor: colors.text,
                    headerTitleStyle: { color: colors.text },
                    contentStyle: { backgroundColor: colors.background },
                    headerRight: () => <HeaderActions />,
                }}
    >
        {!user ? (
          <>
        <Stack.Screen 
        name="Login"
        component={LoginScreen}
        options={{title: 'Log into your account'}}
        />
        <Stack.Screen 
          name="Register"
          component={RegisterScreen}
          options={{title: 'Register a new account'}}
        />
            <Stack.Screen
              name="GuestHome"
              component={HomeScreen}
              options={{ title: 'Browse marketplace', headerRight: () => <HeaderActions /> }}
            />
            <Stack.Screen
              name="AdDetailsScreen"
              component={AdDetailsScreen}
              options={{ title: 'Product Details' }}
            />       
        </>
      ) : (
        <>
        <Stack.Screen 
          name="HomePage"
          component={HomeScreen}
          options={{
            title: 'Home Page',
            headerRight: () => <HeaderActions showLogout />
          }}
        />
        <Stack.Screen 
          name="EditScreen"
          component={EditScreen}
          options={{title: 'Ad editing page'}}
        />
        <Stack.Screen 
          name="AdDetailsScreen"
          component={AdDetailsScreen}
          options={{title: 'Product Details'}}
        />
        </>
      )}
    </Stack.Navigator>
  </NavigationContainer>
  );
}

export default function App() {

  return (
    <AuthProvider>
      <ThemeProvider>
        <AppNavigation />
      </ThemeProvider>
  </AuthProvider>
  );
}