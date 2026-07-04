import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBesBhoEgNm32Z3WlBm3nbB85OBu15awyU",
  authDomain: "mi-ecommerce-react001.firebaseapp.com",
  projectId: "mi-ecommerce-react001",
  storageBucket: "mi-ecommerce-react001.firebasestorage.app",
  messagingSenderId: "728039752835",
  appId: "1:728039752835:web:e28048833e100cec0847b6"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export { app };