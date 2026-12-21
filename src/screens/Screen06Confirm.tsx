import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Rect } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withSequence,
  withDelay,
  Easing,
} from 'react-native-reanimated';

interface Props {
  share: number;
  onCancel: () => void;
  onDone: () => void;
}

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

export default function Screen06Confirm({ share, onCancel, onDone }: Props) {
  const [saved, setSaved] = useState(false);

  const checkScale = useSharedValue(1);
  const tagY = useSharedValue(10);
  const tagOpacity = useSharedValue(0);
  const balY = useSharedValue(0);

  const todayDisplay = saved ? 16 + share * 3 : 64;
  const futureDisplay = saved ? 90 - share : 90;
  const tripLeft = saved ? 286 : 334;

  const splitLabel =
    share === 0 ? 'Today only · Jun 12' : share === 12 ? 'Split evenly · Jun 12–15' : 'Shared · Jun 12–15';

  const handleSave = () => {
    setSaved(true);
    checkScale.value = withSequence(
      withTiming(0.75, { duration: 100 }),
      withSpring(1, { damping: 10, stiffness: 200 })
    );
    balY.value = 16;
    balY.value = withTiming(0, { duration: 360, easing: Easing.out(Easing.cubic) });

    if (share > 0) {
      tagY.value = 10;
      tagOpacity.value = 0;
      tagOpacity.value = withSequence(
        withTiming(1, { duration: 240 }),
        withDelay(520, withTiming(0, { duration: 320 }))
      );
      tagY.value = withSequence(
        withSpring(-16, { damping: 12, stiffness: 160 }),
        withDelay(450, withTiming(-28, { duration: 320 }))
      );
    }
  };

  const handleUndo = () => {
    setSaved(false);
    tagOpacity.value = 0;
    balY.value = -16;
    balY.value = withTiming(0, { duration: 320, easing: Easing.out(Easing.cubic) });
  };

  const checkStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  const tagStyle = useAnimatedStyle(() => ({
    opacity: tagOpacity.value,
    transform: [{ translateY: tagY.value }],
  }));

  const balStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: balY.value }],
  }));

  return (
    <View style={styles.container}>
      {/* Hero Icon + Title */}
      <View style={styles.hero}>
        <View style={styles.emojiWrap}>
          <Text style={styles.emoji}>🍕</Text>
          <Animated.View style={[styles.checkBadge, checkStyle]}>
            <Svg width={14} height={14} viewBox="0 0 16 16" fill="none">
              <Path
                d="M3.2 8.4L6.4 11.6L12.8 4.8"
                stroke="#FFFFFF"
                strokeWidth={2.4}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </Animated.View>
        </View>
        <Text style={styles.title}>{saved ? 'Expense Saved' : '£48 · Food & Drinks'}</Text>
        <Text style={styles.sub}>{saved ? '£48 · Food & Drinks' : splitLabel}</Text>
      </View>

      {/* Large Balance */}
      <View style={styles.balanceWrap}>
        <Text style={styles.balLabel}>{saved ? 'AVAILABLE TODAY' : 'AVAILABLE NOW'}</Text>
        <Animated.Text style={[styles.balNum, balStyle]}>
          <Text style={{ color: '#A2A2A6', fontWeight: '500' }}>£</Text>
          {todayDisplay}
        </Animated.Text>
      </View>

      {/* 3D Coral-Topped Mini Calendars + Popping £12 Transfer Tags */}
      <View style={styles.calGrid}>
        {[
          { month: 'JUN 13', day: 'Saturday' },
          { month: 'JUN 14', day: 'Sunday' },
          { month: 'JUN 15', day: 'Monday' },
        ].map((c) => (
          <View key={c.month} style={styles.calSlot}>
            {share > 0 && (
              <Animated.View style={[styles.transferTag, tagStyle]} pointerEvents="none">
                <Text style={styles.transferTagText}>£{share}</Text>
              </Animated.View>
            )}
            <LinearGradient colors={['#FFFFFF', '#B6B6BE']} style={[styles.ring, { left: 18 }]} />
            <LinearGradient colors={['#FFFFFF', '#B6B6BE']} style={[styles.ring, { right: 18 }]} />
            <View style={styles.miniCal}>
              <LinearGradient
                colors={['#F39285', '#E26E60', '#D75E50']}
                style={styles.calHeader}
              >
                <Text style={styles.calMonth}>{c.month}</Text>
              </LinearGradient>
              <View style={styles.calBody}>
                <Text style={styles.calPrice}>£{futureDisplay}</Text>
                <Text style={styles.calDay}>{c.day}</Text>
              </View>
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

      {/* Trip Summary Row */}
      <View style={styles.tripRow}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
          <View style={styles.flagShadow}>
            <Svg width={24} height={17} viewBox="0 0 30 21" fill="none">
              <Rect width={30} height={21} rx={3.5} fill="#FAFAFB" />
              <Rect x={12.75} y={0} width={4.5} height={21} fill="#E61E2A" />
              <Rect x={0} y={8.25} width={30} height={4.5} fill="#E61E2A" />
            </Svg>
          </View>
          <Text style={styles.tripName}>Bristol, England</Text>
        </View>
        <Text style={styles.tripLeft}>£{tripLeft} left on trip</Text>
      </View>

      {/* Actions */}
      <View style={styles.actions}>
        <View style={styles.ctaHalo}>
          <TouchableOpacity
            onPress={() => (saved ? onDone() : handleSave())}
            activeOpacity={0.85}
          >
            <LinearGradient colors={['#3A3A3E', '#222225']} style={styles.primaryBtn}>
              <Text style={styles.primaryBtnText}>{saved ? 'Done' : 'Save Expense'}</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
        <TouchableOpacity
          style={styles.secondaryBtn}
          onPress={() => (saved ? handleUndo() : onCancel())}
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
  hero: { alignItems: 'center', paddingTop: 40 },
  emojiWrap: { position: 'relative', width: 72, height: 72, alignItems: 'center', justifyContent: 'center' },
  emoji: { fontSize: 58 },
  checkBadge: {
    position: 'absolute',
    right: 0,
    bottom: 2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#18C959',
    borderWidth: 3,
    borderColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 22, fontWeight: '600', color: '#1D1D1F', marginTop: 14, letterSpacing: -0.4 },
  sub: { fontFamily: MONO, fontSize: 12, color: '#8E8E93', marginTop: 6 },
  balanceWrap: { alignItems: 'center', paddingVertical: 30 },
  balLabel: { fontFamily: MONO, fontSize: 11, color: '#8E8E93', letterSpacing: 0.9 },
  balNum: { fontSize: 64, fontWeight: '600', color: '#1D1D1F', marginTop: 6, letterSpacing: -2.4 },
  calGrid: { flexDirection: 'row', gap: 12, paddingTop: 8 },
  calSlot: { flex: 1, height: 110, position: 'relative' },
  transferTag: {
    position: 'absolute',
    top: -14,
    alignSelf: 'center',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: '#FFFFFF',
    zIndex: 10,
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  transferTagText: { fontSize: 14, fontWeight: '700', color: '#16A34A' },
  ring: {
    position: 'absolute',
    top: -8,
    width: 7,
    height: 20,
    borderRadius: 4,
    zIndex: 6,
  },
  miniCal: {
    flex: 1,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    overflow: 'hidden',
    borderBottomWidth: 4,
    borderBottomColor: '#D5D5DC',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  calHeader: { height: 36, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 6 },
  calMonth: { fontFamily: MONO, fontSize: 11, fontWeight: '700', color: '#581610', letterSpacing: 0.5 },
  calBody: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  calPrice: { fontSize: 21, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.5 },
  calDay: { fontFamily: MONO, fontSize: 10, color: '#8E8E93', marginTop: 4 },
  caption: { fontFamily: MONO, textAlign: 'center', fontSize: 11.5, color: '#7A7A80', marginTop: 20 },
  tripRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 30,
    paddingHorizontal: 4,
  },
  flagShadow: {
    borderRadius: 3.5,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },
  tripName: { fontSize: 15, fontWeight: '600', color: '#1D1D1F' },
  tripLeft: { fontFamily: MONO, fontSize: 11.5, color: '#8E8E93' },
  actions: { alignItems: 'center', marginTop: 'auto', marginBottom: 22, gap: 14 },
  ctaHalo: { borderRadius: 999, padding: 6, backgroundColor: 'rgba(0,0,0,0.06)' },
  primaryBtn: {
    height: 54,
    minWidth: 196,
    paddingHorizontal: 38,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
  },
  primaryBtnText: { fontSize: 15.5, fontWeight: '600', color: '#FFFFFF', letterSpacing: -0.2 },
  secondaryBtn: { paddingVertical: 4, paddingHorizontal: 14 },
  secondaryText: { fontSize: 15, fontWeight: '500', color: '#6E6E73' },
});
