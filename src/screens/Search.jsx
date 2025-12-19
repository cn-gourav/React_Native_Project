import { Button, StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Search = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Search</Text>
      <Button title="Home" onPress={() => navigation.navigate('Home')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  heading: {
    fontSize: 20,
    fontWeight: 500,
    marginBottom: 10,
  },
});

export default Search;
