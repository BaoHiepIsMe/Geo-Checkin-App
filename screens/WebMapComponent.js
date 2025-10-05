import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Linking } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function WebMapComponent() {
  const [checkins, setCheckins] = useState([]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await AsyncStorage.getItem('checkins');
        if (data) setCheckins(JSON.parse(data));
      } catch (error) {
        console.log('Error loading checkins:', error);
      }
    };
    load();
  }, []);

  const openInGoogleMaps = (item) => {
    const url = `https://www.google.com/maps?q=${item.lat},${item.lng}`;
    Linking.openURL(url);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🗺️ Map View (Web)</Text>
      <Text style={styles.subtitle}>Total locations: {checkins.length}</Text>
      
      <ScrollView style={styles.scrollView}>
        {checkins.length === 0 ? (
          <Text style={styles.noData}>No check-ins yet. Go to Check-in tab to add locations!</Text>
        ) : (
          checkins.map((item, index) => (
            <TouchableOpacity 
              key={index} 
              style={styles.item}
              onPress={() => openInGoogleMaps(item)}
            >
              <Text style={styles.note}>📝 {item.note}</Text>
              <Text style={styles.coords}>
                📍 Lat: {item.lat.toFixed(6)}, Lng: {item.lng.toFixed(6)}
              </Text>
              <Text style={styles.time}>🕒 {item.time}</Text>
              <Text style={styles.tapHint}>👆 Tap to open in Google Maps</Text>
            </TouchableOpacity>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 8,
    textAlign: 'center',
    color: '#333'
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16
  },
  scrollView: { flex: 1 },
  noData: {
    textAlign: 'center',
    fontSize: 16,
    color: '#999',
    marginTop: 50,
    fontStyle: 'italic'
  },
  item: {
    backgroundColor: '#f8f9fa',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#007AFF',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  note: { 
    fontSize: 18, 
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#333'
  },
  coords: { 
    fontSize: 14,
    color: '#666',
    marginBottom: 4
  },
  time: { 
    fontSize: 12,
    color: '#999',
    marginBottom: 4
  },
  tapHint: {
    fontSize: 12,
    color: '#007AFF',
    fontStyle: 'italic'
  }
});