import { doc, updateDoc } from "firebase/firestore";
import { useState } from "react";
import { Alert, Button, StyleSheet, TextInput, View } from "react-native";
import { db } from "../config/firebase";

export default function EditMenuScreen({ route, navigation }) {
  // Destructuring item dari route params
  const { item } = route.params;
  const [nama, setNama] = useState(item?.nama || "");
  const [harga, setHarga] = useState(item?.harga ? item.harga.toString() : "");

  const handleUpdate = async () => {
    // Validasi agar data tidak kosong saat disimpan
    if (!nama || !harga) {
      Alert.alert("Peringatan", "Nama dan Harga tidak boleh kosong!");
      return;
    }

    try {
      const menuRef = doc(db, "menus", item.id);
      // Update: Proses kirim data terbaru ke Firebase
      await updateDoc(menuRef, {
        nama: nama,
        harga: Number(harga), // Menggunakan Number agar konsisten sebagai angka
      });
      Alert.alert("Sukses", "Menu GoBiz berhasil diperbarui!");
      navigation.goBack();
    } catch (e) {
      Alert.alert("Error", "Gagal update: " + e.message);
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        placeholder="Nama Menu"
        value={nama}
        onChangeText={setNama}
        style={styles.input}
      />
      <TextInput
        placeholder="Harga"
        value={harga}
        onChangeText={setHarga}
        keyboardType="numeric"
        style={styles.input}
      />
      <Button title="Simpan Perubahan" onPress={handleUpdate} color="#f39c12" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#fff" },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    marginBottom: 20,
    padding: 12,
    borderRadius: 8,
  },
});
