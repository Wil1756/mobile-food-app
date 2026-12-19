import React from 'react';
import { View, Text, StyleSheet, Pressable, useWindowDimensions } from 'react-native';
import ResultDetail from './ResultDetail';
import Reveal from './Reveal';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme';

const MAX_WIDTH = 1180;
const PADDING = 24;
const GAP = 18;

const ResultsList = ({ title, subtitle, results }) => {
  const navigation = useNavigation();
  const { width } = useWindowDimensions();

  if (!results || results.length === 0) {
    return null;
  }

  const contentWidth = Math.max(280, Math.min(width, MAX_WIDTH) - PADDING * 2);
  const cols = contentWidth >= 900 ? 3 : contentWidth >= 600 ? 2 : 1;
  const cardWidth = Math.floor((contentWidth - GAP * (cols - 1)) / cols);

  return (
    <View style={styles.viewStyle}>
      <View style={styles.headerRow}>
        <Text style={styles.titleStyle}>{title}</Text>
        {subtitle ? <Text style={styles.countStyle}>{subtitle}</Text> : null}
      </View>
      <View style={styles.grid}>
        {results.map((item, index) => (
          <Reveal key={item.id} delay={Math.min(index, 5) * 35}>
            <Pressable
              style={{ width: cardWidth }}
              onPress={() => navigation.navigate('Results', { id: item.id, business: item })}
              accessibilityRole="button"
              accessibilityLabel={`Open ${item.name}`}
            >
              <ResultDetail result={item} style={styles.card} />
            </Pressable>
          </Reveal>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  viewStyle: {
    marginBottom: 8,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginBottom: 16,
    gap: 12,
    flexWrap: 'wrap',
  },
  titleStyle: {
    fontSize: 26,
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -0.7,
  },
  countStyle: {
    fontSize: 13,
    color: colors.muted,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: GAP,
  },
  card: {
    width: '100%',
  },
});

export default ResultsList;
