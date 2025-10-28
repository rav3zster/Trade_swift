import { View, Text, StyleSheet, Pressable, Animated, Dimensions } from 'react-native'
import React, { useRef, useEffect } from 'react'
import { Image } from 'react-native'
import { Link } from 'expo-router'
import Colors from '../../constants/Colors'
import { Ionicons } from '@expo/vector-icons'

const { width } = Dimensions.get('window');

export default function UserItem({ userInfo, index = 0 }) {
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-50)).current;

  useEffect(() => {
    // Staggered entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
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
        duration: 400,
        delay: index * 100,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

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
    ]).start();
  };

  return (
    <Link href={'/chat?id=' + userInfo.docId} asChild>
      <Pressable onPress={handlePress}>
        <Animated.View style={[
          styles.container,
          {
            opacity: fadeAnim,
            transform: [
              { scale: scaleAnim },
              { translateX: slideAnim }
            ]
          }
        ]}>
          {/* User Avatar */}
          <View style={styles.avatarContainer}>
            <Image 
              source={{ uri: userInfo?.imageUrl }}
              style={styles.avatar}
            />
            {/* Online Status Indicator */}
            <View style={styles.onlineIndicator} />
          </View>

          {/* User Info */}
          <View style={styles.userInfo}>
            <Text style={styles.userName}>
              {userInfo?.name}
            </Text>
            <Text style={styles.lastSeen}>
              Active now
            </Text>
          </View>

          {/* Message Icon */}
          <View style={styles.messageIcon}>
            <Ionicons 
              name="chatbubble-outline" 
              size={20} 
              color={Colors.PRIMARY} 
            />
          </View>

          {/* Unread Badge */}
          <View style={styles.unreadBadge}>
            <Text style={styles.unreadText}>2</Text>
          </View>
        </Animated.View>
      </Pressable>
    </Link>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.WHITE,
    marginVertical: 4,
    marginHorizontal: 10,
    paddingVertical: 15,
    paddingHorizontal: 15,
    borderRadius: 16,
    elevation: 2,
    shadowColor: Colors.GRAY,
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  avatarContainer: {
    position: 'relative',
    marginRight: 15,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 2,
    borderColor: Colors.LIGHT_PRIMARY,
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
  userInfo: {
    flex: 1,
    marginRight: 10,
  },
  userName: {
    fontFamily: 'outfit-medium',
    fontSize: 16,
    color: Colors.BLACK,
    marginBottom: 2,
  },
  lastSeen: {
    fontFamily: 'outfit',
    fontSize: 12,
    color: Colors.GREEN,
  },
  messageIcon: {
    backgroundColor: Colors.LIGHT_PRIMARY,
    padding: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  unreadBadge: {
    backgroundColor: Colors.RED,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  unreadText: {
    color: Colors.WHITE,
    fontSize: 12,
    fontFamily: 'outfit-medium',
  },
});