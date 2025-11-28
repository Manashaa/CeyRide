import { useRouter } from 'expo-router';
import { ImageBackground, ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';

export default function Login() {
  const router = useRouter();

  return (
    <ImageBackground
      source={require('../assets/images/bg.jpg')}
      style={styles.background}
      resizeMode="cover"
    >
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.hello}>Hello,</Text>
        <Text style={styles.welcome}>Welcome Back</Text>

        <TextInput style={styles.input} placeholder="Email" placeholderTextColor="#888" keyboardType="email-address" />
        <TextInput style={styles.input} placeholder="Password" placeholderTextColor="#888" secureTextEntry />

        <TouchableOpacity
          style={styles.button}
          onPress={() => router.push('/home')}
        >
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <View style={styles.signupTextContainer}>
          <Text style={styles.signupText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => router.push('/signup/selection')}>
            <Text style={styles.signupLink}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: { flex: 1 },
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  hello: { fontSize: 36, fontWeight: '800', color: '#072B59', alignSelf: 'flex-start', marginBottom: 0 },
  welcome: { fontSize: 28, fontWeight: '600', color: '#072B59', alignSelf: 'flex-start', marginBottom: 40 },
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
  button: {
    width: '100%',
    backgroundColor: '#F4B400',
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonText: { fontSize: 18, fontWeight: '700', color: '#072B59' },
  signupTextContainer: { flexDirection: 'row', marginTop: 20 },
  signupText: { fontSize: 16, color: '#fff'},
  signupLink: { fontSize: 16, color: '#fff', fontWeight: '700' },
});
