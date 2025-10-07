import React, { useState } from "react";
import { 
  View, Text, TextInput, Button, Modal, TouchableOpacity, StyleSheet, ScrollView 
} from "react-native";

export default function Tour() {
  const [modalVisible, setModalVisible] = useState(false);
  const [tours, setTours] = useState([]);

  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [duracionHoras, setDuracionHoras] = useState("");
  const [fecha, setFecha] = useState("");

  const openModal = () => setModalVisible(true);
  const closeModal = () => setModalVisible(false);

  const handleSubmit = () => {
    const nuevoTour = { 
      id: Date.now().toString(),
      nombre, descripcion, precio, duracionHoras, fecha 
    };
    setTours([...tours, nuevoTour]);
    setNombre(""); setDescripcion(""); setPrecio(""); setDuracionHoras(""); setFecha("");
    closeModal();
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>🌍 Gestión de Tours</Text>
        <View style={styles.headerButtons}>
          <TouchableOpacity style={styles.btnPrimary} onPress={openModal}>
            <Text style={styles.btnText}>➕ Nuevo Tour</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.btnSecondary} onPress={() => console.log("Ir a Inicio")}>
            <Text style={styles.btnText}>Inicio</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Lista de tours */}
      <ScrollView style={styles.toursGrid}>
        {tours.length === 0 ? (
          <Text style={{ color: "gray", textAlign: "center", marginTop: 20 }}>
            No hay tours aún...
          </Text>
        ) : (
          tours.map((tour) => (
            <View key={tour.id} style={styles.tourCard}>
              <Text style={styles.tourTitle}>{tour.nombre}</Text>
              <Text style={styles.tourDesc}>{tour.descripcion}</Text>
              <Text style={styles.tourInfo}>💲 {tour.precio} USD</Text>
              <Text style={styles.tourInfo}>⏱ {tour.duracionHoras} horas</Text>
              <Text style={styles.tourInfo}>📅 {tour.fecha}</Text>
            </View>
          ))
        )}
      </ScrollView>

      {/* Modal */}
      <Modal visible={modalVisible} animationType="slide">
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>Nuevo Tour</Text>
            <TouchableOpacity onPress={closeModal}>
              <Text style={styles.close}>✖</Text>
            </TouchableOpacity>
          </View>

          <ScrollView>
            <TextInput
              style={styles.input}
              placeholder="Nombre del Tour"
              value={nombre}
              onChangeText={setNombre}
            />
            <TextInput
              style={[styles.input, { height: 80 }]}
              placeholder="Descripción"
              value={descripcion}
              onChangeText={setDescripcion}
              multiline
            />
            <TextInput
              style={styles.input}
              placeholder="Precio (USD)"
              keyboardType="numeric"
              value={precio}
              onChangeText={setPrecio}
            />
            <TextInput
              style={styles.input}
              placeholder="Duración (horas)"
              keyboardType="numeric"
              value={duracionHoras}
              onChangeText={setDuracionHoras}
            />
            <TextInput
              style={styles.input}
              placeholder="Fecha (YYYY-MM-DD HH:mm)"
              value={fecha}
              onChangeText={setFecha}
            />

            <View style={styles.formActions}>
              <TouchableOpacity style={styles.btnSecondary} onPress={closeModal}>
                <Text style={styles.btnText}>Cancelar</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.btnPrimary} onPress={handleSubmit}>
                <Text style={styles.btnText}>Crear Tour</Text>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#f0f4f8" },
  header: { marginBottom: 16 },
  title: { fontSize: 26, fontWeight: "bold", color: "#007AFF", textAlign: "center" },
  headerButtons: { flexDirection: "row", justifyContent: "center", marginTop: 12, gap: 10 },
  btnPrimary: { backgroundColor: "#007AFF", padding: 12, borderRadius: 8, minWidth: 120 },
  btnSecondary: { backgroundColor: "#6c757d", padding: 12, borderRadius: 8, minWidth: 120 },
  btnText: { color: "#fff", textAlign: "center", fontWeight: "600" },
  toursGrid: { flex: 1, marginTop: 10 },
  tourCard: {
    backgroundColor: "#fff",
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 3,
  },
  tourTitle: { fontSize: 18, fontWeight: "bold", marginBottom: 6, color: "#007AFF" },
  tourDesc: { fontSize: 14, color: "#555", marginBottom: 6 },
  tourInfo: { fontSize: 13, color: "#333" },
  modalContent: { flex: 1, padding: 16, backgroundColor: "#f9f9f9" },
  modalHeader: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 12 },
  modalTitle: { fontSize: 20, fontWeight: "bold", color: "#007AFF" },
  close: { fontSize: 20, color: "red" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
  formActions: { flexDirection: "row", justifyContent: "space-between", marginTop: 16 },
});
