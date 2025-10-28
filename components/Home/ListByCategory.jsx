import { View, Text, FlatList, ActivityIndicator, StyleSheet, Animated, RefreshControl } from 'react-native';
import React, { useEffect, useState, useRef } from 'react';
import Category from './Category';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../config/FirebaseConfig';
import ProductListItem from './ProductListItem';
import Colors from '../../constants/Colors';
import { Ionicons } from '@expo/vector-icons';

export default function ListByCategory() {
  const [productList, setProductList] = useState([]);
  const [loader, setLoader] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [currentCategory, setCurrentCategory] = useState('Clothing');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    GetProductList('Clothing');
    
    // Start entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  /**
   * Used to get product list on category selection
   * @param {*} category 
   */
  const GetProductList = async (category) => {
    setLoader(true);
    setCurrentCategory(category);
    setProductList([]);

    try {
      const q = query(collection(db, 'Products'), where('category', '==', category));
      const querySnapshot = await getDocs(q);

      const products = [];
      querySnapshot.forEach(doc => {
        products.push({ ...doc.data(), id: doc.id });
      });

      setProductList(products);
    } catch (error) {
      console.error("Error fetching product list: ", error);
    } finally {
      setLoader(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    GetProductList(currentCategory);
  };

  const renderProductItem = ({ item, index }) => (
    <ProductListItem product={item} index={index} variant="category" />
  );

  const renderEmptyState = () => (
    <Animated.View style={[
      styles.emptyContainer,
      {
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }]
      }
    ]}>
      <Ionicons name="search-outline" size={60} color={Colors.GRAY} />
      <Text style={styles.emptyTitle}>No Products Found</Text>
      <Text style={styles.emptySubtitle}>
        No products available in {currentCategory} category
      </Text>
    </Animated.View>
  );

  const renderLoader = () => (
    <View style={styles.loaderContainer}>
      <ActivityIndicator size="large" color={Colors.PRIMARY} />
      <Text style={styles.loaderText}>Loading amazing products...</Text>
    </View>
  );

  return (
    <Animated.View style={[
      styles.container,
      {
        opacity: fadeAnim,
        transform: [{ translateY: slideAnim }]
      }
    ]}>
      {/* Category Selection */}
      <Category category={(value) => GetProductList(value)} />
      
      {/* Products Section Header */}
      <View style={styles.productsHeader}>
        <Text style={styles.productsTitle}>
          {currentCategory} Products
        </Text>
        <Text style={styles.productsCount}>
          {productList.length} items
        </Text>
      </View>

      {/* Products List */}
      {loader ? (
        renderLoader()
      ) : (
        <FlatList
          style={styles.productsList}
          horizontal
          showsHorizontalScrollIndicator={false}
          data={productList}
          renderItem={renderProductItem}
          keyExtractor={(item, index) => item.id || index.toString()}
          contentContainerStyle={styles.listContentContainer}
          ListEmptyComponent={renderEmptyState}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              colors={[Colors.PRIMARY]}
              tintColor={Colors.PRIMARY}
            />
          }
          ItemSeparatorComponent={() => <View style={{ width: 6 }} />}
        />
      )}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.WHITE,
    paddingTop: 10,
  },
  productsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 18,
  },
  productsTitle: {
    fontFamily: 'outfit-bold',
    fontSize: 22,
    color: Colors.PRIMARY,
  },
  productsCount: {
    fontFamily: 'outfit-medium',
    fontSize: 13,
    color: Colors.WHITE,
    backgroundColor: Colors.ACCENT,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 15,
    overflow: 'hidden',
  },
  productsList: {
    marginTop: 5,
  },
  listContentContainer: {
    paddingHorizontal: 16, // Reduced from 18 for better balance with smaller cards
    paddingBottom: 20,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  loaderText: {
    fontFamily: 'outfit',
    fontSize: 16,
    color: Colors.GRAY,
    marginTop: 10,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontFamily: 'outfit-bold',
    fontSize: 20,
    color: Colors.BLACK,
    marginTop: 15,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontFamily: 'outfit',
    fontSize: 14,
    color: Colors.GRAY,
    textAlign: 'center',
    lineHeight: 20,
  },
});
