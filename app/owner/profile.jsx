import { FontAwesome } from '@expo/vector-icons';
import { useRouter } from "expo-router";
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const profileImg = require("../../assets/images/profile2.jpg"); // Profile image

export default function OwnerProfile() {
  const router = useRouter();

  const owner = {
    name: "John Doe",
    email: "johndoe@email.com",
    phone: "+94 77 123 4567",
    location: "Colombo, Sri Lanka",
    country: "Sri Lanka",
    members: ["Alice", "Bob"],
    languages: ["English", "Sinhala"],
    vehiclesListed: 12,
    rating: 4.7,
  };

  // Navigate to OwnerHome
  const goToOwnerHome = () => {
    router.replace("/owner/home"); // always go to OwnerHome
  };

  // Logout function
  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel" },
      { text: "Yes", onPress: () => router.replace("/splash") },
    ]);
  };

  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      stars.push(
        <FontAwesome
          key={i}
          name={i <= Math.floor(rating) ? "star" : i - rating < 1 ? "star-half-full" : "star-o"}
          size={20}
          color="#FFD700"
          style={{ marginHorizontal: 2 }}
        />
      );
    }
    return stars;
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.topBackground}>
        {/* Back Button */}
        <TouchableOpacity style={styles.backButton} onPress={goToOwnerHome}>
          <Text style={styles.backText}>Back</Text>
        </TouchableOpacity>

        <View style={styles.profileImageContainer}>
          <Image source={profileImg} style={styles.profileImage} />
        </View>

        <Text style={styles.ownerName}>{owner.name}</Text>
        <View style={styles.ratingContainer}>
          {renderStars(owner.rating)}
          <Text style={styles.ratingText}>{owner.rating.toFixed(1)}</Text>
        </View>
        <Text style={styles.ownerLocation}>{owner.location}</Text>
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Email</Text>
          <Text style={styles.infoValue}>{owner.email}</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Phone</Text>
          <Text style={styles.infoValue}>{owner.phone}</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Country</Text>
          <Text style={styles.infoValue}>{owner.country}</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Members</Text>
          <Text style={styles.infoValue}>{owner.members.join(", ")}</Text>
        </View>
        <View style={styles.infoCard}>
          <Text style={styles.infoLabel}>Languages</Text>
          <Text style={styles.infoValue}>{owner.languages.join(", ")}</Text>
        </View>
      </View>

      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => router.push("/vehicle/contact-details")}
        >
          <Text style={styles.actionText}>View Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => router.push("/owner/add-vehicle")}
        >
          <Text style={styles.actionText}>Add Vehicle</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.actionButton} onPress={handleLogout}>
          <Text style={styles.actionText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: "#F4F4F4", paddingBottom: 20 },
  topBackground: {
    backgroundColor: "#F4B400",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
  },
  backButton: { alignSelf: "flex-start", marginBottom: 15 },
  backText: { fontSize: 16, color: "#072B59", fontWeight: "600" },
  profileImageContainer: {
    borderWidth: 3,
    borderColor: "#fff",
    borderRadius: 60,
    overflow: "hidden",
    marginBottom: 15,
  },
  profileImage: { width: 120, height: 120 },
  ownerName: { fontSize: 24, fontWeight: "800", color: "#072B59", marginBottom: 5 },
  ratingContainer: { flexDirection: "row", alignItems: "center", marginBottom: 5 },
  ratingText: { marginLeft: 5, fontWeight: "700", color: "#072B59" },
  ownerLocation: { fontSize: 14, color: "#072B59" },
  infoContainer: { marginTop: 20, marginHorizontal: 20 },
  infoCard: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginVertical: 6,
    elevation: 2,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },
  infoLabel: { fontSize: 12, color: "#666" },
  infoValue: { fontSize: 16, fontWeight: "600", color: "#072B59", marginTop: 4 },
  actionsContainer: { marginTop: 25, marginHorizontal: 20 },
  actionButton: {
    backgroundColor: "#F4B400",
    paddingVertical: 15,
    marginVertical: 8,
    borderRadius: 12,
    alignItems: "center",
  },
  actionText: { color: "#072B59", fontWeight: "700", fontSize: 16 },
});
