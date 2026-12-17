import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

const ResultDetail = ({ result }) => {
  const category = result.categories?.[0]?.title;

  return (
    <View style={styles.card}>
      <Image
        style={styles.imageStyle}
        source={{ uri: result.image_url }}
        accessibilityLabel={`${result.name} photo`}
      />
      <View style={styles.body}>
        <Text style={styles.nameStyle} numberOfLines={1}>
          {result.name}
        </Text>
        <View style={styles.metaRow}>
          <Ionicons name="star" style={styles.starIcon} />
          <Text style={styles.ratingText}>{result.rating}</Text>
          <Text style={styles.metaText}>
            ({result.review_count}){result.price ? ` · ${result.price}` : ''}
          </Text>
        </View>
        {category ? (
          <Text style={styles.categoryText} numberOfLines={1}>
            {category}
          </Text>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: 210,
    backgroundColor: colors.surface,
    borderRadius: 16,
    marginLeft: 16,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
    shadowColor: '#1f1a16',
    shadowOpacity: 0.05,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 1,
  },
  imageStyle: {
    width: '100%',
    height: 120,
    backgroundColor: colors.line,
  },
  body: {
    padding: 10,
  },
  nameStyle: {
    fontWeight: '700',
    fontSize: 15,
    color: colors.ink,
    marginBottom: 4,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 2,
  },
  starIcon: {
    fontSize: 12,
    color: colors.star,
    marginRight: 3,
  },
  ratingText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.ink,
    marginRight: 4,
  },
  metaText: {
    fontSize: 12,
    color: colors.soft,
  },
  categoryText: {
    fontSize: 12,
    color: colors.muted,
  },
});

export default ResultDetail;
