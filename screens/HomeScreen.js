import {View, Text, Alert, StyleSheet, TextInput, Pressable} from 'react-native';
import Button from '../components/Button';
import {logout} from '../services/authService';


export default function HomeScreen({navigation}) {
    const handleLogout = async () => {
        await logout();
    }

    return (
        <View style={styles.container}>
            <View style={styles.containerAdsFilter}>
                <Pressable>
                    <Text>All ads</Text>
                </Pressable>
                <Text>/</Text>
                <Pressable>
                    <Text>My ads</Text>
                </Pressable>
                <View style={{flex: 1, alignItems: 'flex-end'}}>
                    <Button
                        title="New ad"
                        onPress={() =>
                            navigation.navigate('EditScreen')}       
                    />
                </View>
            </View>
            <View style={styles.categoriesBlock}>
                <Pressable style={styles.categoryBox}>
                    <Text>Books</Text>
                </Pressable>
                <Pressable style={styles.categoryBox}>
                    <Text>Clothes</Text>
                </Pressable>
                <Pressable style={styles.categoryBox}>
                    <Text>Furniture</Text>
                </Pressable>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        //justifyContent: 'center',
        padding: 10,
        backgroundColor: 'lightblue',
        //alignItems: 'center'
    },
    containerAdsFilter: {
        flexDirection: 'row',
        padding: 5,
        alignItems: 'center',
        gap: 5,
    },
    categoriesBlock: {
        flexDirection: 'row',
        padding: 5,
        alignItems: 'flex-start',
        gap: 5,
    },
    categoryBox: {
        width: 70,
        height: 30,
        backgroundColor: '#5b8b98',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 10,
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        padding: 10,
    }
});