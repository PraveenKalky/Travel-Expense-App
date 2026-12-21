import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  Easing,
} from 'react-native-reanimated';

interface Props {
  onBack: () => void;
  onAdjustBudget: () => void;
  onSave: () => void;
}

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '.', '0', 'back'];
const CATEGORIES = [
  { emoji: '🍕', label: 'Foods & Drinks' },
  { emoji: '🚕', label: 'Transport' },
  { emoji: '🛍️', label: 'Shopping' },
  { emoji: '💊', label: 'Healthcare' },
];

export default function Screen04AddExpense({ onBack, onAdjustBudget, onSave }: Props) {
  const [amount, setAmount] = useState('');
  const [catIdx, setCatIdx] = useState(0);
  const prevRem = useRef(64);

  const odoY = useSharedValue(0);
  const odoOpacity = useSharedValue(1);

  const DAILY = 64;
  const num = parseFloat(amount) || 0;
  const rem = DAILY - num;
  const formattedRem = Number.isInteger(rem) ? rem : rem.toFixed(2);
  const remText = amount ? (rem >= 0 ? `£${formattedRem}` : `-£${Math.abs(Number(formattedRem))}`) : '-';

  const triggerOdometer = (nextRem: number) => {
    const dir = nextRem < prevRem.current ? 16 : -16;
    prevRem.current = nextRem;
    odoY.value = dir;
    odoOpacity.value = 0;
    odoY.value = withTiming(0, { duration: 240, easing: Easing.out(Easing.cubic) });
    odoOpacity.value = withTiming(1, { duration: 220, easing: Easing.out(Easing.cubic) });
  };

  const pressKey = (k: string) => {
    let next = amount;
    if (k === 'back') {
      next = amount.slice(0, -1);
    } else if (k === '.') {
      if (!amount.includes('.') && amount.length < 5) {
        next = amount ? `${amount}.` : '0.';
      }
    } else if (amount.length < 5) {
      next = amount === '0' ? k : amount + k;
    }
    if (next !== amount) {
      setAmount(next);
      const nextNum = parseFloat(next) || 0;
      triggerOdometer(DAILY - nextNum);
    }
  };

  const odoStyle = useAnimatedStyle(() => ({
    opacity: odoOpacity.value,
    transform: [{ translateY: odoY.value }],
  }));

  const cat = CATEGORIES[catIdx];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} activeOpacity={0.85}>
          <LinearGradient colors={['#FFFFFF', '#FAFAFA']} style={styles.circleBtn}>
            <Svg width={18} height={18} viewBox="0 0 16 16" fill="none">
              <Path
                d="M10 3.5L5.5 8L10 12.5"
                stroke="#1D1D1F"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </LinearGradient>
        </TouchableOpacity>

        <TouchableOpacity onPress={onAdjustBudget} activeOpacity={0.85}>
          <LinearGradient colors={['#FFFFFF', '#FAFAFA']} style={styles.adjustPill}>
            <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
              <Path d="M2.5 5H13.5M2.5 11H13.5" stroke="#8E8E93" strokeWidth={1.6} strokeLinecap="round" />
              <Circle cx={6} cy={5} r={2} fill="#FFFFFF" stroke="#8E8E93" strokeWidth={1.6} />
              <Circle cx={10.5} cy={11} r={2} fill="#FFFFFF" stroke="#8E8E93" strokeWidth={1.6} />
            </Svg>
            <Text style={styles.adjustText}>Adjust Budget</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      {/* Outlined Category Pill */}
      <View style={styles.catRow}>
        <TouchableOpacity
          style={styles.catPill}
          onPress={() => setCatIdx((c) => (c + 1) % CATEGORIES.length)}
          activeOpacity={0.8}
        >
          <Text style={styles.catText}>
            {cat.emoji}  {cat.label}
          </Text>
          <Svg width={13} height={13} viewBox="0 0 16 16" fill="none">
            <Path d="M4 6L8 10L12 6" stroke="#8E8E93" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        </TouchableOpacity>
      </View>

      {/* Amount Entry + Odometer LEFT TODAY */}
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
          <View style={styles.odoClip}>
            <Animated.Text style={[styles.leftVal, rem < 0 && { color: '#DC5B4E' }, odoStyle]}>
              {remText}
            </Animated.Text>
          </View>
        </View>
      </View>

      {/* Numeric Keypad */}
      <View style={styles.keypad}>
        {KEYS.map((k) => (
          <TouchableOpacity
            key={k}
            style={styles.key}
            onPress={() => pressKey(k)}
            activeOpacity={0.55}
          >
            {k === 'back' ? (
              <Svg width={24} height={24} viewBox="0 0 24 24" fill="none">
                <Path
                  d="M19 12H5M5 12L11 6M5 12L11 18"
                  stroke="#1D1D1F"
                  strokeWidth={2.1}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </Svg>
            ) : (
              <Text style={styles.keyText}>{k}</Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Save Expense Pill CTA */}
      <View style={styles.ctaWrap}>
        <View style={styles.ctaHalo}>
          <TouchableOpacity onPress={onSave} activeOpacity={0.85}>
            <LinearGradient colors={['#3A3A3E', '#222225']} style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>Save Expense</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F4', paddingHorizontal: 20 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingBottom: 14,
  },
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.045,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  adjustPill: {
    height: 44,
    paddingHorizontal: 18,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.045,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  adjustText: { fontSize: 14.5, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.2 },
  catRow: { paddingTop: 30 },
  catPill: {
    alignSelf: 'flex-start',
    height: 42,
    paddingHorizontal: 16,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#DCDCE0',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  catText: { fontSize: 14.5, fontWeight: '500', color: '#1D1D1F' },
  amountRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 22,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.06)',
  },
  amtPlaceholder: { fontSize: 64, fontWeight: '500', color: '#ADADB2', letterSpacing: -2 },
  amtVal: { fontSize: 64, fontWeight: '600', color: '#1D1D1F', letterSpacing: -2.4 },
  leftLabel: { fontFamily: MONO, fontSize: 10.5, color: '#8E8E93', letterSpacing: 0.6 },
  odoClip: { height: 28, overflow: 'hidden', justifyContent: 'center', alignItems: 'flex-end', marginTop: 4 },
  leftVal: { fontSize: 20, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.4 },
  keypad: { flexDirection: 'row', flexWrap: 'wrap', paddingVertical: 22 },
  key: { width: '33.33%', height: 64, alignItems: 'center', justifyContent: 'center' },
  keyText: { fontSize: 29, fontWeight: '500', color: '#1D1D1F' },
  ctaWrap: { alignItems: 'center', marginTop: 'auto', marginBottom: 22 },
  ctaHalo: { borderRadius: 999, padding: 6, backgroundColor: 'rgba(0,0,0,0.06)' },
  primaryBtn: { height: 54, paddingHorizontal: 38, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  primaryBtnText: { fontSize: 15.5, fontWeight: '600', color: '#FFFFFF', letterSpacing: -0.2 },
});
