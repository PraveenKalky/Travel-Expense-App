import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import Svg, { Path, Rect, Circle } from 'react-native-svg';

interface Props {
  onOpenBristol: () => void;
}

const DESTINATIONS = [
  {
    name: 'Milan, Italy',
    date: 'JUL 2025',
    img: require('../../assets/passport-milan.png'),
  },
  {
    name: 'Tokyo, Japan',
    date: 'JAN 2026',
    img: require('../../assets/passport-tokyo.png'),
  },
  {
    name: 'Paris, France',
    date: 'AUG 2025',
    img: require('../../assets/passport-paris.png'),
  },
  {
    name: 'Amsterdam, NL',
    date: 'AUG 2025',
    img: require('../../assets/passport-amsterdam.png'),
  },
];

export default function Screen01Home({ onOpenBristol }: Props) {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Dashboard Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.profilePill} activeOpacity={0.8}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>S</Text>
          </View>
          <Svg width={14} height={14} viewBox="0 0 16 16" fill="none">
            <Path
              d="M3.5 6L8 10.5L12.5 6"
              stroke="#9E9EA3"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </TouchableOpacity>

        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.newTripPill} activeOpacity={0.8}>
            <Svg width={15} height={15} viewBox="0 0 16 16" fill="none">
              <Path
                d="M8 2.5V13.5M2.5 8H13.5"
                stroke="#9E9EA3"
                strokeWidth={1.9}
                strokeLinecap="round"
              />
            </Svg>
            <Text style={styles.newTripText}>New trip</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.walletBtn} activeOpacity={0.8}>
            <Svg width={22} height={18} viewBox="0 0 24 19" fill="none">
              <Rect x={1} y={1} width={22} height={17} rx={3.2} fill="#C9C9CE" />
              <Path
                d="M1 4.2C1 2.43 2.43 1 4.2 1H19.8C21.57 1 23 2.43 23 4.2V6.2H1V4.2Z"
                fill="#5E5E62"
              />
              <Rect x={15.2} y={12.2} width={4.4} height={2.4} rx={1.2} fill="#5E5E62" />
            </Svg>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hero Headline */}
      <View style={styles.headlineWrap}>
        <Text style={styles.headlineMuted}>Track travel</Text>
        <Text style={styles.headlineMuted}>
          expenses, <Text style={styles.headlineDark}>down</Text>
        </Text>
        <View style={styles.headlineLastRow}>
          <Text style={styles.headlineDark}>to the last </Text>
          <View style={styles.coinBadge}>
            <Text style={styles.coinBadgeText}>1p</Text>
          </View>
          <Text style={styles.headlineDark}> penny.</Text>
        </View>
      </View>

      {/* Current Trip Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>CURRENT TRIP</Text>
        <Text style={styles.sectionMeta}>£334 LEFT ON TRIP</Text>
      </View>

      <TouchableOpacity
        style={styles.tripCard}
        activeOpacity={0.9}
        onPress={onOpenBristol}
      >
        <View style={styles.flagWell}>
          <Svg width={30} height={21} viewBox="0 0 30 21" fill="none">
            <Rect width={30} height={21} rx={4.5} fill="#FAFAFB" />
            <Rect x={12.75} y={0} width={4.5} height={21} fill="#E61E2A" />
            <Rect x={0} y={8.25} width={30} height={4.5} fill="#E61E2A" />
          </Svg>
        </View>

        <View style={styles.tripInfo}>
          <Text style={styles.tripName}>Bristol, England</Text>
          <Text style={styles.tripDay}>Day 4 of 7</Text>
        </View>

        <View style={styles.tripBalance}>
          <View style={styles.balanceTop}>
            <Text style={styles.balanceAmount}>£64</Text>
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
            </Svg>
          </View>
          <Text style={styles.balanceLabel}>Left today</Text>
        </View>

        <Svg width={15} height={15} viewBox="0 0 16 16" fill="none" style={{ marginLeft: 10 }}>
          <Path
            d="M6 3.5L10.5 8L6 12.5"
            stroke="#A0A0A5"
            strokeWidth={2}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </TouchableOpacity>

      {/* Destination Passport Grid */}
      <View style={styles.grid}>
        {DESTINATIONS.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.passportCard}
            activeOpacity={0.85}
          >
            <Image source={item.img} style={styles.passportImg} resizeMode="contain" />
            <Text style={styles.passportName}>{item.name}</Text>
            <Text style={styles.passportDate}>{item.date}</Text>
          </TouchableOpacity>
        ))}
      </View>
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
  profilePill: {
    height: 48,
    paddingLeft: 4,
    paddingRight: 14,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E1E1E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 18, fontWeight: '700', color: '#4A4A4D' },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  newTripPill: {
    height: 48,
    paddingHorizontal: 20,
    borderRadius: 999,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  newTripText: { fontSize: 16, fontWeight: '600', color: '#1D1D1F' },
  walletBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  headlineWrap: { paddingTop: 22, paddingBottom: 28 },
  headlineMuted: { fontSize: 38, fontWeight: '500', color: '#A2A2A6', lineHeight: 42 },
  headlineDark: { fontSize: 38, fontWeight: '600', color: '#1D1D1F', lineHeight: 42 },
  headlineLastRow: { flexDirection: 'row', alignItems: 'center' },
  coinBadge: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: '#F4C03D',
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
  },
  coinBadgeText: { fontSize: 13, fontWeight: '800', color: '#8E5505' },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  sectionTitle: { fontSize: 12, fontWeight: '500', color: '#6E6E73', letterSpacing: 1 },
  sectionMeta: { fontSize: 10.5, fontWeight: '500', color: '#9A9AA0', letterSpacing: 0.6 },
  tripCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 26,
    padding: 13,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 5 },
    elevation: 2,
  },
  flagWell: {
    width: 50,
    height: 50,
    borderRadius: 15,
    backgroundColor: '#F2F2F5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tripInfo: { flex: 1, marginLeft: 14 },
  tripName: { fontSize: 16, fontWeight: '600', color: '#1D1D1F' },
  tripDay: { fontSize: 11.5, color: '#7A7A80', marginTop: 3 },
  tripBalance: { alignItems: 'flex-end' },
  balanceTop: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  balanceAmount: { fontSize: 18, fontWeight: '600', color: '#1D1D1F' },
  balanceLabel: { fontSize: 11, color: '#7A7A80', marginTop: 3 },
  grid: {
    marginTop: 26,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 20,
  },
  passportCard: { width: '47%', alignItems: 'center' },
  passportImg: { width: 128, height: 128 },
  passportName: { marginTop: 4, fontSize: 15, fontWeight: '600', color: '#1D1D1F' },
  passportDate: { marginTop: 2, fontSize: 10.5, fontWeight: '500', color: '#8E8E93', letterSpacing: 0.6 },
});
