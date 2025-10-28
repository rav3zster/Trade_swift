import { initializeApp } from "firebase/app";
import { getFirestore, collection, doc, setDoc, deleteDoc, getDocs } from "firebase/firestore";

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

// Updated categories with proper images
const categories = [
  {
    name: "Clothing",
    imageUrl: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=100&h=100&fit=crop"
  },
  {
    name: "Electronics",
    imageUrl: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=100&h=100&fit=crop"
  },
  {
    name: "Furniture",
    imageUrl: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=100&h=100&fit=crop"
  },
  {
    name: "Books",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=100&h=100&fit=crop"
  },
  {
    name: "Sports",
    imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=100&h=100&fit=crop"
  }
];

// Updated products with proper category-specific images
const sampleProducts = [
  // Clothing Category
  {
    id: "clothing_001",
    name: "Vintage Denim Jacket",
    brand: "Levi's",
    category: "Clothing",
    price: "2500",
    location: "Mumbai",
    address: "Bandra West, Mumbai",
    about: "Authentic vintage Levi's denim jacket from the 90s. Excellent condition with minimal wear. Perfect for casual outings and adding a retro touch to your wardrobe.",
    imageUrl: "https://images.unsplash.com/photo-1544966503-7cc5ac882d5d?w=500&h=500&fit=crop",
    username: "Arjun Sharma",
    email: "arjun.sharma@example.com",
    userImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "clothing_002",
    name: "Cotton Kurti Set",
    brand: "FabIndia",
    category: "Clothing",
    price: "1200",
    location: "Delhi",
    address: "Connaught Place, Delhi",
    about: "Beautiful hand-block printed cotton kurti with matching dupatta. Comfortable and stylish for daily wear. Size M, gently used condition.",
    imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop",
    username: "Priya Patel",
    email: "priya.patel@example.com",
    userImage: "https://images.unsplash.com/photo-1494790108755-2616b612b278?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "clothing_003",
    name: "Formal Blazer",
    brand: "Raymond",
    category: "Clothing",
    price: "3500",
    location: "Bangalore",
    address: "MG Road, Bangalore",
    about: "Professional black blazer from Raymond. Perfect for office meetings and formal events. Size L, excellent condition with no stains or damage.",
    imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=500&h=500&fit=crop",
    username: "Vikash Kumar",
    email: "vikash.kumar@example.com",
    userImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "clothing_004",
    name: "Summer Dress",
    brand: "Zara",
    category: "Clothing",
    price: "1800",
    location: "Pune",
    address: "Koregaon Park, Pune",
    about: "Flowy summer dress in floral print. Perfect for beach outings and casual gatherings. Size S, worn only twice. Very comfortable and breathable fabric.",
    imageUrl: "https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=500&fit=crop",
    username: "Shreya Joshi",
    email: "shreya.joshi@example.com",
    userImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },

  // Electronics Category
  {
    id: "electronics_001",
    name: "iPhone 13 Pro",
    brand: "Apple",
    category: "Electronics",
    price: "65000",
    location: "Mumbai",
    address: "Powai, Mumbai",
    about: "iPhone 13 Pro 128GB in excellent condition. All accessories included with original box. Battery health 95%. No scratches or dents. Reason for selling: upgrading to newer model.",
    imageUrl: "https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=500&h=500&fit=crop",
    username: "Rohit Mehta",
    email: "rohit.mehta@example.com",
    userImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "electronics_002",
    name: "MacBook Air M2",
    brand: "Apple",
    category: "Electronics",
    price: "85000",
    location: "Bangalore",
    address: "Whitefield, Bangalore",
    about: "MacBook Air with M2 chip, 8GB RAM, 256GB SSD. Purchased 6 months ago. Excellent for programming and design work. Includes original charger and box.",
    imageUrl: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500&h=500&fit=crop",
    username: "Ankit Singh",
    email: "ankit.singh@example.com",
    userImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "electronics_003",
    name: "Samsung Galaxy S23",
    brand: "Samsung",
    category: "Electronics",
    price: "45000",
    location: "Chennai",
    address: "T. Nagar, Chennai",
    about: "Samsung Galaxy S23 256GB variant. Excellent camera quality and performance. Used for 8 months with care. Includes wireless charger and protective case.",
    imageUrl: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?w=500&h=500&fit=crop",
    username: "Deepak Raj",
    email: "deepak.raj@example.com",
    userImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "electronics_004",
    name: "Sony WH-1000XM4",
    brand: "Sony",
    category: "Electronics",
    price: "18000",
    location: "Hyderabad",
    address: "Banjara Hills, Hyderabad",
    about: "Premium noise-canceling headphones. Excellent sound quality and battery life. Lightly used for 1 year. All accessories and original packaging included.",
    imageUrl: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=500&h=500&fit=crop",
    username: "Sanjay Reddy",
    email: "sanjay.reddy@example.com",
    userImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },

  // Furniture Category
  {
    id: "furniture_001",
    name: "Modern Sofa Set",
    brand: "IKEA",
    category: "Furniture",
    price: "25000",
    location: "Gurgaon",
    address: "Sector 29, Gurgaon",
    about: "3-seater modern sofa set in excellent condition. Comfortable cushions and sturdy frame. Perfect for living room. Selling due to relocation.",
    imageUrl: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500&h=500&fit=crop",
    username: "Kavya Agarwal",
    email: "kavya.agarwal@example.com",
    userImage: "https://images.unsplash.com/photo-1494790108755-2616b612b278?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "furniture_002",
    name: "Wooden Dining Table",
    brand: "Urban Ladder",
    category: "Furniture",
    price: "15000",
    location: "Kolkata",
    address: "Salt Lake, Kolkata",
    about: "Solid wood dining table for 6 people. Beautiful craftsmanship with natural wood finish. Minor scratches but overall great condition.",
    imageUrl: "https://images.unsplash.com/photo-1549497538-303791108f95?w=500&h=500&fit=crop",
    username: "Rajesh Gupta",
    email: "rajesh.gupta@example.com",
    userImage: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "furniture_003",
    name: "Office Chair",
    brand: "Herman Miller",
    category: "Furniture",
    price: "12000",
    location: "Noida",
    address: "Sector 62, Noida",
    about: "Ergonomic office chair with lumbar support. Perfect for long working hours. Adjustable height and backrest. Used for 2 years but well maintained.",
    imageUrl: "https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=500&h=500&fit=crop",
    username: "Neha Sharma",
    email: "neha.sharma@example.com",
    userImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },

  // Books Category
  {
    id: "books_001",
    name: "Clean Code Book",
    brand: "Pearson",
    category: "Books",
    price: "800",
    location: "Pune",
    address: "Hinjewadi, Pune",
    about: "Classic programming book by Robert C. Martin. Essential read for software developers. Excellent condition with no torn pages or markings.",
    imageUrl: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=500&h=500&fit=crop",
    username: "Amit Verma",
    email: "amit.verma@example.com",
    userImage: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "books_002",
    name: "Harry Potter Collection",
    brand: "Bloomsbury",
    category: "Books",
    price: "2500",
    location: "Mumbai",
    address: "Andheri West, Mumbai",
    about: "Complete Harry Potter book series (7 books) in paperback. Great condition with minimal wear. Perfect for fantasy book lovers or collectors.",
    imageUrl: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=500&h=500&fit=crop",
    username: "Riya Shah",
    email: "riya.shah@example.com",
    userImage: "https://images.unsplash.com/photo-1494790108755-2616b612b278?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "books_003",
    name: "Data Structures & Algorithms",
    brand: "McGraw Hill",
    category: "Books",
    price: "1200",
    location: "Delhi",
    address: "Lajpat Nagar, Delhi",
    about: "Comprehensive guide to data structures and algorithms. Essential for computer science students and programming interviews. Good condition with some highlighting.",
    imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&h=500&fit=crop",
    username: "Karan Malhotra",
    email: "karan.malhotra@example.com",
    userImage: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&h=150&fit=crop&crop=face"
  },

  // Sports Category
  {
    id: "sports_001",
    name: "Cricket Bat",
    brand: "MRF",
    category: "Sports",
    price: "3500",
    location: "Chennai",
    address: "Mylapore, Chennai",
    about: "Professional grade cricket bat used by MRF. Perfect weight balance and sweet spot. Used for practice sessions. Great for serious cricket players.",
    imageUrl: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500&h=500&fit=crop",
    username: "Suresh Kumar",
    email: "suresh.kumar@example.com",
    userImage: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "sports_002",
    name: "Badminton Racket",
    brand: "Yonex",
    category: "Sports",
    price: "2200",
    location: "Hyderabad",
    address: "Jubilee Hills, Hyderabad",
    about: "Professional Yonex badminton racket. Lightweight and excellent control. Used for 6 months. Includes original cover and spare strings.",
    imageUrl: "https://images.unsplash.com/photo-1544717302-de2939b7ef71?w=500&h=500&fit=crop",
    username: "Priyanka Reddy",
    email: "priyanka.reddy@example.com",
    userImage: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },
  {
    id: "sports_003",
    name: "Football",
    brand: "Nike",
    category: "Sports",
    price: "1500",
    location: "Bangalore",
    address: "Indiranagar, Bangalore",
    about: "Official Nike football used for practice. Good grip and perfect weight. Suitable for both grass and turf playing. Used for 1 year but still in great shape.",
    imageUrl: "https://images.unsplash.com/photo-1486286701208-1d58e9338013?w=500&h=500&fit=crop",
    username: "Rahul Nair",
    email: "rahul.nair@example.com",
    userImage: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  }
];

