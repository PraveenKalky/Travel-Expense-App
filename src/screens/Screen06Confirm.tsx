import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Rect } from 'react-native-svg';

interface Props {
  share: number;
  onCancel: () => void;
  onDone: () => void;
}

export default function Screen06Confirm({ share, onCancel, onDone }: Props) {
  const [saved, setSaved] = useState(false);

  const todayDisplay = saved ? 16 + share * 3 : 64;
  const futureDisplay = saved ? 90 - share : 90;
  const tripLeft = saved ? 286 : 334;

  const splitLabel =
    share === 0 ? 'Today only · Jun 12' : share === 12 ? 'Split evenly · Jun 12–15' : 'Shared · Jun 12–15';

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <View style={styles.emojiWrap}>
          <Text style={{ fontSize: 58 }}>🍕</Text>
          <View style={styles.checkBadge}>
            <Text style={{ color: '#FFFFFF', fontWeight: '800', fontSize: 13 }}>✓</Text>
          </View>
        </View>
        <Text style={styles.title}>{saved ? 'Expense Saved' : '£48 · Food & Drinks'}</Text>
        <Text style={styles.sub}>{saved ? '£48 · Food & Drinks' : splitLabel}</Text>
      </View>

      <View style={styles.balanceWrap}>
        <Text style={styles.balLabel}>{saved ? 'AVAILABLE TODAY' : 'AVAILABLE NOW'}</Text>
        <Text style={styles.balNum}>
          <Text style={{ color: '#A2A2A6', fontWeight: '500' }}>£</Text>
          {todayDisplay}
        </Text>
      </View>

      <View style={styles.calGrid}>
        {[
          { month: 'JUN 13', day: 'Saturday' },
          { month: 'JUN 14', day: 'Sunday' },
          { month: 'JUN 15', day: 'Monday' },
        ].map((c) => (
          <View key={c.month} style={styles.miniCal}>
            <View style={styles.calHeader}>
              <Text style={styles.calMonth}>{c.month}</Text>
            </View>
            <View style={styles.calBody}>
              <Text style={styles.calPrice}>£{futureDisplay}</Text>
              <Text style={styles.calDay}>{c.day}</Text>
            </View>
          </View>
        ))}
      </View>

      <Text style={styles.caption}>
        {saved
          ? share > 0
            ? `£${share} moved from each future day`
            : "Deducted from today's budget"
          : share > 0
          ? `Use £${share} from each future day`
          : "Paid from today's budget only"}
      </Text>

      <View style={styles.tripRow}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <Svg width={24} height={17} viewBox="0 0 30 21" fill="none">
            <Rect width={30} height={21} rx={3.5} fill="#FAFAFB" />
            <Rect x={12.75} y={0} width={4.5} height={21} fill="#E61E2A" />
            <Rect x={0} y={8.25} width={30} height={4.5} fill="#E61E2A" />
          </Svg>
          <Text style={styles.tripName}>Bristol, England</Text>
        </View>
        <Text style={styles.tripLeft}>£{tripLeft} left on trip</Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={() => (saved ? onDone() : setSaved(true))}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryBtnText}>{saved ? 'Done' : 'Save Expense'}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => (saved ? setSaved(false) : onCancel())}
          activeOpacity={0.7}
        >
          <Text style={styles.secondaryText}>{saved ? '↩ Undo' : 'Cancel'}</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F4', paddingHorizontal: 20 },
  hero: { alignItems: 'center', paddingTop: 42 },
  emojiWrap: { position: 'relative', width: 72, height: 72, alignItems: 'center', justifyContent: 'center' },
  checkBadge: {
    position: 'absolute', right: 0, bottom: 2, width: 26, height: 26, borderRadius: 13,
    backgroundColor: '#18C959', alignItems: 'center', justifyContent: 'center',
  },
  title: { fontSize: 22, fontWeight: '600', color: '#1D1D1F', marginTop: 14 },
  sub: { fontSize: 12, color: '#8E8E93', marginTop: 6 },
  balanceWrap: { alignItems: 'center', paddingVertical: 30 },
  balLabel: { fontSize: 11, color: '#8E8E93', letterSpacing: 0.9 },
  balNum: { fontSize: 64, fontWeight: '600', color: '#1D1D1F', marginTop: 6 },
  calGrid: { flexDirection: 'row', gap: 10 },
  miniCal: { flex: 1, height: 108, borderRadius: 20, backgroundColor: '#FFFFFF', overflow: 'hidden', elevation: 2 },
  calHeader: { height: 34, backgroundColor: '#E26E60', alignItems: 'center', justifyContent: 'center' },
  calMonth: { fontSize: 10.5, fontWeight: '700', color: '#581610', letterSpacing: 0.6 },
  calBody: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  calPrice: { fontSize: 20, fontWeight: '600', color: '#1D1D1F' },
  calDay: { fontSize: 10, color: '#8E8E93', marginTop: 3 },
  caption: { textAlign: 'center', fontSize: 11.5, color: '#7A7A80', marginTop: 18 },
  tripRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 32, paddingHorizontal: 4 },
  tripName: { fontSize: 15, fontWeight: '600', color: '#1D1D1F' },
  tripLeft: { fontSize: 11.5, color: '#8E8E93' },
  actions: { alignItems: 'center', marginTop: 'auto', marginBottom: 24, gap: 12 },
  primaryBtn: { height: 54, minWidth: 196, paddingHorizontal: 38, borderRadius: 999, backgroundColor: '#252528', alignItems: 'center', justifyContent: 'center' },
  primaryBtnText: { fontSize: 15.5, fontWeight: '600', color: '#FFFFFF' },
  secondaryBtn: { paddingVertical: 6, paddingHorizontal: 14 },
  secondaryText: { fontSize: 15, fontWeight: '500', color: '#6E6E73' },
});
