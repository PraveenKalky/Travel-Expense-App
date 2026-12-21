import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

interface Props {
  onBack: () => void;
  onAddExpense: () => void;
}

const DAYS = [
  { dow: 'TUE', num: '9', title: 'Tuesday, June 9', badge: 'DAY 1 OF 7', big: '£0', sub: 'Completed', rightTop: '£90 spent' },
  { dow: 'WED', num: '10', title: 'Wednesday, June 10', badge: 'DAY 2 OF 7', big: '£0', sub: 'Completed', rightTop: '£90 spent' },
  { dow: 'THU', num: '11', title: 'Thursday, June 11', badge: 'DAY 3 OF 7', big: '£0', sub: 'Completed', rightTop: '£90 spent' },
  { dow: 'FRI', num: '12', title: 'Today, June 12', badge: 'DAY 4 OF 7', big: '£64', sub: 'Available', rightTop: '£26 spent' },
  { dow: 'SAT', num: '13', title: 'Saturday, June 13', badge: 'DAY 5 OF 7', big: '£90', sub: 'Planned', rightTop: 'Tomorrow' },
  { dow: 'SUN', num: '14', title: 'Sunday, June 14', badge: 'DAY 6 OF 7', big: '£90', sub: 'Planned', rightTop: 'In 2 days' },
  { dow: 'MON', num: '15', title: 'Monday, June 15', badge: 'DAY 7 OF 7', big: '£90', sub: 'Planned', rightTop: 'Last day' },
];

