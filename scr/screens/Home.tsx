import React from 'react';
import { StyleSheet, View, Text, Button } from 'react-native';

const Home = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.Heading}>Home</Text>
      <Button title="Profile" />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: '100%',
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  Heading: {
    fontSize: 20,
    fontWeight: 500,
  },
});

export default Home;
