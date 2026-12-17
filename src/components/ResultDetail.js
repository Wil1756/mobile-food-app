import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, formatUGX } from '../theme';

const ResultDetail = ({ result }) => {
  const categories = (result.categories || []).map((category) => category.title).join(' · ');
  const imageSource = result.image ? result.image : { uri: result.image_url };
  const address = result.location?.display_address?.join(', ');

  return (
    <View style={styles.card}>
      <View>
        <Image
          style={styles.imageStyle}
          source={imageSource}
          accessibilityLabel={`${result.name} photo`}
        />
        {result.deliveryTime ? (
          <View style={styles.timeBadge}>
            <Ionicons name="time-outline" style={styles.timeIcon} />
            <Text style={styles.timeText}>{result.deliveryTime}</Text>
          </View>
        ) : null}
        {result.tags && result.tags.length > 0 ? (
          <View style={styles.tagBadge}>
            <Text style={styles.tagText}>{result.tags[0]}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.body}>
        <View style={styles.titleRow}>
          <Text style={styles.nameStyle} numberOfLines={1}>
            {result.name}
          </Text>
          <Ionicons name="chevron-forward" style={styles.chevron} />
        </View>

        <View style={styles.metaRow}>
          <Ionicons name="star" style={styles.starIcon} />
          <Text style={styles.ratingText}>{result.rating}</Text>
          <Text style={styles.metaText}>
            ({result.review_count}){result.price ? ` · ${result.price}` : ''}
          </Text>
        </View>

        {categories ? (
          <Text style={styles.categoryText} numberOfLines={1}>
            {categories}
          </Text>
        ) : null}

        {address ? (
          <View style={styles.addressRow}>
            <Ionicons name="location-outline" style={styles.addressIcon} />
            <Text style={styles.addressText} numberOfLines={1}>
              {address}
            </Text>
          </View>
        ) : null}

        {result.deliveryFee ? (
          <View style={styles.deliveryRow}>
            <Text style={styles.deliveryText}>
              Delivery {formatUGX(result.deliveryFee)}
            </Text>
            <Text style={styles.deliveryDot}>·</Text>
            <Text style={styles.deliveryText}>Kampala</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 18,
    marginHorizontal: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  imageStyle: {
    width: '100%',
    height: 165,
    backgroundColor: colors.surfaceMuted,
  },
  timeBadge: {
    position: 'absolute',
    left: 12,
    bottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
    shadowColor: '#000',
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  timeIcon: {
    fontSize: 13,
    color: colors.ink,
    marginRight: 4,
  },
  timeText: {
    fontSize: 12,
    fontWeight: '700',
    color: colors.ink,
  },
  tagBadge: {
    position: 'absolute',
    left: 12,
    top: 12,
    backgroundColor: colors.accent,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#fff',
  },
  body: {
    padding: 14,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 5,
  },
  nameStyle: {
    fontWeight: '800',
    fontSize: 17,
    color: colors.ink,
    letterSpacing: -0.3,
    flex: 1,
  },
  chevron: {
    fontSize: 18,
    color: colors.muted,
    marginLeft: 6,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  starIcon: {
    fontSize: 13,
    color: colors.star,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '700',
    color: colors.ink,
    marginRight: 5,
  },
  metaText: {
    fontSize: 13,
    color: colors.soft,
  },
  categoryText: {
    fontSize: 13,
    color: colors.soft,
    marginBottom: 6,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  addressIcon: {
    fontSize: 14,
    color: colors.muted,
    marginRight: 4,
  },
  addressText: {
    fontSize: 12,
    color: colors.muted,
    flex: 1,
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  deliveryText: {
    fontSize: 12,
    fontWeight: '600',
    color: colors.success,
  },
  deliveryDot: {
    fontSize: 12,
    color: colors.muted,
    marginHorizontal: 6,
  },
});

export default ResultDetail;
