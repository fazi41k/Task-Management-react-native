import React, { useMemo, useState } from 'react';
import {
  Button,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

type Task = {
  id: string;
  title: string;
  done: boolean;
};

function LoginScreen({ onSignup, onLogin }: { onSignup: () => void; onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const canSubmit = email.trim().length > 0 && password.length > 0;

  return (
    <KeyboardAvoidingView
      style={styles.authContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ThemedText type="title">Login</ThemedText>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <TextInput
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      <Button title="Login" onPress={onLogin} disabled={!canSubmit} />
      <ThemedText style={styles.switchText}>
        Don&apos;t have an account?{' '}
        <ThemedText type="link" onPress={onSignup}>
          Sign up
        </ThemedText>
      </ThemedText>
      <ThemedText style={styles.hint}>
        Demo only: any email and password opens the task list. Nothing is sent anywhere.
      </ThemedText>
    </KeyboardAvoidingView>
  );
}

function SignupScreen({ onLogin, onSignup }: { onLogin: () => void; onSignup: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const mismatch = confirm.length > 0 && confirm !== password;
  const canSubmit = email.trim().length > 0 && password.length >= 6 && confirm === password;

  return (
    <KeyboardAvoidingView
      style={styles.authContainer}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <ThemedText type="title">Sign Up</ThemedText>
      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
        autoComplete="email"
      />
      <TextInput
        placeholder="Password (min 6 characters)"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />
      <TextInput
        placeholder="Confirm Password"
        value={confirm}
        onChangeText={setConfirm}
        style={styles.input}
        secureTextEntry
      />
      {mismatch ? <ThemedText style={styles.error}>Passwords do not match.</ThemedText> : null}
      <Button title="Sign Up" onPress={onSignup} disabled={!canSubmit} />
      <ThemedText style={styles.switchText}>
        Already have an account?{' '}
        <ThemedText type="link" onPress={onLogin}>
          Login
        </ThemedText>
      </ThemedText>
    </KeyboardAvoidingView>
  );
}

function TaskList({ onLogout }: { onLogout: () => void }) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [title, setTitle] = useState('');

  const remaining = useMemo(() => tasks.filter((task) => !task.done).length, [tasks]);

  const addTask = () => {
    const trimmed = title.trim();
    if (!trimmed) return;
    setTasks((current) => [
      { id: `${Date.now()}-${current.length}`, title: trimmed, done: false },
      ...current,
    ]);
    setTitle('');
  };

  const toggleTask = (id: string) => {
    setTasks((current) =>
      current.map((task) => (task.id === id ? { ...task, done: !task.done } : task))
    );
  };

  const removeTask = (id: string) => {
    setTasks((current) => current.filter((task) => task.id !== id));
  };

  return (
    <ParallaxScrollView headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}>
      <ThemedView style={styles.headerRow}>
        <ThemedText type="title">My Tasks</ThemedText>
        <ThemedText type="link" onPress={onLogout}>
          Log out
        </ThemedText>
      </ThemedView>

      <ThemedText style={styles.summary}>
        {tasks.length === 0
          ? 'No tasks yet. Add your first one below.'
          : `${remaining} of ${tasks.length} tasks left`}
      </ThemedText>

      <ThemedView style={styles.addRow}>
        <TextInput
          placeholder="What needs doing?"
          value={title}
          onChangeText={setTitle}
          onSubmitEditing={addTask}
          returnKeyType="done"
          style={[styles.input, styles.flexInput]}
        />
        <Button title="Add" onPress={addTask} disabled={!title.trim()} />
      </ThemedView>

      <FlatList
        data={tasks}
        keyExtractor={(task) => task.id}
        scrollEnabled={false}
        ListEmptyComponent={null}
        renderItem={({ item }) => (
          <ThemedView style={styles.taskRow}>
            <TouchableOpacity style={styles.taskTitleArea} onPress={() => toggleTask(item.id)}>
              <ThemedText style={item.done ? styles.taskDone : undefined}>
                {item.done ? '✓ ' : '○ '}
                {item.title}
              </ThemedText>
            </TouchableOpacity>
            <TouchableOpacity onPress={() => removeTask(item.id)} accessibilityLabel="Delete task">
              <ThemedText type="link">Delete</ThemedText>
            </TouchableOpacity>
          </ThemedView>
        )}
      />
    </ParallaxScrollView>
  );
}

export default function HomeScreen() {
  const [screen, setScreen] = useState<'login' | 'signup' | 'home'>('login');

  if (screen === 'login') {
    return <LoginScreen onSignup={() => setScreen('signup')} onLogin={() => setScreen('home')} />;
  }

  if (screen === 'signup') {
    return (
      <SignupScreen onLogin={() => setScreen('login')} onSignup={() => setScreen('home')} />
    );
  }

  return <TaskList onLogout={() => setScreen('login')} />;
}

const styles = StyleSheet.create({
  authContainer: {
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
    color: '#11181C',
  },
  flexInput: {
    flex: 1,
    marginRight: 8,
    marginVertical: 0,
  },
  switchText: {
    marginTop: 16,
    textAlign: 'center',
  },
  hint: {
    marginTop: 24,
    fontSize: 12,
    opacity: 0.6,
    textAlign: 'center',
  },
  error: {
    color: '#c0392b',
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  summary: {
    marginVertical: 12,
    opacity: 0.7,
  },
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 8,
  },
  taskRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#ccc',
    gap: 12,
  },
  taskTitleArea: {
    flex: 1,
    paddingVertical: 4,
  },
  taskDone: {
    textDecorationLine: 'line-through',
    opacity: 0.5,
  },
});
