import 'react-native-gesture-handler';
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

const Drawer = createDrawerNavigator();

function MainScreen({ navigation }) {
  const [hours, setHours] = useState('');
  const [rate, setRate] = useState('');
  const [taxRate, setTaxRate] = useState('');
  const [results, setResults] = useState(null);

  function calculatePay() {
    const h = Number(hours);
    const r = Number(rate);
    const t = Number(taxRate);

    if (
      hours.trim() === '' ||
      rate.trim() === '' ||
      taxRate.trim() === '' ||
      !Number.isFinite(h) ||
      !Number.isFinite(r) ||
      !Number.isFinite(t) ||
      h < 0 ||
      r < 0 ||
      t < 0 ||
      t > 100
    ) {
      Alert.alert(
        'Invalid Input',
        'Please enter valid hours, hourly rate and tax percentage.'
      );
      return;
    }

    const pay = Math.min(h, 40) * r;
    const overtimePay = Math.max(h - 40, 0) * r * 1.5;
    const totalPay = pay + overtimePay;
    const tax = pay * (t / 100);

    setResults({
      pay,
      overtimePay,
      totalPay,
      tax,
    });
  }

  function clearFields() {
    setHours('');
    setRate('');
    setTaxRate('');
    setResults(null);
  }

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Text style={styles.title}>Pay Calculator</Text>
      <Text style={styles.subtitle}>
        Calculate your earnings and taxes
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Hours Worked</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter hours worked"
          keyboardType="decimal-pad"
          value={hours}
          onChangeText={setHours}
        />

        <Text style={styles.label}>Hourly Rate ($)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter hourly rate"
          keyboardType="decimal-pad"
          value={rate}
          onChangeText={setRate}
        />

        <Text style={styles.label}>Tax Rate (%)</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter tax percentage"
          keyboardType="decimal-pad"
          value={taxRate}
          onChangeText={setTaxRate}
        />

        <Pressable
          style={styles.button}
          onPress={calculatePay}
        >
          <Text style={styles.buttonText}>
            Calculate Pay
          </Text>
        </Pressable>

        <Pressable
          style={styles.secondaryButton}
          onPress={clearFields}
        >
          <Text style={styles.secondaryText}>
            Clear
          </Text>
        </Pressable>
      </View>

      {results && (
        <View style={styles.card}>
          <Text style={styles.resultTitle}>
            Calculation Results
          </Text>

          <ResultRow
            label="Regular Pay"
            value={results.pay}
          />

          <ResultRow
            label="Overtime Pay"
            value={results.overtimePay}
          />

          <ResultRow
            label="Total Pay"
            value={results.totalPay}
          />

          <ResultRow
            label="Tax"
            value={results.tax}
          />
        </View>
      )}

      <Pressable
        style={styles.secondaryButton}
        onPress={() => navigation.navigate('About')}
      >
        <Text style={styles.secondaryText}>
          About
        </Text>
      </Pressable>
    </ScrollView>
  );
}

function ResultRow({ label, value }) {
  return (
    <View style={styles.resultRow}>
      <Text style={styles.resultLabel}>{label}</Text>
      <Text style={styles.resultValue}>
        ${value.toFixed(2)}
      </Text>
    </View>
  );
}

function AboutScreen({ navigation }) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
    >
      <Text style={styles.title}>About</Text>

      <View style={styles.card}>
        <Text style={styles.resultTitle}>
          Student Information
        </Text>

        <Text style={styles.label}>Full Name</Text>
        <Text style={styles.info}>
          Carlos Emiliano Barron Sosa
        </Text>

        <Text style={styles.label}>Student ID</Text>
        <Text style={styles.info}>101533358</Text>

        <Text style={styles.label}>Course</Text>
        <Text style={styles.info}>COMP3074</Text>

        <Text style={styles.label}>Assignment</Text>
        <Text style={styles.info}>
          Assignment 2 - React Native
        </Text>
      </View>

      <Pressable
        style={styles.button}
        onPress={() => navigation.navigate('Main')}
      >
        <Text style={styles.buttonText}>
          Back to Calculator
        </Text>
      </Pressable>
    </ScrollView>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <Drawer.Navigator
          initialRouteName="Main"
          screenOptions={{
            headerStyle: {
              backgroundColor: '#17365D',
            },
            headerTintColor: '#FFFFFF',
            drawerActiveTintColor: '#17365D',
          }}
        >
          <Drawer.Screen
            name="Main"
            component={MainScreen}
            options={{ title: 'Pay Calculator' }}
          />

          <Drawer.Screen
            name="About"
            component={AboutScreen}
          />
        </Drawer.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#17365D',
    marginBottom: 6,
  },
  subtitle: {
    fontSize: 15,
    color: '#64748B',
    marginBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    color: '#0F172A',
    marginBottom: 18,
    backgroundColor: '#F8FAFC',
  },
  button: {
    backgroundColor: '#17365D',
    borderRadius: 8,
    padding: 15,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#17365D',
    borderRadius: 8,
    padding: 13,
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryText: {
    color: '#17365D',
    fontSize: 15,
    fontWeight: '600',
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#17365D',
    marginBottom: 16,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  resultLabel: {
    fontSize: 15,
    color: '#334155',
  },
  resultValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#17365D',
  },
  info: {
    fontSize: 17,
    color: '#17365D',
    marginBottom: 20,
  },
});