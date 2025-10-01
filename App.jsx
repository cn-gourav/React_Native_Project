import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import FlatCards from './components/FlatCards';
import ElevatedCard from './components/ElevatedCards';
import FancyCard from './components/FancyCard';
import ActionCard from './components/ActionCard';

const App = () => {
  return (
    <ScrollView>
      <FlatCards />
      <ElevatedCard />
      <FancyCard />
      <ActionCard />
    </ScrollView>
  );
};

const styles = StyleSheet.create({});

export default App;
