
import { createContext, useState, useEffect, useContext } from "react";
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  createUserWithEmailAndPassword,
} from "firebase/auth";
import { doc, getDoc, getFirestore } from "firebase/firestore";
import { app } from "../firebase/firebaseConfig";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(true);
  const auth = getAuth(app);
  const db = getFirestore(app);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        const userDoc = await getDoc(doc(db, "usuarios", user.uid));
        const userData = userDoc.exists()
          ? userDoc.data()
          : { rol: "user", nombre: "Usuario" };

        setUsuario({ ...user, ...userData });
      } else {
        setUsuario(null);
      }

      setCargando(false);
    });

    return unsubscribe;
  }, [auth, db]);

  const login = (email, password) =>
    signInWithEmailAndPassword(auth, email, password);

  const logout = () => signOut(auth);

  const registro = (email, password) =>
    createUserWithEmailAndPassword(auth, email, password);

  // Obtener el Firebase ID Token del usuario autenticado
  const obtenerToken = async () => {
    const user = auth.currentUser;

    if (!user) {
      throw new Error("No hay un usuario autenticado");
    }

    return await user.getIdToken();
  };

  return (
    <AuthContext.Provider
      value={{
        usuario,
        cargando,
        login,
        logout,
        registro,
        obtenerToken,
      }}
    >
      {!cargando && children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth debe ser usado dentro de un AuthProvider");
  }

  return context;
};
