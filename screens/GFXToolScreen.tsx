import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  Modal,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Button,
  SegmentedButtons,
  RadioButton,
  Switch,
  useTheme,
  Surface,
  Paragraph,
  IconButton,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { useStore } from '../store/useStore';
import { GFXSettings } from '../types';
import ApplySettingsGuide from '../components/ApplySettingsGuide';

const GFXToolScreen = () => {
  const theme = useTheme();
  const { gfxSettings, setGFXSettings } = useStore();

  const [selectedGraphics, setSelectedGraphics] = useState<GFXSettings['graphicsQuality']>(
    gfxSettings.graphicsQuality
  );
  const [selectedFPS, setSelectedFPS] = useState<GFXSettings['fps']>(gfxSettings.fps);
  const [selectedStyle, setSelectedStyle] = useState<GFXSettings['style']>(gfxSettings.style);
  const [antiAliasing, setAntiAliasing] = useState(Boolean(gfxSettings.antiAliasing));
  const [shadowQuality, setShadowQuality] = useState<GFXSettings['shadowQuality']>(
    gfxSettings.shadowQuality
  );
  const [showApplyGuide, setShowApplyGuide] = useState(false);

  const currentGFXSettings: GFXSettings = {
    graphicsQuality: selectedGraphics,
    fps: selectedFPS,
    style: selectedStyle,
    antiAliasing,
    shadowQuality,
  };

  const handleApplySettings = () => {
    const newSettings: GFXSettings = {
      graphicsQuality: selectedGraphics,
      fps: selectedFPS,
      style: selectedStyle,
      antiAliasing,
      shadowQuality,
    };

    setGFXSettings(newSettings);

    Alert.alert(
      'Settings Applied',
      'GFX settings have been saved. Please restart BGMI to apply changes.\n\n⚠️ Note: Some features may require root access.',
      [{ text: 'OK' }]
    );
  };

  const graphicsOptions = [
    { value: 'Smooth', icon: 'speedometer', description: 'Best for low-end devices' },
    { value: 'Balanced', icon: 'scale-balance', description: 'Good performance & visuals' },
    { value: 'HD', icon: 'high-definition', description: 'Enhanced graphics' },
    { value: 'HDR', icon: 'brightness-7', description: 'Ultra realistic' },
    { value: 'Ultra HD', icon: 'quality-high', description: 'Maximum quality' },
  ];

  const fpsOptions = [
    { value: '30', label: '30 FPS', description: 'Power saving' },
    { value: '40', label: '40 FPS', description: 'Balanced' },
    { value: '60', label: '60 FPS', description: 'Smooth' },
    { value: '90', label: '90 FPS', description: 'High refresh' },
    { value: '120', label: '120 FPS', description: 'Ultra smooth' },
  ];

  const styleOptions = ['Colorful', 'Realistic', 'Soft', 'Movie'];

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Header Info */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>
            <Icon name="image-filter-hdr" size={24} /> GFX Tool
          </Title>
          <Paragraph style={styles.subtitle}>
            Unlock ultra graphics and high FPS for better gaming experience
          </Paragraph>
          <Surface style={styles.warningBox} elevation={1}>
            <Icon name="alert" size={20} color="#ff9800" />
            <Text style={styles.warningText}>
              Some features may require root access. Use at your own risk.
            </Text>
          </Surface>
        </Card.Content>
      </Card>

      {/* Graphics Quality */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Graphics Quality</Title>
          <RadioButton.Group
            onValueChange={(value) => setSelectedGraphics(value as GFXSettings['graphicsQuality'])}
            value={selectedGraphics}
          >
            {graphicsOptions.map((option) => (
              <Surface key={option.value} style={styles.optionCard} elevation={1}>
                <View style={styles.optionContent}>
                  <View style={styles.optionLeft}>
                    <Icon name={option.icon} size={24} color="#ff6b35" />
                    <View style={styles.optionText}>
                      <Text style={styles.optionTitle}>{option.value}</Text>
                      <Text style={styles.optionDescription}>{option.description}</Text>
                    </View>
                  </View>
                  <RadioButton value={option.value} />
                </View>
              </Surface>
            ))}
          </RadioButton.Group>
        </Card.Content>
      </Card>

      {/* FPS Settings */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.sectionTitle}>FPS Limit</Title>
          <RadioButton.Group
            onValueChange={(value) => setSelectedFPS(value as GFXSettings['fps'])}
            value={selectedFPS}
          >
            {fpsOptions.map((option) => (
              <Surface key={option.value} style={styles.optionCard} elevation={1}>
                <View style={styles.optionContent}>
                  <View style={styles.optionLeft}>
                    <Icon name="speedometer" size={24} color="#4caf50" />
                    <View style={styles.optionText}>
                      <Text style={styles.optionTitle}>{option.label}</Text>
                      <Text style={styles.optionDescription}>{option.description}</Text>
                    </View>
                  </View>
                  <RadioButton value={option.value} />
                </View>
              </Surface>
            ))}
          </RadioButton.Group>
        </Card.Content>
      </Card>

      {/* Graphics Style */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Graphics Style</Title>
          <RadioButton.Group
            onValueChange={(value) => setSelectedStyle(value as GFXSettings['style'])}
            value={selectedStyle}
          >
            {styleOptions.map((style) => (
              <Surface key={style} style={styles.optionCard} elevation={1}>
                <View style={styles.optionContent}>
                  <View style={styles.optionLeft}>
                    <Icon name="palette" size={24} color="#2196f3" />
                    <Text style={styles.optionTitle}>{style}</Text>
                  </View>
                  <RadioButton value={style} />
                </View>
              </Surface>
            ))}
          </RadioButton.Group>
        </Card.Content>
      </Card>

      {/* Advanced Settings */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.sectionTitle}>Advanced Settings</Title>

          <Surface style={styles.switchCard} elevation={1}>
            <View style={styles.switchContent}>
              <View>
                <Text style={styles.switchTitle}>Anti-Aliasing</Text>
                <Text style={styles.switchDescription}>Smooth edges</Text>
              </View>
              <Switch
                value={Boolean(antiAliasing)}
                onValueChange={(val) => setAntiAliasing(Boolean(val))}
                color="#ff6b35"
              />
            </View>
          </Surface>

          <Text style={styles.label}>Shadow Quality</Text>
          <SegmentedButtons
            value={shadowQuality}
            onValueChange={(value) => setShadowQuality(value as GFXSettings['shadowQuality'])}
            buttons={[
              { value: 'Off', label: 'Off' },
              { value: 'Low', label: 'Low' },
              { value: 'Medium', label: 'Medium' },
              { value: 'High', label: 'High' },
            ]}
          />
        </Card.Content>
      </Card>

      {/* Device Info */}
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.sectionTitle}>
            <Icon name="information" size={20} /> Recommendations
          </Title>
          <View style={styles.tipItem}>
            <Icon name="check-circle" size={16} color="#4caf50" />
            <Text style={styles.tipText}>
              For smooth gameplay, use Smooth + 60 FPS on mid-range devices
            </Text>
          </View>
          <View style={styles.tipItem}>
            <Icon name="check-circle" size={16} color="#4caf50" />
            <Text style={styles.tipText}>
              HDR + 90 FPS requires flagship devices with good cooling
            </Text>
          </View>
          <View style={styles.tipItem}>
            <Icon name="check-circle" size={16} color="#4caf50" />
            <Text style={styles.tipText}>
              Lower graphics if you experience lag or frame drops
            </Text>
          </View>
        </Card.Content>
      </Card>

      {/* Apply Button */}
      <Button
        mode="contained"
        onPress={handleApplySettings}
        style={styles.applyButton}
        buttonColor="#ff6b35"
        icon="check-circle"
        contentStyle={styles.applyButtonContent}
      >
        Save GFX Settings
      </Button>

      {/* How to Apply in Game Button */}
      <Button
        mode="outlined"
        onPress={() => setShowApplyGuide(true)}
        style={styles.guideButton}
        icon="gamepad-variant"
        contentStyle={styles.applyButtonContent}
      >
        How to Apply in BGMI
      </Button>

      {/* Apply Settings Modal */}
      <Modal
        visible={showApplyGuide}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowApplyGuide(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: theme.colors.background }]}>
          <View style={styles.modalHeader}>
            <Title style={styles.modalTitle}>Apply GFX Settings</Title>
            <IconButton
              icon="close"
              size={24}
              onPress={() => setShowApplyGuide(false)}
            />
          </View>
          <ApplySettingsGuide
            gfxSettings={currentGFXSettings}
            onClose={() => setShowApplyGuide(false)}
          />
        </View>
      </Modal>

      <View style={styles.bottomSpace} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  card: {
    marginBottom: 15,
    borderRadius: 12,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 15,
  },
  warningBox: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    backgroundColor: '#fff3e0',
  },
  warningText: {
    marginLeft: 10,
    flex: 1,
    fontSize: 12,
    color: '#e65100',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  optionCard: {
    marginBottom: 10,
    borderRadius: 8,
    padding: 10,
  },
  optionContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  optionLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  optionText: {
    marginLeft: 12,
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  optionDescription: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  switchCard: {
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
  },
  switchContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  switchTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  switchDescription: {
    fontSize: 12,
    opacity: 0.7,
    marginTop: 2,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 10,
    marginTop: 5,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  tipText: {
    fontSize: 13,
    marginLeft: 8,
    flex: 1,
  },
  applyButton: {
    marginVertical: 10,
    marginHorizontal: 15,
  },
  applyButtonContent: {
    paddingVertical: 8,
  },
  guideButton: {
    marginHorizontal: 15,
    marginBottom: 10,
  },
  modalContainer: {
    flex: 1,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 15,
    paddingTop: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  bottomSpace: {
    height: 30,
  },
});

export default GFXToolScreen;
