import React from 'react';
import { StyleSheet, Text, View, NavigatonContainer } from 'react-native';
import Home from './scr/screens/Home';
import Profile from './scr/screens/Profile';
import Search from './scr/screens/Search';

// import { createStackNavigator } from '@react-navigation/stack';

// const Stack = createStackNavigator();

// function StackNavigator() {
//   return (
//     <Stack.Navigator>
//       <Stack.Screen name="Home" component={Home} />
//       <Stack.Screen name="Profile" component={Profile} />
//       <Stack.Screen name="Search" component={Search} />
//     </Stack.Navigator>
//   );
// }

const App = () => {
  return <Home />;
};

const styles = StyleSheet.create({});

export default App;
