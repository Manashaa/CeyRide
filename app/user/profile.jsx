// app/user/profile.jsx
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { Alert, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const profileImg = require('../../assets/images/profile.jpg');
const settingsIcon = require('../../assets/images/settings.png'); // just display, no functionality

// Sample dummy data
const savedVehiclesData = [
  { id: '1', name: 'Toyota Prius', type: 'Car', price: 'LKR 8,000/day' },
  { id: '2', name: 'Honda Activa', type: 'Bike', price: 'LKR 2,500/day' },
];

const recentContactsData = [
  { id: '1', name: 'Ramesh Kumar', phone: '+94 712345678' },
  { id: '2', name: 'Samantha Perera', phone: '+94 712345679' },
];

export default function UserProfile() {
  const router = useRouter();
  const [showSavedVehicles, setShowSavedVehicles] = useState(false);
  const [showRecentContacts, setShowRecentContacts] = useState(false);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Yes', onPress: () => router.push('/splash') },
      ],
      { cancelable: true }
    );
  };

  return (
    <ScrollView style={styles.page}>
      {/* BLUE HEADER */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.settingsButton}>
          <Image source={settingsIcon} style={styles.settingsIcon} />
        </TouchableOpacity>
        <Image source={profileImg} style={styles.profileImage} />
        <Text style={styles.userName}>John Doe</Text>
      </View>

      {/* USER DETAILS */}
      <View style={styles.detailsCard}>
        <View style={styles.detailRow}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.info}>johndoe@example.com</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Phone</Text>
          <Text style={styles.info}>+94 7XXXXXXXX</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Location</Text>
          <Text style={styles.info}>Colombo, Sri Lanka</Text>
        </View>

        {/* BUTTONS */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setShowSavedVehicles(!showSavedVehicles);
            setShowRecentContacts(false);
          }}
        >
          <Text style={styles.buttonText}>Saved Vehicles</Text>
        </TouchableOpacity>

        {showSavedVehicles &&
          savedVehiclesData.map(vehicle => (
            <View key={vehicle.id} style={styles.listItem}>
              <Text style={styles.listText}>{vehicle.name} ({vehicle.type}) - {vehicle.price}</Text>
            </View>
          ))
        }

        <TouchableOpacity
          style={styles.button}
          onPress={() => {
            setShowRecentContacts(!showRecentContacts);
            setShowSavedVehicles(false);
          }}
        >
          <Text style={styles.buttonText}>Recently Contacted Owners</Text>
        </TouchableOpacity>

        {showRecentContacts &&
          recentContactsData.map(contact => (
            <View key={contact.id} style={styles.listItem}>
              <Text style={styles.listText}>{contact.name} - {contact.phone}</Text>
            </View>
          ))
        }

        <TouchableOpacity style={[styles.button, { backgroundColor: '#FF4D4D' }]} onPress={handleLogout}>
          <Text style={[styles.buttonText, { color: '#fff' }]}>Logout</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F4F4F4' },

  header: {
    backgroundColor: '#072B59',
    alignItems: 'center',
    paddingVertical: 40,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    position: 'relative',
  },

  backButton: {
    position: 'absolute',
    left: 20,
    top: 50,
    backgroundColor: '#fff',
    padding: 10,
    borderRadius: 25,
  },
  backText: { fontSize: 18, fontWeight: 'bold', color: '#072B59' },

  settingsButton: {
    position: 'absolute',
    right: 20,
    top: 50,
    padding: 10,
  },
  settingsIcon: { width: 25, height: 25, tintColor: '#fff' },

  profileImage: { width: 100, height: 100, borderRadius: 50, marginBottom: 10, borderWidth: 2, borderColor: '#fff' },
  userName: { fontSize: 22, fontWeight: '700', color: '#fff' },

  detailsCard: {
    backgroundColor: '#fff',
    margin: 20,
    borderRadius: 20,
    padding: 20,
    elevation: 3,
  },

  detailRow: { marginBottom: 15 },
  label: { fontSize: 14, fontWeight: '700', color: '#072B59' },
  info: { fontSize: 16, fontWeight: '500', color: '#444', marginTop: 4 },

  button: {
    backgroundColor: '#F4B400',
    paddingVertical: 15,
    borderRadius: 15,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: { fontSize: 16, fontWeight: '700', color: '#072B59' },

  listItem: {
    backgroundColor: '#F0F0F0',
    padding: 12,
    borderRadius: 10,
    marginTop: 10,
  },
  listText: { fontSize: 15, color: '#072B59' },
});
