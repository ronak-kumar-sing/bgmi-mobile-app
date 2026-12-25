import React, { useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { Card, Chip, Text, useTheme } from 'react-native-paper';
import { getWeaponCombosByPlaystyle, weaponCombos } from '../data/weaponCombos';

const FILTERS = ['All', 'Aggressive', 'Balanced', 'Passive'];

const WeaponCombosScreen = () => {
  const theme = useTheme();
  const [filter, setFilter] = useState('All');

  const combos = filter === 'All' ? weaponCombos : getWeaponCombosByPlaystyle(filter);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      <View style={styles.filters}>
        {FILTERS.map((name) => (
          <Chip key={name} selected={filter === name} onPress={() => setFilter(name)}>
            {name}
          </Chip>
        ))}
      </View>

      {combos.length === 0 && <Text>No combos for this playstyle yet.</Text>}

      {combos.map((combo) => (
        <Card key={combo.id} style={styles.card}>
          <Card.Title
            title={`${combo.primary} + ${combo.secondary}`}
            subtitle={`${combo.category}${combo.recommended ? ' · Recommended' : ''}`}
          />
          <Card.Content>
            <Text>{combo.description}</Text>
            <Text style={styles.ranges}>
              Close {combo.effectiveness.close} · Mid {combo.effectiveness.mid} · Long{' '}
              {combo.effectiveness.long}
            </Text>
          </Card.Content>
        </Card>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 15,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },
  card: {
    marginBottom: 12,
  },
  ranges: {
    marginTop: 8,
    opacity: 0.7,
  },
});

export default WeaponCombosScreen;
