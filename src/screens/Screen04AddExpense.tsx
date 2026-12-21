import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path } from 'react-native-svg';

interface Props {
  onBack: () => void;
  onAdjustBudget: () => void;
  onSave: () => void;
}

const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'back'];

export default function Screen04AddExpense({ onBack, onAdjustBudget, onSave }: Props) {
  const [amount, setAmount] = useState('');
  const DAILY = 64;
  const num = parseFloat(amount) || 0;
  const rem = DAILY - num;

  const pressKey = (k: string) => {
    if (k === 'back') {
      setAmount((p) => p.slice(0, -1));
    } else if (k === '.') {
      if (!amount.includes('.') && amount.length < 5) {
        setAmount((p) => (p ? `${p}.` : '0.'));
      }
    } else if (amount.length < 5) {
      setAmount((p) => (p === '0' ? k : p + k));
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.circleBtn} onPress={onBack} activeOpacity={0.8}>
          <Svg width={18} height={18} viewBox="0 0 16 16" fill="none">
            <Path d="M10 3.5L5.5 8L10 12.5" stroke="#1D1D1F" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        </TouchableOpacity>

        <TouchableOpacity style={styles.adjustPill} onPress={onAdjustBudget} activeOpacity={0.85}>
          <Text style={styles.adjustText}>Adjust Budget</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.catRow}>
        <TouchableOpacity style={styles.catPill} activeOpacity={0.8}>
          <Text style={styles.catText}>🍕 Foods & Drinks</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.amountRow}>
        <Text style={amount ? styles.amtVal : styles.amtPlaceholder}>
          {amount ? (
            <>
              <Text style={{ color: '#A2A2A6', fontWeight: '500' }}>£</Text>
              {amount}
            </>
          ) : (
            'GBP'
          )}
        </Text>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.leftLabel}>LEFT TODAY</Text>
          <Text style={[styles.leftVal, rem < 0 && { color: '#DC5B4E' }]}>
            {amount ? (rem >= 0 ? `£${rem}` : `-£${Math.abs(rem)}`) : '-'}
          </Text>
        </View>
      </View>

      <View style={styles.keypad}>
        {KEYS.map((k) => (
          <TouchableOpacity
            key={k}
            style={styles.key}
            onPress={() => pressKey(k)}
            activeOpacity={0.6}
          >
            <Text style={styles.keyText}>{k === 'back' ? '←' : k}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.ctaWrap}>
        <TouchableOpacity style={styles.primaryBtn} onPress={onSave} activeOpacity={0.85}>
          <Text style={styles.primaryBtnText}>Save Expense</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F4', paddingHorizontal: 20 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 },
  circleBtn: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFFFFF',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  adjustPill: {
    height: 44, paddingHorizontal: 18, borderRadius: 999, backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  adjustText: { fontSize: 14.5, fontWeight: '600', color: '#1D1D1F' },
  catRow: { paddingTop: 28 },
  catPill: {
    alignSelf: 'flex-start', height: 42, paddingHorizontal: 16, borderRadius: 999,
    borderWidth: 1, borderColor: '#DCDCE0', justifyContent: 'center',
  },
  catText: { fontSize: 14.5, fontWeight: '500', color: '#1D1D1F' },
  amountRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: 22, borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  amtPlaceholder: { fontSize: 60, fontWeight: '500', color: '#ADADB2' },
  amtVal: { fontSize: 60, fontWeight: '600', color: '#1D1D1F' },
  leftLabel: { fontSize: 10.5, color: '#8E8E93', letterSpacing: 0.6 },
  leftVal: { fontSize: 20, fontWeight: '600', color: '#1D1D1F', marginTop: 4 },
  keypad: { flexDirection: 'row', flexWrap: 'wrap', paddingVertical: 24 },
  key: { width: '33.33%', height: 64, alignItems: 'center', justifyContent: 'center' },
  keyText: { fontSize: 29, fontWeight: '500', color: '#1D1D1F' },
  ctaWrap: { alignItems: 'center', marginTop: 'auto', marginBottom: 24 },
  primaryBtn: {
    height: 54, paddingHorizontal: 38, borderRadius: 999, backgroundColor: '#252528',
    alignItems: 'center', justifyContent: 'center',
  },
  primaryBtnText: { fontSize: 15.5, fontWeight: '600', color: '#FFFFFF' },
});
