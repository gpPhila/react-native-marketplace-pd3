import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView, Alert} from 'react-native';
import Button from '../components/Button';
import { auth } from '../config/firebaseConfig';
import { deleteAd } from '../services/adService';

export default function AdDetailsScreen({route, navigation}) {

    const {ad} = route.params;

    const isOwner = auth.currentUser?.uid === ad.userId;

    const handleDelete = () => {
        Alert.alert(
            'Delete ad',
            'Are you sure you want to delete this ad?',
            [
                { text: 'Cancel', style: 'cancel' },
                {
                    text: 'Delete',
                    style: 'destructive',
                    onPress: async () => {
                        try {
                            await deleteAd(ad.id);
                            navigation.goBack();
                        } catch (error) {
                            Alert.alert('Error', error.message);
                        }
                    }
                }
            ]
        );
    };

  return (
    <ScrollView contentContainerStyle={styles.container}>
     <View >
        <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                pagingEnabled
                style={{height: 350}}
            >
                {ad.pictures?.map((picture, index) => (
                    <Image 
                        key={index}
                        source={{uri: picture}}
                        style={styles.picture}
                        resizeMode="cover"
                    />
                ))}
        </ScrollView>
        <Text>{ad.name}</Text>
            <Text>{ad.category}</Text>
            <Text>{ad.price} €</Text>
            <Text>{ad.description}</Text>
            <Text>Seller: {ad.sellerEmail}</Text>
    </View>
    {isOwner && (
        <View style={styles.ownerButtons}>
            <Button
                title="Edit"
                onPress={() =>
                navigation.navigate('EditScreen', { ad })}       
            />
            <Button
                title="Remove"
                onPress={handleDelete}       
            />
        </View>
    )}
    </ScrollView>
  )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 10,
        gap: 5,
        backgroundColor: 'lightblue',
    },
    picture: {
        width: 350,
        height: 350,
        borderRadius: 12,
        marginRight: 10,
    },
    ownerButtons: {
    flexDirection: 'row',
    gap: 20,
    marginTop: 20,
},
})