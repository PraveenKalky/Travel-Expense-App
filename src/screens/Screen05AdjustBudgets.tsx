import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import Svg, { Path, Circle } from 'react-native-svg';

interface Props {
  share: number;
  onChangeShare: (val: number) => void;
  onBack: () => void;
  onSave: () => void;
}

export default function Screen05AdjustBudgets({ share, onChangeShare, onBack, onSave }: Props) {
  const todayAmt = 16 + share * 3;
  const futureAmt = 90 - share;
  const headline =
    share === 0
      ? "Pay £48\nfrom today's budget"
      : share === 12
      ? 'Split £48\nevenly over 4 days'
      : 'Share £48\nacross 4 days';

  const stacks = [
    { label: 'TODAY', amt: todayAmt, gold: true },
    { label: 'JUN 13', amt: futureAmt, gold: false },
    { label: 'JUN 14', amt: futureAmt, gold: false },
    { label: 'JUN 15', amt: futureAmt, gold: false },
  ];

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.circleBtn} onPress={onBack} activeOpacity={0.8}>
          <Svg width={18} height={18} viewBox="0 0 16 16" fill="none">
            <Path d="M10 3.5L5.5 8L10 12.5" stroke="#1D1D1F" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
          </Svg>
        </TouchableOpacity>
        <Text style={styles.title}>Adjust Budgets</Text>
        <TouchableOpacity style={styles.circleBtn} activeOpacity={0.8}>
          <Svg width={18} height={18} viewBox="0 0 18 18" fill="#1D1D1F">
            <Circle cx={4} cy={9} r={1.4} />
            <Circle cx={9} cy={9} r={1.4} />
            <Circle cx={14} cy={9} r={1.4} />
          </Svg>
        </TouchableOpacity>
      </View>

      <Text style={styles.headline}>{headline}</Text>
      <Text style={styles.sublabel}>AVAILABLE AFTER SAVING</Text>

      <View style={styles.stacksRow}>
        {stacks.map((s) => {
          const coins = s.gold ? 3 + Math.round((share / 12) * 6) : 14 - Math.round((share / 12) * 3);
          return (
            <View key={s.label} style={styles.stackCol}>
              <Text style={[styles.stackAmt, s.gold && { color: '#16A34A' }]}>£{s.amt}</Text>
              <View style={styles.coinPile}>
                {Array.from({ length: coins }).map((_, i) => (
                  <View
                    key={i}
                    style={[
                      styles.coinDisc,
                      s.gold ? styles.coinGold : styles.coinSilver,
                    ]}
                  />
                ))}
              </View>
              <Text style={[styles.stackLbl, s.gold && { color: '#16A34A', fontWeight: '600' }]}>
                {s.label}
              </Text>
            </View>
          );
        })}
      </View>

      {/* Preset Allocation Selector */}
      <View style={styles.presetsRow}>
        {[
          { lbl: 'TODAY ONLY', val: 0 },
          { lbl: 'SHARED', val: 6 },
          { lbl: 'EVEN SPLIT', val: 12 },
        ].map((p) => (
          <TouchableOpacity
            key={p.lbl}
            style={[styles.presetBtn, share === p.val && styles.presetBtnActive]}
            onPress={() => onChangeShare(p.val)}
          >
            <Text style={[styles.presetText, share === p.val && { color: '#FFFFFF' }]}>{p.lbl}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.summaryRow}>
        <Text style={{ fontSize: 28 }}>🍕</Text>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.sumName}>Food & Drinks</Text>
          <Text style={styles.sumMeta}>TODAY · JUN 12</Text>
        </View>
        <Text style={styles.sumAmt}>£48</Text>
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
  title: { fontSize: 19, fontWeight: '600', color: '#1D1D1F' },
  headline: { fontSize: 22, fontWeight: '600', color: '#1D1D1F', textAlign: 'center', marginTop: 12, lineHeight: 28 },
  sublabel: { fontSize: 10.5, color: '#9A9AA0', letterSpacing: 1, textAlign: 'center', marginTop: 16 },
  stacksRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end', height: 220, marginTop: 24, paddingHorizontal: 4 },
  stackCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  stackAmt: { fontSize: 17, fontWeight: '600', color: '#1D1D1F', marginBottom: 10 },
  coinPile: { flexDirection: 'column-reverse', gap: 2, marginBottom: 10 },
  coinDisc: { width: 58, height: 9, borderRadius: 5 },
  coinGold: { backgroundColor: '#F2BE3A' },
  coinSilver: { backgroundColor: '#CFD2DA' },
  stackLbl: { fontSize: 10.5, color: '#8E8E93', letterSpacing: 0.6 },
  presetsRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 8, marginTop: 26 },
  presetBtn: { flex: 1, height: 40, borderRadius: 999, backgroundColor: '#E7E7EC', alignItems: 'center', justifyContent: 'center' },
  presetBtnActive: { backgroundColor: '#252528' },
  presetText: { fontSize: 10.5, fontWeight: '600', color: '#6E6E73', letterSpacing: 0.5 },
  summaryRow: {
    flexDirection: 'row', alignItems: 'center', marginTop: 24, paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(0,0,0,0.08)',
  },
  sumName: { fontSize: 16.5, fontWeight: '600', color: '#1D1D1F' },
  sumMeta: { fontSize: 11, color: '#8E8E93', marginTop: 2 },
  sumAmt: { fontSize: 18, fontWeight: '600', color: '#1D1D1F' },
  ctaWrap: { alignItems: 'center', marginTop: 'auto', marginBottom: 24 },
  primaryBtn: { height: 54, paddingHorizontal: 38, borderRadius: 999, backgroundColor: '#252528', alignItems: 'center', justifyContent: 'center' },
  primaryBtnText: { fontSize: 15.5, fontWeight: '600', color: '#FFFFFF' },
});
