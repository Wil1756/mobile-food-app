import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
} from 'react-native';
import ResultDetail from './ResultDetail';
import { useNavigation } from '@react-navigation/native';
import { colors } from '../theme';

const ResultsList = ({ title, results }) => {
  const navigation = useNavigation();

  if (!results || results.length === 0) {
    return null;
  }

  return (
    <View style={styles.viewStyle}>
      <View style={styles.headerRow}>
        <Text style={styles.titleStyle}>{title}</Text>
        <Text style={styles.countStyle}>{results.length} places</Text>
      </View>
      <FlatList
        horizontal
        showsHorizontalScrollIndicator={false}
        data={results}
        keyExtractor={(result) => result.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => navigation.navigate('Results', { id: item.id, business: item })}
            accessibilityRole="button"
            accessibilityLabel={`Open ${item.name}`}
          >
            <ResultDetail result={item} />
          </Pressable>
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  viewStyle: {
    marginBottom: 18,
  },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginHorizontal: 20,
    marginBottom: 10,
  },
  titleStyle: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.ink,
    letterSpacing: -0.2,
  },
  countStyle: {
    fontSize: 12,
    color: colors.muted,
  },
  listContent: {
    paddingRight: 16,
  },
});

export default ResultsList;
