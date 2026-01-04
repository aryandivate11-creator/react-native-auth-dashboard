import { useState} from 'react';
import { Text, View, StyleSheet, Button } from 'react-native';
import { TextInput } from 'react-native';


const App = () => {
 
  const [text, setText] = useState('');
  const [result, setResult] = useState('');

  const handleSubmit = () =>{
     setResult(text);
     setText('');
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to React Native</Text>
        <TextInput 
        placeholder="Enter a text " 
        style={styles.input}
        value={text}
        onChangeText={(value) => setText(value)}
        />
        <Button title="Submit" onPress={handleSubmit}></Button>
        { result ? (<Text>Result : {result}</Text> ) : null}
    </View>
  )
}
export default App;

const styles = StyleSheet.create({
  container :{
    flex: 1,
    justifyContent: "center", 
    alignItems: "center",
    backgroundColor: "#dadada",
    gap:10,
    padding:20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#000",
  },
  input:{
    width:"100%",
    padding:5,
    borderWidth:1,
    borderRadius:5,
  }
});
