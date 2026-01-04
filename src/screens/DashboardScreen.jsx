import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';

const DashboardScreen = ({ user, onLogout }) => {
  return (
    <View style={styles.container}>
      {/* Header */}
      <Text style={styles.header}>Dashboard</Text>

      {/* Welcome Section */}
      <Text style={styles.welcome}>Welcome back 👋</Text>

      {/* User Info Card */}
      <View style={styles.card}>
        <Text style={styles.cardLabel}>Name</Text>
        <Text style={styles.cardValue}>{user.name}</Text>

        <View style={styles.divider} />

        <Text style={styles.cardLabel}>Email</Text>
        <Text style={styles.cardValue}>{user.email}</Text>
      </View>

      {/* Logout Button */}
      <Pressable style={styles.button} onPress={onLogout}>
        <Text style={styles.buttonText}>Logout</Text>
      </Pressable>
    </View>
  );
};

export default DashboardScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f9f9f9',
    padding: 20,
    justifyContent: 'center',
  },

  header: {
    fontSize: 30,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 6,
  },

  welcome: {
    textAlign: 'center',
    fontSize: 16,
    color: '#555',
    marginBottom: 24,
  },

  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 30,
    elevation: 4, // Android shadow
  },

  cardLabel: {
    fontSize: 12,
    color: '#888',
    marginBottom: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },

  cardValue: {
    fontSize: 18,
    fontWeight: '600',
    color: '#111',
  },

  divider: {
    height: 1,
    backgroundColor: '#eee',
    marginVertical: 16,
  },

  button: {
    backgroundColor: '#000',
    paddingVertical: 14,
    borderRadius: 8,
  },

  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});
