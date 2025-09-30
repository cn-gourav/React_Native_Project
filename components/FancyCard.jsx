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
          <Text style={styles.cardTitle}>Tokyo</Text>
          <Text style={styles.cardDescription}>
            Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quia, eius
            mollitia. Quos, officiis! Quia molestiae, magnam accusamus velit
            quae facere omnis! Mollitia debitis vel excepturi iste totam alias
            nihil cupiditate?
          </Text>

          <Text style={styles.cardFooter}>It's a Place.</Text>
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
  card: {
    // width: 350,
    height: 380,
    borderRadius: 6,
    marginVertical: 12,
    marginHorizontal: 16,
  },
  cardElevated: {
    backgroundColor: '#fff',
    elevation: 3,
    shadowOffset: {
      width: 1,
      height: 1,
    },
  },
  cardImage: {
    height: 180,
    marginBottom: 8,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 26,
  },
  cardBody: {
    flex: 1,
    flexGrow: 1,
    paddingHorizontal: 12,
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#000',
    marginBottom: 6,
  },
  cardLabel: {
    color: '#000',
    fontSize: 16,
  },
  cardDescription: {
    color: '#242b2e',
    fontSize: 14,
    marginBottom: 4,
  },
  cardFooter: {
    color: '#000',
    fontSize: 12,
    marginTop: 12,
    marginBottom: 3,
  },
});

export default FancyCard;
