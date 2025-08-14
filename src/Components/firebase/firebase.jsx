// firebase.js

// ✅ Import required Firebase services
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";
import { getFirestore, collection, getDocs } from "firebase/firestore";

// ✅ Your Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBIVQd3W_CufJoD-GsI-AifZIrIKpF7TFY",
  authDomain: "clone-olx-6ce22.firebaseapp.com",
  projectId: "clone-olx-6ce22",
  storageBucket: "clone-olx-6ce22.appspot.com", // fixed from ".firebasestorage.app" → ".appspot.com"
  messagingSenderId: "93854864612",
  appId: "1:93854864612:web:c45f2b16fb835277b8c8f1",
  measurementId: "G-TFEW7XJJSE"
};

// ✅ Initialize Firebase
const app = initializeApp(firebaseConfig);

// ✅ Firebase services
const auth = getAuth(app);
const provider = new GoogleAuthProvider();
const storage = getStorage(app);
const fireStore = getFirestore(app);

// ✅ Function to fetch products from Firestore
const fetchFromFirestore = async () => {
  try {
    const productsCollection = collection(fireStore, "products");
    const productSnapshot = await getDocs(productsCollection);
    const productList = productSnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
    }));
    console.log("Fetched products from Firestore:", productList);
    return productList;
  } catch (error) {
    console.error("Error fetching products from Firestore:", error);
    return [];
  }
};

// ✅ Export for use in other files
export {
  auth,
  provider,
  storage,
  fireStore,
  fetchFromFirestore
};
