//console.log("APP.JS IS LOADING");
import { View, ActivityIndicator} from 'react-native';
import { auth, firestore } from './config/firebaseConfig';
import { AuthProvider, useAuth } from './context/AuthProvider';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { NavigationContainer } from '@react-navigation/native';
import LoginScreen from './screens/LoginScreen';
import RegisterScreen from './screens/RegisterScreen';

const Stack = createNativeStackNavigator();

function AppNavigation() {
  const {user, loading} = useAuth();

  //console.log("Loading:", loading);
  //console.log("User:", user);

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
        </>
      ) : (
                <Stack.Screen 
          name="HomePage"
          component={HomeScreen}
          options={{title: 'Home Page'}}
        />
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