import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';

const Home = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Home</Text>
      <Button
        title="Profile"
        onPress={() =>
          navigation.navigate('Profile', {
            id: 1,
            name: 'gourav',
          })
        }
      />
    </View>
  );
};

export default Home;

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
