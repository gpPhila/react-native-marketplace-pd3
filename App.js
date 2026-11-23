import { View, Text } from 'react-native';
import { auth, firestore } from './config/firebaseConfig';

export default function App() {
  console.log('Firebase Auth:', !!auth);
  console.log('Firestore:', !!firestore);

  return (
    <View>
      <Text>Marketplace App</Text>
    </View>
  );
}