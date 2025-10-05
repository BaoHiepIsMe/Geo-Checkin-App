import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert } from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import CheckinItem from '../components/CheckinItem';

export default function CheckinScreen() {
  const [location, setLocation] = useState(null);
  const [note, setNote] = useState('');
  const [checkins, setCheckins] = useState([]);

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location permission is required');
        return;
      }

      let currentLocation = await Location.getCurrentPositionAsync({});
      setLocation(currentLocation);
    })();

    loadCheckins();
  }, []);

  const handleCheckin = async () => {
    if (!location || !note.trim()) {
      Alert.alert('Error', 'Please enter a note and ensure location is available');
      return;
    }

    const newCheckin = {
      lat: location.coords.latitude,
      lng: location.coords.longitude,
      note: note.trim(),
      time: new Date().toLocaleString(),
    };

    const updatedCheckins = [newCheckin, ...checkins];
    setCheckins(updatedCheckins);
    
    try {
      await AsyncStorage.setItem('checkins', JSON.stringify(updatedCheckins));
      setNote('');
      Alert.alert('Success', 'Check-in saved!');
    } catch (error) {
      Alert.alert('Error', 'Failed to save check-in');
    }
  };

  const loadCheckins = async () => {
    try {
      const data = await AsyncStorage.getItem('checkins');
      if (data) {
        setCheckins(JSON.parse(data));
      }
    } catch (error) {
      console.log('Error loading checkins:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>📍 Geo Check-in</Text>
      
      {location && (
        <Text style={styles.location}>
          Current: {location.coords.latitude.toFixed(5)}, {location.coords.longitude.toFixed(5)}
        </Text>
      )}
      
      <TextInput
        placeholder="Enter note..."
        value={note}
        onChangeText={setNote}
        style={styles.input}
        multiline
      />
      
      <Button 
        title="Check-in" 
        onPress={handleCheckin} 
        disabled={!location || !note.trim()}
      />
      
      <Text style={styles.historyTitle}>Recent Check-ins ({checkins.length})</Text>
      
      <FlatList
        data={checkins}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => <CheckinItem item={item} />}
        style={styles.list}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 16,
    textAlign: 'center',
    color: '#333'
  },
  location: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
    padding: 8,
    backgroundColor: '#f0f0f0',
    borderRadius: 6
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 12,
    marginBottom: 16,
    borderRadius: 8,
    fontSize: 16,
    minHeight: 50
  },
  historyTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#333'
  },
  list: { flex: 1 }
});