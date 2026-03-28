import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, TouchableOpacity, ActivityIndicator } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useAppStore } from '../store/useAppStore';
import { useSearchLocationsQuery } from '../api/queries';
import { colors, spacing, typography } from '../theme/theme';
import { Location } from '../types';

export const SearchScreen: React.FC = () => {
  const [query, setQuery] = useState('');
  const navigation = useNavigation();
  const isDarkMode = useAppStore(state => state.isDarkMode);
  const selectLocation = useAppStore(state => state.selectLocation);
  const theme = isDarkMode ? colors.dark : colors.light;

  const { data: results, isLoading } = useSearchLocationsQuery(query);

  const handleSelectLocation = (location: Location) => {
    selectLocation(location);
    navigation.goBack();
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.background }]}>
      <View style={styles.searchContainer}>
        <TextInput
          style={[
            styles.searchInput,
            { backgroundColor: theme.surface, color: theme.text, borderColor: theme.border }
          ]}
          placeholder="Search for a city..."
          placeholderTextColor={theme.textSecondary}
          value={query}
          onChangeText={setQuery}
          autoFocus
        />
      </View>

      {isLoading && (
        <View style={styles.loaderContainer}>
          <ActivityIndicator size="small" color={theme.primary} />
        </View>
      )}

      <FlatList
        data={results || []}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={[styles.resultItem, { borderBottomColor: theme.border }]}
            onPress={() => handleSelectLocation(item)}
          >
            <Text style={[styles.resultName, { color: theme.text }]}>
              {item.name}, {item.country}
            </Text>
            <Text style={[styles.resultCoords, { color: theme.textSecondary }]}>
              {item.latitude.toFixed(2)}, {item.longitude.toFixed(2)}
            </Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          query.length > 2 && !isLoading ? (
            <Text style={[styles.emptyText, { color: theme.textSecondary }]}>
              No locations found
            </Text>
          ) : null
        }
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: spacing.lg,
  },
  searchInput: {
    height: 50,
    borderRadius: spacing.sm,
    paddingHorizontal: spacing.md,
    borderWidth: 1,
    ...typography.body1,
  },
  loaderContainer: {
    padding: spacing.md,
  },
  resultItem: {
    padding: spacing.lg,
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  resultName: {
    ...typography.body1,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  resultCoords: {
    ...typography.caption,
  },
  emptyText: {
    ...typography.body1,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});
