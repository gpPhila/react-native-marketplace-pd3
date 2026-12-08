import React, {useState} from 'react';
import {View, Text, Alert, StyleSheet, TextInput, Pressable} from 'react-native';
import {login} from '../services/authService';
import InputField from '../components/InputField';
import Button from '../components/Button';

export default function LoginScreen({navigation}) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const[loading, setLoading] = useState(false);

    const handleLogin = async () => {
        if (!email || !password) {
            Alert.alert('Error', 'Fill the fields again');
            return;
        }

        setLoading(true);
        try {
            await login(email, password);
        } catch (error) {
            Alert.alert('Error', error.message);
        } finally {
            setLoading(false);
        }
    }

       return (
           <View style={styles.container}>
                <Text style={styles.title}>
                    Log into your account
                </Text>
                <InputField
                    placeholder="Email"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                />
                <InputField 
                    placeholder="Password"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />

                <Button title="Log in" loading={loading} onPress={handleLogin} />

                <Text
                    style={styles.link}
                    onPress={() => navigation.navigate('Register')}
                >
                    Do not have an account? Register here.
                </Text>
                <Text
                    style={styles.link}
                    onPress={() => navigation.navigate('GuestHome')}
                >
                    Continue without logging in.
                </Text>
           </View>
       )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        padding: 25,
        backgroundColor: 'lightblue',
        alignItems: 'center'
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        padding: 10,
    },
    link: {
        padding: 5,
        fontStyle: 'italic',
    }
});