import React, { useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
  Platform,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Path, Rect, Circle } from 'react-native-svg';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  withDelay,
  withRepeat,
  withSequence,
  Easing,
} from 'react-native-reanimated';

interface Props {
  onOpenBristol: () => void;
}

const MONO = Platform.select({ ios: 'Menlo', android: 'monospace', default: 'monospace' });

const DESTINATIONS = [
  {
    name: 'Milan, Italy',
    date: 'JUL 2025',
    img: require('../../assets/passport-milan.png'),
    isMilan: true,
    hasShadow: true,
  },
  {
    name: 'Tokyo, Japan',
    date: 'JAN 2026',
    img: require('../../assets/passport-tokyo.png'),
    isMilan: false,
    hasShadow: true,
  },
  {
    name: 'Paris, France',
    date: 'AUG 2025',
    img: require('../../assets/passport-paris.png'),
    isMilan: false,
    hasShadow: false,
  },
  {
    name: 'Amsterdam, NL',
    date: 'AUG 2025',
    img: require('../../assets/passport-amsterdam.png'),
    isMilan: false,
    hasShadow: false,
  },
];

export default function Screen01Home({ onOpenBristol }: Props) {
  // Synchronized Reanimated entrance + continuous 1p coin float & ring oscillation
  const hlOpacity = useSharedValue(0);
  const hlY = useSharedValue(10);
  const coinFloatY = useSharedValue(0);
  const coinTilt = useSharedValue(-6);
  const ringRotate = useSharedValue(-12);
  const gridOpacity = useSharedValue(0);
  const gridY = useSharedValue(16);

  useEffect(() => {
    hlOpacity.value = withTiming(1, { duration: 750, easing: Easing.out(Easing.cubic) });
    hlY.value = withTiming(0, { duration: 750, easing: Easing.out(Easing.cubic) });

    coinFloatY.value = withDelay(
      800,
      withRepeat(
        withSequence(
          withTiming(-3.5, { duration: 1800, easing: Easing.inOut(Easing.sin) }),
          withTiming(0, { duration: 1800, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        false
      )
    );

    coinTilt.value = withDelay(
      800,
      withRepeat(
        withSequence(
          withTiming(6, { duration: 2400, easing: Easing.inOut(Easing.sin) }),
          withTiming(-6, { duration: 2400, easing: Easing.inOut(Easing.sin) })
        ),
        -1,
        false
      )
    );

    ringRotate.value = withRepeat(
      withSequence(
        withTiming(10, { duration: 2800, easing: Easing.inOut(Easing.sin) }),
        withTiming(-10, { duration: 2800, easing: Easing.inOut(Easing.sin) })
      ),
      -1,
      false
    );

    gridOpacity.value = withDelay(320, withTiming(1, { duration: 600, easing: Easing.out(Easing.cubic) }));
    gridY.value = withDelay(320, withTiming(0, { duration: 600, easing: Easing.out(Easing.cubic) }));
  }, []);

  const hlStyle = useAnimatedStyle(() => ({
    opacity: hlOpacity.value,
    transform: [{ translateY: hlY.value }],
  }));

  const coinStyle = useAnimatedStyle(() => ({
    transform: [
      { translateY: coinFloatY.value },
      { rotateY: `${coinTilt.value}deg` },
    ],
  }));

  const ringStyle = useAnimatedStyle(() => ({
    transform: [{ rotate: `${ringRotate.value}deg` }],
  }));

  const gridStyle = useAnimatedStyle(() => ({
    opacity: gridOpacity.value,
    transform: [{ translateY: gridY.value }],
  }));

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Dashboard Header */}
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.85}>
          <LinearGradient colors={['#FFFFFF', '#FAFAFA']} style={styles.profilePill}>
            <LinearGradient colors={['#EAEAEA', '#D8D8D8']} style={styles.avatar}>
              <Text style={styles.avatarText}>S</Text>
            </LinearGradient>
            <Svg width={14} height={14} viewBox="0 0 16 16" fill="none">
              <Path
                d="M3.5 6L8 10.5L12.5 6"
                stroke="#9E9EA3"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </Svg>
          </LinearGradient>
        </TouchableOpacity>

        <View style={styles.headerRight}>
          <TouchableOpacity activeOpacity={0.85}>
            <LinearGradient colors={['#FFFFFF', '#FAFAFA']} style={styles.newTripPill}>
              <Svg width={15} height={15} viewBox="0 0 16 16" fill="none">
                <Path
                  d="M8 2.5V13.5M2.5 8H13.5"
                  stroke="#9E9EA3"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                />
              </Svg>
              <Text style={styles.newTripText}>New trip</Text>
            </LinearGradient>
          </TouchableOpacity>

          <TouchableOpacity activeOpacity={0.85}>
            <LinearGradient colors={['#FFFFFF', '#FAFAFA']} style={styles.walletBtn}>
              <Svg width={22} height={18} viewBox="0 0 24 19" fill="none">
                <Rect x={1} y={1} width={22} height={17} rx={3.2} fill="#C9C9CE" />
                <Path
                  d="M1 4.2C1 2.43 2.43 1 4.2 1H19.8C21.57 1 23 2.43 23 4.2V6.2H1V4.2Z"
                  fill="#5E5E62"
                />
                <Rect x={15.2} y={12.2} width={4.4} height={2.4} rx={1.2} fill="#5E5E62" />
              </Svg>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>

      {/* Hero Headline with Animated 1p Gold Coin */}
      <Animated.View style={[styles.headlineWrap, hlStyle]}>
        <Text style={styles.headlineMuted}>Track travel</Text>
        <Text style={styles.headlineMuted}>
          expenses, <Text style={styles.headlineDark}>down</Text>
        </Text>
        <View style={styles.headlineLastRow}>
          <Text style={styles.headlineDark}>to the last </Text>
          <Animated.View style={[styles.coinSlot, coinStyle]}>
            <LinearGradient
              colors={['#FFE999', '#F2BE3A', '#B8760A']}
              start={{ x: 0.2, y: 0.1 }}
              end={{ x: 0.85, y: 0.9 }}
              style={styles.coinOuter}
            >
              <View style={styles.coinInnerRing}>
                <Text style={styles.coinText}>1p</Text>
              </View>
            </LinearGradient>
          </Animated.View>
          <Text style={styles.headlineDark}> penny.</Text>
        </View>
      </Animated.View>

      {/* Current Trip Section */}
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>CURRENT TRIP</Text>
        <Text style={styles.sectionMeta}>£334 LEFT ON TRIP</Text>
      </View>

      <TouchableOpacity activeOpacity={0.9} onPress={onOpenBristol}>
        <LinearGradient colors={['#FFFFFF', '#FCFCFD']} style={styles.tripCard}>
          <LinearGradient colors={['#EFEFF1', '#F7F7F9']} style={styles.flagWell}>
            <View style={styles.flagShadow}>
              <Svg width={30} height={21} viewBox="0 0 30 21" fill="none">
                <Rect width={30} height={21} rx={4.5} fill="#FAFAFB" />
                <Rect x={12.75} y={0} width={4.5} height={21} fill="#E61E2A" />
                <Rect x={0} y={8.25} width={30} height={4.5} fill="#E61E2A" />
              </Svg>
            </View>
          </LinearGradient>

          <View style={styles.tripInfo}>
            <Text style={styles.tripName}>Bristol, England</Text>
            <Text style={styles.tripDay}>Day 4 of 7</Text>
          </View>

          <View style={styles.tripBalance}>
            <View style={styles.balanceTop}>
              <Text style={styles.balanceAmount}>£64</Text>
              <Animated.View style={ringStyle}>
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
              </Animated.View>
            </View>
            <Text style={styles.balanceLabel}>Left today</Text>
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

      {/* Destination Passport Grid */}
      <Animated.View style={[styles.grid, gridStyle]}>
        {DESTINATIONS.map((item) => (
          <TouchableOpacity
            key={item.name}
            style={styles.passportCard}
            activeOpacity={0.85}
          >
            <View style={[styles.passportVisual, item.hasShadow && styles.passportShadow]}>
              <Image
                source={item.img}
                style={[styles.passportImg, item.isMilan && { transform: [{ scale: 0.955 }] }]}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.passportName}>{item.name}</Text>
            <Text style={styles.passportDate}>{item.date}</Text>
          </TouchableOpacity>
        ))}
      </Animated.View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F4F4' },
  content: { paddingHorizontal: 20, paddingBottom: 26 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 10,
    paddingBottom: 14,
  },
  profilePill: {
    height: 48,
    paddingLeft: 4,
    paddingRight: 14,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    shadowColor: '#000',
    shadowOpacity: 0.045,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: { fontSize: 18, fontWeight: '700', color: '#4A4A4D', letterSpacing: -0.3 },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  newTripPill: {
    height: 48,
    paddingHorizontal: 20,
    borderRadius: 999,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOpacity: 0.045,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  newTripText: { fontSize: 16, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.3 },
  walletBtn: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.045,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  headlineWrap: { paddingTop: 22, paddingBottom: 30 },
  headlineMuted: { fontSize: 38, fontWeight: '500', color: '#A2A2A6', lineHeight: 42, letterSpacing: -1.1 },
  headlineDark: { fontSize: 38, fontWeight: '600', color: '#1D1D1F', lineHeight: 42, letterSpacing: -1.1 },
  headlineLastRow: { flexDirection: 'row', alignItems: 'center' },
  coinSlot: {
    width: 34,
    height: 34,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
  },
  coinOuter: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#8C5404',
    shadowOpacity: 0.35,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
  },
  coinInnerRing: {
    width: 25,
    height: 25,
    borderRadius: 12.5,
    borderWidth: 1.5,
    borderColor: 'rgba(130, 74, 4, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  coinText: { fontSize: 12, fontWeight: '900', color: '#FFF0A8', textShadowColor: '#8C5404', textShadowRadius: 1 },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  sectionTitle: { fontFamily: MONO, fontSize: 12, fontWeight: '500', color: '#6E6E73', letterSpacing: 1 },
  sectionMeta: { fontFamily: MONO, fontSize: 10.5, fontWeight: '500', color: '#9A9AA0', letterSpacing: 0.6 },
  tripCard: {
    borderRadius: 26,
    padding: 13,
    paddingRight: 16,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.045,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: 8 },
    elevation: 2,
  },
  flagWell: {
    width: 50,
    height: 50,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  flagShadow: {
    borderRadius: 4.5,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 1,
  },
  tripInfo: { flex: 1, marginLeft: 14 },
  tripName: { fontSize: 16, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.3 },
  tripDay: { fontFamily: MONO, fontSize: 11.5, color: '#7A7A80', marginTop: 3 },
  tripBalance: { alignItems: 'flex-end' },
  balanceTop: { flexDirection: 'row', alignItems: 'center', gap: 7 },
  balanceAmount: { fontSize: 18, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.4 },
  balanceLabel: { fontFamily: MONO, fontSize: 11, color: '#7A7A80', marginTop: 3.5 },
  grid: {
    marginTop: 22,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 18,
  },
  passportCard: { width: '47%', alignItems: 'center' },
  passportVisual: { width: 124, height: 124, alignItems: 'center', justifyContent: 'center' },
  passportShadow: {
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 2,
    shadowOffset: { width: 3, height: 6 },
  },
  passportImg: { width: 124, height: 124 },
  passportName: { marginTop: 2, fontSize: 15, fontWeight: '600', color: '#1D1D1F', letterSpacing: -0.3 },
  passportDate: { fontFamily: MONO, marginTop: 2, fontSize: 10.5, fontWeight: '500', color: '#8E8E93', letterSpacing: 0.6 },
});
