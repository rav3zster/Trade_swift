import { View, Pressable, StyleSheet, Animated } from 'react-native'
import React, { useEffect, useState, useRef } from 'react'
import Ionicons from '@expo/vector-icons/Ionicons';
import { useUser } from '@clerk/clerk-expo';
import Shared from '../Shared/Shared';
import Colors from '../constants/Colors';

export default function MarkFav({ product, color = 'black', size = 30 }) {
    const { user } = useUser();
    const [favList, setFavList] = useState([]);
    const [isAnimating, setIsAnimating] = useState(false);
    const scaleAnim = useRef(new Animated.Value(1)).current;
    const pulseAnim = useRef(new Animated.Value(1)).current;

    useEffect(() => {
        user && GetFav();
    }, [user])

    const GetFav = async () => {
        const result = await Shared.GetFavList(user);
        setFavList(result?.favorites ? result?.favorites : [])
    }

    const animateHeart = (callback) => {
        setIsAnimating(true);
        
        Animated.parallel([
            // Scale animation
            Animated.sequence([
                Animated.timing(scaleAnim, {
                    toValue: 1.3,
                    duration: 150,
                    useNativeDriver: true,
                }),
                Animated.timing(scaleAnim, {
                    toValue: 1,
                    duration: 150,
                    useNativeDriver: true,
                }),
            ]),
            // Pulse animation
            Animated.sequence([
                Animated.timing(pulseAnim, {
                    toValue: 1.5,
                    duration: 200,
                    useNativeDriver: true,
                }),
                Animated.timing(pulseAnim, {
                    toValue: 1,
                    duration: 200,
                    useNativeDriver: true,
                }),
            ])
        ]).start(() => {
            setIsAnimating(false);
            callback && callback();
        });
    };

    const AddToFav = async () => {
        animateHeart(async () => {
            const favResult = [...favList];
            favResult.push(product?.id);
            await Shared.UpdateFav(user, favResult);
            GetFav();
        });
    }

    const removeFromFav = async () => {
        animateHeart(async () => {
            const favResult = favList.filter(item => item != product.id);
            await Shared.UpdateFav(user, favResult);
            GetFav();
        });
    }

    const isFavorited = favList?.includes(product.id);

    return (
        <View style={styles.container}>
            <Pressable 
                onPress={isFavorited ? removeFromFav : AddToFav}
                disabled={isAnimating}
                style={({ pressed }) => [
                    styles.heartButton,
                    isFavorited && styles.favoritedButton,
                    pressed && styles.pressedButton
                ]}
            >
                {/* Pulse background for favorited items */}
                {isFavorited && (
                    <Animated.View style={[
                        styles.pulseBackground,
                        {
                            transform: [{ scale: pulseAnim }],
                            opacity: pulseAnim.interpolate({
                                inputRange: [1, 1.5],
                                outputRange: [0.3, 0],
                            })
                        }
                    ]} />
                )}
                
                <Animated.View style={{
                    transform: [{ scale: scaleAnim }]
                }}>
                    <Ionicons 
                        name={isFavorited ? "heart" : "heart-outline"} 
                        size={size} 
                        color={isFavorited ? Colors.RED : color} 
                        style={styles.heartIcon}
                    />
                </Animated.View>
            </Pressable>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
    },
    heartButton: {
        padding: 8,
        borderRadius: 20,
        backgroundColor: 'rgba(255,255,255,0.9)',
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 2,
        shadowColor: Colors.GRAY,
        shadowOffset: {
            width: 0,
            height: 1,
        },
        shadowOpacity: 0.2,
        shadowRadius: 2,
    },
    favoritedButton: {
        backgroundColor: 'rgba(255,255,255,0.95)',
    },
    pressedButton: {
        transform: [{ scale: 0.9 }],
    },
    pulseBackground: {
        position: 'absolute',
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: Colors.RED,
    },
    heartIcon: {
        textShadowColor: 'rgba(0,0,0,0.1)',
        textShadowOffset: { width: 0, height: 1 },
        textShadowRadius: 2,
    },
});