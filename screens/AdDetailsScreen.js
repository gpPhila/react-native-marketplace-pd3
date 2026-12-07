import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView} from 'react-native';

export default function AdDetailsScreen({route}) {

    const {ad} = route.params;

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
})