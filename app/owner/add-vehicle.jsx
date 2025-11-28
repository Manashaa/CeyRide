// app/owner/add-vehicle.jsx
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

export default function AddVehicle() {
  const router = useRouter();

  const [vehicle, setVehicle] = useState({
    category: "", // Car, Bike, Van
    type: "",
    model: "",
    description: "",
    location: "",
    contact: "",
    withDriver: false,
  });

  const [image, setImage] = useState(null);

  const handleChange = (key, value) => {
    setVehicle({ ...vehicle, [key]: value });
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImage(result.assets[0].uri);
    }
  };

  const handleSubmit = () => {
    if (!vehicle.category || !vehicle.type || !vehicle.model || !vehicle.location || !vehicle.contact) {
      Alert.alert("Error", "Please fill all required fields!");
      return;
    }
    Alert.alert("Vehicle Added", "Your vehicle has been added successfully!");
    router.back();
  };

  const categories = ["Car", "Bike", "Van"];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Add New Vehicle</Text>

      {/* Image Picker */}
      <TouchableOpacity style={styles.imagePicker} onPress={pickImage}>
        {image ? (
          <Image source={{ uri: image }} style={styles.vehicleImage} />
        ) : (
          <Text style={styles.imageText}>Tap to select vehicle image</Text>
        )}
      </TouchableOpacity>

      {/* Category Selector */}
      <View style={styles.card}>
        <Text style={styles.label}>Category *</Text>
        <View style={styles.categoryContainer}>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryButton,
                vehicle.category === cat && styles.categorySelected,
              ]}
              onPress={() => handleChange("category", cat)}
            >
              <Text
                style={[
                  styles.categoryText,
                  vehicle.category === cat && styles.categoryTextSelected,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* With Driver / Without Driver Toggle */}
      <View style={styles.card}>
        <Text style={styles.label}>With Driver?</Text>
        <View style={styles.categoryContainer}>
          {["Yes", "No"].map((option) => (
            <TouchableOpacity
              key={option}
              style={[
                styles.categoryButton,
                (option === "Yes" ? vehicle.withDriver : !vehicle.withDriver) &&
                  styles.categorySelected,
              ]}
              onPress={() => handleChange("withDriver", option === "Yes")}
            >
              <Text
                style={[
                  styles.categoryText,
                  (option === "Yes" ? vehicle.withDriver : !vehicle.withDriver) &&
                    styles.categoryTextSelected,
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Vehicle Info Form */}
      <View style={styles.card}>
        <Text style={styles.label}>Type *</Text>
        <TextInput
          style={styles.input}
          placeholder="Car, Bike, Van..."
          value={vehicle.type}
          onChangeText={(text) => handleChange("type", text)}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Model / Name *</Text>
        <TextInput
          style={styles.input}
          placeholder="Vehicle Model"
          value={vehicle.model}
          onChangeText={(text) => handleChange("model", text)}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Description</Text>
        <TextInput
          style={[styles.input, { height: 80 }]}
          placeholder="Short description"
          value={vehicle.description}
          onChangeText={(text) => handleChange("description", text)}
          multiline
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Location *</Text>
        <TextInput
          style={styles.input}
          placeholder="Vehicle Location"
          value={vehicle.location}
          onChangeText={(text) => handleChange("location", text)}
        />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>Contact Number *</Text>
        <TextInput
          style={styles.input}
          placeholder="+94 77 123 4567"
          value={vehicle.contact}
          onChangeText={(text) => handleChange("contact", text)}
        />
      </View>

      {/* Buttons */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.button} onPress={handleSubmit}>
          <Text style={styles.buttonText}>Add Vehicle</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#aaa" }]}
          onPress={() => router.back()}
        >
          <Text style={styles.buttonText}>Cancel</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, padding: 20, backgroundColor: "#F4F4F4" },
  title: { fontSize: 24, fontWeight: "700", marginBottom: 20, color: "#072B59" },
  imagePicker: {
    backgroundColor: "#fff",
    borderRadius: 12,
    height: 180,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#F4B400",
  },
  vehicleImage: { width: "100%", height: "100%", borderRadius: 12 },
  imageText: { color: "#888", fontSize: 16 },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  label: { fontSize: 14, color: "#666", marginBottom: 5 },
  input: {
    backgroundColor: "#F4F4F4",
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
    color: "#072B59",
  },
  categoryContainer: { flexDirection: "row", justifyContent: "space-between" },
  categoryButton: {
    flex: 1,
    paddingVertical: 10,
    marginHorizontal: 5,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#F4B400",
    alignItems: "center",
  },
  categorySelected: { backgroundColor: "#F4B400" },
  categoryText: { color: "#072B59", fontWeight: "600" },
  categoryTextSelected: { color: "#fff" },
  buttonContainer: { flexDirection: "row", justifyContent: "space-between", marginTop: 20 },
  button: {
    flex: 1,
    backgroundColor: "#F4B400",
    paddingVertical: 15,
    borderRadius: 12,
    alignItems: "center",
    marginHorizontal: 5,
  },
  buttonText: { color: "#072B59", fontWeight: "700", fontSize: 16 },
});
