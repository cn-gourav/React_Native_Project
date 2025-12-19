import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

const Separator = () => {
  return (
    <View style={styles.seprator}>
      <Text>Separator</Text>
    </View>
  );
};

export default Separator;

const styles = StyleSheet.create({
  seprator: {
    height: 0.8,
    backgroundColor: '#cad5e2',
  },
});
