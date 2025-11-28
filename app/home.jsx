// app/home.jsx
import { useRouter } from "expo-router";
import { useState } from "react";
import {
  FlatList,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

const profileImg = require("../assets/images/profile.jpg");
const vehicleImg = require("../assets/images/vehicle.jpg");
const favoriteIcon = require("../assets/images/favorite.png"); // heart icon

export default function Home() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [favorites, setFavorites] = useState([]);
  const [mapModalVisible, setMapModalVisible] = useState(false);
  const [safetyModalVisible, setSafetyModalVisible] = useState(false);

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
      owner: "John D****",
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
      owner: "Jane S****",
      driver: "Without Driver",
      images: [vehicleImg, vehicleImg],
    },
  ];

  // Toggle favorite vehicles
  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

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
          <TouchableOpacity onPress={() => router.push("/user/profile")}>
            <Image source={profileImg} style={styles.profileImage} />
          </TouchableOpacity>
        </View>

        <Text style={styles.headerTitle}>Choose Your Vehicle</Text>

        {/* Search + Filter */}
        <View style={styles.searchFilterRow}>
          <View style={styles.searchWrapper}>
            <TextInput
              placeholder="Search vehicles..."
              placeholderTextColor="#C5D4E3"
              value={searchQuery}
              onChangeText={setSearchQuery}
              style={styles.searchInput}
            />
          </View>

          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => router.push("/search-filter")}
          >
            <Text style={styles.filterText}>Filter</Text>
          </TouchableOpacity>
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

        {/* Enhancements Row */}
        <View style={styles.enhancementsRow}>
          <TouchableOpacity
            style={styles.enhancementButton}
            onPress={() => setMapModalVisible(true)}
          >
            <Text style={styles.enhancementText}>Map Search</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.enhancementButton}
            onPress={() => setSafetyModalVisible(true)}
          >
            <Text style={styles.enhancementText}>Safety Tips</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Holiday Ride */}
      <TouchableOpacity style={styles.holidayButton}>
        <Text style={styles.holidayText}>Book Your Holiday Ride 🚗✨</Text>
      </TouchableOpacity>

      {/* Vehicle List */}
      <Text style={styles.sectionTitle}>Available Vehicles</Text>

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
            <TouchableOpacity
              style={styles.favoriteButton}
              onPress={() => toggleFavorite(item.id)}
            >
              <Image
                source={favoriteIcon}
                style={{
                  width: 24,
                  height: 24,
                  tintColor: favorites.includes(item.id) ? "red" : "gray",
                }}
              />
            </TouchableOpacity>
          </TouchableOpacity>
        )}
      />

      {/* MAP MODAL */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={mapModalVisible}
        onRequestClose={() => setMapModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Map-Based Search</Text>
            <Text>Map functionality will be added soon! 🗺️</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setMapModalVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* SAFETY TIPS MODAL */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={safetyModalVisible}
        onRequestClose={() => setSafetyModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>Safety Tips for Tourists</Text>
            <Text>• Always wear seatbelts or helmets.</Text>
            <Text>• Avoid traveling alone at night.</Text>
            <Text>• Keep your valuables safe.</Text>
            <Text>• Follow local traffic rules.</Text>
            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setSafetyModalVisible(false)}
            >
              <Text style={styles.closeText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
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

  searchFilterRow: { flexDirection: "row", alignItems: "center", marginTop: 10 },
  searchWrapper: {
    flex: 1,
    backgroundColor: "#fff",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  searchInput: { fontSize: 16, color: "#000", paddingVertical: 4 },

  filterButton: {
    marginLeft: 10,
    backgroundColor: "#F4B400",
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 12,
  },
  filterText: { color: "#072B59", fontWeight: "700" },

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

  enhancementsRow: { flexDirection: "row", justifyContent: "space-between", marginTop: 12 },
  enhancementButton: {
    backgroundColor: "#F4B400",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 12,
    marginRight: 10,
  },
  enhancementText: { fontSize: 14, fontWeight: "700", color: "#072B59" },

  holidayButton: {
    backgroundColor: "#F4B400",
    padding: 15,
    margin: 20,
    borderRadius: 15,
    alignItems: "center",
  },
  holidayText: { fontSize: 18, fontWeight: "700", color: "#072B59" },

  sectionTitle: { marginLeft: 20, marginTop: 10, fontSize: 20, fontWeight: "700", color: "#072B59" },

  vehicleCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 15,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 3,
    position: "relative",
  },
  vehicleImage: { width: 120, height: 120 },
  vehicleInfo: { padding: 10, flex: 1 },
  vehicleName: { fontSize: 18, fontWeight: "700", color: "#072B59" },
  vehicleType: { fontSize: 14, color: "#555", marginVertical: 2 },
  vehicleLocation: { fontSize: 12, color: "#555" },
  vehiclePrice: { fontSize: 16, color: "#F4B400", fontWeight: "700" },
  vehicleRating: { marginTop: 3, fontSize: 12, color: "#444" },

  favoriteButton: {
    position: "absolute",
    top: 10,
    right: 10,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: "85%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    alignItems: "center",
  },
  modalTitle: { fontSize: 18, fontWeight: "700", marginBottom: 10 },
  closeButton: {
    marginTop: 20,
    backgroundColor: "#F4B400",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 12,
  },
  closeText: { color: "#072B59", fontWeight: "700" },
});
