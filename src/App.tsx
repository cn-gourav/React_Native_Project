import { StyleSheet, Text, View } from 'react-native';
import React from 'react';

//Navigation
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

// Screens
import  Details  from './screens/Details';
import Home  from './screens/Home';

// Typescript
export type RootStackPramList = {
  Home: undefined;
  Details: { product: Product };
};

const Stack = createNativeStackNavigator<RootStackPramList>();
const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigation>
        <Stack.Screen
          name="Home"
          component={Home}
          options={{
            title: 'Trending Product',
          }}
        />
        <Stack.Screen
          name="Details"
          component={Details}
          options={{
            title: 'Product Details',
          }}
        />
      </Stack.Navigation>
    </NavigationContainer>
  );
};

export default App;

const styles = StyleSheet.create({});
