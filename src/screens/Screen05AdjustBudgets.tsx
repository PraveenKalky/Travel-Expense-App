import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
  PanResponder,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';

interface Props {
  share: number;
  onChangeShare: (val: number) => void;
  onBack: () => void;
  onSave: () => void;
}

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

export default function Screen05AdjustBudgets({ share, onChangeShare, onBack, onSave }: Props) {
  const [trackW, setTrackW] = useState(280);
  const trackWRef = useRef(280);

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const x = Math.max(0, Math.min(evt.nativeEvent.locationX, trackWRef.current));
        onChangeShare(Math.round((x / trackWRef.current) * 12));
      },
      onPanResponderMove: (evt) => {
        const x = Math.max(0, Math.min(evt.nativeEvent.locationX, trackWRef.current));
        onChangeShare(Math.round((x / trackWRef.current) * 12));
      },
    })
  ).current;

  const todayAmt = 16 + share * 3;
  const futureAmt = 90 - share;
  const headline =
    share === 0
      ? "Pay £48\nfrom today's budget"
      : share === 12
      ? 'Split £48\nevenly over 4 days'
      : 'Share £48\nacross 4 days';

  const stacks = [
    { label: 'TODAY', amt: todayAmt, gold: true, count: Math.round(3 + (share / 12) * 6) },
    { label: 'JUN 13', amt: futureAmt, gold: false, count: Math.round(15 - (share / 12) * 3) },
    { label: 'JUN 14', amt: futureAmt, gold: false, count: Math.round(15 - (share / 12) * 3) },
    { label: 'JUN 15', amt: futureAmt, gold: false, count: Math.round(15 - (share / 12) * 3) },
  ];

  const pct = (share / 12) * 100;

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

        <Text style={styles.title}>Adjust Budgets</Text>

        <TouchableOpacity activeOpacity={0.85}>
          <LinearGradient colors={['#FFFFFF', '#FAFAFA']} style={styles.circleBtn}>
            <Svg width={18} height={18} viewBox="0 0 18 18" fill="#1D1D1F">
              <Circle cx={4} cy={9} r={1.4} />
              <Circle cx={9} cy={9} r={1.4} />
              <Circle cx={14} cy={9} r={1.4} />
            </Svg>
          </LinearGradient>
        </TouchableOpacity>
      </View>

      <Text style={styles.headline}>{headline}</Text>
      <Text style={styles.sublabel}>AVAILABLE AFTER SAVING</Text>

      {/* 4 Dimensional Gold & Silver Coin Stacks */}
      <View style={styles.stacksRow}>
        {stacks.map((s) => (
          <View key={s.label} style={styles.stackCol}>
            <Text style={[styles.stackAmt, s.gold && { color: '#16A34A' }]}>£{s.amt}</Text>
            <View style={styles.coinPile}>
              {Array.from({ length: s.count }).map((_, i) => {
                const isTop = i === s.count - 1;
                return (
                  <View key={i} style={[styles.coinWrap, isTop && styles.coinTopWrap]}>
                    <LinearGradient
                      colors={
                        s.gold
                          ? ['#F5C445', '#D99B16', '#B3780A']
                          : ['#F2F3F7', '#D5D8E0', '#B3B8C4']
                      }
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.coinSide}
                    />
                    {isTop && (
                      <LinearGradient
                        colors={s.gold ? ['#FFE88A', '#F2BE3A'] : ['#FFFFFF', '#E6E8EE']}
                        style={styles.coinTopFace}
                      >
                        <Text style={[styles.coinSymbol, !s.gold && { color: '#8A909E' }]}>£</Text>
                      </LinearGradient>
                    )}
                  </View>
                );
              })}
            </View>
            <Text style={[styles.stackLbl, s.gold && { color: '#16A34A', fontWeight: '600' }]}>
              {s.label}
            </Text>
          </View>
        ))}
      </View>

      {/* Draggable 1p Gold Coin Slider */}
      <View style={styles.sliderWrap}>
        <View
          style={styles.trackArea}
          onLayout={(e) => {
            const w = e.nativeEvent.layout.width;
            setTrackW(w);
            trackWRef.current = w;
          }}
          {...panResponder.panHandlers}
        >
          <View style={styles.trackBg} pointerEvents="none">
            <LinearGradient
              colors={['#18C959', '#22C55E']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={[styles.trackFill, { width: `${pct}%` }]}
            />
          </View>

          <LinearGradient
            colors={['#FFF0A3', '#F4C03D', '#C98B0F']}
            style={[styles.thumbCoin, { left: (pct / 100) * trackW - 19 }]}
            pointerEvents="none"
          >
            <Text style={styles.thumbText}>1p</Text>
          </LinearGradient>
        </View>

        <View style={styles.ruler}>
          {Array.from({ length: 25 }).map((_, i) => (
            <View
              key={i}
              style={[styles.rulerTick, i % 6 === 0 && styles.rulerTickTall]}
            />
          ))}
        </View>

        <View style={styles.splitLabels}>
          <Text style={[styles.splitLbl, share === 0 && styles.splitLblActive]}>TODAY ONLY</Text>
          <Text style={[styles.splitLbl, share > 0 && share < 12 && styles.splitLblActive]}>SHARED</Text>
          <Text style={[styles.splitLbl, share === 12 && styles.splitLblActive]}>EVEN SPLIT</Text>
        </View>
      </View>

      {/* Expense Summary Row */}
      <View style={styles.summaryRow}>
        <Text style={{ fontSize: 28 }}>🍕</Text>
        <View style={{ flex: 1, marginLeft: 12 }}>
          <Text style={styles.sumName}>Food & Drinks</Text>
          <Text style={styles.sumMeta}>TODAY · JUN 12</Text>
        </View>
        <Text style={styles.sumAmt}>£48</Text>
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
    paddingBottom: 10,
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
  title: { fontSize: 19, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.3 },
  headline: {
    fontSize: 22,
    fontWeight: '600',
    color: '#1D1D1F',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 28,
    letterSpacing: -0.4,
  },
  sublabel: {
    fontFamily: MONO,
    fontSize: 10.5,
    color: '#9A9AA0',
    letterSpacing: 1,
    textAlign: 'center',
    marginTop: 14,
  },
  stacksRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    height: 220,
    marginTop: 24,
    paddingHorizontal: 4,
  },
  stackCol: { flex: 1, alignItems: 'center', justifyContent: 'flex-end' },
  stackAmt: { fontSize: 17, fontWeight: '600', color: '#1D1D1F', marginBottom: 12 },
  coinPile: { flexDirection: 'column-reverse', marginBottom: 12, alignItems: 'center' },
  coinWrap: { width: 60, height: 8, marginTop: -2, position: 'relative' },
  coinTopWrap: { height: 14 },
  coinSide: { width: 60, height: 8, borderRadius: 4 },
  coinTopFace: {
    position: 'absolute',
    top: -5,
    left: 0,
    width: 60,
    height: 14,
    borderRadius: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinSymbol: { fontSize: 8.5, fontWeight: '800', color: '#9E6204' },
  stackLbl: { fontFamily: MONO, fontSize: 10.5, color: '#8E8E93', letterSpacing: 0.6 },
  sliderWrap: { paddingHorizontal: 8, paddingTop: 18 },
  trackArea: { height: 44, justifyContent: 'center', position: 'relative' },
  trackBg: { height: 10, borderRadius: 999, backgroundColor: '#E2E2E6', overflow: 'hidden' },
  trackFill: { height: '100%', borderRadius: 999 },
  thumbCoin: {
    position: 'absolute',
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#9B640A',
    shadowOpacity: 0.35,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  thumbText: { fontSize: 14, fontWeight: '800', color: '#8E5505' },
  ruler: { flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 4, marginTop: -2 },
  rulerTick: { width: 1.5, height: 6, backgroundColor: '#C9C9CE', borderRadius: 1 },
  rulerTickTall: { height: 11, backgroundColor: '#A0A0A6' },
  splitLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  splitLbl: { fontFamily: MONO, fontSize: 10, fontWeight: '500', color: '#8E8E93', letterSpacing: 0.5 },
  splitLblActive: { color: '#1D1D1F', fontWeight: '700' },
  summaryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 22,
    paddingTop: 16,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: 'rgba(0,0,0,0.08)',
  },
  sumName: { fontSize: 16.5, fontWeight: '600', color: '#1D1D1F' },
  sumMeta: { fontFamily: MONO, fontSize: 11, color: '#8E8E93', marginTop: 2 },
  sumAmt: { fontSize: 18, fontWeight: '600', color: '#1D1D1F' },
  ctaWrap: { alignItems: 'center', marginTop: 'auto', marginBottom: 22 },
  ctaHalo: { borderRadius: 999, padding: 6, backgroundColor: 'rgba(0,0,0,0.06)' },
  primaryBtn: { height: 54, paddingHorizontal: 38, borderRadius: 999, alignItems: 'center', justifyContent: 'center' },
  primaryBtnText: { fontSize: 15.5, fontWeight: '600', color: '#FFFFFF', letterSpacing: -0.2 },
});
