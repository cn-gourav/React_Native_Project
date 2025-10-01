import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import FlatCards from './components/FlatCards';
import ElevatedCard from './components/ElevatedCards';
import FancyCard from './components/FancyCard';
import ActionCard from './components/ActionCard';
import ContactList from './components/ContactList';

const App = () => {
  return (
    <ScrollView>
      <FlatCards />
      <ElevatedCard />
      <FancyCard />
      <ActionCard />
      <ContactList />
    </ScrollView>
  );
};

const styles = StyleSheet.create({});

export default App;
