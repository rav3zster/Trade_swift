import { View, Text, Image, StyleSheet, Animated, Pressable, Dimensions } from 'react-native';
import React, { useRef, useEffect } from 'react';
import Colors from '../../constants/Colors';
import { useRouter } from 'expo-router';
import MarkFav from '../MarkFav';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

export default function ProductListItem({ product, index = 0, variant = 'default' }) {
  const router = useRouter();
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  
  // Determine card width based on variant
  const getCardWidth = () => {
    switch (variant) {
      case 'category':
        return width * 0.32; // Even smaller for category products
      case 'compact':
        return width * 0.35;
      default:
        return width * 0.38; // Default size
    }
  };

  // Determine image height based on variant
  const getImageHeight = () => {
    switch (variant) {
      case 'category':
        return 120; // Smaller height for category products
      case 'compact':
        return 130;
      default:
        return 140; // Default height
    }
  };

  // Determine padding based on variant
  const getInfoPadding = () => {
    switch (variant) {
      case 'category':
        return 10; // Smaller padding for category products
      default:
        return 12; // Default padding
    }
  };
  
  useEffect(() => {
    // Staggered animation for each item
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        delay: index * 100,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        delay: index * 100,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        delay: index * 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  // Function to limit the product name to two words
  const truncateName = (name) => {
    if (!name) return '';
    const words = name.split(' ');
    return words.length > 2 ? `${words[0]} ${words[1]}..` : name;
  };

  const handlePress = () => {
    // Add press animation
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start(() => {
      router.push({
        pathname: '/product-details',
        params: product,
      });
    });
  };

  return (
    <Animated.View style={[
      styles.container,
      {
        opacity: fadeAnim,
        transform: [
          { scale: scaleAnim },
          { translateY: slideAnim }
        ]
      }
    ]}>
      <Pressable 
        onPress={handlePress}
        style={({ pressed }) => [
          styles.card,
          { width: getCardWidth() }, // Dynamic width based on variant
          pressed && styles.pressedCard
        ]}
      >
        {/* Favorite Button */}
        <View style={styles.favoriteContainer}>
          <MarkFav product={product} color={Colors.WHITE} />
        </View>
        
        {/* Product Image */}
        <View style={[styles.imageContainer, { height: getImageHeight() }]}>
          <Image 
            source={{ uri: product?.imageUrl }}
            style={styles.productImage}
          />
          {/* Image Overlay */}
          <View style={styles.imageOverlay} />
        </View>
        
        {/* Product Info */}
        <View style={[styles.infoContainer, { padding: getInfoPadding() }]}>
          <Text style={styles.productName}>
            {truncateName(product?.name)}
          </Text>
          
          <Text style={styles.brandName}>
            {product.brand}
          </Text>
          
          {/* Price and Rating */}
          <View style={styles.bottomRow}>
            <View style={styles.priceContainer}>
              <Text style={styles.currency}>₹</Text>
              <Text style={styles.price}>{product?.price}</Text>
            </View>
            
            {/* Rating Stars */}
            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={12} color={Colors.YELLOW} />
              <Text style={styles.rating}>4.5</Text>
            </View>
          </View>
        </View>
      </Pressable>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginRight: 10, // Reduced from 15
    marginVertical: 5,
  },
  card: {
    backgroundColor: Colors.WHITE,
    borderRadius: 18,
    overflow: 'hidden',
    elevation: 6,
    shadowColor: Colors.PRIMARY,
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    // Width is now set dynamically in the component
  },
  pressedCard: {
    transform: [{ scale: 0.98 }],
  },
  favoriteContainer: {
    position: 'absolute',
    top: 10, // Reduced from 12
    right: 10, // Reduced from 12
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.2)',
    borderRadius: 18, // Reduced from 20
    padding: 3, // Reduced from 4
  },
  imageContainer: {
    position: 'relative',
    // Height is now set dynamically in the component
    backgroundColor: Colors.BACKGROUND,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 6, // Reduced padding
  },
  productImage: {
    width: '100%',
    height: '100%',
    resizeMode: 'contain',
    borderRadius: 10, // Slightly smaller radius
  },
  imageOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 40,
    backgroundColor: 'rgba(0,0,0,0.1)',
  },
  infoContainer: {
    // Padding is now set dynamically in the component
  },
  productName: {
    fontFamily: 'outfit-bold',
    fontSize: 15, // Slightly reduced from 16
    color: Colors.BLACK,
    marginBottom: 3, // Reduced margin
    lineHeight: 18,
  },
  brandName: {
    fontFamily: 'outfit',
    fontSize: 11, // Reduced from 12
    color: Colors.GRAY,
    marginBottom: 8, // Reduced margin
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8, // Reduced from 12
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'baseline',
    backgroundColor: Colors.LIGHT_PRIMARY,
    paddingHorizontal: 6, // Reduced from 8
    paddingVertical: 3, // Reduced from 4
    borderRadius: 10, // Reduced from 12
  },
  currency: {
    fontFamily: 'outfit-medium',
    fontSize: 11, // Reduced from 12
    color: Colors.PRIMARY,
  },
  price: {
    fontFamily: 'outfit-bold',
    fontSize: 13, // Reduced from 14
    color: Colors.PRIMARY,
    marginLeft: 2,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
  },
  rating: {
    fontFamily: 'outfit-medium',
    fontSize: 11, // Reduced from 12
    color: Colors.GRAY,
  },
});
