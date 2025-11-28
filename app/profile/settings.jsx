// app/user/settings.jsx
import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Settings() {
  const router = useRouter();

  return (
    <ScrollView style={styles.page}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
      </View>

      <View style={styles.optionsContainer}>
        <TouchableOpacity style={styles.option}><Text style={styles.optionText}>Account</Text></TouchableOpacity>
        <TouchableOpacity style={styles.option}><Text style={styles.optionText}>Notifications</Text></TouchableOpacity>
        <TouchableOpacity style={styles.option}><Text style={styles.optionText}>Privacy</Text></TouchableOpacity>
        <TouchableOpacity style={styles.option}><Text style={styles.optionText}>Language</Text></TouchableOpacity>
        <TouchableOpacity style={styles.option}><Text style={styles.optionText}>About</Text></TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: '#F4F4F4' },
  header: { backgroundColor: '#072B59', paddingVertical: 40, paddingHorizontal: 20, borderBottomLeftRadius: 30, borderBottomRightRadius: 30, alignItems: 'center', position: 'relative' },
  backButton: { position: 'absolute', left: 20, top: 50, backgroundColor: '#fff', padding: 10, borderRadius: 25 },
  backText: { fontSize: 18, fontWeight: 'bold', color: '#072B59' },
  headerTitle: { fontSize: 22, fontWeight: '700', color: '#fff' },
  optionsContainer: { marginTop: 20, paddingHorizontal: 20 },
  option: { backgroundColor: '#fff', paddingVertical: 15, paddingHorizontal: 20, borderRadius: 15, marginBottom: 15, elevation: 2 },
  optionText: { fontSize: 16, fontWeight: '600', color: '#072B59' },
});
