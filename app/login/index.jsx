import { View, Text, Image, Pressable, Platform, StyleSheet, Dimensions, Animated } from 'react-native'
import React, { useCallback, useRef, useEffect } from 'react'
import Colors from './../../constants/Colors'
import { useRouter } from 'expo-router'
import { useOAuth } from '@clerk/clerk-expo'
import * as Linking from 'expo-linking'
import * as WebBrowser from 'expo-web-browser'

const { width, height } = Dimensions.get('window')

export const useWarmUpBrowser = () => {
    React.useEffect(() => {
      // Warm up the android browser to improve UX
      // https://docs.expo.dev/guides/authentication/#improving-user-experience
      // Only warm up on native platforms, not web
      if (Platform.OS !== 'web') {
        void WebBrowser.warmUpAsync()
        return () => {
          void WebBrowser.coolDownAsync()
        }
      }
    }, [])
  }
  
  WebBrowser.maybeCompleteAuthSession()

export default function LoginScreen() {
    useWarmUpBrowser();
    const router = useRouter();
    const { startOAuthFlow } = useOAuth({ strategy: 'oauth_google' })
    
    // Animation values
    const slideAnim = useRef(new Animated.Value(0)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;
    const scaleAnim = useRef(new Animated.Value(0.8)).current;
    const bounceAnim = useRef(new Animated.Value(0)).current;
    
    // Slideshow images (you can add more images to assets/images/)
    const slideshowImages = [
        require('./../../assets/images/login.png'),
        require('./../../assets/images/placeholder.jpg'),
        // Add more images here for variety
    ];
    
    const [currentImageIndex, setCurrentImageIndex] = React.useState(0);
    
    useEffect(() => {
        // Start entrance animations
        Animated.parallel([
            Animated.timing(fadeAnim, {
                toValue: 1,
                duration: 800,
                useNativeDriver: true,
            }),
            Animated.spring(scaleAnim, {
                toValue: 1,
                tension: 50,
                friction: 7,
                useNativeDriver: true,
            }),
            Animated.loop(
                Animated.sequence([
                    Animated.timing(bounceAnim, {
                        toValue: -10,
                        duration: 1500,
                        useNativeDriver: true,
                    }),
                    Animated.timing(bounceAnim, {
                        toValue: 0,
                        duration: 1500,
                        useNativeDriver: true,
                    }),
                ])
            ),
        ]).start();
        
        // Slideshow timer
        const slideInterval = setInterval(() => {
            setCurrentImageIndex((prevIndex) => 
                (prevIndex + 1) % slideshowImages.length
            );
            
            // Slide animation
            Animated.sequence([
                Animated.timing(slideAnim, {
                    toValue: 1,
                    duration: 300,
                    useNativeDriver: true,
                }),
                Animated.timing(slideAnim, {
                    toValue: 0,
                    duration: 300,
                    useNativeDriver: true,
                }),
            ]).start();
        }, 4000);
        
        return () => clearInterval(slideInterval);
    }, []);
    
    const onPress = useCallback(async () => {
        try {
          const { createdSessionId, signIn, signUp, setActive } = await startOAuthFlow({
            redirectUrl: Linking.createURL('/(tabs)/home', { scheme: 'myapp' }),
          })
    
          if (createdSessionId) {
            // Set the active session and navigate to home
            setActive({ session: createdSessionId })
            router.replace('/(tabs)/home')
          } else {
            // Use signIn or signUp for next steps such as MFA
            console.log('Sign in or sign up required')
          }
        } catch (err) {
          console.error('OAuth error', err)
        }
      }, [router])

    return (
        <View style={styles.container}>
            {/* Minimalist Background */}
            <View style={styles.backgroundPattern} />
            
            {/* Elegant Image Section */}
            <Animated.View style={[
                styles.imageContainer,
                {
                    opacity: fadeAnim,
                    transform: [
                        { scale: scaleAnim },
                        { translateY: bounceAnim }
                    ]
                }
            ]}>
                {/* Main Image with Classic Frame */}
                <Animated.View style={[
                    styles.imageFrame,
                    {
                        transform: [{
                            translateX: slideAnim.interpolate({
                                inputRange: [0, 1],
                                outputRange: [0, width * 0.02]
                            })
                        }]
                    }
                ]}>
                    <Image 
                        source={slideshowImages[currentImageIndex]}
                        style={styles.heroImage}
                        resizeMode="cover"
                    />
                    {/* Subtle Overlay */}
                    <View style={styles.imageOverlay} />
                </Animated.View>
                
                {/* Minimalist Indicators */}
                <View style={styles.indicatorContainer}>
                    {slideshowImages.map((_, index) => (
                        <View
                            key={index}
                            style={[
                                styles.indicator,
                                currentImageIndex === index && styles.activeIndicator
                            ]}
                        />
                    ))}
                </View>
                
                {/* Classic Decorative Elements */}
                <View style={styles.decorativeCorner} />
                <View style={[styles.decorativeCorner, styles.decorativeCornerRight]} />
            </Animated.View>
            
            {/* Refined Content Section */}
            <Animated.View style={[
                styles.contentContainer,
                {
                    opacity: fadeAnim,
                    transform: [{
                        translateY: fadeAnim.interpolate({
                            inputRange: [0, 1],
                            outputRange: [30, 0]
                        })
                    }]
                }
            ]}>
                <View style={styles.textContainer}>
                    <Animated.Text style={[
                        styles.titleText,
                        {
                            transform: [{
                                scale: scaleAnim
                            }]
                        }
                    ]}>
                        Welcome to Trade Swift
                    </Animated.Text>
                    <Text style={styles.subtitleText}>
                        Your trusted marketplace for quality products
                    </Text>
                </View>
                
                {/* Elegant Button Section */}
                <View style={styles.buttonContainer}>
                    {/* Primary Authentication Button */}
                    <Pressable 
                        onPress={onPress}
                        style={({ pressed }) => [
                            styles.primaryButton,
                            pressed && styles.buttonPressed
                        ]}
                    >
                        <View style={styles.buttonContent}>
                            <Text style={styles.primaryButtonText}>
                                Continue with Google
                            </Text>
                            <View style={styles.buttonIcon}>
                                <Text style={styles.iconText}>→</Text>
                            </View>
                        </View>
                    </Pressable>
                    
                    {/* Secondary Continue Button */}
                    <Pressable 
                        onPress={() => router.replace('/(tabs)/home')}
                        style={({ pressed }) => [
                            styles.secondaryButton,
                            pressed && styles.buttonPressed
                        ]}
                    >
                        <Text style={styles.secondaryButtonText}>
                            Browse as Guest
                        </Text>
                    </Pressable>
                </View>
                
                {/* Minimalist Footer */}
                <View style={styles.footer}>
                    <View style={styles.divider} />
                    <Text style={styles.footerText}>
                        Secure • Private • Trusted
                    </Text>
                </View>
            </Animated.View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.BACKGROUND,
    },
    backgroundPattern: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        height: height * 0.4,
        backgroundColor: Colors.SECONDARY,
        opacity: 0.3,
    },
    imageContainer: {
        flex: 0.58,
        justifyContent: 'center',
        alignItems: 'center',
        paddingTop: 60,
        position: 'relative',
    },
    imageFrame: {
        width: width * 0.8,
        height: height * 0.4,
        borderRadius: 12,
        overflow: 'hidden',
        backgroundColor: Colors.WHITE,
        elevation: 2,
        shadowColor: Colors.DARK_GRAY,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        borderWidth: 1,
        borderColor: Colors.LIGHT_GRAY,
    },
    heroImage: {
        width: '100%',
        height: '100%',
    },
    imageOverlay: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.1)',
        borderRadius: 25,
    },
    indicatorContainer: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 15,
        gap: 8,
    },
    indicator: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: Colors.LIGHT_GRAY,
        opacity: 0.5,
    },
    activeIndicator: {
        backgroundColor: Colors.PRIMARY,
        opacity: 1,
        width: 20,
        borderRadius: 10,
    },
    floatingIcon: {
        position: 'absolute',
        backgroundColor: Colors.WHITE,
        borderRadius: 25,
        width: 50,
        height: 50,
        justifyContent: 'center',
        alignItems: 'center',
        elevation: 4,
        shadowColor: Colors.GRAY,
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    floatingIcon1: {
        top: 20,
        right: 20,
    },
    floatingIcon2: {
        top: 60,
        left: 20,
    },
    floatingIcon3: {
        bottom: 80,
        right: 30,
    },
    floatingEmoji: {
        fontSize: 24,
    },
    contentContainer: {
        flex: 0.4,
        paddingHorizontal: 24,
        paddingTop: 10,
        justifyContent: 'space-between',
    },
    textContainer: {
        alignItems: 'center',
        marginBottom: 20,
    },
    titleText: {
        fontFamily: 'outfit-bold',
        fontSize: 28,
        textAlign: 'center',
        color: Colors.BLACK,
        marginBottom: 12,
        lineHeight: 34,
    },
    subtitleText: {
        fontFamily: 'outfit',
        fontSize: 16,
        textAlign: 'center',
        color: Colors.GRAY,
        lineHeight: 24,
        paddingHorizontal: 10,
    },
    buttonContainer: {
        gap: 16,
        marginBottom: 20,
    },
    primaryButton: {
        backgroundColor: Colors.PRIMARY,
        paddingVertical: 18,
        paddingHorizontal: 24,
        borderRadius: 20,
        elevation: 5,
        shadowColor: Colors.PRIMARY,
        shadowOffset: {
            width: 0,
            height: 6,
        },
        shadowOpacity: 0.4,
        shadowRadius: 10,
    },
    buttonContent: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    primaryButtonText: {
        fontFamily: 'outfit-medium',
        fontSize: 18,
        color: Colors.WHITE,
        textAlign: 'center',
    },
    secondaryButton: {
        backgroundColor: 'transparent',
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: Colors.LIGHT_PURPLE,
    },
    secondaryButtonText: {
        fontFamily: 'outfit-medium',
        fontSize: 16,
        color: Colors.GRAY,
        textAlign: 'center',
    },
    buttonPressed: {
        opacity: 0.8,
        transform: [{ scale: 0.98 }],
    },
    footer: {
        alignItems: 'center',
        paddingBottom: 20,
    },
    footerText: {
        fontFamily: 'outfit',
        fontSize: 12,
        color: Colors.TEXT_LIGHT,
        textAlign: 'center',
        letterSpacing: 0.5,
    },
    // New minimalist styles
    decorativeCorner: {
        position: 'absolute',
        top: 20,
        left: 20,
        width: 20,
        height: 20,
        borderTopWidth: 2,
        borderLeftWidth: 2,
        borderColor: Colors.ACCENT,
    },
    decorativeCornerRight: {
        left: 'auto',
        right: 20,
        borderTopWidth: 2,
        borderRightWidth: 2,
        borderLeftWidth: 0,
    },
    buttonIcon: {
        backgroundColor: 'rgba(255,255,255,0.2)',
        borderRadius: 12,
        width: 24,
        height: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    iconText: {
        color: Colors.WHITE,
        fontSize: 14,
        fontWeight: 'bold',
    },
    divider: {
        width: 60,
        height: 1,
        backgroundColor: Colors.LIGHT_GRAY,
        marginBottom: 16,
    },
});