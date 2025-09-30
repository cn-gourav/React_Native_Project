import React from 'react';
import { Image, StyleSheet, Text, View } from 'react-native';

const FancyCard = () => {
  return (
    <View>
      <Text style={styles.headingText}>Trending Place</Text>

      <View style={[styles.card, styles.cardElevated]}>
        <Image
          source={{
            uri: 'https://images.unsplash.com/photo-1758754169722-620d36fcb76b?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
          }}
          style={styles.cardImage}
        />

        <View style={styles.cardBody}>
            <Text style={styles.cardTitle}>Japan Mahal</Text>
            <Text>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quia, eius mollitia. Quos, officiis! Quia molestiae, magnam accusamus velit quae facere omnis! Mollitia debitis vel excepturi iste totam alias nihil cupiditate?
            </Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headingText: {
    fontSize: 29,
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
  card: {},
  cardElevated: {},
  cardImage: {
    height: 100,
    width: 100,
  },
});

export default FancyCard;
