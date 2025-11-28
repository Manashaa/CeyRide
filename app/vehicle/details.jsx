// app/vehicle/details.jsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Dimensions,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

const { width } = Dimensions.get('window');
const vehicleImage = require('../../assets/images/vehicle.jpg'); 

export default function VehicleDetails() {
  const router = useRouter();
  const { vehicle } = useLocalSearchParams();
  const vehicleData = vehicle ? JSON.parse(vehicle) : null;

  const [activeImage, setActiveImage] = useState(0);

  if (!vehicleData) {
    return (
      <View style={styles.container}>
        <Text>Vehicle not found</Text>
      </View>
    );
  }

  const handleScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveImage(index);
  };

  return (
    <View style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* TOP SECTION */}
        <View style={styles.topSection}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>

          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            <Image source={vehicleImage} style={styles.image} />
            <Image source={vehicleImage} style={styles.image} />
          </ScrollView>

          <View style={styles.pageIndicator}>
            {[0, 1].map((index) => (
              <View
                key={index}
                style={[styles.dot, activeImage === index ? styles.activeDot : null]}
              />
            ))}
          </View>
        </View>

        {/* INFO SECTION */}
        <View style={styles.detailsCard}>
          <Text style={styles.name}>{vehicleData.name}</Text>
          <Text style={styles.type}>{vehicleData.type}</Text>
          <Text style={styles.price}>{vehicleData.price}</Text>

          {/* FEATURES */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Features</Text>
            <View style={styles.features}>
              {vehicleData.features.map((feat, i) => (
                <View key={i} style={styles.featureTag}>
                  <Text style={styles.featureText}>{feat}</Text>
                </View>
              ))}
            </View>
          </View>

          {/* LOCATION */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Location</Text>
            <Text style={styles.infoText}>{vehicleData.location}</Text>
          </View>

          {/* OWNER */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Owner</Text>
            <Text style={styles.infoText}>{vehicleData.owner}</Text>
          </View>

          {/* BUTTONS */}
          <View style={styles.buttonRow}>
            <TouchableOpacity
              style={[styles.contactButton, { flex: 1, marginRight: 10 }]}
              onPress={() =>
                router.push({
                  pathname: '/vehicle/contact-details',
                  params: { vehicle },
                })
              }
            >
              <Text style={styles.contactText}>Contact Details</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.contactButton, { flex: 1, marginLeft: 10 }]}
              onPress={() =>
                router.push({
                  pathname: '/vehicle/booking',
                  params: { vehicle },
                })
              }
            >
              <Text style={styles.contactText}>Book Vehicle</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F5F5F5' },
  topSection: {
    backgroundColor: '#072B59',
    height: 300,
    borderBottomLeftRadius: 40,
    borderBottomRightRadius: 40,
    paddingTop: 50,
    alignItems: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 45,
    left: 20,
    zIndex: 20,
    backgroundColor: '#fff',
    width: 40,
    height: 40,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 3,
  },
  backText: { fontSize: 18, fontWeight: 'bold', color: '#072B59' },
  image: { width: width - 40, height: 200, borderRadius: 15, marginHorizontal: 20, marginTop: 20, resizeMode: 'cover' },
  pageIndicator: { flexDirection: 'row', marginTop: 10 },
  dot: { width: 8, height: 8, borderRadius: 5, backgroundColor: '#ffffff70', marginHorizontal: 4 },
  activeDot: { backgroundColor: '#fff', width: 12 },
  detailsCard: { backgroundColor: '#fff', marginTop: -25, borderTopLeftRadius: 30, borderTopRightRadius: 30, padding: 20 },
  name: { fontSize: 24, fontWeight: '700', color: '#072B59' },
  type: { fontSize: 16, color: '#666', marginTop: 4 },
  price: { fontSize: 18, fontWeight: '600', color: '#F4B400', marginTop: 10 },
  section: { marginTop: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#072B59' },
  infoText: { color: '#444', marginTop: 5 },
  features: { flexDirection: 'row', flexWrap: 'wrap' },
  featureTag: { backgroundColor: '#F4B40020', borderColor: '#F4B400', borderWidth: 1, paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20, marginRight: 8, marginBottom: 8 },
  featureText: { color: '#072B59', fontWeight: '500' },
  buttonRow: { flexDirection: 'row', marginTop: 25 },
  contactButton: { backgroundColor: '#F4B400', paddingVertical: 16, borderRadius: 14, alignItems: 'center' },
  contactText: { fontSize: 17, fontWeight: '700', color: '#072B59' },
});
