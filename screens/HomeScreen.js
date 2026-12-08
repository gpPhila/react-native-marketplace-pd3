import {View, Text, Alert, StyleSheet, TextInput, Pressable, ActivityIndicator, FlatList} from 'react-native';
import React, {useState, useEffect} from 'react';
import Button from '../components/Button';
import AdCard from '../components/AdCard';
import { subscribeToAds } from '../services/adService';
import { auth } from '../config/firebaseConfig';
import { useTheme } from '../context/ThemeContext';

const categories = ['Books', 'Clothes', 'Furniture'];

export default function HomeScreen({navigation, route}) {

    const isGuest = route.name === 'GuestHome';
    const { colors } = useTheme();

    const [ads, setAds] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [retry, setRetry] = useState(0);

    const [selectedFilter, setSelectedFilter] = useState('All ads');
    const [selectedCategory, setSelectedCategory] = useState(null);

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


    //apply ownership and category filters
    let filteredAds = [...ads];
    if (!isGuest && selectedFilter === 'My ads') {
        filteredAds = filteredAds.filter(
            ad => ad.userId === auth.currentUser?.uid
        );
    }

    if (selectedCategory) {
        filteredAds = filteredAds.filter(
            ad => ad.category === selectedCategory
        );
    }

    if (loading) {
        return (
            <View style={styles.center}>
                <ActivityIndicator size="large" color="#007bff"/>
            </View>
        )
    }

    if (error) {
        return (
            <View style={[styles.center, { backgroundColor: colors.background }]}>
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
        <View style={[styles.container, { backgroundColor: colors.background }]}>

             {/* All ads / My ads / New ad */}
            <View style={styles.containerAdsFilter}>
                <Pressable
                    style={[
                        styles.filterButton,
                        selectedFilter === 'All ads' && styles.selected
                    ]}
                    onPress={() => setSelectedFilter('All ads')}
                >
                    <Text style={styles.filterText}>All ads</Text>
                </Pressable>
                {!isGuest && (
                    <>
                        <Text>/</Text>
                        <Pressable
                            style={[
                                styles.filterButton,
                                selectedFilter === 'My ads' && styles.selected
                            ]}
                            onPress={() => setSelectedFilter('My ads')}
                        >
                            <Text style={styles.filterText}>My ads</Text>
                        </Pressable>
                    </>
                )}
                {!isGuest && (
                    <View style={{ flex: 1, alignItems: 'flex-end' }}>
                        <Button
                            title="New ad"
                            onPress={() => navigation.navigate('EditScreen')}
                        />
                    </View>
                )}
            </View>

            <View style={styles.categoriesBlock}>
                {categories.map((category) => (
                    <Pressable
                        key={category}
                        style={[
                            styles.categoryBox,
                            selectedCategory === category && styles.selected
                        ]}
                        onPress={() => {
                            setSelectedCategory(
                                selectedCategory === category ? null : category
                            );
                        }}
                    >
                        <Text style={styles.filterText}>{category}</Text>
                    </Pressable>
                ))}
            </View>

            {/* Current selection indicator */}
            <Text style={[styles.selectionText, { color: colors.secondaryText }]}>
                Showing {selectedCategory || 'all categories'}
                {!isGuest ? ` · ${selectedFilter.toLowerCase()}` : ''}
            </Text>

            <View style={styles.picturesBlock}>
                <FlatList
                    data={filteredAds}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    columnWrapperStyle={styles.adRow}
                    renderItem={({ item }) => (
                        <AdCard
                            ad={item}
                            onPress={() => navigation.navigate('AdDetailsScreen', { ad: item })}
                        />
                    )}
                    ListEmptyComponent={
                        <Text style={[styles.emptyText, { color: colors.text }]}>
                            No ads found.
                        </Text>
                    }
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
    center: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    containerAdsFilter: {
        flexDirection: 'row',
        padding: 5,
        alignItems: 'center',
        gap: 5,
    },
    filterButton: {
        padding: 8,
        borderRadius: 10,
        backgroundColor: '#5b8b98',
    },
    filterText: {
        color: 'white',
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
    selected: {
        backgroundColor: '#17465b',
        borderWidth: 2,
        borderColor: 'white',
    },
    selectionText: {
        padding: 5,
        fontStyle: 'italic',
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
    },
    listContent: {
        paddingBottom: 20,
    },
    emptyText: {
        textAlign: 'center',
        marginTop: 30,
        fontSize: 16,
    },
});