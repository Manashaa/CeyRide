import { Picker } from "@react-native-picker/picker"; // ✅ fixed import
import { useRouter } from "expo-router";
import { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";

export default function SearchFilter() {
  const router = useRouter();

  const [vehicleType, setVehicleType] = useState("All");
  const [driverType, setDriverType] = useState("Any");
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");
  const [location, setLocation] = useState("");
  const [availability, setAvailability] = useState("");

  const applyFilters = () => {
    router.push({
      pathname: "/home",
      params: { vehicleType, driverType, priceMin, priceMax, location, availability },
    });
  };

  return (
    <ScrollView style={styles.page}>
      <Text style={styles.title}>Filter Vehicles</Text>

      <Text style={styles.label}>Vehicle Type</Text>
      <View style={styles.inputWrapper}>
        <Picker selectedValue={vehicleType} onValueChange={setVehicleType}>
          <Picker.Item label="All" value="All" />
          <Picker.Item label="Car" value="Car" />
          <Picker.Item label="Bike" value="Bike" />
          <Picker.Item label="Van" value="Van" />
          <Picker.Item label="Three-Wheeler" value="Three-Wheeler" />
        </Picker>
      </View>

      <Text style={styles.label}>With / Without Driver</Text>
      <View style={styles.inputWrapper}>
        <Picker selectedValue={driverType} onValueChange={setDriverType}>
          <Picker.Item label="Any" value="Any" />
          <Picker.Item label="With Driver" value="With Driver" />
          <Picker.Item label="Without Driver" value="Without Driver" />
        </Picker>
      </View>

      <Text style={styles.label}>Price Range (Optional)</Text>
      <View style={styles.priceRow}>
        <TextInput
          placeholder="Min"
          keyboardType="numeric"
          value={priceMin}
          onChangeText={setPriceMin}
          style={[styles.inputWrapper, styles.priceInput]}
        />
        <TextInput
          placeholder="Max"
          keyboardType="numeric"
          value={priceMax}
          onChangeText={setPriceMax}
          style={[styles.inputWrapper, styles.priceInput]}
        />
      </View>

      <Text style={styles.label}>Location</Text>
      <TextInput
        placeholder="Enter location"
        value={location}
        onChangeText={setLocation}
        style={styles.inputWrapper}
      />

      <Text style={styles.label}>Availability Date</Text>
      <TextInput
        placeholder="Select date (optional)"
        value={availability}
        onChangeText={setAvailability}
        style={styles.inputWrapper}
      />

      <TouchableOpacity style={styles.applyButton} onPress={applyFilters}>
        <Text style={styles.applyText}>Apply Filters</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F4F4F4", padding: 20 },
  title: { fontSize: 24, fontWeight: "700", color: "#072B59", marginBottom: 20 },
  label: { fontSize: 16, fontWeight: "600", marginVertical: 8, color: "#072B59" },
  inputWrapper: {
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 10,
  },
  priceRow: { flexDirection: "row", justifyContent: "space-between" },
  priceInput: { width: "48%" },
  applyButton: {
    backgroundColor: "#F4B400",
    paddingVertical: 15,
    borderRadius: 15,
    marginTop: 20,
    alignItems: "center",
  },
  applyText: { fontSize: 18, fontWeight: "700", color: "#072B59" },
});
