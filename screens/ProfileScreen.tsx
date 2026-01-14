import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Paragraph,
  Avatar,
  Button,
  TextInput,
  Switch,
  useTheme,
  Surface,
  Divider,
  SegmentedButtons,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useStore } from '../store/useStore';
import { UserProfile } from '../types';

const ProfileScreen = () => {
  const theme = useTheme();
  const { userProfile, setUserProfile, isDarkMode, toggleTheme } = useStore();
  const darkMode = Boolean(isDarkMode);

  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(userProfile?.username || '');
  const [deviceModel, setDeviceModel] = useState(userProfile?.deviceModel || '');
  const [playstyle, setPlaystyle] = useState<UserProfile['playstyle']>(
    userProfile?.playstyle || 'Balanced'
  );
  const [controlSetup, setControlSetup] = useState<UserProfile['controlSetup']>(
    userProfile?.controlSetup || '4-finger'
  );
  const [gyroscopeEnabled, setGyroscopeEnabled] = useState(
    Boolean(userProfile?.gyroscopeEnabled) || false
  );

  const handleSaveProfile = () => {
    if (!username.trim() || !deviceModel.trim()) {
      Alert.alert('Error', 'Please fill in all required fields');
      return;
    }

    const profile: UserProfile = {
      id: userProfile?.id || Date.now().toString(),
      username: username.trim(),
      deviceModel: deviceModel.trim(),
      playstyle,
      controlSetup,
      gyroscopeEnabled,
      savedSettings: userProfile?.savedSettings || [],
    };

    setUserProfile(profile);
    setIsEditing(false);
    Alert.alert('Success', 'Profile updated successfully!');
  };

  const stats = [
    {
      icon: 'chart-line',
      label: 'Settings Generated',
      value: userProfile?.savedSettings.length || 0,
      color: '#4caf50',
    },
    {
      icon: 'gamepad-variant',
      label: 'Playstyle',
      value: userProfile?.playstyle || 'Not set',
      color: '#2196f3',
    },
    {
      icon: 'cellphone',
      label: 'Device',
      value: userProfile?.deviceModel || 'Not set',
      color: '#ff9800',
    },
    {
      icon: 'hand-back-right',
      label: 'Control Setup',
      value: userProfile?.controlSetup || 'Not set',
      color: '#9c27b0',
    },
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Profile Header */}
      <Surface style={styles.header} elevation={2}>
        <Avatar.Text
          size={80}
          label={username.substring(0, 2).toUpperCase() || 'U'}
          style={styles.avatar}
          color="#fff"
        />
        <Title style={styles.username}>
          {userProfile?.username || 'Set up your profile'}
        </Title>
        <Button
          mode="outlined"
          onPress={() => setIsEditing(!isEditing)}
          icon={isEditing ? 'close' : 'pencil'}
          style={styles.editButton}
        >
          {isEditing ? 'Cancel' : 'Edit Profile'}
        </Button>
      </Surface>

      {/* Edit Profile Form */}
      {isEditing ? (
        <Card style={styles.card}>
          <Card.Content>
            <Title style={styles.cardTitle}>Edit Profile</Title>

            <TextInput
              label="Username *"
              value={username}
              onChangeText={setUsername}
              mode="outlined"
              style={styles.input}
              left={<TextInput.Icon icon="account" />}
            />

            <TextInput
              label="Device Model *"
              value={deviceModel}
              onChangeText={setDeviceModel}
              mode="outlined"
              style={styles.input}
              placeholder="e.g., iPhone 13 Pro"
              left={<TextInput.Icon icon="cellphone" />}
            />

            <Text style={styles.label}>Playstyle</Text>
            <SegmentedButtons
              value={playstyle}
              onValueChange={(value) => setPlaystyle(value as UserProfile['playstyle'])}
              buttons={[
                { value: 'Aggressive', label: 'Aggressive' },
                { value: 'Balanced', label: 'Balanced' },
                { value: 'Passive', label: 'Passive' },
              ]}
              style={styles.segmented}
            />

            <Text style={styles.label}>Control Setup</Text>
            <SegmentedButtons
              value={controlSetup}
              onValueChange={(value) => setControlSetup(value as UserProfile['controlSetup'])}
              buttons={[
                { value: '2-finger', label: '2' },
                { value: '3-finger', label: '3' },
                { value: '4-finger', label: '4' },
                { value: '5-finger', label: '5' },
              ]}
              style={styles.segmented}
            />

            <View style={styles.switchRow}>
              <View>
                <Text style={styles.switchLabel}>Gyroscope</Text>
                <Text style={styles.switchDescription}>Enable for recoil control</Text>
              </View>
              <Switch
                value={Boolean(gyroscopeEnabled)}
                onValueChange={(val) => setGyroscopeEnabled(Boolean(val))}
                color="#ff6b35"
              />
            </View>

            <Button
              mode="contained"
              onPress={handleSaveProfile}
              style={styles.saveButton}
              buttonColor="#ff6b35"
              icon="check"
            >
              Save Profile
            </Button>
          </Card.Content>
        </Card>
      ) : (
        <>
          {/* Stats */}
          <View style={styles.statsContainer}>
            {stats.map((stat, index) => (
              <Surface key={index} style={styles.statCard} elevation={1}>
                <Icon name={stat.icon} size={32} color={stat.color} />
                <Text style={styles.statValue}>{stat.value}</Text>
                <Text style={styles.statLabel}>{stat.label}</Text>
              </Surface>
            ))}
          </View>

          {/* Settings */}
          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.cardTitle}>App Settings</Title>

              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Icon name="theme-light-dark" size={24} color="#ff6b35" />
                  <View style={styles.settingText}>
                    <Text style={styles.settingLabel}>Dark Mode</Text>
                    <Text style={styles.settingDescription}>
                      {darkMode ? 'Enabled' : 'Disabled'}
                    </Text>
                  </View>
                </View>
                <Switch value={darkMode} onValueChange={() => toggleTheme()} color="#ff6b35" />
              </View>

              <Divider style={styles.divider} />

              <View style={styles.settingRow}>
                <View style={styles.settingInfo}>
                  <Icon name="bell" size={24} color="#4caf50" />
                  <View style={styles.settingText}>
                    <Text style={styles.settingLabel}>Notifications</Text>
                    <Text style={styles.settingDescription}>Get updates</Text>
                  </View>
                </View>
                <Switch value={false} disabled={true} color="#4caf50" />
              </View>
            </Card.Content>
          </Card>

          {/* About */}
          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.cardTitle}>About</Title>

              <View style={styles.aboutItem}>
                <Icon name="information" size={20} color="#2196f3" />
                <View style={styles.aboutText}>
                  <Text style={styles.aboutLabel}>Version</Text>
                  <Text style={styles.aboutValue}>2.0.0</Text>
                </View>
              </View>

              <View style={styles.aboutItem}>
                <Icon name="star" size={20} color="#f7b731" />
                <View style={styles.aboutText}>
                  <Text style={styles.aboutLabel}>Rate Us</Text>
                  <Text style={styles.aboutValue}>Help us improve</Text>
                </View>
              </View>

              <View style={styles.aboutItem}>
                <Icon name="shield-check" size={20} color="#4caf50" />
                <View style={styles.aboutText}>
                  <Text style={styles.aboutLabel}>Privacy Policy</Text>
                  <Text style={styles.aboutValue}>View our policy</Text>
                </View>
              </View>

              <View style={styles.aboutItem}>
                <Icon name="help-circle" size={20} color="#9c27b0" />
                <View style={styles.aboutText}>
                  <Text style={styles.aboutLabel}>Support</Text>
                  <Text style={styles.aboutValue}>Get help</Text>
                </View>
              </View>
            </Card.Content>
          </Card>

          {/* Disclaimer */}
          <Card style={[styles.card, styles.disclaimerCard]}>
            <Card.Content>
              <View style={styles.disclaimerHeader}>
                <Icon name="alert-circle" size={24} color="#ff6b35" />
                <Title style={styles.disclaimerTitle}>Disclaimer</Title>
              </View>
              <Paragraph style={styles.disclaimerText}>
                This app is not affiliated with Krafton or BGMI. Use at your own risk. We're
                not responsible for any account bans or issues.
              </Paragraph>
            </Card.Content>
          </Card>
        </>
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
    alignItems: 'center',
    padding: 30,
    marginBottom: 15,
  },
  avatar: {
    backgroundColor: '#ff6b35',
    marginBottom: 15,
  },
  username: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  editButton: {
    marginTop: 10,
  },
  card: {
    margin: 15,
    borderRadius: 12,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  input: {
    marginBottom: 15,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginTop: 10,
    marginBottom: 10,
  },
  segmented: {
    marginBottom: 15,
  },
  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
  },
  switchLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  switchDescription: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  saveButton: {
    marginTop: 10,
    paddingVertical: 6,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 10,
    marginBottom: 5,
  },
  statCard: {
    width: '47%',
    padding: 15,
    margin: 5,
    alignItems: 'center',
    borderRadius: 12,
  },
  statValue: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 4,
    textAlign: 'center',
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  settingInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingText: {
    marginLeft: 15,
  },
  settingLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  settingDescription: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  divider: {
    marginVertical: 10,
  },
  aboutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  aboutText: {
    marginLeft: 15,
  },
  aboutLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  aboutValue: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  disclaimerCard: {
    backgroundColor: '#fff3e0',
  },
  disclaimerHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  disclaimerTitle: {
    marginLeft: 10,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#e65100',
  },
  disclaimerText: {
    fontSize: 13,
    color: '#e65100',
    lineHeight: 20,
  },
  bottomSpace: {
    height: 30,
  },
});

export default ProfileScreen;
