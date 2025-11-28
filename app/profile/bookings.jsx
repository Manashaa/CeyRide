// app/profile/bookings.jsx
import { useRouter } from 'expo-router';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const bookings = [
  {
    id: '1',
    vehicle: 'Toyota Prius',
    type: 'Car',
    image: require('../../assets/images/vehicle.jpg'),
    owner: 'John Doe',
    date: '2025-12-01 to 2025-12-05',
    status: 'Confirmed',
  },
  // add more bookings
];

export default function UserBookings() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <FlatList
        data={bookings}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.bookingCard}
            onPress={() => router.push(`/vehicle/details?vehicleId=${item.id}`)}
          >
            <Image source={item.image} style={styles.image} />
            <View style={styles.info}>
              <Text style={styles.vehicle}>{item.vehicle}</Text>
              <Text style={styles.type}>{item.type}</Text>
              <Text style={styles.date}>{item.date}</Text>
              <Text style={styles.status}>{item.status}</Text>
            </View>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16 },
  bookingCard: { flexDirection: 'row', marginBottom: 12, borderRadius: 12, backgroundColor: '#f8f8f8', overflow: 'hidden' },
  image: { width: 100, height: 80 },
  info: { padding: 8 },
  vehicle: { fontWeight: 'bold', fontSize: 16 },
  type: { color: '#666' },
  date: { color: '#888', marginTop: 4 },
  status: { marginTop: 4, color: '#1e90ff' },
});
