import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";
import { onAuthStateChanged } from "firebase/auth";
import { useEffect, useState } from "react";
import { auth } from "./src/config/firebase"; // Pastikan path ini benar

// Import Semua Layar dari folder src/screens
import AddMenuScreen from "./src/screens/AddMenuScreen";
import EditMenuScreen from "./src/screens/EditMenuScreen";
import HomeScreen from "./src/screens/HomeScreen";
import LoginScreen from "./src/screens/LoginScreen";
import RegisterScreen from "./src/screens/RegisterScreen";

const Stack = createStackNavigator();

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Middleware Auth: Mengecek status login user secara real-time [cite: 9]
    const unsubscribe = onAuthStateChanged(auth, (authenticatedUser) => {
      setUser(authenticatedUser ? authenticatedUser : null);
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  if (loading) return null; // Menghindari tampilan kosong saat loading

  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: "#2ecc71" },
          headerTintColor: "#fff",
        }}
      >
        {user ? (
          // Grup Layar yang HANYA bisa diakses jika sudah Login (Otorisasi) [cite: 9]
          <>
            <Stack.Screen
              name="Home"
              component={HomeScreen}
              options={{ title: "Dashboard GoBiz UMKM" }}
            />
            <Stack.Screen
              name="AddMenu"
              component={AddMenuScreen}
              options={{ title: "Tambah Menu Baru" }}
            />
            <Stack.Screen
              name="EditMenu"
              component={EditMenuScreen}
              options={{ title: "Edit Menu" }}
            />
          </>
        ) : (
          // Grup Layar jika user BELUM Login [cite: 8]
          <>
            <Stack.Screen
              name="Login"
              component={LoginScreen}
              options={{ headerShown: false }}
            />
            <Stack.Screen
              name="Register"
              component={RegisterScreen}
              options={{ title: "Daftar Akun GoBiz" }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
