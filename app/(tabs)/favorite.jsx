import { View, Text, FlatList, StyleSheet, ActivityIndicator } from 'react-native';
import React, { useEffect, useState, useCallback } from 'react';
import Shared from './../../Shared/Shared';
import { useUser } from '@clerk/clerk-expo';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../config/FirebaseConfig';
import ProductListItem from './../../components/Home/ProductListItem';
import Colors from '../../constants/Colors';
import { useFocusEffect } from '@react-navigation/native';

export default function Favorite() {

  const { user } = useUser();
  const [favIds, setFavIds] = useState([]);
  const [favProductList,setFavProductList]=useState([]);
  const[loader,setLoader]=useState(false);

  useEffect(() => {
    if (user) {
      GetFavProductIds();
    }
  }, [user]);

  // Refresh favorites when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      if (user) {
        GetFavProductIds();
      }
    }, [user])
  );

  //Fav IDs
  const GetFavProductIds = async () => {
    if (loader) return; // Prevent multiple simultaneous calls
    
    setLoader(true);
    try {
      const result = await Shared.GetFavList(user);
      const favoriteIds = result?.favorites || [];
      setFavIds(favoriteIds);
      await GetFavProductList(favoriteIds);
    } catch (error) {
      console.error("Error getting favorite IDs:", error);
    } finally {
      setLoader(false);
    }
  };

  //Fetch Related Product List
  const GetFavProductList = async (favIds) => {
    setLoader(true);
    setFavProductList([]); // Clear the list first
    
    if (favIds.length === 0) {
      console.log("No favorite product IDs.");
      setLoader(false);
      return; // Exit early if favIds is empty
    }

    try {
      const q = query(collection(db, 'Products'), where('id', 'in', favIds));
      const querySnapshot = await getDocs(q);

      // Collect all products in an array first
      const products = [];
      querySnapshot.forEach((doc) => {
        console.log(doc.data());
        products.push(doc.data());
      });

      // Set all products at once to avoid duplicates
      setFavProductList(products);
    } catch (error) {
      console.error("Error fetching favorite products:", error);
    } finally {
      setLoader(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Favorites</Text>
      {loader ? (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="large" color={Colors.PRIMARY} />
          <Text style={styles.loadingText}>Loading favorites...</Text>
        </View>
      ) : favProductList.length > 0 ? (
        <FlatList 
          onRefresh={GetFavProductIds}
          refreshing={loader}
          data={favProductList}
          numColumns={2}
          contentContainerStyle={styles.listContent}
          columnWrapperStyle={styles.row}
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => `${item.id}-${index}`}
          renderItem={({item,index})=>(
            <View style={styles.productItem}>
              <ProductListItem product={item} index={index} />
            </View>
          )}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyTitle}>No favorites yet</Text>
          <Text style={styles.emptySubtitle}>
            Start adding products to your favorites by tapping the heart icon!
          </Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.BACKGROUND,
    paddingTop: 20,
  },
  title: {
    fontFamily: 'outfit-bold',
    fontSize: 28,
    color: Colors.PRIMARY,
    marginBottom: 20,
    marginHorizontal: 20,
    marginTop: 20,
  },
  loaderContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontFamily: 'outfit-medium',
    fontSize: 16,
    color: Colors.GRAY,
    marginTop: 10,
  },
  listContent: {
    paddingHorizontal: 10,
    paddingBottom: 100,
  },
  row: {
    justifyContent: 'space-around',
  },
  productItem: {
    flex: 1,
    maxWidth: '50%',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyTitle: {
    fontFamily: 'outfit-bold',
    fontSize: 20,
    color: Colors.PRIMARY,
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtitle: {
    fontFamily: 'outfit',
    fontSize: 16,
    color: Colors.GRAY,
    textAlign: 'center',
    lineHeight: 24,
  },
});
