//console.log("APP.JS IS LOADING");
import { View, ActivityIndicator, Pressable} from 'react-native';
import { auth, firestore } from './config/firebaseConfig';
import { AuthProvider, useAuth } from './context/AuthProvider';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';
import HomeScreen from './screens/HomeScreen';
import { Ionicons } from '@expo/vector-icons';
import { logout } from './services/authService';
import EditScreen from './screens/EditScreen';
import AdDetailsScreen from './screens/AdDetailsScreen';

const Stack = createNativeStackNavigator();

function AppNavigation() {
  const {user, loading} = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#007bff" />
      </View>
    )
  }

  return (
    <NavigationContainer>
    <Stack.Navigator>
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
              options={{ title: 'Browse marketplace' }}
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
          options={{title: 'Home Page',
            headerRight: () => (
              <Pressable onPress={logout}> 
                <Ionicons 
                  name="log-out-outline"
                  size={24}
                  color="black"
                />
              </Pressable>
            )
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
      <AppNavigation />
  </AuthProvider>
  );
}