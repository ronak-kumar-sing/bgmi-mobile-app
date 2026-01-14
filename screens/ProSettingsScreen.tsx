import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Paragraph,
  Searchbar,
  Chip,
  useTheme,
  Surface,
  Divider,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { proPlayerSettings, getProPlayerList } from '../data/proPlayerSettings';
import { ProPlayerSettings } from '../types';
import * as Clipboard from 'expo-clipboard';
import { Alert } from 'react-native';

const ProSettingsScreen = () => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPlayer, setSelectedPlayer] = useState<ProPlayerSettings | null>(null);
  const [filter, setFilter] = useState<'all' | 'gyro' | 'no-gyro'>('all');

  const playerNames = getProPlayerList();

  const filteredPlayers = playerNames.filter((name) => {
    const player = proPlayerSettings[name];
    const matchesSearch = name.toLowerCase().includes(searchQuery.toLowerCase());

    if (filter === 'gyro') {
      return matchesSearch && player.gyroScope !== 'Off';
    } else if (filter === 'no-gyro') {
      return matchesSearch && player.gyroScope === 'Off';
    }

    return matchesSearch;
  });

  const handlePlayerSelect = (name: string) => {
    setSelectedPlayer(proPlayerSettings[name]);
  };

  const handleCopyCode = async (code: string) => {
    await Clipboard.setStringAsync(code);
    Alert.alert('Copied!', 'Sensitivity code copied to clipboard');
  };

  const renderPlayerCard = (name: string) => {
    const player = proPlayerSettings[name];
    return (
      <Card
        key={name}
        style={styles.playerCard}
        onPress={() => handlePlayerSelect(name)}
      >
        <Card.Content>
          <View style={styles.playerHeader}>
            <View style={styles.playerInfo}>
              <Icon name="account-circle" size={40} color="#ff6b35" />
              <View style={styles.playerDetails}>
                <Title style={styles.playerName}>{name}</Title>
                <Text style={styles.playerControl}>{player.control_layout}</Text>
              </View>
            </View>
            <Icon name="chevron-right" size={24} color="#999" />
          </View>

          <View style={styles.playerStats}>
            <View style={styles.statItem}>
              <Icon name="camera" size={16} color="#4caf50" />
              <Text style={styles.statText}>{player.camera_sensitivity}</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="crosshairs-gps" size={16} color="#2196f3" />
              <Text style={styles.statText}>{player.ADS_sensitivity}</Text>
            </View>
            <View style={styles.statItem}>
              <Icon name="rotate-3d-variant" size={16} color="#ff9800" />
              <Text style={styles.statText}>{player.gyroScope}</Text>
            </View>
          </View>
        </Card.Content>
      </Card>
    );
  };

  const renderDetailedSettings = (player: ProPlayerSettings) => (
    <Card style={styles.detailCard}>
      <Card.Content>
        <View style={styles.detailHeader}>
          <Icon name="account-star" size={32} color="#ff6b35" />
          <Title style={styles.detailTitle}>{player.name}</Title>
        </View>

        {/* Sensitivity Code */}
        <Surface style={styles.codeCard} elevation={2}>
          <Text style={styles.codeLabel}>Sensitivity Code</Text>
          <Text style={styles.codeText}>{player.sensitivityCode}</Text>
          <TouchableOpacity
            style={styles.copyButton}
            onPress={() => handleCopyCode(player.sensitivityCode)}
          >
            <Icon name="content-copy" size={20} color="#fff" />
            <Text style={styles.copyButtonText}>Copy Code</Text>
          </TouchableOpacity>
        </Surface>

        {/* Basic Settings */}
        <Text style={styles.sectionTitle}>Basic Settings</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Camera Sensitivity</Text>
          <Text style={styles.settingValue}>{player.camera_sensitivity}</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>ADS Sensitivity</Text>
          <Text style={styles.settingValue}>{player.ADS_sensitivity}</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Gyroscope</Text>
          <Text style={styles.settingValue}>{player.gyroScope}</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Control Layout</Text>
          <Text style={styles.settingValue}>{player.control_layout}</Text>
        </View>

        <Divider style={styles.divider} />

        {/* ADS Settings */}
        <Text style={styles.sectionTitle}>ADS Sensitivity</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Red Dot</Text>
          <Text style={styles.settingValue}>{player.ADS_red_dot}</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>2x Scope</Text>
          <Text style={styles.settingValue}>{player.ADS_2x}</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>3x Scope</Text>
          <Text style={styles.settingValue}>{player.ADS_3x}</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>4x Scope</Text>
          <Text style={styles.settingValue}>{player.ADS_4x}</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>6x Scope</Text>
          <Text style={styles.settingValue}>{player.ADS_6x}</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>8x Scope</Text>
          <Text style={styles.settingValue}>{player.ADS_8x}</Text>
        </View>

        {player.gyroScope !== 'Off' && player.gyro_red_dot && (
          <>
            <Divider style={styles.divider} />
            <Text style={styles.sectionTitle}>Gyroscope Sensitivity</Text>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>Red Dot</Text>
              <Text style={styles.settingValue}>{player.gyro_red_dot}</Text>
            </View>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>2x Scope</Text>
              <Text style={styles.settingValue}>{player.gyro_2x}</Text>
            </View>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>3x Scope</Text>
              <Text style={styles.settingValue}>{player.gyro_3x}</Text>
            </View>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>4x Scope</Text>
              <Text style={styles.settingValue}>{player.gyro_4x}</Text>
            </View>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>6x Scope</Text>
              <Text style={styles.settingValue}>{player.gyro_6x}</Text>
            </View>
            <View style={styles.settingRow}>
              <Text style={styles.settingLabel}>8x Scope</Text>
              <Text style={styles.settingValue}>{player.gyro_8x}</Text>
            </View>
          </>
        )}

        <Divider style={styles.divider} />

        {/* Other Settings */}
        <Text style={styles.sectionTitle}>Other Settings</Text>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Peek & Scope</Text>
          <Text style={styles.settingValue}>{player.peekScope}</Text>
        </View>
        <View style={styles.settingRow}>
          <Text style={styles.settingLabel}>Colorblind Mode</Text>
          <Text style={styles.settingValue}>{player.colorblindMode}</Text>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <View style={styles.header}>
        <Title style={styles.title}>Pro Player Settings</Title>
        <Paragraph style={styles.subtitle}>
          Copy settings from top professional players
        </Paragraph>
      </View>

      {/* Search */}
      <Searchbar
        placeholder="Search players..."
        onChangeText={setSearchQuery}
        value={searchQuery}
        style={styles.searchBar}
        icon="magnify"
      />

      {/* Filters */}
      <View style={styles.filterContainer}>
        <Chip
          selected={filter === 'all'}
          onPress={() => setFilter('all')}
          style={styles.filterChip}
        >
          All
        </Chip>
        <Chip
          selected={filter === 'gyro'}
          onPress={() => setFilter('gyro')}
          style={styles.filterChip}
        >
          Gyro Users
        </Chip>
        <Chip
          selected={filter === 'no-gyro'}
          onPress={() => setFilter('no-gyro')}
          style={styles.filterChip}
        >
          No Gyro
        </Chip>
      </View>

      {/* Player List or Detailed View */}
      {selectedPlayer ? (
        <>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => setSelectedPlayer(null)}
          >
            <Icon name="arrow-left" size={24} color="#ff6b35" />
            <Text style={styles.backText}>Back to List</Text>
          </TouchableOpacity>
          {renderDetailedSettings(selectedPlayer)}
        </>
      ) : (
        <View style={styles.playerList}>
          {filteredPlayers.map(renderPlayerCard)}
        </View>
      )}

      <View style={styles.bottomSpace} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 15,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
  searchBar: {
    marginHorizontal: 15,
    marginBottom: 15,
    borderRadius: 10,
  },
  filterContainer: {
    flexDirection: 'row',
    paddingHorizontal: 15,
    marginBottom: 15,
  },
  filterChip: {
    marginRight: 8,
  },
  playerList: {
    paddingHorizontal: 15,
  },
  playerCard: {
    marginBottom: 12,
    borderRadius: 12,
  },
  playerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  playerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  playerDetails: {
    marginLeft: 12,
  },
  playerName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 2,
  },
  playerControl: {
    fontSize: 12,
    opacity: 0.7,
  },
  playerStats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginTop: 10,
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    marginLeft: 5,
    fontSize: 12,
    fontWeight: '600',
  },
  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
  },
  backText: {
    marginLeft: 8,
    fontSize: 16,
    color: '#ff6b35',
    fontWeight: '600',
  },
  detailCard: {
    margin: 15,
    borderRadius: 12,
  },
  detailHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  detailTitle: {
    marginLeft: 12,
    fontSize: 24,
    fontWeight: 'bold',
  },
  codeCard: {
    padding: 15,
    borderRadius: 10,
    marginBottom: 20,
    backgroundColor: '#f5f5f5',
  },
  codeLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: 5,
  },
  codeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff6b35',
    marginBottom: 10,
  },
  copyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#ff6b35',
    padding: 10,
    borderRadius: 8,
  },
  copyButtonText: {
    color: '#fff',
    marginLeft: 8,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
    color: '#ff6b35',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  settingLabel: {
    fontSize: 14,
    flex: 1,
  },
  settingValue: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#ff6b35',
  },
  divider: {
    marginVertical: 15,
  },
  bottomSpace: {
    height: 30,
  },
});

export default ProSettingsScreen;
