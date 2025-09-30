import React from 'react';
import { StyleSheet, Text, View, ScrollView } from 'react-native';

const ElevatedCards = () => {
  return (
    <View>
      <Text style={styles.headingText}>Elevated_Card</Text>

      <ScrollView horizontal={true} style={styles.container}>
        <View style={[styles.cards, styles.cardElevated]}>
          <Text>App</Text>
        </View>
        <View style={[styles.cards, styles.cardElevated]}>
          <Text>App</Text>
        </View>
        <View style={[styles.cards, styles.cardElevated]}>
          <Text>App</Text>
        </View>
        <View style={[styles.cards, styles.cardElevated]}>
          <Text>App</Text>
        </View>
        <View style={[styles.cards, styles.cardElevated]}>
          <Text>App</Text>
        </View>
        <View style={[styles.cards, styles.cardElevated]}>
          <Text>App</Text>
        </View>
        <View style={[styles.cards, styles.cardElevated]}>
          <Text>App</Text>
        </View>
        <View style={[styles.cards, styles.cardElevated]}>
          <Text>App</Text>
        </View>
        <View style={[styles.cards, styles.cardElevated]}>
          <Text>App</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  headingText: {
    fontSize: 29,
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
  container: {
    padding: 8,
  },
  cards: {
    flex: 1,
    width: 100,
    height: 100,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    margin: 8,
  },
  cardElevated: {
    backgroundColor: '#cad5e2',
    elevation: 4,
  },
});

export default ElevatedCards;
