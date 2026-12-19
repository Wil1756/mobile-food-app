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
      <View style={styles.imageWrap}>
        <Image
          style={styles.imageStyle}
          source={imageSource}
          resizeMode="cover"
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
          <View style={styles.chevronWrap}>
            <Ionicons name="arrow-forward" style={styles.chevron} />
          </View>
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
            <Text style={styles.deliveryText}>Delivery {formatUGX(result.deliveryFee)}</Text>
            <Text style={styles.deliveryDot}>·</Text>
            <Text style={styles.deliveryText}>{result.district || 'Uganda'}</Text>
          </View>
        ) : null}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surface,
    borderRadius: 22,
    marginHorizontal: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.line,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 6 },
    elevation: 2,
  },
  imageWrap: {
    padding: 8,
    paddingBottom: 0,
  },
  imageStyle: {
    width: '100%',
    height: 175,
    borderRadius: 16,
    backgroundColor: colors.surfaceMuted,
  },
  timeBadge: {
    position: 'absolute',
    left: 18,
    bottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.96)',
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
    fontWeight: '800',
    color: colors.ink,
  },
  tagBadge: {
    position: 'absolute',
    right: 18,
    top: 18,
    backgroundColor: colors.accent,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  tagText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#fff',
  },
  body: {
    padding: 16,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  nameStyle: {
    fontWeight: '800',
    fontSize: 18,
    color: colors.ink,
    letterSpacing: -0.4,
    flex: 1,
  },
  chevronWrap: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 8,
  },
  chevron: {
    fontSize: 15,
    color: colors.accentDark,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 4,
  },
  starIcon: {
    fontSize: 13,
    color: colors.star,
    marginRight: 4,
  },
  ratingText: {
    fontSize: 13,
    fontWeight: '800',
    color: colors.ink,
    marginRight: 5,
  },
  metaText: {
    fontSize: 13,
    color: colors.soft,
    fontWeight: '600',
  },
  categoryText: {
    fontSize: 13,
    color: colors.soft,
    marginBottom: 8,
  },
  addressRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  addressIcon: {
    fontSize: 15,
    color: colors.muted,
    marginRight: 4,
  },
  addressText: {
    fontSize: 12,
    color: colors.muted,
    flex: 1,
    fontWeight: '600',
  },
  deliveryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: colors.line,
  },
  deliveryText: {
    fontSize: 12,
    fontWeight: '800',
    color: colors.accent,
  },
  deliveryDot: {
    fontSize: 12,
    color: colors.muted,
    marginHorizontal: 6,
  },
});

export default ResultDetail;
