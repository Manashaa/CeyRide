// app/vehicle/booking.jsx
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useState } from 'react';
import {
  Alert,
  Dimensions,
  Image,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';

const { width } = Dimensions.get('window');
const vehicleImage = require('../../assets/images/vehicle.jpg');

export default function BookingScreen() {
  const router = useRouter();
  const { vehicle } = useLocalSearchParams();
  const vehicleData = vehicle ? JSON.parse(vehicle) : null;

  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [isStartPickerVisible, setStartPickerVisible] = useState(false);
  const [isEndPickerVisible, setEndPickerVisible] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  if (!vehicleData) return <Text>Vehicle Not Found</Text>;

  const handleScroll = (event) => {
    const index = Math.round(event.nativeEvent.contentOffset.x / width);
    setActiveImage(index);
  };

  const handleBookNow = () => {
    if (!startDate || !endDate) {
      Alert.alert('Select Dates', 'Please select both start and end dates');
      return;
    }
    setModalVisible(true);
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
            {[0, 1].map((i) => (
              <View
                key={i}
                style={[
                  styles.dot,
                  activeImage === i ? styles.activeDot : null,
                ]}
              />
            ))}
          </View>
        </View>

        {/* CONTENT */}
        <View style={styles.detailsCard}>
          <Text style={styles.name}>{vehicleData.name}</Text>
          <Text style={styles.type}>{vehicleData.type}</Text>
          <Text style={styles.price}>{vehicleData.price}</Text>
          <Text style={styles.location}>{vehicleData.location}</Text>

          {/* Date Picker */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Select Dates</Text>

            <View style={styles.dateContainer}>
              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => setStartPickerVisible(true)}
              >
                <Text style={styles.dateText}>
                  {startDate ? startDate.toDateString() : 'Start Date'}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.dateButton}
                onPress={() => setEndPickerVisible(true)}
              >
                <Text style={styles.dateText}>
                  {endDate ? endDate.toDateString() : 'End Date'}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Book Button */}
          <TouchableOpacity style={styles.bookButton} onPress={handleBookNow}>
            <Text style={styles.bookText}>Book Now</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* PICKERS */}
      <DateTimePickerModal
        isVisible={isStartPickerVisible}
        mode='date'
        onConfirm={(d) => { setStartDate(d); setStartPickerVisible(false); }}
        onCancel={() => setStartPickerVisible(false)}
      />

      <DateTimePickerModal
        isVisible={isEndPickerVisible}
        mode='date'
        onConfirm={(d) => { setEndDate(d); setEndPickerVisible(false); }}
        onCancel={() => setEndPickerVisible(false)}
      />

      {/* CONFIRM MODAL */}
      <Modal visible={modalVisible} transparent animationType='slide'>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Booking Confirmed 🎉</Text>
            <TouchableOpacity
              style={styles.modalButton}
              onPress={() => setModalVisible(false)}
            >
              <Text style={styles.modalButtonText}>OK</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* STYLES */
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
  },

  backText: { fontSize: 18, fontWeight: 'bold', color: '#072B59' },

  image: {
    width: width - 40,
    height: 200,
    marginHorizontal: 20,
    borderRadius: 15,
  },

  pageIndicator: {
    flexDirection: 'row',
    marginTop: 10,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 5,
    backgroundColor: '#ffffff60',
    marginHorizontal: 4,
  },
  activeDot: { backgroundColor: '#fff', width: 12 },

  detailsCard: {
    backgroundColor: '#fff',
    marginTop: -20,
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    padding: 20,
  },

  name: { fontSize: 24, fontWeight: '700', color: '#072B59' },
  type: { fontSize: 16, color: '#666', marginTop: 5 },
  price: { fontSize: 18, color: '#F4B400', marginTop: 5, fontWeight: '600' },
  location: { color: '#555', marginTop: 5 },

  section: { marginTop: 20 },
  sectionTitle: { fontSize: 16, fontWeight: '700', color: '#072B59' },

  dateContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },

  dateButton: {
    backgroundColor: '#EEE',
    paddingVertical: 16,
    borderRadius: 12,
    width: '48%',
    alignItems: 'center',
  },
  dateText: { fontSize: 14, color: '#072B59' },

  bookButton: {
    backgroundColor: '#F4B400',
    paddingVertical: 18,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 25,
  },
  bookText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#072B59',
  },

  modalOverlay: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  modalContent: {
    backgroundColor: '#fff',
    padding: 30,
    borderRadius: 20,
    width: '75%',
    alignItems: 'center',
  },
  modalTitle: { fontSize: 20, fontWeight: '700', color: '#072B59' },

  modalButton: {
    marginTop: 20,
    backgroundColor: '#F4B400',
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 10,
  },
  modalButtonText: {
    color: '#072B59',
    fontSize: 16,
    fontWeight: '700',
  },
});
