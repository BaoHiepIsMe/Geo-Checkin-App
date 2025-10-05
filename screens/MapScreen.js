import React from 'react';
import { Platform } from 'react-native';
import WebMapComponent from './WebMapComponent';
import MobileMapComponent from './MobileMapComponent';

export default function MapScreen() {
  if (Platform.OS === 'web') {
    return <WebMapComponent />;
  } else {
    return <MobileMapComponent />;
  }
}