import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Temporary simple test for web debugging
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🚀 BrandPeek Web Test</Text>
      <Text style={styles.subtitle}>React Native Web is working!</Text>
      <Text style={styles.info}>This is a simple test to debug the blank page issue</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0066FF',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
  },
  subtitle: {
    fontSize: 20,
    color: 'white',
    textAlign: 'center',
    marginBottom: 15,
  },
  info: {
    fontSize: 16,
    color: '#E0E0E0',
    textAlign: 'center',
    lineHeight: 24,
  },
});
