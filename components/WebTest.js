import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const WebTest = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>🎉 Web Test Component Working!</Text>
      <Text style={styles.subtext}>If you see this, React Native Web is working</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#0066FF',
    padding: 20,
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  subtext: {
    fontSize: 16,
    color: 'white',
    textAlign: 'center',
  },
});

export default WebTest;
