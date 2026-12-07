import {View, Text, Alert, StyleSheet, TextInput, Pressable, ActivityIndicator, FlatList} from 'react-native';
import React, {useState, useEffect} from 'react';
import Button from '../components/Button';
import AdCard from '../components/AdCard';
import { subscribeToAds } from '../services/adService';

export default function HomeScreen({navigation}) {

    const [ads, setAds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [retry, setRetry] = useState(0);

    useEffect(() => {
        const handleError = (err) => {
            setError(err.message);
            setLoading(false);
        };

        try {
            return subscribeToAds((items) => {
                setAds(items);
                setLoading(false);
            }, handleError);
        } catch (err) {
            handleError(err);
        }
    }, [retry]);

    if (loading) {
        return (
            <View>
                <ActivityIndicator size="large" color="#007bff"/>
            </View>
        )
    }

    if (error) {
        return (
            <View>
                <Text>Failed to load ads: {error}</Text>
                <Button
                title="Try again"
                onPress={() => {
                    setLoading(true);
                    setError('');
                    setRetry(retry + 1);
                }}
                />
            </View>
        )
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
                        //loading={loading}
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
            <View style={styles.picturesBlock}>
                <FlatList
                    data={ads}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    columnWrapperStyle={styles.adRow}
                    renderItem={({ item }) => (
                        <AdCard
                            ad={item}
                            onPress={() => navigation.navigate('AdDetailsScreen', { ad: item })}
                        />
                    )}
                />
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
    picturesBlock: {
        flexDirection: 'row',
        padding: 5,
        justifyContent: 'center',
    },
    adRow: {
        marginBottom: 10,
        gap: 10,
    },   
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        padding: 10,
    }
});