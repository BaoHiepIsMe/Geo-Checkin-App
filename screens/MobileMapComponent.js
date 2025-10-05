import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function MobileMapComponent() {
  const [checkins, setCheckins] = useState([]);
  const [MapComponent, setMapComponent] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await AsyncStorage.getItem('checkins');
        if (data) setCheckins(JSON.parse(data));
      } catch (error) {
        console.log('Error loading data:', error);
      }
    };

    const loadMaps = async () => {
      try {
        const mapModule = await import('react-native-maps');
        const MapView = mapModule.default;
        const { Marker } = mapModule;
        
        setMapComponent(() => (
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: 16.0471,
              longitude: 108.2068,
              latitudeDelta: 0.05,
              longitudeDelta: 0.05,
            }}
          >
            {checkins.map((item, index) => (
              <Marker
                key={index}
                coordinate={{ latitude: item.lat, longitude: item.lng }}
                title={item.note}
                description={item.time}
              />
            ))}
          </MapView>
        ));
      } catch (error) {
        console.log('Maps not available:', error);
        setMapComponent(() => (
          <View style={styles.center}>
            <Text style={styles.errorText}>📱 Native Map</Text>
            <Text style={styles.infoText}>Install react-native-maps for full map functionality</Text>
            <Text style={styles.countText}>Locations saved: {checkins.length}</Text>
          </View>
        ));
      }
    };

    loadData();
    loadMaps();
  }, [checkins]);

  return (
    <View style={styles.container}>
      {MapComponent || (
        <View style={styles.center}>
          <Text>Loading map...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center',
    padding: 20
  },
  errorText: {
    fontSize: 20,
    marginBottom: 10
  },
  infoText: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 10
  },
  countText: {
    fontSize: 14,
    color: '#007AFF'
  }
});