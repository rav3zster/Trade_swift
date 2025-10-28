import { doc, getDoc, setDoc, updateDoc } from "firebase/firestore"
import { db } from "../config/FirebaseConfig"

const GetCartList = async (user) => { 
    const docSnap = await getDoc(doc(db, 'UserCart', user?.primaryEmailAddress?.emailAddress));
    if (docSnap?.exists()) {
        return docSnap.data();
    } else {
        await setDoc(doc(db, 'UserCart', user?.primaryEmailAddress?.emailAddress), {
            email: user?.primaryEmailAddress?.emailAddress,
            cartItems: []
        })
        return { cartItems: [] };
    }
}

const UpdateCart = async (user, cartItems) => {
    const docRef = doc(db, 'UserCart', user?.primaryEmailAddress?.emailAddress);
    try {
        await updateDoc(docRef, {
            cartItems: cartItems
        })
    } catch (e) {
        console.error("Error updating cart:", e);
    }
}

const AddToCart = async (user, product) => {
    try {
        const cartData = await GetCartList(user);
        const cartItems = cartData?.cartItems || [];
        
        // Check if product already exists in cart
        const existingItemIndex = cartItems.findIndex(item => item.id === product.id);
        
        if (existingItemIndex !== -1) {
            // Update quantity if product exists
            cartItems[existingItemIndex].quantity += 1;
        } else {
            // Add new product to cart
            cartItems.push({
                ...product,
                quantity: 1,
                addedAt: new Date().toISOString()
            });
        }
        
        await UpdateCart(user, cartItems);
        return true;
    } catch (error) {
        console.error("Error adding to cart:", error);
        return false;
    }
}

const RemoveFromCart = async (user, productId) => {
    try {
        const cartData = await GetCartList(user);
        const cartItems = cartData?.cartItems || [];
        const updatedCart = cartItems.filter(item => item.id !== productId);
        await UpdateCart(user, updatedCart);
        return true;
    } catch (error) {
        console.error("Error removing from cart:", error);
        return false;
    }
}

const UpdateCartItemQuantity = async (user, productId, quantity) => {
    try {
        const cartData = await GetCartList(user);
        const cartItems = cartData?.cartItems || [];
        const itemIndex = cartItems.findIndex(item => item.id === productId);
        
        if (itemIndex !== -1) {
            if (quantity <= 0) {
                cartItems.splice(itemIndex, 1); // Remove item if quantity is 0
            } else {
                cartItems[itemIndex].quantity = quantity;
            }
            await UpdateCart(user, cartItems);
        }
        return true;
    } catch (error) {
        console.error("Error updating cart quantity:", error);
        return false;
    }
}

export default {
    GetCartList,
    UpdateCart,
    AddToCart,
    RemoveFromCart,
    UpdateCartItemQuantity
}