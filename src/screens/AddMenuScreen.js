import { addDoc, collection } from "firebase/firestore";
import { useState } from "react";
import { Alert, Button, StyleSheet, TextInput, View } from "react-native";
import { db } from "../config/firebase";

export default function AddMenuScreen({ navigation }) {
  // Gunakan nama dan harga agar sinkron dengan HomeScreen & EditScreen
  const [nama, setNama] = useState("");
  const [harga, setHarga] = useState("");

  const handleAdd = async () => {
    // Validasi input wajib ada untuk UAS agar aplikasi terlihat profesional
    if (!nama || !harga) {
      Alert.alert("Peringatan", "Isi semua data menu makanan!");
      return;
    }

    try {
      // Create: Menambah data ke koleksi "menus"
      await addDoc(collection(db, "menus"), {
        nama: nama,
        harga: Number(harga), // Simpan sebagai angka agar bisa dihitung nantinya
        createdAt: new Date(),
      });

      Alert.alert("Sukses", "Menu baru berhasil ditambahkan!");
      navigation.goBack(); // Otomatis kembali ke Home setelah simpan
    } catch (e) {
      Alert.alert("Error", "Gagal menambah data: " + e.message);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nama Menu (Contoh: Ayam Bakar)"
        value={nama}
        onChangeText={setNama}
        style={styles.input}
      />
      <TextInput
        placeholder="Harga (Contoh: 15000)"
        value={harga}
        onChangeText={setHarga}
        keyboardType="numeric"
        style={styles.input}
      />
      <Button title="Tambah Menu" onPress={handleAdd} color="#2ecc71" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    padding: 12,
    marginBottom: 20,
    borderRadius: 8,
  },
});
