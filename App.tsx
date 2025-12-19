import { Pressable, StyleSheet, Text, View } from 'react-native';
import React from 'react';
import HomeScreen from './src/screen/HomeScreen';
const App = () => {
  const [View, setView] = useState();
  return (
    <View style={styles.container}>
      <Text style={styles.title}>DashBoard</Text>
      <View style={styles.buttonContainer}>
        <Pressable style={styles.button} onPress={{}}>
          <Text style={styles.btnText}>All item</Text>
        </Pressable>
        <Pressable style={styles.button}>
          <Text style={styles.btnText}>Low Stock</Text>
        </Pressable>
        <Pressable style={styles.button}>
          <Text style={styles.btnText}>Create</Text>
        </Pressable>
      </View>
      <HomeScreen />
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    width: '100%',
    height: '100%',
    paddingVertical: 40,
    padding: 20,
  },
  title: {
    fontSize: 30,
    fontWeight: 500,
    color: '#333',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 10,
  },
  button: {
    paddingVertical: 3.5,
    paddingHorizontal: 18,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: 'Green',
    // width: '20%',
    marginVertical: 20,
  },
  btnText: {
    color: 'green',
    fontSize: 15,
  },
});
