import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc, getDocs } from "firebase/firestore";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAp3EEq-XtdiMgFg41Qe41PJn0pw5d_jTI",
  authDomain: "trade-swift.firebaseapp.com",
  projectId: "trade-swift",
  storageBucket: "trade-swift.appspot.com",
  messagingSenderId: "72444451247",
  appId: "1:72444451247:web:f4e9ad5eef16ed597ab75a",
  measurementId: "G-MRG4HQCNGV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// New Sneakers category
const sneakersCategory = {
  name: "Sneakers",
  imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=100&h=100&fit=crop"
};

// Sneaker products to add
const sneakerProducts = [
  {
    id: "sneakers_001",
    name: "Nike Air Force 1",
    brand: "Nike",
    category: "Sneakers",
    price: "8500",
    location: "Mumbai",
    address: "Bandra West, Mumbai",
    about: "Classic Nike Air Force 1 in white leather. Size 9 (US). Excellent condition with minimal wear. Perfect for casual and street style. Original box included.",
    imageUrl: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=500&fit=crop",
    username: "Arjun Kapoor",
    email: "arjun.kapoor@example.com",
    userImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "sneakers_002",
    name: "Adidas Ultraboost 22",
    brand: "Adidas",
    category: "Sneakers",
    price: "12000",
    location: "Delhi",
    address: "Connaught Place, Delhi",
    about: "Adidas Ultraboost 22 running shoes. Size 10 (US). Great for running and daily wear. Boost technology provides excellent comfort. Used for 6 months.",
    imageUrl: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500&h=500&fit=crop",
    username: "Sahil Sharma",
    email: "sahil.sharma@example.com",
    userImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "sneakers_003",
    name: "Converse Chuck Taylor",
    brand: "Converse",
    category: "Sneakers",
    price: "3500",
    location: "Bangalore",
    address: "Koramangala, Bangalore",
    about: "Classic black Converse Chuck Taylor All Star high-tops. Size 8 (US). Iconic design perfect for casual outfits. Good condition with some natural wear.",
    imageUrl: "https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500&h=500&fit=crop",
    username: "Riya Patel",
    email: "riya.patel@example.com",
    userImage: "https://images.unsplash.com/photo-1494790108755-2616b612b278?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "sneakers_004",
    name: "Puma RS-X",
    brand: "Puma",
    category: "Sneakers",
    price: "6500",
    location: "Chennai",
    address: "T. Nagar, Chennai",
    about: "Puma RS-X retro running shoes in white/blue colorway. Size 9 (US). Chunky dad shoe style with great cushioning. Lightly used, excellent condition.",
    imageUrl: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500&h=500&fit=crop",
    username: "Karthik Raj",
    email: "karthik.raj@example.com",
    userImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "sneakers_005",
    name: "Vans Old Skool",
    brand: "Vans",
    category: "Sneakers",
    price: "4200",
    location: "Pune",
    address: "Koregaon Park, Pune",
    about: "Classic Vans Old Skool in black/white. Size 8.5 (US). Skateboarding heritage with timeless style. Perfect for streetwear and casual looks.",
    imageUrl: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500&h=500&fit=crop",
    username: "Akash Gupta",
    email: "akash.gupta@example.com",
    userImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "sneakers_006",
    name: "Jordan 1 Mid",
    brand: "Nike",
    category: "Sneakers",
    price: "11000",
    location: "Hyderabad",
    address: "Jubilee Hills, Hyderabad",
    about: "Air Jordan 1 Mid in Chicago colorway (red, white, black). Size 9.5 (US). Iconic basketball heritage meets street style. Excellent condition.",
    imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop",
    username: "Vikram Singh",
    email: "vikram.singh@example.com",
    userImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "sneakers_007",
    name: "New Balance 990v5",
    brand: "New Balance",
    category: "Sneakers",
    price: "9500",
    location: "Kolkata",
    address: "Park Street, Kolkata",
    about: "New Balance 990v5 'Made in USA' in grey. Size 10.5 (US). Premium materials and craftsmanship. Great for both running and casual wear.",
    imageUrl: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&h=500&fit=crop",
    username: "Rohan Das",
    email: "rohan.das@example.com",
    userImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "sneakers_008",
    name: "Reebok Classic Leather",
    brand: "Reebok",
    category: "Sneakers",
    price: "3800",
    location: "Ahmedabad",
    address: "Satellite, Ahmedabad",
    about: "Reebok Classic Leather in white. Size 8 (US). Timeless retro design with comfortable fit. Perfect for everyday wear and minimalist style.",
    imageUrl: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500&h=500&fit=crop",
    username: "Harsh Patel",
    email: "harsh.patel@example.com",
    userImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
  }
];

// Function to add sneakers category and products
const addSneakersToFirestore = async () => {
  console.log("Adding Sneakers category and products...");
  
  try {
    // Check if Sneakers category already exists
    const categorySnapshot = await getDocs(collection(db, 'Category'));
    const existingCategories = categorySnapshot.docs.map(doc => doc.data().name);
    
    if (!existingCategories.includes('Sneakers')) {
      // Add Sneakers category
      await setDoc(doc(db, 'Category', sneakersCategory.name), sneakersCategory);
      console.log(`✅ Added category: ${sneakersCategory.name}`);
    } else {
      console.log(`ℹ️  Category 'Sneakers' already exists`);
    }

    // Add sneaker products
    console.log("Adding sneaker products...");
    for (const product of sneakerProducts) {
      await setDoc(doc(db, 'Products', product.id), product);
      console.log(`✅ Added product: ${product.name} - ${product.brand}`);
    }

    console.log("\n🎉 Successfully added Sneakers category and products!");
    console.log(`📊 Summary:`);
    console.log(`   - Added 1 new category: Sneakers`);
    console.log(`   - Added ${sneakerProducts.length} sneaker products`);
    console.log(`   - Brands included: Nike, Adidas, Converse, Puma, Vans, New Balance, Reebok`);
    
  } catch (error) {
    console.error("❌ Error adding sneakers data to Firestore:", error);
  }
};

// Run the function
addSneakersToFirestore();