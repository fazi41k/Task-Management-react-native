import { ThemedText } from '@/components/ThemedText';
import React from 'react';
import { Button, KeyboardAvoidingView, Platform, StyleSheet, TextInput } from 'react-native';

export default function SignupScreen({ onLogin, onSignup }: { onLogin: () => void; onSignup: (email: string, password: string) => void }) {
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');

  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ThemedText type="title">Sign Up</ThemedText>
      <TextInput
        placeholder="Email"
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />
      <TextInput
        placeholder="Password"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />
      <Button title="Sign Up" onPress={() => onSignup(email, password)} />
      <ThemedText style={styles.switchText}>
        Already have an account?{' '}
        <ThemedText type="link" onPress={onLogin}>Login</ThemedText>
      </ThemedText>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginVertical: 8,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  switchText: {
    marginTop: 16,
    textAlign: 'center',
  },
});