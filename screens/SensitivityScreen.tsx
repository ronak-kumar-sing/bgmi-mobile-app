import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Alert,
  Platform,
  Modal,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Button,
  TextInput,
  SegmentedButtons,
  Chip,
  useTheme,
  Surface,
  Switch,
  Divider,
  IconButton,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { generateSensitivity } from '../services/geminiService';
import { autoGenerateSensitivity, generateSensitivityCode } from '../services/autoSensitivityService';
import { useStore } from '../store/useStore';
import { SensitivitySettings } from '../types';
import * as Device from 'expo-device';
import ApplySettingsGuide from '../components/ApplySettingsGuide';

const SensitivityScreen = () => {
  const theme = useTheme();
  const { setCurrentSensitivity, isDarkMode } = useStore();
  const darkMode = Boolean(isDarkMode);

  const [deviceType, setDeviceType] = useState('phone');
  const [deviceModel, setDeviceModel] = useState(Device.modelName || '');
  const [controlSetup, setControlSetup] = useState('4-finger');
  const [playstyle, setPlaystyle] = useState('Balanced');
  const [gyroscopeEnabled, setGyroscopeEnabled] = useState(true);
  const [additionalInfo, setAdditionalInfo] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedSettings, setGeneratedSettings] = useState<SensitivitySettings | null>(null);
  const [explanation, setExplanation] = useState('');
  const [tips, setTips] = useState<string[]>([]);
  const [useAI, setUseAI] = useState(true);
  const [sensitivityCode, setSensitivityCode] = useState('');
  const [detectedDevice, setDetectedDevice] = useState<string | null>(null);
  const [showApplyGuide, setShowApplyGuide] = useState(false);

  // Auto-detect device on mount
  React.useEffect(() => {
    const detected = `${Device.brand || ''} ${Device.modelName || ''}`.trim();
    if (detected) {
      setDetectedDevice(detected);
      if (!deviceModel) {
        setDeviceModel(detected);
      }
    }
    // Detect device type
    if (Device.modelName?.toLowerCase().includes('ipad') ||
      Device.deviceType === Device.DeviceType.TABLET) {
      setDeviceType('tablet');
    }
  }, []);

  const handleGenerate = async () => {
    if (!deviceModel.trim()) {
      Alert.alert('Error', 'Please enter your device model');
      return;
    }

    setIsGenerating(true);
    try {
      if (useAI) {
        // Use AI (Gemini) for generation
        const result = await generateSensitivity({
          deviceType,
          deviceModel,
          controlSetup,
          playstyle,
          gyroscopeEnabled: Boolean(gyroscopeEnabled),
          additionalInfo,
        });

        setGeneratedSettings(result.settings);
        setExplanation(result.explanation);
        setTips(result.tips);
        setCurrentSensitivity(result.settings);
        setSensitivityCode(generateSensitivityCode(result.settings));
      } else {
        // Use local auto-generation (offline mode)
        const result = autoGenerateSensitivity(
          deviceModel,
          deviceType,
          controlSetup,
          playstyle,
          Boolean(gyroscopeEnabled)
        );

        setGeneratedSettings(result.settings);
        setExplanation(`Settings optimized for ${result.deviceInfo.name} (${result.deviceInfo.processor} processor, ${result.deviceInfo.screenSize} screen, ${result.deviceInfo.refreshRate}Hz display)`);
        setTips(result.tips);
        setCurrentSensitivity(result.settings);
        setSensitivityCode(generateSensitivityCode(result.settings));
      }

      Alert.alert('Success', 'Sensitivity settings generated successfully!');
    } catch (error) {
      // Fallback to offline mode if AI fails
      if (useAI) {
        try {
          const result = autoGenerateSensitivity(
            deviceModel,
            deviceType,
            controlSetup,
            playstyle,
            Boolean(gyroscopeEnabled)
          );
          setGeneratedSettings(result.settings);
          setExplanation(`[Offline Mode] Settings optimized for ${result.deviceInfo.name}`);
          setTips([...result.tips, '⚠️ Generated offline due to API error']);
          setCurrentSensitivity(result.settings);
          setSensitivityCode(generateSensitivityCode(result.settings));
          Alert.alert('Success', 'Generated using offline mode (AI unavailable)');
        } catch (offlineError) {
          Alert.alert('Error', 'Failed to generate settings. Please try again.');
          console.error(offlineError);
        }
      } else {
        Alert.alert('Error', 'Failed to generate settings. Please try again.');
        console.error(error);
      }
    } finally {
      setIsGenerating(false);
    }
  };

  const renderSensitivityValue = (label: string, value: number) => (
    <View style={styles.sensitivityRow}>
      <Text style={styles.sensitivityLabel}>{label}</Text>
      <Surface style={styles.sensitivityValue} elevation={1}>
        <Text style={styles.sensitivityValueText}>{value}%</Text>
      </Surface>
    </View>
  );

  return (
    <ScrollView style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <Card style={styles.card}>
        <Card.Content>
          <Title style={styles.title}>AI Sensitivity Generator</Title>
          <Text style={styles.subtitle}>
            Get personalized sensitivity settings powered by AI
          </Text>

          {/* Detected Device Info */}
          {detectedDevice && (
            <Surface style={[styles.detectedDevice, { backgroundColor: darkMode ? '#1e3a5f' : '#e3f2fd' }]} elevation={1}>
              <Icon name="cellphone-check" size={20} color="#2196f3" />
              <Text style={styles.detectedDeviceText}>
                Detected: {detectedDevice}
              </Text>
            </Surface>
          )}

          {/* AI Toggle */}
          <View style={styles.aiToggleContainer}>
            <View style={styles.aiToggleLeft}>
              <Icon name={useAI ? 'robot' : 'cog'} size={24} color={useAI ? '#ff6b35' : '#888'} />
              <View>
                <Text style={styles.aiToggleLabel}>{useAI ? 'AI Mode' : 'Offline Mode'}</Text>
                <Text style={styles.aiToggleSubtext}>
                  {useAI ? 'Uses Gemini AI for smart generation' : 'Device-based presets, no internet needed'}
                </Text>
              </View>
            </View>
            <Switch
              value={Boolean(useAI)}
              onValueChange={(value) => setUseAI(Boolean(value))}
              color="#ff6b35"
            />
          </View>

          <Divider style={styles.divider} />

          {/* Device Type */}
          <Text style={styles.label}>Device Type</Text>
          <SegmentedButtons
            value={deviceType}
            onValueChange={setDeviceType}
            buttons={[
              { value: 'phone', label: 'Phone', icon: 'cellphone' },
              { value: 'tablet', label: 'Tablet', icon: 'tablet' },
              { value: 'ipad', label: 'iPad', icon: 'tablet-ipad' },
            ]}
            style={styles.segmented}
          />

          {/* Device Model */}
          <TextInput
            label="Device Model"
            value={deviceModel}
            onChangeText={setDeviceModel}
            placeholder="e.g., iPhone 13 Pro, Samsung S21"
            style={styles.input}
            mode="outlined"
            left={<TextInput.Icon icon="cellphone" />}
          />

          {/* Control Setup */}
          <Text style={styles.label}>Control Setup</Text>
          <View style={styles.chipContainer}>
            {['2-finger', '3-finger', '4-finger', '5-finger'].map((setup) => (
              <Chip
                key={setup}
                selected={Boolean(controlSetup === setup)}
                onPress={() => setControlSetup(setup)}
                style={styles.chip}
              >
                {setup}
              </Chip>
            ))}
          </View>

          {/* Playstyle */}
          <Text style={styles.label}>Playstyle</Text>
          <View style={styles.chipContainer}>
            {['Aggressive', 'Balanced', 'Passive'].map((style) => (
              <Chip
                key={style}
                selected={Boolean(playstyle === style)}
                onPress={() => setPlaystyle(style)}
                style={styles.chip}
              >
                {style}
              </Chip>
            ))}
          </View>

          {/* Gyroscope */}
          <View style={styles.gyroContainer}>
            <Text style={styles.label}>Gyroscope</Text>
            <Button
              mode={gyroscopeEnabled ? 'contained' : 'outlined'}
              onPress={() => setGyroscopeEnabled(!gyroscopeEnabled)}
              icon={gyroscopeEnabled ? 'check' : 'close'}
            >
              {gyroscopeEnabled ? 'Enabled' : 'Disabled'}
            </Button>
          </View>

          {/* Additional Info */}
          <TextInput
            label="Additional Information (Optional)"
            value={additionalInfo}
            onChangeText={setAdditionalInfo}
            placeholder="Any specific requirements or issues..."
            style={styles.input}
            mode="outlined"
            multiline={true}
            numberOfLines={3}
          />

          {/* Generate Button */}
          <Button
            mode="contained"
            onPress={handleGenerate}
            loading={Boolean(isGenerating)}
            disabled={Boolean(isGenerating)}
            style={styles.generateButton}
            buttonColor="#ff6b35"
            icon="magic-staff"
          >
            {isGenerating ? 'Generating...' : 'Generate Settings'}
          </Button>
        </Card.Content>
      </Card>

      {/* Generated Settings */}
      {generatedSettings && (
        <>
          {/* Sensitivity Code */}
          {sensitivityCode && (
            <Card style={[styles.card, styles.codeCard]}>
              <Card.Content>
                <View style={styles.codeHeader}>
                  <Icon name="qrcode" size={24} color="#ff6b35" />
                  <Title style={styles.codeTitle}>Sensitivity Code</Title>
                </View>
                <Surface style={styles.codeBox} elevation={2}>
                  <Text style={styles.codeText}>{sensitivityCode}</Text>
                </Surface>
                <Text style={styles.codeHint}>
                  Save this code to share your settings with friends
                </Text>
              </Card.Content>
            </Card>
          )}

          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.resultTitle}>
                <Icon name="check-circle" size={24} color="#4caf50" /> Generated Settings
              </Title>

              <Text style={styles.sectionTitle}>Camera Sensitivity</Text>
              {renderSensitivityValue('Free Look', generatedSettings.camera.freeLook)}
              {renderSensitivityValue('No Scope', generatedSettings.camera.noScope)}
              {renderSensitivityValue('Red Dot', generatedSettings.camera.redDot)}
              {renderSensitivityValue('2x Scope', generatedSettings.camera.twoX)}
              {renderSensitivityValue('3x Scope', generatedSettings.camera.threeX)}
              {renderSensitivityValue('4x Scope', generatedSettings.camera.fourX)}
              {renderSensitivityValue('6x Scope', generatedSettings.camera.sixX)}
              {renderSensitivityValue('8x Scope', generatedSettings.camera.eightX)}

              <Text style={styles.sectionTitle}>ADS Sensitivity</Text>
              {renderSensitivityValue('No Scope', generatedSettings.adsCamera.noScope)}
              {renderSensitivityValue('Red Dot', generatedSettings.adsCamera.redDot)}
              {renderSensitivityValue('2x Scope', generatedSettings.adsCamera.twoX)}
              {renderSensitivityValue('3x Scope', generatedSettings.adsCamera.threeX)}
              {renderSensitivityValue('4x Scope', generatedSettings.adsCamera.fourX)}
              {renderSensitivityValue('6x Scope', generatedSettings.adsCamera.sixX)}
              {renderSensitivityValue('8x Scope', generatedSettings.adsCamera.eightX)}

              {generatedSettings.gyroscope.enabled && (
                <>
                  <Text style={styles.sectionTitle}>Gyroscope Sensitivity</Text>
                  {renderSensitivityValue('No Scope', generatedSettings.gyroscope.noScope)}
                  {renderSensitivityValue('Red Dot', generatedSettings.gyroscope.redDot)}
                  {renderSensitivityValue('2x Scope', generatedSettings.gyroscope.twoX)}
                  {renderSensitivityValue('3x Scope', generatedSettings.gyroscope.threeX)}
                  {renderSensitivityValue('4x Scope', generatedSettings.gyroscope.fourX)}
                  {renderSensitivityValue('6x Scope', generatedSettings.gyroscope.sixX)}
                  {renderSensitivityValue('8x Scope', generatedSettings.gyroscope.eightX)}
                </>
              )}
            </Card.Content>
          </Card>

          {/* Explanation */}
          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.resultTitle}>
                <Icon name="information" size={24} color="#2196f3" /> Explanation
              </Title>
              <Text style={styles.explanationText}>{explanation}</Text>
            </Card.Content>
          </Card>

          {/* Tips */}
          <Card style={styles.card}>
            <Card.Content>
              <Title style={styles.resultTitle}>
                <Icon name="lightbulb" size={24} color="#ff9800" /> Tips
              </Title>
              {tips.map((tip, index) => (
                <View key={index} style={styles.tipItem}>
                  <Icon name="check" size={20} color="#4caf50" />
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </Card.Content>
          </Card>

          {/* Apply to BGMI Button */}
          <Button
            mode="contained"
            onPress={() => setShowApplyGuide(true)}
            style={styles.applyButton}
            buttonColor="#4caf50"
            icon="gamepad-variant"
            contentStyle={styles.applyButtonContent}
          >
            Apply to BGMI - Step by Step Guide
          </Button>
        </>
      )}

      {/* Apply Settings Modal */}
      <Modal
        visible={showApplyGuide}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowApplyGuide(false)}
      >
        <View style={[styles.modalContainer, { backgroundColor: theme.colors.background }]}>
          <View style={styles.modalHeader}>
            <Title style={styles.modalTitle}>Apply Settings</Title>
            <IconButton
              icon="close"
              size={24}
              onPress={() => setShowApplyGuide(false)}
            />
          </View>
          <ApplySettingsGuide
            sensitivitySettings={generatedSettings}
            onClose={() => setShowApplyGuide(false)}
          />
        </View>
      </Modal>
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
    marginBottom: 20,
  },
  detectedDevice: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 8,
    marginBottom: 15,
  },
  detectedDeviceText: {
    marginLeft: 10,
    fontSize: 14,
    color: '#2196f3',
  },
  aiToggleContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  aiToggleLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  aiToggleLabel: {
    fontSize: 16,
    fontWeight: '600',
  },
  aiToggleSubtext: {
    fontSize: 12,
    opacity: 0.7,
  },
  divider: {
    marginVertical: 10,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: 15,
    marginBottom: 10,
  },
  segmented: {
    marginBottom: 15,
  },
  input: {
    marginBottom: 15,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
  },
  chip: {
    marginRight: 8,
    marginBottom: 8,
  },
  gyroContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
    marginBottom: 15,
  },
  generateButton: {
    marginTop: 20,
    paddingVertical: 6,
  },
  codeCard: {
    borderColor: '#ff6b35',
    borderWidth: 1,
  },
  codeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  codeTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  codeBox: {
    backgroundColor: '#1a1a2e',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  codeText: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ff6b35',
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
    letterSpacing: 2,
  },
  codeHint: {
    fontSize: 12,
    opacity: 0.7,
    textAlign: 'center',
    marginTop: 10,
  },
  resultTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
    flexDirection: 'row',
    alignItems: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 20,
    marginBottom: 10,
    color: '#ff6b35',
  },
  sensitivityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sensitivityLabel: {
    fontSize: 14,
    flex: 1,
  },
  sensitivityValue: {
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 70,
    alignItems: 'center',
  },
  sensitivityValueText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff6b35',
  },
  explanationText: {
    fontSize: 14,
    lineHeight: 22,
  },
  tipItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  tipText: {
    fontSize: 14,
    marginLeft: 10,
    flex: 1,
    lineHeight: 20,
  },
  applyButton: {
    marginTop: 10,
    marginBottom: 30,
    paddingVertical: 6,
  },
  applyButtonContent: {
    paddingVertical: 8,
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
});

export default SensitivityScreen;
