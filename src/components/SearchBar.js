import React from 'react';
import { View, TextInput, StyleSheet, Pressable } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme';

const SearchBar = ({ term, onTermChange, onTermSubmit }) => {
  return (
    <View style={styles.backgroundStyle}>
      <Ionicons name="search" style={styles.iconStyle} />
      <TextInput
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.inputStyle}
        placeholder="Search dish, kitchen, or district..."
        placeholderTextColor={colors.muted}
        value={term}
        onChangeText={onTermChange}
        onSubmitEditing={onTermSubmit}
        returnKeyType="search"
        clearButtonMode="while-editing"
      />
      {term.length > 0 ? (
        <Pressable
          onPress={() => {
            onTermChange('');
            onTermSubmit('');
          }}
          style={styles.clearButton}
          accessibilityLabel="Clear search"
        >
          <Ionicons name="close-circle" style={styles.clearIcon} />
        </Pressable>
      ) : (
        <Pressable
          style={styles.goButton}
          onPress={onTermSubmit}
          accessibilityRole="button"
          accessibilityLabel="Search"
        >
          <Ionicons name="arrow-forward" style={styles.goIcon} />
        </Pressable>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  backgroundStyle: {
    backgroundColor: colors.surface,
    height: 56,
    borderRadius: 28,
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 18,
    paddingRight: 6,
    borderWidth: 1.5,
    borderColor: colors.ink,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 8 },
    elevation: 3,
  },
  inputStyle: {
    flex: 1,
    fontSize: 15,
    color: colors.ink,
    paddingVertical: 0,
    fontWeight: '600',
  },
  iconStyle: {
    fontSize: 20,
    color: colors.ink,
    marginRight: 10,
  },
  clearButton: {
    padding: 8,
  },
  clearIcon: {
    fontSize: 20,
    color: colors.muted,
  },
  goButton: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  goIcon: {
    fontSize: 19,
    color: '#ffffff',
  },
});

export default SearchBar;
