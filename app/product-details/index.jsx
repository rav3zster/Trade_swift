import { View, Text, ScrollView, StyleSheet } from 'react-native'
import React, { useEffect } from 'react'
import { useLocalSearchParams, useNavigation, useRouter } from 'expo-router'
import ProductInfo from '../../components/ProductDetails/ProductInfo';
import ProductSubInfo from '../../components/ProductDetails/ProductSubInfo';
import AboutProduct from '../../components/ProductDetails/AboutProduct';
import OwnerInfo from '../../components/ProductDetails/OwnerInfo';
import { TouchableOpacity } from 'react-native';
import Colors from '../../constants/Colors';
import { useUser } from '@clerk/clerk-expo';
import { collection, doc, getDoc, getDocs, query, setDoc, where } from 'firebase/firestore';
import { db } from '../../config/FirebaseConfig';




export default function ProductDetails() {
    const product=useLocalSearchParams();
    const navigation=useNavigation();
    const{user}=useUser();
    const router=useRouter();
    
    useEffect(()=>{
        navigation.setOptions({
            headerTransparent:true,
            headerTitle:''
        })
    },[])

    /**
     * used to initiate chat between two users
     */
    const InitiateChat = async () => {
      try {
        if (!user?.primaryEmailAddress?.emailAddress) {
          console.log('User not logged in');
          return;
        }

        if (!product?.email) {
          console.log('Product owner email not found');
          return;
        }

        // Don't allow user to message themselves
        if (user?.primaryEmailAddress?.emailAddress === product?.email) {
          console.log('Cannot message yourself');
          return;
        }

        const docId1 = user?.primaryEmailAddress?.emailAddress + '_' + product?.email;
        const docId2 = product?.email + '_' + user?.primaryEmailAddress?.emailAddress;

        const q = query(collection(db,'Chat'), where('id','in',[docId1,docId2]));
        const querySnapshot = await getDocs(q);
        
        querySnapshot.forEach(doc => {
          console.log('Existing chat found:', doc.data());
          router.push({
            pathname: '/chat',
            params: { id: doc.id }
          });
        });

        if (querySnapshot.docs?.length == 0) {
          await setDoc(doc(db,'Chat',docId1), {
            id: docId1,
            users: [
              {
                email: user?.primaryEmailAddress?.emailAddress,
                imageUrl: user?.imageUrl,
                name: user?.fullName
              },
              {
                email: product?.email,
                imageUrl: product?.userImage,
                name: product?.username
              }
            ],
            userIds: [user?.primaryEmailAddress?.emailAddress, product?.email]
          });
          
          console.log('New chat created');
          router.push({
            pathname: '/chat',
            params: { id: docId1 }
          });
        }
      } catch (error) {
        console.error('Error initiating chat:', error);
      }
    }

  return (
    <View style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/*product info*/}
        <ProductInfo product={product}/>
        {/**Product sub info */}
        <ProductSubInfo product={product}/>
        {/*About*/}
        <AboutProduct product={product}/>
        {/*Owner details*/}
        <OwnerInfo product={product} onMessageOwner={InitiateChat}/>
        {/* Bottom padding to ensure content is visible above button */}
        <View style={styles.bottomPadding} />
      </ScrollView>
      
      {/*Buy product button*/}
      <View style={styles.bottomContainer}>
        <TouchableOpacity 
          onPress={InitiateChat}
          style={styles.adoptBtn}
          activeOpacity={0.8}
        >
          <Text style={styles.buttonText}>Buy Product</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.BACKGROUND,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  bottomPadding: {
    height: 100, // Space for the bottom button + safe area
  },
  adoptBtn: {
    padding: 20,
    backgroundColor: Colors.PRIMARY,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 8,
    shadowColor: Colors.PRIMARY,
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  buttonText: {
    fontSize: 18,
    fontFamily: "outfit-medium",
    color: Colors.WHITE,
    fontWeight: '600',
  },
  bottomContainer: {
    position: 'absolute',
    width: '100%',
    bottom: 0,
    backgroundColor: Colors.WHITE,
    borderTopWidth: 1,
    borderTopColor: Colors.LIGHT_GRAY,
  }
})