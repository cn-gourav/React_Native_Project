import React, { use, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

// Form validation
import * as Yup from 'yup';

const Password = Yup.object().shape({
  passwordLength: Yup.number()
    .min(4, 'Should be must be Four')
    .max(16, 'MAx of 16 character')
    .required('length is required'),
});

const App = () => {
  const [password, setpassword] = useState('');
  const [isPassGenerated, setIsPassGenerated] = useState(false);
  const [lowerCase, setLowerCase] = useState(true);
  const [upperCase, setUpperCase] = useState(false);
  const [numbers, useNumbers] = useState(true);
  const [symbols, useSymbols] = useState(true);

  const generatePasswordString = (passwordLength: number) => {
    //
  };

  // Creating Password
  const createPassword = (characters: string, passwordLength: number) => {
    let result = '';
    for (let i = 0; i < passwordLength; i++) {
      const characterIndex = Math.round(Math.random() * characters.length);
      result += characters.charAt(characterIndex);
    }
    return result;
  };

  const resetPassword = () => {
    //
  };
  return (
    <View>
      <Text>app</Text>
    </View>
  );
};

const styles = StyleSheet.create({});

export default App;
