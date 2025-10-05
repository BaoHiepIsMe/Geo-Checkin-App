import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';

export default function CheckinItem({ item }) {
  const openMap = () => {
    const url = `https://www.google.com/maps?q=${item.lat},${item.lng}`;
    Linking.openURL(url);
  };

  return (
    <TouchableOpacity style={styles.item} onPress={openMap}>
      <Text style={styles.note}>📝 {item.note}</Text>
      <Text style={styles.coords}>
        📍 {item.lat.toFixed(5)}, {item.lng.toFixed(5)}
      </Text>
      <Text style={styles.time}>🕒 {item.time}</Text>
      <Text style={styles.hint}>👆 Tap to view in Google Maps</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  item: {
    backgroundColor: '#f1f1f1',
    padding: 12,
    marginVertical: 6,
    borderRadius: 8,
    borderLeftWidth: 3,
    borderLeftColor: '#007AFF'
  },
  note: { 
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 4
  },
  coords: { 
    color: '#333',
    fontSize: 14,
    marginBottom: 2
  },
  time: { 
    color: '#777',
    fontSize: 12,
    marginBottom: 4
  },
  hint: {
    color: '#007AFF',
    fontSize: 11,
    fontStyle: 'italic'
  }
});