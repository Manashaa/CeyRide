// app/vehicle/contact-details.jsx
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useRef } from "react";
import {
    FlatList,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";

const vehicleImg = require("../../assets/images/vehicle.jpg");
const profileImg = require("../../assets/images/profile2.jpg");

export default function ContactDetails() {
  const router = useRouter();
  const { vehicle } = useLocalSearchParams();
  const vehicleData = vehicle ? JSON.parse(vehicle) : null;

  const scrollRef = useRef();
  const carRef = useRef();
  const vanRef = useRef();
  const bikeRef = useRef();

  // Sample owner info
  const owner = {
    name: vehicleData?.owner || "John D****",
    rating: 4.5,
    location: "Colombo, Sri Lanka",
    intro: "Hi! I have multiple vehicles for rent. Quality and safety guaranteed.",
    whatsapp: "+94 77 123 4567",
    email: "john@example.com",
    vehicles: [
      { name: "Toyota Prius", type: "Car", price: "LKR 8,000/day" },
      { name: "Honda Civic", type: "Car", price: "LKR 9,000/day" },
      { name: "Honda Activa", type: "Bike", price: "LKR 1,200/day" },
      { name: "Yamaha R15", type: "Bike", price: "LKR 1,500/day" },
      { name: "Toyota Hiace", type: "Van", price: "LKR 12,000/day" },
    ],
  };

  const scrollToRef = (ref) => {
    ref.current?.measureLayout(
      scrollRef.current,
      (x, y) => {
        scrollRef.current.scrollTo({ y: y, animated: true });
      },
      () => {}
    );
  };

  const renderVehicleCard = ({ item }) => (
    <View style={styles.vehicleCard}>
      <Image source={vehicleImg} style={styles.vehicleImage} />
      <View style={styles.vehicleInfo}>
        <Text style={styles.vehicleName}>{item.name}</Text>
        <Text style={styles.vehicleType}>{item.type}</Text>
        <Text style={styles.vehiclePrice}>{item.price}</Text>
      </View>
    </View>
  );

  const vehiclesByType = (type) =>
    owner.vehicles.filter((v) => v.type.toLowerCase() === type.toLowerCase());

  return (
    <ScrollView ref={scrollRef} style={styles.page}>
      {/* Contact Details Header */}
      <View style={styles.profileContainer}>
        <View style={styles.profileHeader}>
          <TouchableOpacity onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.headerTitle}></Text>
        </View>

        <Image source={profileImg} style={styles.profileImage} />
        <Text style={styles.ownerName}>{owner.name}</Text>

        {/* Rating */}
        <View style={styles.ratingRow}>
          {Array.from({ length: 5 }).map((_, i) => (
            <Text
              key={i}
              style={{
                color: i < Math.floor(owner.rating) ? "#F4B400" : "#ccc",
              }}
            >
              ★
            </Text>
          ))}
          <Text style={styles.ratingText}>{owner.rating.toFixed(1)}</Text>
        </View>

        <Text style={styles.ownerIntro}>{owner.intro}</Text>
        <Text style={styles.ownerLocation}>{owner.location}</Text>

        {/* Contact Info */}
        <View style={styles.contactRow}>
          <Text style={styles.contactLabel}>WhatsApp: </Text>
          <Text style={styles.contactValue}>{owner.whatsapp}</Text>
        </View>
        <View style={styles.contactRow}>
          <Text style={styles.contactLabel}>Email: </Text>
          <Text style={styles.contactValue}>{owner.email}</Text>
        </View>
      </View>

      {/* Vehicle Type Buttons */}
      <View style={styles.vehicleTypeButtons}>
        <TouchableOpacity
          style={styles.vehicleTypeButton}
          onPress={() => scrollToRef(carRef)}
        >
          <Text style={styles.vehicleTypeButtonText}>Car</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.vehicleTypeButton}
          onPress={() => scrollToRef(vanRef)}
        >
          <Text style={styles.vehicleTypeButtonText}>Van</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.vehicleTypeButton}
          onPress={() => scrollToRef(bikeRef)}
        >
          <Text style={styles.vehicleTypeButtonText}>Bike</Text>
        </TouchableOpacity>
      </View>

      {/* Vehicle Lists */}
      {vehiclesByType("Car").length > 0 && (
        <View ref={carRef} style={styles.vehicleSection}>
          <Text style={styles.sectionTitle}>Cars</Text>
          <FlatList
            data={vehiclesByType("Car")}
            keyExtractor={(item) => item.name}
            renderItem={renderVehicleCard}
            scrollEnabled={false}
          />
        </View>
      )}

      {vehiclesByType("Van").length > 0 && (
        <View ref={vanRef} style={styles.vehicleSection}>
          <Text style={styles.sectionTitle}>Vans</Text>
          <FlatList
            data={vehiclesByType("Van")}
            keyExtractor={(item) => item.name}
            renderItem={renderVehicleCard}
            scrollEnabled={false}
          />
        </View>
      )}

      {vehiclesByType("Bike").length > 0 && (
        <View ref={bikeRef} style={styles.vehicleSection}>
          <Text style={styles.sectionTitle}>Bikes</Text>
          <FlatList
            data={vehiclesByType("Bike")}
            keyExtractor={(item) => item.name}
            renderItem={renderVehicleCard}
            scrollEnabled={false}
          />
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#F4F4F4" },

  // Back Button & Header
  profileHeader: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginBottom: 10,
  },
  headerTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginLeft: 10,
  },

  // Owner Profile Container
  profileContainer: {
    backgroundColor: "#072B59",
    padding: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    alignItems: "center",
  },
  profileImage: { width: 80, height: 80, borderRadius: 40, marginBottom: 10 },
  ownerName: { fontSize: 20, fontWeight: "700", color: "#fff" },
  ratingRow: { flexDirection: "row", alignItems: "center", marginVertical: 5 },
  ratingText: { color: "#fff", marginLeft: 5, fontWeight: "600" },
  ownerIntro: { color: "#fff", fontSize: 14, textAlign: "center", marginVertical: 5 },
  ownerLocation: { color: "#fff", fontSize: 14, marginBottom: 10 },
  contactRow: { flexDirection: "row", marginBottom: 3 },
  contactLabel: { color: "#fff", fontWeight: "700" },
  contactValue: { color: "#fff" },

  // Vehicle Type Buttons
  vehicleTypeButtons: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginVertical: 10,
  },
  vehicleTypeButton: {
    backgroundColor: "#F4B400",
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  vehicleTypeButtonText: { color: "#072B59", fontWeight: "700" },

  // Vehicle Section
  vehicleSection: { marginBottom: 20 },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#072B59",
    marginLeft: 15,
    marginVertical: 10,
  },

  vehicleCard: {
    flexDirection: "row",
    backgroundColor: "#fff",
    marginHorizontal: 15,
    marginBottom: 12,
    borderRadius: 15,
    overflow: "hidden",
    elevation: 2,
  },
  vehicleImage: { width: 120, height: 120 },
  vehicleInfo: { flex: 1, padding: 10 },
  vehicleName: { fontSize: 16, fontWeight: "700", color: "#072B59" },
  vehicleType: { fontSize: 14, color: "#555", marginVertical: 2 },
  vehiclePrice: { fontSize: 14, fontWeight: "600", color: "#F4B400" },
});
