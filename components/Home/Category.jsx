import { View, Text, FlatList, StyleSheet, Animated, Pressable, Dimensions } from 'react-native'
import React, { useEffect, useState, useRef } from 'react'
import { collection, getDocs } from 'firebase/firestore'
import { db } from './../../config/FirebaseConfig'
import { Image } from 'react-native';
import Colors from './../../constants/Colors'

const { width } = Dimensions.get('window');

export default function Category({ category }) {
  const [categoryList, setCategoryList] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Clothing');
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    GetCategories();
    
    // Start animations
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
  }, [])

  /**
   * Used to Get Category List from database
   */
  const GetCategories = async () => {
    setCategoryList([]);
    const snapshot = await getDocs(collection(db, 'Category'));
    snapshot.forEach((doc) => {
      setCategoryList(categoryList => [...categoryList, doc.data()])
    })
  }

  const handleCategoryPress = (categoryName) => {
    setSelectedCategory(categoryName);
    category(categoryName);
    
    // Add a subtle bounce animation on selection
    Animated.sequence([
      Animated.timing(slideAnim, {
        toValue: -5,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start();
  };

  const renderCategoryItem = ({ item, index }) => {
    const isSelected = selectedCategory === item.name;

    return (
      <Animated.View style={{
        opacity: fadeAnim,
        transform: [{
          translateY: slideAnim
        }]
      }}>
        <Pressable
          onPress={() => handleCategoryPress(item.name)}
          style={({ pressed }) => [
            styles.categoryContainer,
            isSelected && styles.selectedCategoryContainer,
            pressed && styles.pressedCategory
          ]}
        >
          {/* Background for Selected */}
          {isSelected && (
            <View style={styles.gradientBackground} />
          )}
          
          {/* Category Image */}
          <View style={[
            styles.imageContainer,
            isSelected && styles.selectedImageContainer
          ]}>
            <Image 
              source={{ uri: item?.imageUrl }}
              style={styles.categoryImage}
            />
          </View>
          
          {/* Selection Indicator */}
          {isSelected && (
            <View style={styles.selectionIndicator}>
              <Text style={styles.checkMark}>✓</Text>
            </View>
          )}
        </Pressable>
        
        {/* Category Name */}
        <Text style={[
          styles.categoryName,
          isSelected && styles.selectedCategoryName
        ]}>
          {item?.name}
        </Text>
      </Animated.View>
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
        <Text style={styles.sectionTitle}>Categories</Text>
        <Text style={styles.sectionSubtitle}>Choose your favorite category</Text>
      </View>

      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={categoryList}
        keyExtractor={(item, index) => item.name + index}
        renderItem={renderCategoryItem}
        contentContainerStyle={styles.listContainer}
        ItemSeparatorComponent={() => <View style={{ width: 25 }} />}
        snapToInterval={115} // Smooth scrolling with item width + spacing
        decelerationRate="fast"
        bounces={false}
        centerContent={true} // Center content when items don't fill the screen
      />
    </Animated.View>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 30,
    marginBottom: 15,
    backgroundColor: Colors.BACKGROUND,
    paddingVertical: 10,
  },
  headerContainer: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontFamily: "outfit-bold",
    fontSize: 26,
    color: Colors.PRIMARY,
    marginBottom: 6,
  },
  sectionSubtitle: {
    fontFamily: "outfit",
    fontSize: 15,
    color: Colors.GRAY,
    lineHeight: 20,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingVertical: 5,
    flexGrow: 1,
    justifyContent: 'center', // Center items when they don't fill the screen
  },
  categoryContainer: {
    alignItems: 'center',
    borderRadius: 25,
    padding: 12,
    backgroundColor: Colors.WHITE,
    elevation: 3,
    shadowColor: Colors.GRAY,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    width: 100,
    height: 100,
    justifyContent: 'center',
    position: 'relative',
    marginVertical: 5,
  },
  selectedCategoryContainer: {
    elevation: 8,
    shadowOpacity: 0.3,
    transform: [{ scale: 1.05 }],
  },
  pressedCategory: {
    transform: [{ scale: 0.95 }],
  },
  gradientBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderRadius: 25,
    backgroundColor: Colors.PRIMARY,
  },
  imageContainer: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: Colors.LIGHT_PRIMARY,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  selectedImageContainer: {
    borderColor: Colors.WHITE,
    backgroundColor: 'rgba(255,255,255,0.2)',
  },
  categoryImage: {
    width: 55,
    height: 55,
    borderRadius: 27.5,
  },
  selectionIndicator: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: Colors.WHITE,
    borderRadius: 12,
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: Colors.PRIMARY,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  checkMark: {
    color: Colors.PRIMARY,
    fontSize: 14,
    fontWeight: 'bold',
  },
  categoryName: {
    textAlign: 'center',
    fontFamily: 'outfit-medium',
    fontSize: 13,
    color: Colors.BLACK,
    marginTop: 10,
    maxWidth: 100,
    lineHeight: 16,
  },
  selectedCategoryName: {
    color: Colors.PRIMARY,
    fontFamily: 'outfit-bold',
    fontSize: 14,
  },
});
