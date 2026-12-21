import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StyleSheet } from 'react-native';

import Screen01Home from './src/screens/Screen01Home';
import Screen02TripDetails from './src/screens/Screen02TripDetails';
import Screen03BudgetPlanner from './src/screens/Screen03BudgetPlanner';
import Screen04AddExpense from './src/screens/Screen04AddExpense';
import Screen05AdjustBudgets from './src/screens/Screen05AdjustBudgets';
import Screen06Confirm from './src/screens/Screen06Confirm';

export type ScreenName =
  | 'home'
  | 'detail'
  | 'planner'
  | 'addExpense'
  | 'adjust'
  | 'confirm';

export default function App() {
  const [screen, setScreen] = useState<ScreenName>('home');
  const [share, setShare] = useState<number>(12);
  const [confirmFrom, setConfirmFrom] = useState<ScreenName>('adjust');

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
        <StatusBar style="dark" />
        {screen === 'home' && (
          <Screen01Home onOpenBristol={() => setScreen('detail')} />
        )}
        {screen === 'detail' && (
          <Screen02TripDetails
            onBack={() => setScreen('home')}
            onOpenPlanner={() => setScreen('planner')}
          />
        )}
        {screen === 'planner' && (
          <Screen03BudgetPlanner
            onBack={() => setScreen('detail')}
            onAddExpense={() => setScreen('addExpense')}
          />
        )}
        {screen === 'addExpense' && (
          <Screen04AddExpense
            onBack={() => setScreen('planner')}
            onAdjustBudget={() => setScreen('adjust')}
            onSave={() => {
              setConfirmFrom('addExpense');
              setScreen('confirm');
            }}
          />
        )}
        {screen === 'adjust' && (
          <Screen05AdjustBudgets
            share={share}
            onChangeShare={setShare}
            onBack={() => setScreen('addExpense')}
            onSave={() => {
              setConfirmFrom('adjust');
              setScreen('confirm');
            }}
          />
        )}
        {screen === 'confirm' && (
          <Screen06Confirm
            share={share}
            onCancel={() => setScreen(confirmFrom)}
            onDone={() => setScreen('home')}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#F4F4F4',
  },
});
