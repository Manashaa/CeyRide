// app/index.js
import { useRouter } from 'expo-router';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to CeyRide!</Text>
      <Text style={styles.subtitle}>Your vehicle rental journey starts here.</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push('/launch')} // changed from /splash to /launch
      >
        <Text style={styles.buttonText}>Ride!</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:'center',
    alignItems:'center',
    backgroundColor:'#F4F4F4',
    padding:20
  },
  title: {
    fontSize:32,
    fontWeight:'800',
    color:'#book',
    marginBottom:10
  },
  subtitle: {
    fontSize:18,
    fontWeight:'500',
    color:'#072B59',
    marginBottom:30,
    textAlign:'center'
  },
  button: {
    backgroundColor:'#F4B400',
    paddingVertical:14,
    paddingHorizontal:40,
    borderRadius:12
  },
  buttonText: {
    color:'#072B59',
    fontSize:18,
    fontWeight:'700'
  }
});
