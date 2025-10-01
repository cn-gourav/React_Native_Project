import React from 'react';
import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

const ContactList = () => {
  const contacts = [
    {
      uid: 1,
      name: 'Gourav Gusain',
      status: 'Making a Web Devloper',
      imageUrl:
        'https://images.unsplash.com/photo-1758846182916-2450a664ccd9?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1NHx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      uid: 2,
      name: 'Sourav Gusain',
      status: 'Making a Web Designer',
      imageUrl:
        'https://images.unsplash.com/photo-1759012036404-975090ca1f9a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0N3x8fGVufDB8fHx8fA%3D%3D',
    },
    {
      uid: 3,
      name: 'Jyoti Gusain',
      status: 'Making a Android Devloper',
      imageUrl:
        'https://plus.unsplash.com/premium_photo-1758814955420-b1fd06382036?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw0OXx8fGVufDB8fHx8fA%3D%3D',
    },
    {
      uid: 4,
      name: 'Khushi Gusain',
      status: 'Making a Ios Devloper',
      imageUrl:
        'https://images.unsplash.com/photo-1759105764651-5e1e7124cc7a?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxmZWF0dXJlZC1waG90b3MtZmVlZHw1MXx8fGVufDB8fHx8fA%3D%3D',
    },
  ];

  return (
    <View>
      <Text style={styles.heading}>Contact List</Text>
      <ScrollView style={styles.container} scrollEnabled={false}>
        {contacts.map(({ uid, name, status, imageUrl }) => (
          <View key={uid} style={styles.userCard}>
            <Image source={{ uri: imageUrl }} style={styles.userImage} />
            <View>
              <Text style={styles.name}>{name}</Text>
              <Text style={styles.status}>{status}</Text>
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  heading: {
    fontSize: 29,
    fontWeight: 'bold',
    paddingHorizontal: 8,
  },
  container: {
    paddingHorizontal: 16,
    marginBottom: 4,
    marginTop: 5,
  },
  userCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
    backgroundColor: '#c4c4c4',
    padding: 8,
    borderRadius: 10,
  },
  userImage: {
    height: 60,
    width: 60,
    borderRadius: 60 / 2,
    marginRight: 14,
  },
  name: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000',
  },
  status: {
    fontSize: 14,
  },
});

export default ContactList;
