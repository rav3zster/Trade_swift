import { View, Text } from 'react-native'
import React from 'react'
import Entypo from '@expo/vector-icons/Entypo';
import Colors from '../../constants/Colors';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';

export default function ProductSubInfo({product}) {
  return (
    <View style={{
        paddingHorizontal:15,
        paddingVertical: 15,
        backgroundColor: Colors.BACKGROUND
    }}>
      <View style={{
        display:'flex',
        flexDirection:"row",
        gap: 10
      }}>
        <View style={{
            display:'flex',
            flexDirection:'row',
            alignItems:'center',
            backgroundColor:Colors.WHITE,
            padding:15,
            borderRadius:12,
            gap:12,
            flex:1,
            elevation: 2,
            shadowColor: Colors.GRAY,
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 3,
        }}>
          <Entypo name="location" size={24} color={Colors.PRIMARY} />
          <View style={{
              flex:1
          }}>
              <Text style={{
                  fontFamily:'outfit',
                  fontSize:12,
                  color:Colors.GRAY
              }}>Location</Text>
              <Text style={{
                  fontFamily:'outfit-medium',
                  fontSize:16,
                  color: Colors.PRIMARY
              }}>{product.location}</Text>
          </View>
        </View>

        <View style={{
            display:'flex',
            flexDirection:'row',
            alignItems:'center',
            backgroundColor:Colors.WHITE,
            padding:15,
            borderRadius:12,
            gap:12,
            flex:1,
            elevation: 2,
            shadowColor: Colors.GRAY,
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 3,
        }}>
          <MaterialIcons name="branding-watermark" size={24} color={Colors.ACCENT} />
          <View style={{
              flex:1
          }}>
              <Text style={{
                  fontFamily:'outfit',
                  fontSize:12,
                  color:Colors.GRAY
              }}>Brand</Text>
              <Text style={{
                  fontFamily:'outfit-medium',
                  fontSize:16,
                  color: Colors.PRIMARY
              }}>{product.brand}</Text>
          </View>
        </View>
      </View>
      
      <View style={{
        display:'flex',
        flexDirection:"row",
        gap: 10,
        marginTop: 10
      }}>
        <View style={{
            display:'flex',
            flexDirection:'row',
            alignItems:'center',
            backgroundColor:Colors.WHITE,
            padding:15,
            borderRadius:12,
            gap:12,
            flex:1,
            elevation: 2,
            shadowColor: Colors.GRAY,
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 3,
        }}>
          <AntDesign name="tags" size={24} color={Colors.SECONDARY} />
          <View style={{
              flex:1
          }}>
              <Text style={{
                  fontFamily:'outfit',
                  fontSize:12,
                  color:Colors.GRAY
              }}>Category</Text>
              <Text style={{
                  fontFamily:'outfit-medium',
                  fontSize:16,
                  color: Colors.PRIMARY
              }}>{product.category}</Text>
          </View>
        </View>

        <View style={{
            display:'flex',
            flexDirection:'row',
            alignItems:'center',
            backgroundColor:Colors.WHITE,
            padding:15,
            borderRadius:12,
            gap:12,
            flex:1,
            elevation: 2,
            shadowColor: Colors.GRAY,
            shadowOffset: { width: 0, height: 1 },
            shadowOpacity: 0.1,
            shadowRadius: 3,
        }}>
          <Ionicons name="pricetag" size={24} color={Colors.ACCENT} />
          <View style={{
              flex:1
          }}>
              <Text style={{
                  fontFamily:'outfit',
                  fontSize:12,
                  color:Colors.GRAY
              }}>Price</Text>
              <Text style={{
                  fontFamily:'outfit-medium',
                  fontSize:18,
                  color: Colors.ACCENT,
                  fontWeight: '600'
              }}>₹{product.price}</Text>
          </View>
        </View>
      </View>
    </View>
  )
}