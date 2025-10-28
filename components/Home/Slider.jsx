import { View, Text, FlatList, StyleSheet, Image, Dimensions, Animated, Pressable } from 'react-native'
import React, { useEffect, useState, useRef } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from './../../config/FirebaseConfig'
import Colors from '../../constants/Colors';

const { width } = Dimensions.get('window');

export default function Slider() {
    const [sliderList, setSliderList] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(-50)).current;
    const flatListRef = useRef(null);

    useEffect(() => {
        GetSliders();
        
        // Start entrance animations
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.timing(slideAnim, {
                toValue: 0,
                duration: 600,
                useNativeDriver: true,
            }),
        ]).start();
    }, [])

    useEffect(() => {
        if (sliderList.length > 0) {
            // Auto-scroll every 4 seconds
            const interval = setInterval(() => {
                setCurrentIndex(prevIndex => {
                    const nextIndex = (prevIndex + 1) % sliderList.length;
                    flatListRef.current?.scrollToIndex({ 
                        index: nextIndex, 
                        animated: true 
                    });
                    return nextIndex;
                });
            }, 4000);

            return () => clearInterval(interval);
        }
    }, [sliderList]);

    const GetSliders = async () => {
        setSliderList([]);
        const snapshot = await getDocs(collection(db, 'Sliders'));
        snapshot.forEach((doc) => {
            console.log(doc.data());
            setSliderList(sliderList => [...sliderList, doc.data()])
        })
    }

    const onViewableItemsChanged = useRef(({ viewableItems }) => {
        if (viewableItems.length > 0) {
            setCurrentIndex(viewableItems[0].index);
        }
    }).current;

    const renderSliderItem = ({ item, index }) => {
        return (
            <View style={styles.slideContainer}>
                <Pressable 
                    style={styles.imageWrapper}
                    onPress={() => {
                        console.log('Slider item pressed:', item?.title);
                    }}
                >
                    {/* Image Container with proper aspect ratio */}
                    <View style={styles.imageContainer}>
                        <Image 
                            source={{ uri: item?.imageUrl }}
                            style={styles.sliderImage}
                        />
                    </View>
                    
                    {/* Overlay with gradient effect */}
                    <View style={styles.imageOverlay} />
                    
                    {/* Content overlay */}
                    <View style={styles.contentOverlay}>
                        <Text style={styles.overlayTitle}>
                            {item?.title || 'Discover Amazing Products'}
                        </Text>
                        <Text style={styles.overlaySubtitle}>
                            {item?.subtitle || 'Find what you\'re looking for'}
                        </Text>
                    </View>
                </Pressable>
            </View>
        );
    };

    const renderPaginationDot = (index) => {
        const isActive = index === currentIndex;
        return (
            <Pressable
                key={index}
                style={[
                    styles.paginationDot,
                    isActive && styles.activePaginationDot
                ]}
                onPress={() => {
                    setCurrentIndex(index);
                    flatListRef.current?.scrollToIndex({ 
                        index, 
                        animated: true 
                    });
                }}
            />
        );
    };

    return (
        <Animated.View style={[
            styles.container,
            {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }]
            }
        ]}>
            <View style={styles.headerContainer}>
                <Text style={styles.sectionTitle}>Featured</Text>
                <Text style={styles.sectionSubtitle}>Special offers and highlights</Text>
            </View>

            <FlatList
                ref={flatListRef}
                horizontal
                showsHorizontalScrollIndicator={false}
                data={sliderList}
                renderItem={renderSliderItem}
                keyExtractor={(item, index) => index.toString()}
                contentContainerStyle={styles.listContainer}
                onViewableItemsChanged={onViewableItemsChanged}
                viewabilityConfig={{
                    itemVisiblePercentThreshold: 50,
                }}
                decelerationRate="fast"
                snapToInterval={width * 0.9 + 20}
                snapToAlignment="start"
            />

            {/* Pagination Dots */}
            {sliderList.length > 1 && (
                <View style={styles.paginationContainer}>
                    {sliderList.map((_, index) => renderPaginationDot(index))}
                </View>
            )}
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    container: {
        marginTop: 25,
        marginBottom: 20,
    },
    headerContainer: {
        paddingHorizontal: 20,
        marginBottom: 20,
    },
    sectionTitle: {
        fontFamily: "outfit-bold",
        fontSize: 26,
        color: Colors.BLACK,
        marginBottom: 6,
    },
    sectionSubtitle: {
        fontFamily: "outfit",
        fontSize: 15,
        color: Colors.GRAY,
    },
    listContainer: {
        paddingHorizontal: 15,
    },
    slideContainer: {
        marginRight: 20,
    },
    imageWrapper: {
        position: 'relative',
        borderRadius: 25,
        overflow: 'hidden',
        elevation: 12,
        shadowColor: Colors.PRIMARY,
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.25,
        shadowRadius: 12,
        backgroundColor: Colors.BACKGROUND,
    },
    imageContainer: {
        width: width * 0.9,
        height: 280,
        backgroundColor: Colors.BACKGROUND,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 8,
    },
    sliderImage: {
        width: '100%',
        height: '100%',
        resizeMode: 'contain',
    },
    imageOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.25)',
    },
    contentOverlay: {
        position: 'absolute',
        bottom: 25,
        left: 25,
        right: 25,
    },
    overlayTitle: {
        fontFamily: 'outfit-bold',
        fontSize: 22,
        color: Colors.WHITE,
        marginBottom: 6,
        textShadowColor: 'rgba(0,0,0,0.7)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 3,
    },
    overlaySubtitle: {
        fontFamily: 'outfit',
        fontSize: 15,
        color: Colors.WHITE,
        opacity: 0.95,
        textShadowColor: 'rgba(0,0,0,0.7)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
    paginationContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 20,
        gap: 10,
    },
    paginationDot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: Colors.LIGHT_GRAY,
        opacity: 0.5,
    },
    activePaginationDot: {
        backgroundColor: Colors.PRIMARY,
        opacity: 1,
        width: 25,
        borderRadius: 12,
    },
});
