import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

interface Props {
  onBack: () => void;
  onOpenPlanner: () => void;
}

const EXPENSES = [
  { icon: '☕', name: 'Coffee', meta: 'FOOD & DRINKS · 9:15 AM', amount: '£4' },
  { icon: '🚕', name: 'Taxi', meta: 'TRANSPORT · 12:40 PM', amount: '£12' },
  { icon: '🥑', name: 'Avocado', meta: 'FRUITS · 11:40 AM', amount: '£3' },
  { icon: '💊', name: 'Pharmacy', meta: 'HEALTHCARE · 2:10 PM', amount: '£3' },
  { icon: '🛍️', name: 'Souvenir', meta: 'SHOPPING · 3:45 PM', amount: '£4' },
];

export default function Screen02TripDetails({ onBack, onOpenPlanner }: Props) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.circleBtn} onPress={onBack} activeOpacity={0.8}>
          <Svg width={18} height={18} viewBox="0 0 16 16" fill="none">
            <Path
              d="M10 3.5L5.5 8L10 12.5"
              stroke="#1D1D1F"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </TouchableOpacity>
        <View style={{ alignItems: 'center' }}>
          <Text style={styles.title}>Bristol, England</Text>
          <Text style={styles.dates}>JUN 9–15, 2026</Text>
        </View>
        <TouchableOpacity style={styles.circleBtn} activeOpacity={0.8}>
          <Svg width={18} height={18} viewBox="0 0 18 18" fill="#1D1D1F">
            <Circle cx={4} cy={9} r={1.4} />
            <Circle cx={9} cy={9} r={1.4} />
            <Circle cx={14} cy={9} r={1.4} />
          </Svg>
        </TouchableOpacity>
      </View>

      {/* Available Today */}
      <View style={styles.hero}>
        <Text style={styles.label}>AVAILABLE TODAY</Text>
        <Text style={styles.balance}>
          <Text style={styles.currency}>£</Text>64
        </Text>
      </View>

      {/* Segmented Daily Progress Bar */}
      <View style={styles.barRow}>
        {Array.from({ length: 34 }).map((_, i) => (
          <View
            key={i}
            style={[styles.tick, i < 10 ? styles.tickSpent : styles.tickRemain]}
          />
        ))}
      </View>
      <View style={styles.progressLabels}>
        <Text style={styles.progressText}>£26 of £90 spent</Text>
        <Text style={styles.progressText}>£64 left today</Text>
      </View>

      {/* Budget Planner Card */}
      <TouchableOpacity
        style={styles.plannerCard}
        activeOpacity={0.9}
        onPress={onOpenPlanner}
      >
        <View style={styles.coinWell}>
          <Text style={{ fontSize: 22 }}>🪙</Text>
        </View>
        <View style={{ flex: 1, marginLeft: 14 }}>
          <Text style={styles.cardTitle}>Budget Planner</Text>
          <Text style={styles.cardSub}>Day 4 of 7</Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={styles.cardAmt}>£334</Text>
          <Text style={styles.cardSub}>Left on trip</Text>
        </View>
      </TouchableOpacity>

      {/* Recent Expenses */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>RECENT EXPENSES</Text>
        <Text style={styles.sectionMeta}>TODAY, JUN 12</Text>
      </View>

      {EXPENSES.map((item, idx) => (
        <View
          key={item.name}
          style={[styles.expenseRow, idx === EXPENSES.length - 1 && { borderBottomWidth: 0 }]}
        >
          <Text style={styles.expenseIcon}>{item.icon}</Text>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.expenseName}>{item.name}</Text>
            <Text style={styles.expenseMeta}>{item.meta}</Text>
          </View>
          <Text style={styles.expenseAmt}>{item.amount}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F4' },
  content: { paddingHorizontal: 20, paddingBottom: 32 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
  },
  circleBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  title: { fontSize: 19, fontWeight: '600', color: '#1D1D1F' },
  dates: { fontSize: 11.5, color: '#8E8E93', letterSpacing: 0.6, marginTop: 2 },
  hero: { paddingTop: 18, paddingBottom: 20 },
  label: { fontSize: 12, fontWeight: '500', color: '#7A7A80', letterSpacing: 0.9 },
  balance: { fontSize: 56, fontWeight: '600', color: '#1D1D1F', marginTop: 4 },
  currency: { color: '#A2A2A6', fontWeight: '500' },
  barRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 3, height: 28 },
  tick: { flex: 1, borderRadius: 3 },
  tickSpent: { backgroundColor: '#22C55E' },
  tickRemain: { backgroundColor: '#E2E2E6' },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, marginBottom: 24 },
  progressText: { fontSize: 12.5, color: '#6E6E73' },
  plannerCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  coinWell: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#F2F2F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#1D1D1F' },
  cardSub: { fontSize: 11.5, color: '#7A7A80', marginTop: 2 },
  cardAmt: { fontSize: 18, fontWeight: '600', color: '#1D1D1F' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 26,
    marginBottom: 6,
  },
  sectionTitle: { fontSize: 13, fontWeight: '500', color: '#6E6E73', letterSpacing: 0.9 },
  sectionMeta: { fontSize: 11.5, fontWeight: '500', color: '#9A9AA0', letterSpacing: 0.6 },
  expenseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  expenseIcon: { fontSize: 30, width: 42, textAlign: 'center' },
  expenseName: { fontSize: 17.5, fontWeight: '600', color: '#1D1D1F' },
  expenseMeta: { fontSize: 11.5, color: '#8E8E93', marginTop: 2, letterSpacing: 0.5 },
  expenseAmt: { fontSize: 18.5, fontWeight: '600', color: '#1D1D1F' },
});
