import { ThemedText } from '@/components/ThemedText';
import React from 'react';
import { Button, KeyboardAvoidingView, Platform, StyleSheet, TextInput } from 'react-native';

export default function LoginScreen({ onSignup, onLogin }: { onSignup: () => void; onLogin: () => void }) {
  return (
    <KeyboardAvoidingView style={styles.container} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ThemedText type="title">Login</ThemedText>
      <TextInput placeholder="Email" style={styles.input} keyboardType="email-address" autoCapitalize="none" />
      <TextInput placeholder="Password" style={styles.input} secureTextEntry />
      <Button title="Login" onPress={onLogin} />
      <ThemedText style={styles.switchText}>
        Don't have an account?{' '}
        <ThemedText type="link" onPress={onSignup}>Sign up</ThemedText>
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