export default function Screen03BudgetPlanner({ onBack, onAddExpense }: Props) {
  const [selected, setSelected] = useState(3);
  const d = DAYS[selected];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <TouchableOpacity style={styles.circleBtn} onPress={onBack} activeOpacity={0.8}>
          <Svg width={18} height={18} viewBox="0 0 16 16" fill="none">
            <Path d="M10 3.5L5.5 8L10 12.5" stroke="#1D1D1F" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        </TouchableOpacity>
        <Text style={styles.title}>Budget Planner</Text>
        <TouchableOpacity style={styles.circleBtn} activeOpacity={0.8}>
          <Svg width={18} height={18} viewBox="0 0 18 18" fill="#1D1D1F">
            <Circle cx={4} cy={9} r={1.4} />
            <Circle cx={9} cy={9} r={1.4} />
            <Circle cx={14} cy={9} r={1.4} />
          </Svg>
        </TouchableOpacity>
      </View>

      <View style={styles.summary}>
        <View>
          <Text style={styles.label}>LEFT ON TRIP</Text>
          <Text style={styles.bigBal}>
            <Text style={{ color: '#A2A2A6', fontWeight: '500' }}>£</Text>334
          </Text>
        </View>
        <View style={styles.summaryTable}>
          <View style={styles.summaryRow}>
            <Text style={styles.sumLbl}>Budget</Text>
            <Text style={styles.sumVal}>£630</Text>
          </View>
          <View style={[styles.summaryRow, styles.sumDivider]}>
            <Text style={styles.sumLbl}>Spent</Text>
            <Text style={styles.sumVal}>£296</Text>
          </View>
        </View>
      </View>

      {/* Ticket Selector Card */}
      <View style={styles.ticketTop}>
        <View style={styles.daysRow}>
          {DAYS.map((day, idx) => {
            const active = idx === selected;
            return (
              <TouchableOpacity
                key={day.num}
                style={[styles.dayItem, active && styles.dayItemActive]}
                onPress={() => setSelected(idx)}
                activeOpacity={0.8}
              >
                <Text style={[styles.dayDow, active && { color: 'rgba(255,255,255,0.75)' }]}>
                  {day.dow}
                </Text>
                <Text style={[styles.dayNum, active && { color: '#FFFFFF' }]}>{day.num}</Text>
                <View style={[styles.dot, active && styles.dotActive]} />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
      <View style={styles.ticketBottom}>
        <View style={styles.rowBetween}>
          <Text style={styles.ticketDate}>{d.title}</Text>
          <Text style={styles.ticketBadge}>{d.badge}</Text>
        </View>
        <View style={[styles.rowBetween, { marginTop: 14, alignItems: 'flex-end' }]}>
          <View>
            <Text style={styles.ticketAmt}>{d.big}</Text>
            <Text style={styles.ticketSub}>{d.sub}</Text>
          </View>
          <View style={{ alignItems: 'flex-end' }}>
            <Text style={styles.ticketRightTop}>{d.rightTop}</Text>
            <Text style={styles.ticketSub}>£90 daily budget</Text>
          </View>
        </View>
      </View>

      {/* Coming Up 3D Calendars */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>COMING UP</Text>
        <Text style={styles.sectionMeta}>£270 PLANNED</Text>
      </View>
      <View style={styles.calGrid}>
        {[
          { idx: 4, month: 'JUN 13', day: 'Saturday' },
          { idx: 5, month: 'JUN 14', day: 'Sunday' },
          { idx: 6, month: 'JUN 15', day: 'Monday' },
        ].map((c) => (
          <TouchableOpacity
            key={c.month}
            style={styles.miniCal}
            onPress={() => setSelected(c.idx)}
            activeOpacity={0.85}
          >
            <View style={styles.calHeader}>
              <Text style={styles.calMonth}>{c.month}</Text>
            </View>
            <View style={styles.calBody}>
              <Text style={styles.calPrice}>{selected === c.idx ? '✓' : '£90'}</Text>
              <Text style={styles.calDay}>{c.day}</Text>
            </View>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.ctaWrap}>
        <TouchableOpacity style={styles.primaryBtn} onPress={onAddExpense} activeOpacity={0.85}>
          <Text style={styles.primaryBtnText}>+ Add Expense</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F4' },
  content: { paddingHorizontal: 20, paddingBottom: 32 },
  header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12 },
  circleBtn: {
    width: 44, height: 44, borderRadius: 22, backgroundColor: '#FFFFFF',
    alignItems: 'center', justifyContent: 'center',
    shadowColor: '#000', shadowOpacity: 0.05, shadowRadius: 8, shadowOffset: { width: 0, height: 2 }, elevation: 2,
  },
  title: { fontSize: 19, fontWeight: '600', color: '#1D1D1F' },
  summary: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', paddingVertical: 18 },
  label: { fontSize: 11.5, color: '#7A7A80', letterSpacing: 0.8 },
  bigBal: { fontSize: 48, fontWeight: '600', color: '#1D1D1F', marginTop: 2 },
  summaryTable: { minWidth: 118, gap: 8 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 16 },
  sumDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(0,0,0,0.08)', paddingTop: 8 },
  sumLbl: { fontSize: 12, color: '#8E8E93' },
  sumVal: { fontSize: 14, fontWeight: '600', color: '#1D1D1F' },
  ticketTop: {
    backgroundColor: '#FFFFFF', borderTopLeftRadius: 26, borderTopRightRadius: 26,
    borderBottomLeftRadius: 16, borderBottomRightRadius: 16, padding: 14,
  },
  daysRow: { flexDirection: 'row', justifyContent: 'space-between' },
  dayItem: { flex: 1, alignItems: 'center', paddingVertical: 10, borderRadius: 16, gap: 6 },
  dayItemActive: { backgroundColor: '#252528' },
  dayDow: { fontSize: 9.5, fontWeight: '500', color: '#8E8E93' },
  dayNum: { fontSize: 16.5, fontWeight: '600', color: '#1D1D1F' },
  dot: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#D1D1D6' },
  dotActive: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#22C55E' },
  ticketBottom: {
    backgroundColor: '#FFFFFF', borderTopLeftRadius: 16, borderTopRightRadius: 16,
    borderBottomLeftRadius: 26, borderBottomRightRadius: 26, padding: 20, marginTop: 2,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ticketDate: { fontSize: 16, fontWeight: '600', color: '#1D1D1F' },
  ticketBadge: { fontSize: 10.5, color: '#8E8E93', letterSpacing: 0.6 },
  ticketAmt: { fontSize: 32, fontWeight: '600', color: '#1D1D1F' },
  ticketSub: { fontSize: 11, color: '#8E8E93', marginTop: 3 },
  ticketRightTop: { fontSize: 15, fontWeight: '600', color: '#1D1D1F' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 24, marginBottom: 12 },
  sectionTitle: { fontSize: 12, fontWeight: '500', color: '#6E6E73', letterSpacing: 0.9 },
  sectionMeta: { fontSize: 10.5, color: '#9A9AA0', letterSpacing: 0.6 },
  calGrid: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  miniCal: { flex: 1, height: 110, borderRadius: 20, backgroundColor: '#FFFFFF', overflow: 'hidden', elevation: 2 },
  calHeader: { height: 34, backgroundColor: '#E26E60', alignItems: 'center', justifyContent: 'center' },
  calMonth: { fontSize: 10.5, fontWeight: '700', color: '#581610', letterSpacing: 0.6 },
  calBody: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  calPrice: { fontSize: 20, fontWeight: '600', color: '#1D1D1F' },
  calDay: { fontSize: 10, color: '#8E8E93', marginTop: 3 },
  ctaWrap: { alignItems: 'center', marginTop: 26 },
  primaryBtn: {
    height: 54, paddingHorizontal: 32, borderRadius: 999, backgroundColor: '#252528',
    alignItems: 'center', justifyContent: 'center',
  },
  primaryBtnText: { fontSize: 15.5, fontWeight: '600', color: '#FFFFFF' },
});
