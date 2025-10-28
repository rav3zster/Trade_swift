import { View, Text, Image, StyleSheet, Pressable } from 'react-native'
import React from 'react'
import Colors from '../../constants/Colors'
import Ionicons from '@expo/vector-icons/Ionicons';

export default function OwnerInfo({ product, onMessageOwner }) {
    return (
        <Pressable 
            style={({ pressed }) => [
                styles.container,
                pressed && styles.pressedContainer
            ]}
            onPress={onMessageOwner}
        >
            <View style={styles.ownerContent}>
                <Image source={{ uri: product?.userImage }}
                    style={styles.ownerImage} />
                <View style={styles.ownerTextContainer}>
                    <Text style={styles.ownerName}>{product?.username}</Text>
                    <Text style={styles.ownerLabel}>Product Owner</Text>
                </View>
            </View>
            <View style={styles.messageIconContainer}>
                <Ionicons name="chatbubble" size={20} color={Colors.PRIMARY} />
                <Text style={styles.messageText}>Message</Text>
            </View>
        </Pressable>
    )
}
const styles = StyleSheet.create({
    container: {
        marginHorizontal: 15,
        marginVertical: 10,
        flexDirection: "row",
        alignItems: 'center',
        justifyContent: 'space-between',
        borderWidth: 1,
        borderColor: Colors.LIGHT_GRAY,
        borderRadius: 15,
        padding: 20,
        backgroundColor: Colors.WHITE,
        elevation: 3,
        shadowColor: Colors.GRAY,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.15,
        shadowRadius: 4,
    },
    pressedContainer: {
        backgroundColor: Colors.LIGHT_PRIMARY,
        transform: [{ scale: 0.98 }],
    },
    ownerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        flex: 1,
    },
    ownerImage: {
        width: 55,
        height: 55,
        borderRadius: 27.5,
        marginRight: 15,
        borderWidth: 2,
        borderColor: Colors.LIGHT_GRAY,
    },
    ownerTextContainer: {
        flex: 1,
    },
    ownerName: {
        fontFamily: 'outfit-medium',
        fontSize: 18,
        color: Colors.PRIMARY,
        marginBottom: 3,
    },
    ownerLabel: {
        fontFamily: 'outfit',
        fontSize: 13,
        color: Colors.GRAY,
    },
    messageIconContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: Colors.PRIMARY,
        paddingVertical: 10,
        paddingHorizontal: 15,
        borderRadius: 25,
        gap: 8,
        elevation: 2,
        shadowColor: Colors.PRIMARY,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 2,
    },
    messageText: {
        fontFamily: 'outfit-medium',
        fontSize: 13,
        color: Colors.WHITE,
        fontWeight: '600',
    },
});