import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  Modal,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
  Pressable,
  ActivityIndicator,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';
import { useRouter } from 'expo-router';

export default function SearchModal({ visible, onClose, searchResults = [], isSearching = false, onSearch }) {
  const [searchQuery, setSearchQuery] = useState('');
  const router = useRouter();

  // Debounce search to optimize performance
  const debounceSearch = useCallback(
    (() => {
      let timeoutId;
      return (query) => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(() => {
          if (query.trim()) {
            onSearch(query);
          } else {
            onSearch('');
          }
        }, 300); // 300ms delay
      };
    })(),
    [] // Remove onSearch from dependencies to prevent infinite loop
  );

  // Only trigger search when searchQuery changes, not on every render
  useEffect(() => {
    debounceSearch(searchQuery);
  }, [searchQuery]); // Remove debounceSearch from dependencies

  // Reset search when modal closes
  useEffect(() => {
    if (!visible) {
      setSearchQuery('');
    }
  }, [visible]);

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearch(searchQuery.trim());
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  const handleClose = () => {
    setSearchQuery('');
    onClose();
  };

  const handleProductPress = (product) => {
    handleClose();
    router.push({
      pathname: '/product-details',
      params: product,
    });
  };

  const handleTagPress = (tag) => {
    setSearchQuery(tag);
  };

  const renderSearchResult = ({ item }) => (
    <Pressable 
      style={styles.resultItem}
      onPress={() => handleProductPress(item)}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.resultImage} />
      <View style={styles.resultInfo}>
        <Text style={styles.resultName} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.resultBrand}>{item.brand}</Text>
        <Text style={styles.resultPrice}>₹{item.price}</Text>
      </View>
      <Ionicons name="chevron-forward" size={20} color={Colors.GRAY} />
    </Pressable>
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      presentationStyle="pageSheet"
      onRequestClose={handleClose}
    >
      <View style={styles.container}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>Search Products</Text>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Ionicons name="close" size={24} color={Colors.PRIMARY} />
          </TouchableOpacity>
        </View>

        {/* Search Input */}
        <View style={styles.searchContainer}>
          <View style={styles.searchInputContainer}>
            <Ionicons name="search" size={20} color={Colors.GRAY} style={styles.searchIcon} />
            <TextInput
              style={styles.searchInput}
              placeholder="Search for products..."
              placeholderTextColor={Colors.GRAY}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onSubmitEditing={handleSearch}
              autoFocus
            />
            {searchQuery.length > 0 && (
              <TouchableOpacity onPress={clearSearch} style={styles.clearButton}>
                <Ionicons name="close-circle" size={20} color={Colors.GRAY} />
              </TouchableOpacity>
            )}
          </View>
          <TouchableOpacity 
            style={[
              styles.searchButton, 
              { backgroundColor: searchQuery ? Colors.PRIMARY : Colors.LIGHT_GRAY }
            ]} 
            onPress={handleSearch}
            disabled={!searchQuery.trim()}
          >
            <Text style={[
              styles.searchButtonText,
              { color: searchQuery ? Colors.WHITE : Colors.GRAY }
            ]}>
              Search
            </Text>
          </TouchableOpacity>
        </View>

        {/* Search Suggestions or Popular Searches */}
        {!searchQuery && (
          <View style={styles.suggestionsContainer}>
            <Text style={styles.suggestionsTitle}>Popular Searches</Text>
            <View style={styles.tagsContainer}>
              {['Electronics', 'Furniture', 'Books', 'Clothes', 'Sports'].map((tag) => (
                <Pressable
                  key={tag}
                  style={styles.tag}
                  onPress={() => handleTagPress(tag)}
                >
                  <Text style={styles.tagText}>{tag}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {/* Search Results */}
        {searchQuery && (
          <View style={styles.resultsContainer}>
            {isSearching ? (
              <View style={styles.loadingContainer}>
                <ActivityIndicator size="large" color={Colors.PRIMARY} />
                <Text style={styles.loadingText}>Searching...</Text>
              </View>
            ) : searchResults.length > 0 ? (
              <>
                <Text style={styles.resultsTitle}>
                  Found {searchResults.length} result{searchResults.length !== 1 ? 's' : ''}
                </Text>
                <FlatList
                  data={searchResults}
                  keyExtractor={(item) => item.id}
                  renderItem={renderSearchResult}
                  style={styles.resultsList}
                  showsVerticalScrollIndicator={false}
                />
              </>
            ) : (
              <View style={styles.noResultsContainer}>
                <Ionicons name="search" size={50} color={Colors.LIGHT_GRAY} />
                <Text style={styles.noResultsTitle}>No products found</Text>
                <Text style={styles.noResultsSubtitle}>
                  Try searching with different keywords
                </Text>
              </View>
            )}
          </View>
        )}

        {/* Quick Actions - only show when not searching */}
        {!searchQuery && (
          <View style={styles.recentContainer}>
            <Text style={styles.recentTitle}>Quick Actions</Text>
            <View style={styles.quickActions}>
              <Pressable style={styles.quickAction}>
                <Ionicons name="time-outline" size={20} color={Colors.PRIMARY} />
                <Text style={styles.quickActionText}>Recent</Text>
              </Pressable>
              <Pressable style={styles.quickAction}>
                <Ionicons name="star-outline" size={20} color={Colors.PRIMARY} />
                <Text style={styles.quickActionText}>Popular</Text>
              </Pressable>
              <Pressable style={styles.quickAction}>
                <Ionicons name="location-outline" size={20} color={Colors.PRIMARY} />
                <Text style={styles.quickActionText}>Nearby</Text>
              </Pressable>
            </View>
          </View>
        )}
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.BACKGROUND,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.LIGHT_GRAY,
  },
  title: {
    fontSize: 24,
    fontFamily: 'outfit-bold',
    color: Colors.PRIMARY,
  },
  closeButton: {
    padding: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
    alignItems: 'center',
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.WHITE,
    borderRadius: 12,
    paddingHorizontal: 15,
    marginRight: 10,
    elevation: 2,
    shadowColor: Colors.GRAY,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  searchIcon: {
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    height: 50,
    fontSize: 16,
    fontFamily: 'outfit',
    color: Colors.PRIMARY,
  },
  clearButton: {
    padding: 5,
  },
  searchButton: {
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderRadius: 12,
  },
  searchButtonText: {
    fontSize: 16,
    fontFamily: 'outfit-medium',
  },
  suggestionsContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  suggestionsTitle: {
    fontSize: 18,
    fontFamily: 'outfit-bold',
    color: Colors.PRIMARY,
    marginBottom: 15,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    backgroundColor: Colors.WHITE,
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    marginRight: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.LIGHT_GRAY,
  },
  tagText: {
    fontSize: 14,
    fontFamily: 'outfit-medium',
    color: Colors.PRIMARY,
  },
  recentContainer: {
    paddingHorizontal: 20,
    paddingVertical: 15,
  },
  recentTitle: {
    fontSize: 18,
    fontFamily: 'outfit-bold',
    color: Colors.PRIMARY,
    marginBottom: 15,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  quickAction: {
    alignItems: 'center',
    backgroundColor: Colors.WHITE,
    padding: 15,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 5,
    elevation: 1,
    shadowColor: Colors.GRAY,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  quickActionText: {
    fontSize: 12,
    fontFamily: 'outfit-medium',
    color: Colors.PRIMARY,
    marginTop: 5,
  },
  resultsContainer: {
    flex: 1,
    paddingHorizontal: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    fontFamily: 'outfit-medium',
    color: Colors.GRAY,
    marginTop: 10,
  },
  resultsTitle: {
    fontSize: 18,
    fontFamily: 'outfit-bold',
    color: Colors.PRIMARY,
    marginBottom: 15,
  },
  resultsList: {
    flex: 1,
  },
  resultItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.WHITE,
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    elevation: 2,
    shadowColor: Colors.GRAY,
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  resultImage: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 15,
    backgroundColor: Colors.BACKGROUND,
  },
  resultInfo: {
    flex: 1,
  },
  resultName: {
    fontSize: 16,
    fontFamily: 'outfit-bold',
    color: Colors.PRIMARY,
    marginBottom: 4,
  },
  resultBrand: {
    fontSize: 12,
    fontFamily: 'outfit',
    color: Colors.GRAY,
    marginBottom: 4,
  },
  resultPrice: {
    fontSize: 14,
    fontFamily: 'outfit-bold',
    color: Colors.ACCENT,
  },
  noResultsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 50,
  },
  noResultsTitle: {
    fontSize: 18,
    fontFamily: 'outfit-bold',
    color: Colors.PRIMARY,
    marginTop: 15,
    marginBottom: 8,
  },
  noResultsSubtitle: {
    fontSize: 14,
    fontFamily: 'outfit',
    color: Colors.GRAY,
    textAlign: 'center',
  },
});