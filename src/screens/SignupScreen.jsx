import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput,Pressable  } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Alert } from 'react-native';

const SignupScreen = ({navigation}) => {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  
  const handleSignup = async () => {
  if (!name || !email || !password) {
    Alert.alert('Error', 'All fields are required');
    return;
  }

  const userData = { name, email, password };

  try {
    await AsyncStorage.setItem('user', JSON.stringify(userData));

    Alert.alert(
      'Success',
      'Signup successful',
      [
        {
          text: 'OK',
          onPress: () => {
            setName('');
            setEmail('');
            setPassword('');
            navigation.goBack();
           }
        },
      ],
      { cancelable: false }
    );
  } catch (error) {
    Alert.alert('Error', 'Failed to save user data');
  }
};

 const checkStoredUser = async () => {
  try {
    const storedUser = await AsyncStorage.getItem('user');
    if (storedUser) {
      console.log('Stored user:', JSON.parse(storedUser));
    } else {
      console.log('No user found');
    }
  } catch (error) {
    console.log('Error reading user', error);
  }

};

useEffect(() => {
  checkStoredUser();
}, []);

  return (
    <View style={styles.container}>
    <Text style={styles.title}>Signup</Text>

    <TextInput
      style={styles.input}
      placeholder="Name"
      value={name}
      onChangeText={setName}
    />

    <TextInput
      style={styles.input}
      placeholder="Email"
      value={email}
      onChangeText={setEmail}
    />

    <TextInput
      style={styles.input}
      placeholder="Password"
      value={password}
      onChangeText={setPassword}
      secureTextEntry
    />

    <Pressable style={styles.button} onPress={handleSignup}>
    <Text style={styles.buttonText}>Signup</Text>
    </Pressable>

    <Text style={styles.preview}>
      {name} | {email} | {password}
    </Text>
   
  </View>
);
};

export default SignupScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 6,
    padding: 12,
    marginBottom: 12,
  },
  preview: {
    marginTop: 20,
    textAlign: 'center',
    color: '#666',
  },
  button: {
  backgroundColor: '#000',
  padding: 14,
  borderRadius: 6,
  marginTop: 10,
},
buttonText: {
  color: '#fff',
  textAlign: 'center',
  fontSize: 16,
  fontWeight: '600',
},
});
