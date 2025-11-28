// app/owner/home.jsx
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const profileImg = require("../../assets/images/profile2.jpg");
const vehicleImg = require("../../assets/images/vehicle.jpg");

export default function OwnerHome() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["Car", "Bike", "Van", "Three-Wheeler"];

  const vehicles = [
    {
      id: 1,
      name: "Toyota Prius",
      type: "Car",
      price: "LKR 8,000/day",
      location: "Colombo",
      rating: 4.5,
      features: ["Air Conditioning", "Automatic", "5 Seats"],
      driver: "With Driver",
      images: [vehicleImg, vehicleImg],
    },
    {
      id: 2,
      name: "Honda Activa",
      type: "Bike",
      price: "LKR 1,200/day",
      location: "Kandy",
      rating: 4.2,
      features: ["Automatic", "2 Seats"],
      driver: "Without Driver",
      images: [vehicleImg, vehicleImg],
    },
  ];

  // Filter vehicles based on selected category and search
  const filteredVehicles = vehicles.filter(
    (v) =>
      (selectedCategory === "All" || v.type === selectedCategory) &&
      v.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <ScrollView style={styles.page}>
      {/* HEADER */}
      <View style={styles.headerContainer}>
        <View style={styles.headerTopRow}>
          <Text style={styles.appName}>CeyRide</Text>
          <TouchableOpacity onPress={() => router.push("/owner/profile")}>
            <Image source={profileImg} style={styles.profileImage} />
          </TouchableOpacity>
        </View>

        <Text style={styles.headerTitle}>Your Listed Vehicles</Text>

        {/* Search */}
        <View style={styles.searchWrapper}>
          <TextInput
            placeholder="Search your vehicles..."
            placeholderTextColor="#C5D4E3"
            value={searchQuery}
            onChangeText={setSearchQuery}
            style={styles.searchInput}
          />
        </View>

        {/* Category Buttons */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
        >
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.categoryButton,
                selectedCategory === cat && styles.categorySelected,
              ]}
              onPress={() => setSelectedCategory(cat)}
            >
              <Text
                style={[
                  styles.categoryText,
                  selectedCategory === cat && styles.categoryTextSelected,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      {/* Vehicle List */}
      <Text style={styles.sectionTitle}>My Vehicles</Text>

      <FlatList
        data={filteredVehicles}
        scrollEnabled={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.vehicleCard}
            onPress={() =>
              router.push({
                pathname: "/vehicle/details",
                params: { vehicle: JSON.stringify(item) },
              })
            }
          >
            <Image source={item.images[0]} style={styles.vehicleImage} />
            <View style={styles.vehicleInfo}>
              <Text style={styles.vehicleName}>{item.name}</Text>
              <Text style={styles.vehicleType}>{item.type}</Text>
              <Text style={styles.vehicleLocation}>
                {item.location} • {item.driver}
              </Text>
              <Text style={styles.vehiclePrice}>{item.price}</Text>
              <Text style={styles.vehicleRating}>⭐ {item.rating}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F4F4F4" },

  headerContainer: {
    backgroundColor: "#072B59",
    paddingVertical: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  headerTopRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },

  appName: { fontSize: 28, fontWeight: "700", color: "#F4B400" },

  profileImage: { width: 50, height: 50, borderRadius: 25, borderWidth: 2, borderColor: "#fff" },

  headerTitle: { fontSize: 22, fontWeight: "700", color: "#fff", marginTop: 5 },

  searchWrapper: {
    flex: 1,
    backgroundColor: "#fff",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
    marginTop: 10,
  },
  searchInput: { fontSize: 16, color: "#000", paddingVertical: 4 },

  categoryScroll: { marginTop: 10 },
  categoryButton: {
    borderWidth: 1,
    borderColor: "#F4B400",
    paddingVertical: 5,
    paddingHorizontal: 12,
    borderRadius: 14,
    marginRight: 10,
    backgroundColor: "#fff",
  },
  categorySelected: { backgroundColor: "#F4B400" },
  categoryText: { fontSize: 14, color: "#072B59", fontWeight: "600" },
  categoryTextSelected: { color: "#072B59", fontWeight: "800" },

  sectionTitle: { marginLeft: 20, marginTop: 15, fontSize: 20, fontWeight: "700", color: "#072B59" },

  vehicleCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 3,
  },
  vehicleImage: { width: 120, height: 120 },
  vehicleInfo: { padding: 10, flex: 1 },
  vehicleName: { fontSize: 18, fontWeight: "700", color: "#072B59" },
  vehicleType: { fontSize: 14, color: "#555", marginVertical: 2 },
  vehicleLocation: { fontSize: 12, color: "#555" },
  vehiclePrice: { fontSize: 16, color: "#F4B400", fontWeight: "700" },
  vehicleRating: { marginTop: 3, fontSize: 12, color: "#444" },
});
