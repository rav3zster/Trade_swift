import { View, Text, Image, Dimensions } from 'react-native'
import React from 'react'
import Colors from '../../constants/Colors'
import Ionicons from '@expo/vector-icons/Ionicons';
import MarkFav from '../MarkFav';

const { width, height } = Dimensions.get('window');

export default function ProductInfo({ product }) {
    return (
        <View style={{ backgroundColor: Colors.WHITE }}>
            <Image source={{ uri: product?.imageUrl }}
                style={{
                    width: '100%',
                    height: height * 0.45, // 45% of screen height
                    resizeMode: 'cover',
                    backgroundColor: Colors.LIGHT_GRAY
                }}
            />
            <View style={{
                padding: 20,
                backgroundColor: Colors.WHITE,
                marginTop: -20,
                borderTopLeftRadius: 20,
                borderTopRightRadius: 20,
                flexDirection: 'row',
                alignItems: 'center',
                justifyContent: 'space-between',
                elevation: 5,
                shadowColor: Colors.BLACK,
                shadowOffset: { width: 0, height: -2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
            }}>
                <View style={{ flex: 1 }}>
                    <Text style={{
                        fontFamily: 'outfit-bold',
                        fontSize: 26,
                        color: Colors.PRIMARY,
                        marginBottom: 5
                    }}>{product.name}</Text>
                    <View style={{
                        flexDirection: 'row',
                        alignItems: 'center',
                        gap: 5
                    }}>
                        <Ionicons name="location" size={16} color={Colors.GRAY} />
                        <Text style={{
                            fontFamily: 'outfit',
                            fontSize: 15,
                            color: Colors.GRAY
                        }}>{product.address}</Text>
                    </View>
                </View>
                <View style={{
                    backgroundColor: Colors.LIGHT_PRIMARY,
                    borderRadius: 25,
                    padding: 8
                }}>
                    <MarkFav product={product}/>
                </View>
            </View>
        </View>
    )
}