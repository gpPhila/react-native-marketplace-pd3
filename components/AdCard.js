import React from 'react';
import {View, Text, Pressable, Image, StyleSheet} from 'react-native';

export default function AdCard({ad, onPress}) {
    return (
        <Pressable style={styles.cardStyle} onPress={onPress}>
            <Image
                source={{uri: ad.pictures?.[0]}}
                style={styles.picture}
                resizeMode="cover"
            />
            <View style={styles.propertiesBlock}>
                <Text style={styles.textStyles}>{ad.name}</Text>
                <Text style={styles.textStyles}>{ad.price} €</Text>
            </View>
        </Pressable>
    )
}

const styles= StyleSheet.create({
    cardStyle: {
        backgroundColor:'#2266a5',
        padding: 7,
        borderRadius: 13,
        width: 170,
        height: 220,
    },
    picture: {
        width: '100%',
        height: 160,
        borderRadius: 8,
    },
    textStyles: {
        color: 'white',
    },
    propertiesBlock: {
        padding: 3,
    }
});