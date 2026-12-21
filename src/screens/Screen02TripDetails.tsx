import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Rect, Circle, Polygon, Line, Ellipse } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withSpring,
  withDelay,
  Easing,
} from 'react-native-reanimated';

interface Props {
  onBack: () => void;
  onOpenPlanner: () => void;
}

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

const EXPENSES = [
  { icon: '☕', name: 'Coffee', meta: 'FOOD & DRINKS · 9:15 AM', amount: '£4' },
  { icon: '🚕', name: 'Taxi', meta: 'TRANSPORT · 12:40 PM', amount: '£12' },
  { icon: '🥑', name: 'Avocado', meta: 'FRUITS · 11:40 AM', amount: '£3' },
  { icon: '💊', name: 'Pharmacy', meta: 'HEALTHCARE · 2:10 PM', amount: '£3' },
  { icon: '🛍️', name: 'Souvenir', meta: 'SHOPPING · 3:45 PM', amount: '£4' },
];

export default function Screen02TripDetails({ onBack, onOpenPlanner }: Props) {
  const bookRotate = useSharedValue(-16);
  const bookScale = useSharedValue(0.88);
  const contentOpacity = useSharedValue(0);
  const contentY = useSharedValue(12);

  useEffect(() => {
    contentOpacity.value = withTiming(1, { duration: 420, easing: Easing.out(Easing.cubic) });
    contentY.value = withTiming(0, { duration: 420, easing: Easing.out(Easing.cubic) });
    bookRotate.value = withDelay(80, withSpring(-7, { damping: 12, stiffness: 120 }));
    bookScale.value = withDelay(80, withSpring(1, { damping: 12, stiffness: 120 }));
  }, []);

  const bookStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${bookRotate.value}deg` }, { scale: bookScale.value }],
  }));

  const fadeStyle = useAnimatedStyle(() => ({
    opacity: contentOpacity.value,
    transform: [{ translateY: contentY.value }],
  }));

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

        <View style={{ alignItems: 'center' }}>
          <Text style={styles.title}>Bristol, England</Text>
          <Text style={styles.dates}>JUN 9–15, 2026</Text>
        </View>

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

      <Animated.View style={fadeStyle}>
        {/* Available Today Hero + Tilted 3D England Travel Book */}
        <View style={styles.hero}>
          <View>
            <Text style={styles.label}>AVAILABLE TODAY</Text>
            <Text style={styles.balance}>
              <Text style={styles.currency}>£</Text>64
            </Text>
          </View>

          <Animated.View style={[styles.bookWrap, bookStyle]}>
            <Svg width={108} height={114} viewBox="0 0 108 114" fill="none">
              <Rect x={20} y={9} width={80} height={96} rx={18} fill="#F4F4F6" />
              <Rect x={20} y={13} width={76} height={88} rx={15} fill="#FFFFFF" />
              <Rect x={10} y={7} width={82} height={100} rx={18} fill="#CFD0D5" />
              <Path
                d="M10 25C10 15.06 18.06 7 28 7V107C18.06 107 10 98.94 10 89V25Z"
                fill="#C4C5CB"
              />
              <Line x1={25} y1={12} x2={25} y2={102} stroke="#AEAFB6" strokeWidth={1.2} opacity={0.7} />
              <Circle
                cx={67}
                cy={34}
                r={14}
                stroke="#8F9198"
                strokeWidth={1.6}
                strokeDasharray="3.5 3.5"
                fill="none"
              />
              {/* Big Ben 3D Sticker */}
              <Polygon points="42,29 46,41 38,41" fill="#9A9DA6" />
              <Rect x={36} y={41} width={12} height={7} rx={1.5} fill="#E3B330" />
              <Rect x={34} y={48} width={16} height={18} rx={2} fill="#F2C84B" stroke="#C9971A" strokeWidth={0.9} />
              <Circle cx={42} cy={57} r={5.2} fill="#FFF9E6" stroke="#B68714" strokeWidth={1} />
              <Line x1={42} y1={57} x2={42} y2={53.8} stroke="#3A3A3D" strokeWidth={1.2} strokeLinecap="round" />
              <Line x1={42} y1={57} x2={44.6} y2={58.4} stroke="#3A3A3D" strokeWidth={1.2} strokeLinecap="round" />
              <Rect x={35} y={66} width={14} height={22} rx={1.5} fill="#E8BB3A" />
              {/* White-framed England flag patch */}
              <Rect x={51} y={70} width={32} height={23} rx={6} fill="#FFFFFF" />
              <Rect x={54} y={73} width={26} height={17} rx={3.5} fill="#FAFAFB" />
              <Rect x={64.8} y={73} width={4.4} height={17} fill="#E61E2A" />
              <Rect x={54} y={79.3} width={26} height={4.4} fill="#E61E2A" />
            </Svg>
          </Animated.View>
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
        <TouchableOpacity activeOpacity={0.9} onPress={onOpenPlanner}>
          <LinearGradient colors={['#FFFFFF', '#FCFCFD']} style={styles.plannerCard}>
            <LinearGradient colors={['#EFEFF1', '#F7F7F9']} style={styles.coinWell}>
              <Svg width={28} height={28} viewBox="0 0 28 28" fill="none">
                <Ellipse cx={18} cy={20} rx={6.5} ry={2.8} fill="#C98D14" />
                <Rect x={11.5} y={16} width={13} height={4} fill="#E8B22C" />
                <Ellipse cx={18} cy={16} rx={6.5} ry={2.8} fill="#F6CE55" />
                <Ellipse cx={18} cy={12} rx={6.5} ry={2.8} fill="#C98D14" />
                <Rect x={11.5} y={8.5} width={13} height={3.5} fill="#E8B22C" />
                <Ellipse cx={18} cy={8.5} rx={6.5} ry={2.8} fill="#FFE07A" />
                <Ellipse cx={10.5} cy={21.5} rx={6} ry={2.6} fill="#C98D14" />
                <Rect x={4.5} y={18} width={12} height={3.5} fill="#E8B22C" />
                <Ellipse cx={10.5} cy={18} rx={6} ry={2.6} fill="#FFD966" />
              </Svg>
            </LinearGradient>

            <View style={{ flex: 1, marginLeft: 14 }}>
              <Text style={styles.cardTitle}>Budget Planner</Text>
              <Text style={styles.cardSub}>Day 4 of 7</Text>
            </View>

            <View style={{ alignItems: 'flex-end' }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 7 }}>
                <Text style={styles.cardAmt}>£334</Text>
                <Svg width={19} height={19} viewBox="0 0 24 24" fill="none">
                  <Circle
                    cx={12}
                    cy={12}
                    r={8.5}
                    stroke="#18C959"
                    strokeWidth={2.6}
                    strokeLinecap="round"
                    strokeDasharray="5.9 3.0"
                    strokeDashoffset={1.2}
                  />
                  <Path
                    d="M5.4 16.9 A8.5 8.5 0 0 1 4.2 11.4"
                    stroke="#E2E2E6"
                    strokeWidth={2.6}
                    strokeLinecap="round"
                  />
                </Svg>
              </View>
              <Text style={styles.cardSub}>Left on trip</Text>
            </View>

            <Svg width={15} height={15} viewBox="0 0 16 16" fill="none" style={{ marginLeft: 12 }}>
              <Path
                d="M6 3.5L10.5 8L6 12.5"
                stroke="#A0A0A5"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </LinearGradient>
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
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F4' },
  content: { paddingHorizontal: 20, paddingBottom: 34 },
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
  dates: { fontFamily: MONO, fontSize: 11.5, color: '#8E8E93', letterSpacing: 0.6, marginTop: 3 },
  hero: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 18,
    paddingBottom: 22,
  },
  label: { fontFamily: MONO, fontSize: 12, fontWeight: '500', color: '#7A7A80', letterSpacing: 0.9 },
  balance: { fontSize: 56, fontWeight: '600', color: '#1D1D1F', marginTop: 6, letterSpacing: -2 },
  currency: { color: '#A2A2A6', fontWeight: '500' },
  bookWrap: {
    width: 112,
    height: 112,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.14,
    shadowRadius: 6,
    shadowOffset: { width: 3, height: 8 },
  },
  barRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 3.5, height: 28 },
  tick: { flex: 1, borderRadius: 3 },
  tickSpent: { backgroundColor: '#22C55E' },
  tickRemain: { backgroundColor: '#E2E2E6' },
  progressLabels: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 10, marginBottom: 24 },
  progressText: { fontFamily: MONO, fontSize: 12.5, color: '#6E6E73' },
  plannerCard: {
    borderRadius: 26,
    padding: 13,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.045,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  coinWell: {
    width: 50,
    height: 50,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { fontSize: 16, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.3 },
  cardSub: { fontFamily: MONO, fontSize: 11.5, color: '#7A7A80', marginTop: 3 },
  cardAmt: { fontSize: 18, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.4 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 26,
    marginBottom: 4,
  },
  sectionTitle: { fontFamily: MONO, fontSize: 13, fontWeight: '500', color: '#6E6E73', letterSpacing: 0.9 },
  sectionMeta: { fontFamily: MONO, fontSize: 11.5, fontWeight: '500', color: '#9A9AA0', letterSpacing: 0.6 },
  expenseRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: 'rgba(0,0,0,0.08)',
  },
  expenseIcon: { fontSize: 32, width: 44, textAlign: 'center' },
  expenseName: { fontSize: 17.5, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.3 },
  expenseMeta: { fontFamily: MONO, fontSize: 11.5, color: '#8E8E93', marginTop: 2, letterSpacing: 0.4 },
  expenseAmt: { fontSize: 18.5, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.3 },
});
