import { View, Text, StyleSheet, ScrollView, Dimensions, Animated } from 'react-native';
import React, { useRef, useEffect, useState, useCallback } from 'react';
import Header from '../../components/Home/Header';
import Slider from '../../components/Home/Slider';
import ListByCategory from '../../components/Home/ListByCategory';
import FontAwesome from '@expo/vector-icons/FontAwesome';
import Colors from '../../constants/Colors';
import { TouchableOpacity, Pressable } from 'react-native';
import { Link, router } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { useUser } from '@clerk/clerk-expo';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../config/FirebaseConfig';
import Shared from '../../Shared/Shared';
import CartShared from '../../Shared/CartShared';
import SearchModal from '../../components/Home/SearchModal';

const { width } = Dimensions.get('window');

export default function Home() {
  const { user } = useUser();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  
  // State for activity stats
  const [activityStats, setActivityStats] = useState({
    products: 0,
    favorites: 0,
    messages: 0
  });
  const [searchModalVisible, setSearchModalVisible] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [allProducts, setAllProducts] = useState([]); // Cache all products for faster search

  useEffect(() => {
    // Entrance animations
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

    // Load activity stats when user is available
    if (user) {
      loadActivityStats();
      loadAllProducts(); // Load products for search
    }
  }, [user]);

  // Refresh stats when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      if (user) {
        loadActivityStats();
        loadAllProducts(); // Refresh products cache
      }
    }, [user])
  );

  const loadActivityStats = async () => {
    try {
      // Get user's products count
      const productsQuery = query(
        collection(db, 'Products'), 
        where('userName', '==', user?.fullName)
      );
      const productsSnapshot = await getDocs(productsQuery);
      const productsCount = productsSnapshot.size;

      // Get user's favorites count
      const favData = await Shared.GetFavList(user);
      const favoritesCount = favData?.favorites?.length || 0;

      // Get user's messages/chats count
      const chatsQuery = query(
        collection(db, 'Chat'),
        where('userIds', 'array-contains', user?.primaryEmailAddress?.emailAddress)
      );
      const chatsSnapshot = await getDocs(chatsQuery);
      const messagesCount = chatsSnapshot.size;

      setActivityStats({
        products: productsCount,
        favorites: favoritesCount,
        messages: messagesCount
      });
    } catch (error) {
      console.error('Error loading activity stats:', error);
    }
  };

  const handleSearch = () => {
    setSearchModalVisible(true);
  };

  const loadAllProducts = async () => {
    try {
      const productsRef = collection(db, 'Products');
      const productsSnapshot = await getDocs(productsRef);
      
      const products = [];
      productsSnapshot.forEach((doc) => {
        products.push({ id: doc.id, ...doc.data() });
      });

      setAllProducts(products);
    } catch (error) {
      console.error('Error loading products:', error);
    }
  };

  const handleSearchQuery = useCallback(async (query) => {
    if (!query.trim()) {
      setSearchResults([]);
      return;
    }

    setIsSearching(true);
    
    try {
      // Use cached products for faster search
      const searchTerm = query.toLowerCase();
      const filteredProducts = allProducts.filter(product => {
        return (
          product.name?.toLowerCase().includes(searchTerm) ||
          product.brand?.toLowerCase().includes(searchTerm) ||
          product.category?.toLowerCase().includes(searchTerm) ||
          product.about?.toLowerCase().includes(searchTerm)
        );
      });

      // Sort by relevance (exact matches first)
      const sortedProducts = filteredProducts.sort((a, b) => {
        const aNameMatch = a.name?.toLowerCase().startsWith(searchTerm);
        const bNameMatch = b.name?.toLowerCase().startsWith(searchTerm);
        
        if (aNameMatch && !bNameMatch) return -1;
        if (!aNameMatch && bNameMatch) return 1;
        return 0;
      });

      setSearchResults(sortedProducts);
    } catch (error) {
      console.error('Search error:', error);
      setSearchResults([]);
    } finally {
      setIsSearching(false);
    }
  }, [allProducts]); // Only depend on allProducts

  const handleMessages = () => {
    router.push('/(tabs)/inbox');
  };

  const handleProfile = () => {
    router.push('/(tabs)/profile');
  };

  return (
    <View style={styles.container}>
      {/* Background Pattern */}
      <View style={styles.backgroundPattern} />
      
      <ScrollView
        style={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Header Section */}
        <Animated.View style={[
          styles.headerSection,
          {
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }]
          }
        ]}>
          <Header />
        </Animated.View>

        {/* Featured Section */}
        <Animated.View style={[
          styles.featuredSection,
          {
            opacity: fadeAnim,
            transform: [{
              translateY: slideAnim.interpolate({
                inputRange: [0, 30],
                outputRange: [0, 30]
              })
            }]
          }
        ]}>
          <Slider />
        </Animated.View>

        {/* Quick Actions Card */}
        <Animated.View style={[
          styles.quickActionsCard,
          {
            opacity: fadeAnim,
            transform: [{
              translateY: slideAnim.interpolate({
                inputRange: [0, 30],
                outputRange: [0, 40]
              })
            }]
          }
        ]}>
          <View style={styles.quickActionsHeader}>
            <Text style={styles.quickActionsTitle}>Quick Actions</Text>
            <Ionicons name="flash" size={20} color={Colors.ACCENT} />
          </View>
          
          <View style={styles.quickActionsGrid}>
            <Link href={'/add-new-product'} asChild>
              <Pressable style={styles.actionButton}>
                <View style={styles.actionIconContainer}>
                  <Ionicons name="add-circle" size={24} color={Colors.WHITE} />
                </View>
                <Text style={styles.actionText}>Add Product</Text>
              </Pressable>
            </Link>
            
            <Pressable style={styles.actionButton} onPress={handleSearch}>
              <View style={[styles.actionIconContainer, { backgroundColor: Colors.INFO }]}>
                <Ionicons name="search" size={24} color={Colors.WHITE} />
              </View>
              <Text style={styles.actionText}>Search</Text>
            </Pressable>
            
            <Pressable style={styles.actionButton} onPress={handleProfile}>
              <View style={[styles.actionIconContainer, { backgroundColor: Colors.SUCCESS }]}>
                <Ionicons name="person" size={24} color={Colors.WHITE} />
              </View>
              <Text style={styles.actionText}>Profile</Text>
            </Pressable>
            
            <Pressable style={styles.actionButton} onPress={handleMessages}>
              <View style={[styles.actionIconContainer, { backgroundColor: Colors.WARNING }]}>
                <Ionicons name="chatbubble" size={24} color={Colors.WHITE} />
              </View>
              <Text style={styles.actionText}>Messages</Text>
            </Pressable>
          </View>
        </Animated.View>

        {/* Products Section */}
        <Animated.View style={[
          styles.productsSection,
          {
            opacity: fadeAnim,
            transform: [{
              translateY: slideAnim.interpolate({
                inputRange: [0, 30],
                outputRange: [0, 50]
              })
            }]
          }
        ]}>
          <ListByCategory />
        </Animated.View>

        {/* Stats Card */}
        <Animated.View style={[
          styles.statsCard,
          {
            opacity: fadeAnim,
            transform: [{
              translateY: slideAnim.interpolate({
                inputRange: [0, 30],
                outputRange: [0, 60]
              })
            }]
          }
        ]}>
          <Text style={styles.statsTitle}>Your Activity</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{activityStats.products}</Text>
              <Text style={styles.statLabel}>Products</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{activityStats.favorites}</Text>
              <Text style={styles.statLabel}>Favorites</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{activityStats.messages}</Text>
              <Text style={styles.statLabel}>Chats</Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Search Modal */}
      <SearchModal
        visible={searchModalVisible}
        onClose={() => {
          setSearchModalVisible(false);
          setSearchResults([]);
        }}
        onSearch={handleSearchQuery}
        searchResults={searchResults}
        isSearching={isSearching}
      />
    </View>
  );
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
    height: 200,
    backgroundColor: Colors.PRIMARY,
    opacity: 0.03,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  scrollContainer: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  headerSection: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  featuredSection: {
    marginTop: 10,
  },
  quickActionsCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: Colors.WHITE,
    borderRadius: 20,
    padding: 20,
    elevation: 3,
    shadowColor: Colors.PRIMARY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  quickActionsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  quickActionsTitle: {
    fontSize: 18,
    fontFamily: 'outfit-bold',
    color: Colors.PRIMARY,
  },
  quickActionsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionButton: {
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  actionIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: Colors.ACCENT,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  actionText: {
    fontSize: 12,
    fontFamily: 'outfit-medium',
    color: Colors.PRIMARY,
    textAlign: 'center',
  },
  productsSection: {
    marginTop: 20,
    paddingHorizontal: 20,
  },
  statsCard: {
    marginHorizontal: 20,
    marginTop: 20,
    backgroundColor: Colors.WHITE,
    borderRadius: 20,
    padding: 20,
    elevation: 3,
    shadowColor: Colors.PRIMARY,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  statsTitle: {
    fontSize: 18,
    fontFamily: 'outfit-bold',
    color: Colors.PRIMARY,
    marginBottom: 15,
    textAlign: 'center',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statNumber: {
    fontSize: 24,
    fontFamily: 'outfit-bold',
    color: Colors.ACCENT,
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 12,
    fontFamily: 'outfit-medium',
    color: Colors.GRAY,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: Colors.LIGHT_GRAY,
    marginHorizontal: 10,
  },
});
