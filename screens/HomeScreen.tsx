import React from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
  Text,
} from 'react-native';
import { Button } from 'react-native-elements';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useNavigation } from '@react-navigation/native';
import { useStore } from '../store/useStore';

const { width } = Dimensions.get('window');

const HomeScreen = () => {
  const navigation = useNavigation();
  const { userProfile, isDarkMode } = useStore();
  const darkMode = Boolean(isDarkMode);

  const features = [
    {
      title: 'AI Sensitivity Generator',
      description: 'Get personalized sensitivity settings powered by AI',
      icon: 'brain',
      screen: 'Sensitivity',
      color: '#ff6b35',
    },
    {
      title: 'GFX Tool',
      description: 'Unlock ultra graphics and 90/120 FPS',
      icon: 'image-filter-hdr',
      screen: 'GFX',
      color: '#4ecdc4',
    },
    {
      title: 'Pro Settings',
      description: 'Copy settings from professional players',
      icon: 'star',
      screen: 'Pro Settings',
      color: '#f7b731',
    },
    {
      title: 'Weapon Combos',
      description: 'Best weapon combinations for every situation',
      icon: 'sword-cross',
      screen: 'Home',
      color: '#5f27cd',
    },
  ];

  const stats = [
    { label: 'Active Users', value: '50K+', icon: 'account-group' },
    { label: 'Settings Generated', value: '100K+', icon: 'cog' },
    { label: 'Pro Players', value: '20+', icon: 'star' },
    { label: 'Avg Rating', value: '4.8', icon: 'star-half-full' },
  ];

  const tips = [
    'Practice with new sensitivity for at least 10 matches before judging',
    'Lower sensitivity for long-range scopes improves accuracy',
    'Enable gyroscope for better recoil control',
  ];

  return (
    <ScrollView style={[styles.container, { backgroundColor: darkMode ? '#1a1a1a' : '#ffffff' }]}>
      {/* Hero Section */}
      <View style={[styles.hero, { backgroundColor: darkMode ? '#2a2a2a' : '#f5f5f5' }]}>
        <Icon name="gamepad-variant" size={60} color="#ff6b35" />
        <Text style={[styles.heroTitle, { color: darkMode ? '#fff' : '#000' }]}>
          Welcome to BGMI Pro Tool
        </Text>
        <Text style={[styles.heroSubtitle, { color: darkMode ? '#ccc' : '#666' }]}>
          Your ultimate companion for dominating in BGMI
        </Text>
        {userProfile && (
          <Text style={[styles.welcomeText, { color: darkMode ? '#ff6b35' : '#ff6b35' }]}>
            Hello, {userProfile.username}! 👋
          </Text>
        )}
      </View>

      {/* Stats Section */}
      <View style={styles.statsContainer}>
        {stats.map((stat, index) => (
          <View key={index} style={[styles.statCard, { backgroundColor: darkMode ? '#2a2a2a' : '#f5f5f5' }]}>
            <Icon name={stat.icon} size={24} color="#ff6b35" />
            <Text style={[styles.statValue, { color: darkMode ? '#fff' : '#000' }]}>{stat.value}</Text>
            <Text style={[styles.statLabel, { color: darkMode ? '#aaa' : '#666' }]}>{stat.label}</Text>
          </View>
        ))}
      </View>

      {/* Features Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: darkMode ? '#fff' : '#000' }]}>Features</Text>
        {features.map((feature, index) => (
          <TouchableOpacity
            key={index}
            style={[styles.featureCard, { backgroundColor: darkMode ? '#2a2a2a' : '#f5f5f5' }]}
            onPress={() => navigation.navigate(feature.screen as never)}
          >
            <View style={styles.featureContent}>
              <View style={[styles.featureIcon, { backgroundColor: feature.color + '20' }]}>
                <Icon name={feature.icon} size={32} color={feature.color} />
              </View>
              <View style={styles.featureText}>
                <Text style={[styles.featureTitle, { color: darkMode ? '#fff' : '#000' }]}>
                  {feature.title}
                </Text>
                <Text style={[styles.featureDescription, { color: darkMode ? '#aaa' : '#666' }]}>
                  {feature.description}
                </Text>
              </View>
              <Icon name="chevron-right" size={24} color="#999" />
            </View>
          </TouchableOpacity>
        ))}
      </View>

      {/* Quick Tips Section */}
      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: darkMode ? '#fff' : '#000' }]}>Quick Tips</Text>
        <View style={[styles.tipsCard, { backgroundColor: darkMode ? '#2a2a2a' : '#f5f5f5' }]}>
          {tips.map((tip, index) => (
            <View key={index} style={styles.tip}>
              <Icon name="lightbulb" size={20} color="#f7b731" />
              <Text style={[styles.tipText, { color: darkMode ? '#ddd' : '#333' }]}>{tip}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* CTA Section */}
      <View style={styles.ctaSection}>
        <View style={styles.ctaCard}>
          <Text style={styles.ctaTitle}>Ready to Improve?</Text>
          <Text style={styles.ctaText}>
            Generate your personalized sensitivity settings now!
          </Text>
          <Button
            title="Get Started"
            onPress={() => navigation.navigate('Sensitivity' as never)}
            buttonStyle={styles.ctaButton}
            titleStyle={styles.ctaButtonText}
          />
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  hero: {
    padding: 30,
    alignItems: 'center',
    marginBottom: 20,
  },
  heroTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 15,
    textAlign: 'center',
  },
  heroSubtitle: {
    fontSize: 14,
    textAlign: 'center',
    marginTop: 5,
  },
  welcomeText: {
    fontSize: 16,
    marginTop: 10,
    fontWeight: '500',
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  statCard: {
    width: (width - 40) / 2,
    padding: 15,
    margin: 5,
    alignItems: 'center',
    borderRadius: 10,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 5,
  },
  statLabel: {
    fontSize: 12,
    marginTop: 3,
  },
  section: {
    padding: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  featureCard: {
    marginBottom: 12,
    borderRadius: 12,
    padding: 15,
  },
  featureContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  featureIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  featureText: {
    flex: 1,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  featureDescription: {
    fontSize: 12,
  },
  tipsCard: {
    borderRadius: 12,
    padding: 15,
  },
  tip: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  tipText: {
    marginLeft: 10,
    flex: 1,
    fontSize: 13,
  },
  ctaSection: {
    padding: 15,
    marginBottom: 30,
  },
  ctaCard: {
    borderRadius: 12,
    backgroundColor: '#ff6b35',
    padding: 20,
  },
  ctaTitle: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  ctaText: {
    color: 'white',
    opacity: 0.9,
    marginVertical: 10,
  },
  ctaButton: {
    marginTop: 10,
    backgroundColor: 'white',
    borderRadius: 8,
  },
  ctaButtonText: {
    color: '#ff6b35',
    fontWeight: 'bold',
  },
});

export default HomeScreen;
