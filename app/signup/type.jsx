// app/signup/type.jsx
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Type() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sign Up As</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/signup/renter')}
      >
        <Text style={styles.buttonText}>Renter</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/signup/lister')}
      >
        <Text style={styles.buttonText}>Lister</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#072B59',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 40,
  },
  button: {
    width: 240,
    backgroundColor: '#F4B400',
    paddingVertical: 14,
    borderRadius: 12,
    marginVertical: 12,
    alignItems: 'center',
  },
  buttonText: {
    color: '#072B59',
    fontSize: 18,
    fontWeight: '700',
  },
});