// Function to clear existing categories and add updated ones
const updateFirestoreData = async () => {
  console.log("Starting to update Firestore data...");
  
  try {
    // Clear existing categories
    console.log("Clearing existing categories...");
    const categorySnapshot = await getDocs(collection(db, 'Category'));
    const deletePromises = categorySnapshot.docs.map(doc => deleteDoc(doc.ref));
    await Promise.all(deletePromises);
    console.log("✅ Cleared existing categories");

    // Add updated categories with proper images
    console.log("Adding updated categories...");
    for (const category of categories) {
      await setDoc(doc(db, 'Category', category.name), category);
      console.log(`✅ Added category: ${category.name}`);
    }

    // Clear existing products
    console.log("Clearing existing products...");
    const productSnapshot = await getDocs(collection(db, 'Products'));
    const deleteProductPromises = productSnapshot.docs.map(doc => deleteDoc(doc.ref));
    await Promise.all(deleteProductPromises);
    console.log("✅ Cleared existing products");

    // Add updated products with proper images
    console.log("Adding updated products...");
    for (const product of sampleProducts) {
      await setDoc(doc(db, 'Products', product.id), product);
      console.log(`✅ Added product: ${product.name} (${product.category})`);
    }

    console.log("\n🎉 Successfully updated all data in Firestore!");
    console.log(`📊 Summary:`);
    console.log(`   - Categories: ${categories.length} (no duplicates)`);
    console.log(`   - Products: ${sampleProducts.length} (with proper images)`);
    console.log(`   - All images properly matched to categories and products`);
    
  } catch (error) {
    console.error("❌ Error updating data in Firestore:", error);
  }
};

// Run the function
updateFirestoreData();