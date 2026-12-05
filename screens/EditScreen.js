import {View, Text, Alert, StyleSheet, TextInput, Pressable, Image} from 'react-native';
import Button from '../components/Button';
import {useState} from 'react';
import InputField from '../components/InputField';
import { createAd } from '../services/adService';
import * as ImagePicker from 'expo-image-picker';

const categories = ['Books', 'Clothes', 'Furniture'];

export default function EditScreen({navigation}) {
    
    const [name, setName] = useState('');
    const [category, setCategory] = useState('');
    const [price, setPrice] = useState('');
    const [description, setDescription] = useState('');
    const [loading, setLoading] = useState(false);
    const [picture, setPicture] = useState([]);
    const [categoryOpen, setCategoryOpen] = useState('false');

    // if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
    // throw new Error('Enter a valid price.');
    // }   

    const handlePictures = async () => {
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images'],
            allowsMultipleSelection: true,
            selectionLimit: 5,
            quality: 0.8,
            base64: true,
        });

        if (!result.canceled) {
            if(result.assets.length > 5) {
                Alert.alert('Error', 'Please select up to 5 pictures.')
                return;
            }

            setPicture(result.assets);
        }
    };

    const handleAdd = async () => {

        const numericPrice = Number(price.replace(',', '.'));

        if (!name.trim() || name.trim().length > 100) {
            Alert.alert('Error', 'Enter item name (up to 100 symbols).');
        return;
        }
    
        if (!category) {
            Alert.alert('Error', 'Select a category.')
            return;
        }

        if (!Number.isFinite(numericPrice) || numericPrice<=0) {
            Alert.alert('Error', 'Enter a valid price');
            return;
        }

        if (!description.trim()) {
            Alert.alert('Error', 'Enter item description.');
            return;
        }

        if (!picture || picture.length >5) {
            Alert.alert('Error', 'Select up to 5 pictures.');
            return;
        }

        setLoading(true);
        try {
            await createAd({name, category, price: numericPrice, description, pictures: picture});
            setName('');
            setCategory('');
            setPrice('');
            setPicture([]);

            Alert.alert('Saved', 'New ad was created.')
            navigation.goBack();
        } catch (error) {
            console.error('CREATE AD ERROR:', error);
            console.error('ERROR STACK:', error.stack);
            Alert.alert('Failed to save', error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Create an ad</Text>
            <InputField placeholder="Name" value={name} onChangeText={setName} />
            
            <Pressable
                style={styles.input}
                onPress={() => setCategoryOpen(!categoryOpen)}
            >
               <Text>{category || 'Select a category'}</Text> 
            </Pressable>

            {categoryOpen && categories.map((item) => (
                <Pressable 
                    key={item}
                    style={styles.categoryOption}
                    onPress={() => {
                        setCategory(item);
                        setCategoryOpen(false);
                    }}
                >
                    <Text>{item}</Text>
                </Pressable>
            ))}

            <InputField placeholder="Description" value={description} onChangeText={setDescription} multiline/>
            <TextInput
                placeholder="Price (€)"
                value={price}
                onChangeText={setPrice}
                keyboardType="decimal-pad"
            />

            <Button 
                title="Add pictures"
                onPress={handlePictures}
            />

            <View style={styles.pictureContainer}>
                {picture.map((item, index) => (
                    <Image 
                        key={index}
                        source={{uri: item.uri}}
                        style={styles.picture}
                    />
                ))}
            </View>

            <Button title="Confirm" onPress={handleAdd} loading={loading} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        //justifyContent: 'center',
        padding: 10,
        backgroundColor: 'lightblue',
        alignItems: 'center'
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        padding: 10,
    },
    boxTitles: {
        fontSize: 20,
        padding: 3,
    },
    pictureContainer: {
        flexDirection: 'row',
        gap: 10,
        margin: 10,
    },
    picture: {
        width: 100,
        height: 100,
        borderRadius: 10,
    }
});