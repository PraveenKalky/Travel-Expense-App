import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
  LayoutChangeEvent,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Circle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  Easing,
} from 'react-native-reanimated';

interface Props {
  onBack: () => void;
  onAddExpense: () => void;
}

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

const DAYS = [
  { dow: 'TUE', num: '9', title: 'Tuesday, June 9', badge: 'DAY 1 OF 7', big: '£0', sub: 'Completed', rightTop: '£90 spent', status: 'past' },
  { dow: 'WED', num: '10', title: 'Wednesday, June 10', badge: 'DAY 2 OF 7', big: '£0', sub: 'Completed', rightTop: '£90 spent', status: 'past' },
  { dow: 'THU', num: '11', title: 'Thursday, June 11', badge: 'DAY 3 OF 7', big: '£0', sub: 'Completed', rightTop: '£90 spent', status: 'past' },
  { dow: 'FRI', num: '12', title: 'Today, June 12', badge: 'DAY 4 OF 7', big: '£64', sub: 'Available', rightTop: '£26 spent', status: 'today' },
  { dow: 'SAT', num: '13', title: 'Saturday, June 13', badge: 'DAY 5 OF 7', big: '£90', sub: 'Planned', rightTop: 'Tomorrow', status: 'future' },
  { dow: 'SUN', num: '14', title: 'Sunday, June 14', badge: 'DAY 6 OF 7', big: '£90', sub: 'Planned', rightTop: 'In 2 days', status: 'future' },
  { dow: 'MON', num: '15', title: 'Monday, June 15', badge: 'DAY 7 OF 7', big: '£90', sub: 'Planned', rightTop: 'Last day', status: 'future' },
];

