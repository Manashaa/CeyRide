// app/launch.jsx
import { useRouter } from 'expo-router';
import { useState } from 'react';
import { ImageBackground, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

export default function Launch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const languages = [
    { label: "English", route: "/splash" },
    { label: "සිංහල", route: "/splash" },
  ];

  return (
    <ImageBackground
      source={require("../assets/images/bg.jpg")}
      style={styles.background}
      imageStyle={{ resizeMode: 'cover' }}
    >
      {/* Dark overlay */}
      <View style={styles.overlay} />

      {/* Content */}
      <View style={styles.content}>
        <Text style={styles.title}>CeyRide</Text>
        <Text style={styles.subtitle}>Select your language</Text>

        <TouchableOpacity
          onPress={() => setOpen(!open)}
          style={styles.languageButton}
        >
          <Text style={styles.languageButtonText}>Choose Language</Text>
        </TouchableOpacity>

        {open && (
          <View style={styles.dropdown}>
            {languages.map((lang, index) => (
              <TouchableOpacity
                key={index}
                onPress={() => router.push(lang.route)}
                style={[styles.dropdownItem, index !== languages.length - 1 && styles.dropdownBorder]}
              >
                <Text style={styles.dropdownText}>{lang.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  background: {
    flex: 1,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.55)',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 52,
    fontWeight: '800',
    color: '#fff',
    marginBottom: 10,
    letterSpacing: 2,
  },
  subtitle: {
    fontSize: 18,
    color: '#E5E7EB',
    fontWeight: '500',
    marginBottom: 20,
  },
  languageButton: {
    width: 240,
    backgroundColor: 'rgba(255,255,255,0.85)',
    paddingVertical: 12,
    borderRadius: 20,
    alignItems: 'center',
  },
  languageButtonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#072B59',
  },
  dropdown: {
    width: 240,
    backgroundColor: '#fff',
    borderRadius: 16,
    marginTop: 10,
    overflow: 'hidden',
    elevation: 5,
  },
  dropdownItem: {
    paddingVertical: 12,
    paddingHorizontal: 16,
  },
  dropdownBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  dropdownText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#072B59',
  },
});
