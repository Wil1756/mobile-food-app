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
      {term.length > 0 && (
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
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  backgroundStyle: {
    backgroundColor: colors.surface,
    height: 52,
    borderRadius: 26,
    marginHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: colors.line,
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 3,
  },
  inputStyle: {
    flex: 1,
    fontSize: 15,
    color: colors.ink,
    paddingVertical: 0,
  },
  iconStyle: {
    fontSize: 19,
    color: colors.accent,
    marginRight: 9,
  },
  clearButton: {
    padding: 4,
  },
  clearIcon: {
    fontSize: 18,
    color: colors.muted,
  },
});

export default SearchBar;
