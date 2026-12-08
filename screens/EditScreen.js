import {View, Text, Alert, StyleSheet, TextInput, Pressable, Image} from 'react-native';
import Button from '../components/Button';
import {useState} from 'react';
import InputField from '../components/InputField';
import { createAd, updateAd } from '../services/adService';
import * as ImagePicker from 'expo-image-picker';
import { useTheme } from '../context/ThemeContext';

const categories = ['Books', 'Clothes', 'Furniture'];

export default function EditScreen({navigation, route}) {

    const ad = route.params?.ad;
    const { colors } = useTheme();
    
    const [name, setName] = useState(ad?.name || '');
    const [category, setCategory] = useState(ad?.category || '');
    const [price, setPrice] = useState(ad?.price != null ? String(ad.price) : '');
    const [description, setDescription] = useState(ad?.description || '');
    const [loading, setLoading] = useState(false);
    const [picture, setPicture] = useState(ad?.pictures || []);
    const [categoryOpen, setCategoryOpen] = useState(false);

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

        if (!name.trim() || name.trim().length > 35) {
            Alert.alert('Error', 'Enter item name (up to 35 symbols).');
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

        if (!picture || picture.length < 1 || picture.length > 5) {
            Alert.alert('Error', 'Select up to 5 pictures.');
            return;
        }

        setLoading(true);

        try {
            const adData = {
                name,
                category,
                price: numericPrice,
                description,
                pictures: picture,
            };

            if (ad) {
                await updateAd(ad.id, adData);
                Alert.alert('Saved', 'Ad was updated.');
            } else {
                await createAd(adData);
                Alert.alert('Saved', 'New ad was created.');
            }

            navigation.goBack();

        } catch (error) {
            console.error('SAVE AD ERROR:', error);
            Alert.alert('Failed to save', error.message);
        } finally {
            setLoading(false);
        }

        /*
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
            */
    }

    return (
        <View style={[styles.container, { backgroundColor: colors.background }]}>
            <Text style={[styles.title, { color: colors.text }]}>
                {ad ? 'Edit ad' : 'Create an ad'}
            </Text>
            <InputField placeholder="Name" value={name} onChangeText={setName} />
            
            <Pressable
                style={styles.input}
                onPress={() => setCategoryOpen(!categoryOpen)}
            >
               <Text style={{ color: colors.text }}>
                    {category || 'Select a category'}
                </Text> 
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
                    <Text style={{ color: colors.text }}>{item}</Text>
                </Pressable>
            ))}

            <InputField placeholder="Description" value={description} onChangeText={setDescription} multiline/>
            <TextInput
                style={{ color: colors.text }}
                placeholder="Price (€)"
                placeholderTextColor={colors.secondaryText}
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
                        source={{
                            uri: typeof item === 'string' ? item : item.uri
                        }}
                        style={styles.picture}
                    />
                ))}
            </View>

            <Button title={ad ? 'Save changes' : 'Create ad'} onPress={handleAdd} loading={loading} />
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        //justifyContent: 'center',
        padding: 10,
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