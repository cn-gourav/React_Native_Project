import { StyleSheet, Text, View, Button } from 'react-native';
import React from 'react';

const Profile = ({ navigation, route }) => {
  console.log(route);
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Profile</Text>
      <Button title="Search" onPress={() => navigation.navigate('Search')} />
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
export default Profile;
