import { signOut } from "firebase/auth";
import { collection, deleteDoc, doc, onSnapshot } from "firebase/firestore";
import { useEffect, useState } from "react";
import {
  Alert,
  Button,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { auth, db } from "../config/firebase";

export default function HomeScreen({ navigation }) {
  const [menus, setMenus] = useState([]);

  useEffect(() => {
    // Read: Mengambil data menu secara Real-time
    const unsubscribe = onSnapshot(collection(db, "menus"), (snapshot) => {
      setMenus(snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() })));
    });
    return () => unsubscribe();
  }, []);

  const handleDelete = (id) => {
    // Delete: Hapus data dengan konfirmasi
    Alert.alert("Hapus Menu", "Apakah anda yakin ingin menghapus ini?", [
      { text: "Batal", style: "cancel" },
      {
        text: "Hapus",
        onPress: async () => await deleteDoc(doc(db, "menus", id)),
        style: "destructive",
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Button
          title="Tambah Menu Makanan"
          onPress={() => navigation.navigate("AddMenu")}
          color="#2ecc71"
        />
      </View>

      <FlatList
        data={menus}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <View>
              <Text style={styles.menuTitle}>{item.nama}</Text>
              <Text style={styles.menuPrice}>Rp{item.harga}</Text>
            </View>
            <View style={styles.actionGroup}>
              {/* Penting: Mengirim 'item' ke layar Edit */}
              <TouchableOpacity
                onPress={() => navigation.navigate("EditMenu", { item: item })}
              >
                <Text style={styles.editText}>Edit</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleDelete(item.id)}>
                <Text style={styles.deleteText}>Hapus</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
      <View style={styles.footer}>
        <Button title="Logout" onPress={() => signOut(auth)} color="#e74c3c" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  header: { marginBottom: 15 },
  item: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 15,
    borderBottomWidth: 1,
    borderColor: "#eee",
  },
  menuTitle: { fontWeight: "bold", fontSize: 16 },
  menuPrice: { color: "#666" },
  actionGroup: { flexDirection: "row", alignItems: "center" },
  editText: { color: "#3498db", marginRight: 15, fontWeight: "bold" },
  deleteText: { color: "#e74c3c", fontWeight: "bold" },
  footer: { marginTop: 20 },
});
