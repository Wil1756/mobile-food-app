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
        placeholder="Search restaurants, cuisine, or a dish"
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
    height: 50,
    borderRadius: 14,
    marginHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: colors.line,
    shadowColor: '#1f1a16',
    shadowOpacity: 0.06,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  inputStyle: {
    flex: 1,
    fontSize: 15,
    color: colors.ink,
    paddingVertical: 0,
  },
  iconStyle: {
    fontSize: 20,
    color: colors.muted,
    marginRight: 8,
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
