import { useRouter } from 'expo-router';
import { ImageBackground, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity } from 'react-native';

export default function Lister() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require('../../assets/images/bg.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>Lister Sign Up</Text>

        <TextInput style={styles.input} placeholder="Full Name" placeholderTextColor="#888" />
        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#888" keyboardType="email-address" />
        <TextInput style={styles.input} placeholder="Phone Number" placeholderTextColor="#888" keyboardType="phone-pad" />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#888" secureTextEntry />
        <TextInput style={styles.input} placeholder="Vehicle Type" placeholderTextColor="#888" />
        <TextInput style={styles.input} placeholder="Vehicle Model" placeholderTextColor="#888" />
        <TextInput style={styles.input} placeholder="Vehicle Location" placeholderTextColor="#888" />

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/owner/profile')}
        >
          <Text style={styles.buttonText}>Sign Up</Text>
        </TouchableOpacity>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: { padding: 20, paddingTop: 80, alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '800', color: '#072B59', marginBottom: 30 },
  input: {
    width: '100%',
    backgroundColor: 'rgba(255,255,255,0.9)',
    borderWidth: 1,
    borderColor: '#072B59',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 12,
    marginBottom: 15,
    fontSize: 16,
    color: '#072B59',
  },
  button: { width: '100%', backgroundColor: '#F4B400', paddingVertical: 14, borderRadius: 12, marginTop: 20, alignItems: 'center' },
  buttonText: { fontSize: 18, fontWeight: '700', color: '#072B59' },
});
