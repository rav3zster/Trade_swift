import { View, Text, Image, StyleSheet, Dimensions, Pressable, Animated } from 'react-native'
import React, { useEffect, useRef } from 'react'
import { useUser } from '@clerk/clerk-expo';
import Colors from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function Header() {
    const { user } = useUser();
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const slideAnim = useRef(new Animated.Value(-50)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;

    useEffect(() => {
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
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 100,
                friction: 8,
                useNativeDriver: true,
            }),
        ]).start();
    }, []);

    const getTimeGreeting = () => {
        const hour = new Date().getHours();
        if (hour < 12) return 'Good Morning';
        if (hour < 17) return 'Good Afternoon';
        return 'Good Evening';
    };

    return (
        <Animated.View style={[
            styles.container,
            {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }]
            }
        ]}>
            {/* Left Section - Welcome Text */}
            <Animated.View style={[
                styles.welcomeSection,
                { transform: [{ scale: scaleAnim }] }
            ]}>
                <Text style={styles.greetingText}>
                    {getTimeGreeting()} 👋
                </Text>
                <Text style={styles.nameText}>
                    {user?.fullName || 'Guest User'}
                </Text>
                <Text style={styles.subText}>
                    Find your perfect pet today
                </Text>
            </Animated.View>

            {/* Right Section - Profile & Notifications */}
            <Animated.View style={[
                styles.rightSection,
                { transform: [{ scale: scaleAnim }] }
            ]}>
                {/* Notification Bell */}
                <Pressable style={styles.notificationButton}>
                    <Ionicons name="notifications-outline" size={24} color={Colors.PRIMARY} />
                    <View style={styles.notificationBadge}>
                        <Text style={styles.badgeText}>3</Text>
                    </View>
                </Pressable>

                {/* Profile Image */}
                <Pressable style={styles.profileContainer}>
                    {user?.imageUrl ? (
                        <Image 
                            source={{ uri: user?.imageUrl }} 
                            style={styles.profileImage}
                        />
                    ) : (
                        <View style={[styles.profileImage, styles.defaultProfile]}>
                            <Ionicons name="person" size={24} color={Colors.WHITE} />
                        </View>
                    )}
                    <View style={styles.onlineIndicator} />
                </Pressable>
            </Animated.View>
        </Animated.View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingVertical: 15,
        backgroundColor: Colors.WHITE,
        borderRadius: 20,
        marginHorizontal: 10,
        marginTop: 10,
        elevation: 4,
        shadowColor: Colors.PRIMARY,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
    },
    welcomeSection: {
        flex: 1,
    },
    greetingText: {
        fontFamily: 'outfit',
        fontSize: 16,
        color: Colors.GRAY,
        marginBottom: 2,
    },
    nameText: {
        fontFamily: 'outfit-bold',
        fontSize: 24,
        color: Colors.BLACK,
        marginBottom: 2,
    },
    subText: {
        fontFamily: 'outfit',
        fontSize: 12,
        color: Colors.GRAY,
    },
    rightSection: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 15,
    },
    notificationButton: {
        position: 'relative',
        padding: 8,
        backgroundColor: Colors.LIGHT_PRIMARY,
        borderRadius: 12,
    },
    notificationBadge: {
        position: 'absolute',
        top: 2,
        right: 2,
        backgroundColor: Colors.RED,
        borderRadius: 8,
        minWidth: 16,
        height: 16,
        justifyContent: 'center',
        alignItems: 'center',
    },
    badgeText: {
        color: Colors.WHITE,
        fontSize: 10,
        fontFamily: 'outfit-medium',
    },
    profileContainer: {
        position: 'relative',
    },
    profileImage: {
        width: 50,
        height: 50,
        borderRadius: 25,
        borderWidth: 3,
        borderColor: Colors.LIGHT_PRIMARY,
    },
    defaultProfile: {
        backgroundColor: Colors.PRIMARY,
        justifyContent: 'center',
        alignItems: 'center',
    },
    onlineIndicator: {
        position: 'absolute',
        bottom: 2,
        right: 2,
        width: 12,
        height: 12,
        backgroundColor: Colors.GREEN,
        borderRadius: 6,
        borderWidth: 2,
        borderColor: Colors.WHITE,
    },
});