export default function Screen03BudgetPlanner({ onBack, onAddExpense }: Props) {
  const [selected, setSelected] = useState(3);
  const [gridW, setGridW] = useState(0);

  const pillX = useSharedValue(3);
  const ticketOpacity = useSharedValue(1);
  const ticketY = useSharedValue(0);

  const d = DAYS[selected];

  const handleSelectDay = (idx: number) => {
    if (idx === selected) return;
    pillX.value = withTiming(idx, { duration: 420, easing: Easing.inOut(Easing.cubic) });
    ticketOpacity.value = withTiming(0, { duration: 150 }, () => {
      ticketOpacity.value = withTiming(1, { duration: 240, easing: Easing.out(Easing.cubic) });
    });
    ticketY.value = withTiming(-4, { duration: 150 }, () => {
      ticketY.value = withSpring(0, { damping: 16, stiffness: 180 });
    });
    setSelected(idx);
  };

  const pillStyle = useAnimatedStyle(() => ({
    width: gridW > 0 ? gridW / 7 : 0,
    transform: [{ translateX: gridW > 0 ? pillX.value * (gridW / 7) : 0 }],
  }));

  const ticketBottomStyle = useAnimatedStyle(() => ({
    opacity: ticketOpacity.value,
    transform: [{ translateY: ticketY.value }],
  }));

  const onGridLayout = (e: LayoutChangeEvent) => {
    setGridW(e.nativeEvent.layout.width);
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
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

        <Text style={styles.title}>Budget Planner</Text>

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

      {/* Summary Header */}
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

      {/* Ticket-Style Weekly Selector */}
      <View style={styles.ticketTop}>
        <View style={styles.daysRow} onLayout={onGridLayout}>
          {gridW > 0 && (
            <Animated.View style={[styles.activePill, pillStyle]}>
              <LinearGradient
                colors={['#323236', '#1F1F22']}
                style={StyleSheet.absoluteFill}
              />
            </Animated.View>
          )}
          {DAYS.map((day, idx) => {
            const active = idx === selected;
            return (
              <TouchableOpacity
                key={day.num}
                style={styles.dayItem}
                onPress={() => handleSelectDay(idx)}
                activeOpacity={0.85}
              >
                <Text style={[styles.dayDow, active && { color: 'rgba(255,255,255,0.72)' }]}>
                  {day.dow}
                </Text>
                <Text style={[styles.dayNum, active && { color: '#FFFFFF' }]}>{day.num}</Text>
                <View style={styles.dayIndicator}>
                  {day.status === 'past' ? (
                    <Svg width={10} height={10} viewBox="0 0 12 12" fill="none">
                      <Path
                        d="M2.5 6.2L5 8.7L9.5 3.5"
                        stroke={active ? '#FFFFFF' : '#A0A0A6'}
                        strokeWidth={1.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  ) : active ? (
                    <View style={styles.dotActive} />
                  ) : (
                    <View style={styles.dotMuted} />
                  )}
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Perforation Line */}
      <View style={styles.perforation}>
        <View style={styles.notchLeft} />
        <View style={styles.dashedLine} />
        <View style={styles.notchRight} />
      </View>

      {/* Ticket Bottom Details */}
      <Animated.View style={[styles.ticketBottom, ticketBottomStyle]}>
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
      </Animated.View>

      {/* Coming Up 3D Mini Calendars */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>COMING UP</Text>
        <Text style={styles.sectionMeta}>£270 PLANNED</Text>
      </View>

      <View style={styles.calGrid}>
        {[
          { idx: 4, month: 'JUN 13', day: 'Saturday' },
          { idx: 5, month: 'JUN 14', day: 'Sunday' },
          { idx: 6, month: 'JUN 15', day: 'Monday' },
        ].map((c) => {
          const isPeeled = selected === c.idx;
          return (
            <TouchableOpacity
              key={c.month}
              style={styles.miniCalWrap}
              onPress={() => handleSelectDay(c.idx)}
              activeOpacity={0.88}
            >
              {/* Silver Binding Rings */}
              <LinearGradient colors={['#FFFFFF', '#B6B6BE']} style={[styles.ring, { left: 18 }]} />
              <LinearGradient colors={['#FFFFFF', '#B6B6BE']} style={[styles.ring, { right: 18 }]} />

              <View style={styles.miniCalCard}>
                <LinearGradient
                  colors={['#F39285', '#E26E60', '#D75E50']}
                  style={styles.calHeader}
                >
                  <Text style={styles.calMonth}>{c.month}</Text>
                </LinearGradient>

                <View style={styles.calBody}>
                  {isPeeled ? (
                    <Svg width={34} height={34} viewBox="0 0 36 36" fill="none">
                      <Circle
                        cx={18}
                        cy={18}
                        r={14}
                        stroke="#18C959"
                        strokeWidth={2.5}
                        strokeDasharray="4.5 3.2"
                        strokeLinecap="round"
                      />
                      <Path
                        d="M12.5 18.2L16.3 22L23.5 14.5"
                        stroke="#18C959"
                        strokeWidth={2.6}
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </Svg>
                  ) : (
                    <>
                      <Text style={styles.calPrice}>£90</Text>
                      <Text style={styles.calDay}>{c.day}</Text>
                    </>
                  )}
                </View>
              </View>
            </TouchableOpacity>
          );
        })}
      </View>

      {/* Floating + Add Expense Pill CTA */}
      <View style={styles.ctaWrap}>
        <View style={styles.ctaHalo}>
          <TouchableOpacity onPress={onAddExpense} activeOpacity={0.85}>
            <LinearGradient colors={['#3A3A3E', '#222225']} style={styles.primaryBtn}>
              <Svg width={16} height={16} viewBox="0 0 16 16" fill="none">
                <Path
                  d="M8 2.5V13.5M2.5 8H13.5"
                  stroke="#FFFFFF"
                  strokeWidth={2}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.primaryBtnText}>Add Expense</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F4' },
  content: { paddingHorizontal: 20, paddingBottom: 30 },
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
  title: { fontSize: 19, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.3 },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    paddingTop: 14,
    paddingBottom: 20,
  },
  label: { fontFamily: MONO, fontSize: 12, color: '#7A7A80', letterSpacing: 0.9 },
  bigBal: { fontSize: 48, fontWeight: '600', color: '#1D1D1F', marginTop: 4, letterSpacing: -1.8 },
  summaryTable: { minWidth: 118, gap: 8, paddingBottom: 4 },
  summaryRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 16 },
  sumDivider: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: 'rgba(0,0,0,0.08)', paddingTop: 8 },
  sumLbl: { fontFamily: MONO, fontSize: 11.5, color: '#8E8E93' },
  sumVal: { fontSize: 14, fontWeight: '600', color: '#1D1D1F' },
  ticketTop: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    paddingVertical: 18,
    paddingHorizontal: 14,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  daysRow: { flexDirection: 'row', position: 'relative' },
  activePill: {
    position: 'absolute',
    top: -6,
    bottom: -6,
    left: 0,
    borderRadius: 18,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.18,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  dayItem: { flex: 1, alignItems: 'center', paddingVertical: 6, gap: 6 },
  dayDow: { fontFamily: MONO, fontSize: 9.5, fontWeight: '500', color: '#8E8E93' },
  dayNum: { fontSize: 16.5, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.3 },
  dayIndicator: { height: 12, alignItems: 'center', justifyContent: 'center' },
  dotActive: { width: 5.5, height: 5.5, borderRadius: 3, backgroundColor: '#22C55E' },
  dotMuted: { width: 4, height: 4, borderRadius: 2, backgroundColor: '#D1D1D6' },
  perforation: {
    height: 2,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 22,
    position: 'relative',
    zIndex: 4,
  },
  notchLeft: {
    position: 'absolute',
    left: -9,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#F4F4F4',
  },
  notchRight: {
    position: 'absolute',
    right: -9,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: '#F4F4F4',
  },
  dashedLine: {
    flex: 1,
    borderTopWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: 'rgba(0,0,0,0.09)',
  },
  ticketBottom: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 20,
    shadowColor: '#000',
    shadowOpacity: 0.045,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  ticketDate: { fontSize: 16, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.3 },
  ticketBadge: { fontFamily: MONO, fontSize: 10.5, color: '#8E8E93', letterSpacing: 0.6 },
  ticketAmt: { fontSize: 32, fontWeight: '600', color: '#1D1D1F', letterSpacing: -1 },
  ticketSub: { fontFamily: MONO, fontSize: 11, color: '#8E8E93', marginTop: 4 },
  ticketRightTop: { fontSize: 15, fontWeight: '600', color: '#1D1D1F' },
  sectionHeader: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 26, marginBottom: 14 },
  sectionTitle: { fontFamily: MONO, fontSize: 12, fontWeight: '500', color: '#6E6E73', letterSpacing: 0.9 },
  sectionMeta: { fontFamily: MONO, fontSize: 10.5, color: '#9A9AA0', letterSpacing: 0.6 },
  calGrid: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  miniCalWrap: { flex: 1, height: 112, position: 'relative' },
  ring: {
    position: 'absolute',
    top: -8,
    width: 7,
    height: 20,
    borderRadius: 4,
    zIndex: 6,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  miniCalCard: {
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
  ctaWrap: { alignItems: 'center', marginTop: 26 },
  ctaHalo: {
    borderRadius: 999,
    padding: 6,
    backgroundColor: 'rgba(0,0,0,0.06)',
  },
  primaryBtn: {
    height: 54,
    paddingHorizontal: 30,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  primaryBtnText: { fontSize: 15.5, fontWeight: '600', color: '#FFFFFF', letterSpacing: -0.2 },
});
