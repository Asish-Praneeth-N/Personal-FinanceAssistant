import { StatusBar } from 'expo-status-bar';
import { StyleSheet, 
  Text, View, TextInput, Button, Pressable, KeyboardAvoidingView, Platform } from 'react-native';

export default function App() {
  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
     style={styles.container}>
      <Text style={styles.title}>Sign In</Text>

      <TextInput placeholder="Email" 
      style={styles.input} 
      autoFocus 
      autoCapitalize='none'
      keyboardType='email-address'
      autoComplete='email' />
      <TextInput placeholder="Password" style={styles.input} secureTextEntry={true} />
      

    <Pressable  
    onPress={() => {
      console.log('Pressed');
    }} style={styles.button}>
      <Text style={styles.buttonText}>SIGN IN</Text>
    </Pressable>

      <StatusBar style ="auto"   />
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    
    justifyContent: 'center',
    padding: 20,
    gap: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: '600',
    
  },
  input: {
    width: '100%',
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 10,
  },
  button: {
        backgroundColor: 'blue',
        padding: 10,
        borderRadius: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
 
});
