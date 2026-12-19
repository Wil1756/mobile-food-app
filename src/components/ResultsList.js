import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import ResultDetail from './ResultDetail';
import Reveal from './Reveal';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme';

const ResultsList = ({ title, subtitle, results }) => {
  const navigation = useNavigation();

  if (!results || results.length === 0) {
    return null;
  }

  return (
    <View style={styles.viewStyle}>
      <View style={styles.headerRow}>
        <Text style={styles.titleStyle}>{title}</Text>
        {subtitle ? <Text style={styles.countStyle}>{subtitle}</Text> : null}
      </View>
      {results.map((item, index) => (
        <Reveal key={item.id} delay={Math.min(index, 5) * 35}>
          <Pressable
            onPress={() => navigation.navigate('Results', { id: item.id, business: item })}
            accessibilityRole="button"
            accessibilityLabel={`Open ${item.name}`}
          >
            <ResultDetail result={item} />
          </Pressable>
        </Reveal>
      ))}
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
    marginHorizontal: 20,
    marginBottom: 12,
  },
  titleStyle: {
    fontSize: 22,
    fontWeight: '900',
    color: colors.ink,
    letterSpacing: -0.6,
  },
  countStyle: {
    fontSize: 12,
    color: colors.muted,
    fontWeight: '600',
  },
});

export default ResultsList;
