import { View, Text, Pressable } from 'react-native'
import React, { useState } from 'react'
import Colors from '../../constants/Colors';

export default function AboutProduct({ product }) {

    const [readMore, setReadMore] = useState(true);

    return (
        <View style={{
            padding: 20,
            backgroundColor: Colors.WHITE,
            marginHorizontal: 15,
            marginVertical: 10,
            borderRadius: 12,
            elevation: 2,
            shadowColor: Colors.GRAY,
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 3,
        }}>
            <Text style={{
                fontFamily: 'outfit-medium',
                fontSize: 20,
                color: Colors.PRIMARY,
                marginBottom: 10,
            }}>About Product</Text>

            <Text numberOfLines={readMore ? 3 : 30} style={{
                fontFamily: 'outfit',
                fontSize: 15,
                lineHeight: 22,
                color: Colors.DARK_GRAY,
                marginBottom: 10
            }}>
                {product.about}
            </Text>

            {product.about && product.about.length > 100 && (
                <Pressable onPress={() => setReadMore(!readMore)}>
                    <Text style={{
                        fontFamily: 'outfit-medium',
                        fontSize: 14,
                        color: Colors.PRIMARY
                    }}>
                        {readMore ? 'Read More...' : 'Show Less...'}
                    </Text>
                </Pressable>
            )}
        </View>
    )
}
