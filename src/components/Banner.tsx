import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';

const Banner = () => {
  return (
    <LinearGradient
      colors={['#1AA60B', '#148C0A']}
      style={styles.container}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
        <Ionicons name="pricetag-outline" size={28} color="#fff" />
        <Text style={styles.text}>
          To make something{'\n'}effective and engaging.
        </Text>
      </View>

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Use Now</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};


export default Banner;

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  text: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    width: '65%',
  },
  button: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  buttonText: {
    color: '#1FAF38',
    fontWeight: '600',
  },
});
