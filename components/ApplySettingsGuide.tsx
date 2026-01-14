import React, { useState } from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Share,
} from 'react-native';
import {
  Text,
  Card,
  Title,
  Button,
  Surface,
  Divider,
  useTheme,
} from 'react-native-paper';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import * as Clipboard from 'expo-clipboard';
import { SensitivitySettings, GFXSettings } from '../types';
import {
  generateBGMISensitivityCode,
  copySensitivityToClipboard,
  copyGFXSettingsToClipboard,
  getSensitivityInstructions,
  getGFXInstructions,
  generateShareableSettings,
} from '../services/settingsApplicationService';

interface ApplySettingsGuideProps {
  sensitivitySettings?: SensitivitySettings | null;
  gfxSettings?: GFXSettings | null;
  onClose?: () => void;
}

const ApplySettingsGuide: React.FC<ApplySettingsGuideProps> = ({
  sensitivitySettings,
  gfxSettings,
  onClose,
}) => {
  const theme = useTheme();
  const [activeTab, setActiveTab] = useState<'sensitivity' | 'gfx'>('sensitivity');
  const [copiedItem, setCopiedItem] = useState<string | null>(null);

  const sensitivityCode = sensitivitySettings
    ? generateBGMISensitivityCode(sensitivitySettings)
    : null;

  const handleCopyCode = async () => {
    if (sensitivityCode) {
      await Clipboard.setStringAsync(sensitivityCode);
      setCopiedItem('code');
      setTimeout(() => setCopiedItem(null), 2000);
      Alert.alert('Copied!', 'Sensitivity code copied to clipboard');
    }
  };

  const handleCopyAllSettings = async () => {
    if (activeTab === 'sensitivity' && sensitivitySettings) {
      await copySensitivityToClipboard(sensitivitySettings);
      setCopiedItem('all');
      setTimeout(() => setCopiedItem(null), 2000);
      Alert.alert('Copied!', 'All sensitivity settings copied to clipboard');
    } else if (activeTab === 'gfx' && gfxSettings) {
      await copyGFXSettingsToClipboard(gfxSettings);
      setCopiedItem('all');
      setTimeout(() => setCopiedItem(null), 2000);
      Alert.alert('Copied!', 'GFX settings copied to clipboard');
    }
  };

  const handleShare = async () => {
    if (sensitivitySettings) {
      const shareText = generateShareableSettings(sensitivitySettings);
      try {
        await Share.share({
          message: shareText,
          title: 'My BGMI Sensitivity Settings',
        });
      } catch (error) {
        console.error('Share error:', error);
      }
    }
  };

  const handleCopyValue = async (label: string, value: number) => {
    await Clipboard.setStringAsync(value.toString());
    setCopiedItem(label);
    setTimeout(() => setCopiedItem(null), 1500);
  };

  const renderSensitivityValue = (label: string, value: number, icon: string) => (
    <TouchableOpacity
      key={label}
      style={styles.valueRow}
      onPress={() => handleCopyValue(label, value)}
      activeOpacity={0.7}
    >
      <View style={styles.valueLeft}>
        <Icon name={icon} size={20} color="#ff6b35" />
        <Text style={styles.valueLabel}>{label}</Text>
      </View>
      <View style={styles.valueRight}>
        <Text style={styles.valueText}>{value}%</Text>
        <Icon
          name={copiedItem === label ? 'check' : 'content-copy'}
          size={16}
          color={copiedItem === label ? '#4caf50' : '#888'}
        />
      </View>
    </TouchableOpacity>
  );

  const sensitivityInstructions = getSensitivityInstructions();
  const gfxInstructions = getGFXInstructions();

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <Card style={styles.headerCard}>
        <Card.Content>
          <View style={styles.headerContent}>
            <Icon name="gamepad-variant" size={40} color="#ff6b35" />
            <View style={styles.headerText}>
              <Title style={styles.headerTitle}>Apply Settings to BGMI</Title>
              <Text style={styles.headerSubtitle}>
                Follow the steps below to apply your settings
              </Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Tab Selector */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'sensitivity' && styles.activeTab]}
          onPress={() => setActiveTab('sensitivity')}
        >
          <Icon
            name="tune"
            size={20}
            color={activeTab === 'sensitivity' ? '#fff' : '#888'}
          />
          <Text
            style={[styles.tabText, activeTab === 'sensitivity' && styles.activeTabText]}
          >
            Sensitivity
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'gfx' && styles.activeTab]}
          onPress={() => setActiveTab('gfx')}
        >
          <Icon
            name="image-filter-hdr"
            size={20}
            color={activeTab === 'gfx' ? '#fff' : '#888'}
          />
          <Text style={[styles.tabText, activeTab === 'gfx' && styles.activeTabText]}>
            GFX
          </Text>
        </TouchableOpacity>
      </View>

      {/* Sensitivity Tab Content */}
      {activeTab === 'sensitivity' && sensitivitySettings && (
        <>
          {/* Sensitivity Code */}
          <Card style={styles.codeCard}>
            <Card.Content>
              <View style={styles.codeHeader}>
                <Icon name="qrcode" size={24} color="#ff6b35" />
                <Text style={styles.codeTitle}>Sensitivity Code</Text>
              </View>
              <Surface style={styles.codeBox} elevation={2}>
                <Text style={styles.codeText}>{sensitivityCode}</Text>
              </Surface>
              <View style={styles.codeActions}>
                <Button
                  mode="contained"
                  icon="content-copy"
                  onPress={handleCopyCode}
                  style={styles.codeButton}
                  buttonColor="#ff6b35"
                  compact
                >
                  Copy Code
                </Button>
                <Button
                  mode="outlined"
                  icon="share-variant"
                  onPress={handleShare}
                  style={styles.codeButton}
                  compact
                >
                  Share
                </Button>
              </View>
            </Card.Content>
          </Card>

          {/* Quick Copy Values */}
          <Card style={styles.valuesCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>
                <Icon name="camera" size={20} color="#ff6b35" /> Camera Sensitivity
              </Title>
              <Text style={styles.tapHint}>Tap any value to copy</Text>
              {renderSensitivityValue('Free Look', sensitivitySettings.camera.freeLook, 'eye')}
              {renderSensitivityValue('No Scope', sensitivitySettings.camera.noScope, 'crosshairs')}
              {renderSensitivityValue('Red Dot', sensitivitySettings.camera.redDot, 'circle-outline')}
              {renderSensitivityValue('2x Scope', sensitivitySettings.camera.twoX, 'numeric-2-circle')}
              {renderSensitivityValue('3x Scope', sensitivitySettings.camera.threeX, 'numeric-3-circle')}
              {renderSensitivityValue('4x Scope', sensitivitySettings.camera.fourX, 'numeric-4-circle')}
              {renderSensitivityValue('6x Scope', sensitivitySettings.camera.sixX, 'numeric-6-circle')}
              {renderSensitivityValue('8x Scope', sensitivitySettings.camera.eightX, 'numeric-8-circle')}

              <Divider style={styles.divider} />

              <Title style={styles.sectionTitle}>
                <Icon name="crosshairs-gps" size={20} color="#2196f3" /> ADS Sensitivity
              </Title>
              {renderSensitivityValue('ADS No Scope', sensitivitySettings.adsCamera.noScope, 'crosshairs')}
              {renderSensitivityValue('ADS Red Dot', sensitivitySettings.adsCamera.redDot, 'circle-outline')}
              {renderSensitivityValue('ADS 2x', sensitivitySettings.adsCamera.twoX, 'numeric-2-circle')}
              {renderSensitivityValue('ADS 3x', sensitivitySettings.adsCamera.threeX, 'numeric-3-circle')}
              {renderSensitivityValue('ADS 4x', sensitivitySettings.adsCamera.fourX, 'numeric-4-circle')}
              {renderSensitivityValue('ADS 6x', sensitivitySettings.adsCamera.sixX, 'numeric-6-circle')}
              {renderSensitivityValue('ADS 8x', sensitivitySettings.adsCamera.eightX, 'numeric-8-circle')}

              {sensitivitySettings.gyroscope.enabled && (
                <>
                  <Divider style={styles.divider} />
                  <Title style={styles.sectionTitle}>
                    <Icon name="rotate-3d-variant" size={20} color="#4caf50" /> Gyroscope
                  </Title>
                  {renderSensitivityValue('Gyro No Scope', sensitivitySettings.gyroscope.noScope, 'crosshairs')}
                  {renderSensitivityValue('Gyro Red Dot', sensitivitySettings.gyroscope.redDot, 'circle-outline')}
                  {renderSensitivityValue('Gyro 2x', sensitivitySettings.gyroscope.twoX, 'numeric-2-circle')}
                  {renderSensitivityValue('Gyro 3x', sensitivitySettings.gyroscope.threeX, 'numeric-3-circle')}
                  {renderSensitivityValue('Gyro 4x', sensitivitySettings.gyroscope.fourX, 'numeric-4-circle')}
                  {renderSensitivityValue('Gyro 6x', sensitivitySettings.gyroscope.sixX, 'numeric-6-circle')}
                  {renderSensitivityValue('Gyro 8x', sensitivitySettings.gyroscope.eightX, 'numeric-8-circle')}
                </>
              )}
            </Card.Content>
          </Card>

          {/* Instructions */}
          <Card style={styles.instructionsCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>
                <Icon name="clipboard-list" size={20} color="#ff9800" /> How to Apply
              </Title>
              {sensitivityInstructions.map((instruction, index) => (
                <View key={index} style={styles.instructionRow}>
                  <View style={styles.instructionNumber}>
                    <Text style={styles.instructionNumberText}>{index + 1}</Text>
                  </View>
                  <Text style={styles.instructionText}>
                    {instruction.replace(/^\d+\.\s*/, '')}
                  </Text>
                </View>
              ))}
            </Card.Content>
          </Card>
        </>
      )}

      {/* GFX Tab Content */}
      {activeTab === 'gfx' && gfxSettings && (
        <>
          <Card style={styles.valuesCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>
                <Icon name="image-filter-hdr" size={20} color="#ff6b35" /> GFX Settings
              </Title>

              <View style={styles.gfxRow}>
                <Icon name="quality-high" size={24} color="#4caf50" />
                <View style={styles.gfxInfo}>
                  <Text style={styles.gfxLabel}>Graphics Quality</Text>
                  <Text style={styles.gfxValue}>{gfxSettings.graphicsQuality}</Text>
                </View>
              </View>

              <View style={styles.gfxRow}>
                <Icon name="speedometer" size={24} color="#2196f3" />
                <View style={styles.gfxInfo}>
                  <Text style={styles.gfxLabel}>FPS Limit</Text>
                  <Text style={styles.gfxValue}>{gfxSettings.fps} FPS</Text>
                </View>
              </View>

              <View style={styles.gfxRow}>
                <Icon name="palette" size={24} color="#9c27b0" />
                <View style={styles.gfxInfo}>
                  <Text style={styles.gfxLabel}>Graphics Style</Text>
                  <Text style={styles.gfxValue}>{gfxSettings.style}</Text>
                </View>
              </View>

              <View style={styles.gfxRow}>
                <Icon name="blur" size={24} color="#ff9800" />
                <View style={styles.gfxInfo}>
                  <Text style={styles.gfxLabel}>Anti-Aliasing</Text>
                  <Text style={styles.gfxValue}>
                    {gfxSettings.antiAliasing ? 'Enabled' : 'Disabled'}
                  </Text>
                </View>
              </View>

              <View style={styles.gfxRow}>
                <Icon name="circle-half-full" size={24} color="#607d8b" />
                <View style={styles.gfxInfo}>
                  <Text style={styles.gfxLabel}>Shadow Quality</Text>
                  <Text style={styles.gfxValue}>{gfxSettings.shadowQuality}</Text>
                </View>
              </View>

              <Button
                mode="contained"
                icon="content-copy"
                onPress={handleCopyAllSettings}
                style={styles.copyAllButton}
                buttonColor="#ff6b35"
              >
                Copy All GFX Settings
              </Button>
            </Card.Content>
          </Card>

          {/* GFX Instructions */}
          <Card style={styles.instructionsCard}>
            <Card.Content>
              <Title style={styles.sectionTitle}>
                <Icon name="clipboard-list" size={20} color="#ff9800" /> How to Apply GFX
              </Title>
              {gfxInstructions.map((instruction, index) => (
                <View key={index} style={styles.instructionRow}>
                  <View
                    style={[
                      styles.instructionNumber,
                      instruction.startsWith('⚠️') && styles.warningNumber,
                    ]}
                  >
                    <Text style={styles.instructionNumberText}>
                      {instruction.startsWith('⚠️') ? '!' : index + 1}
                    </Text>
                  </View>
                  <Text style={styles.instructionText}>
                    {instruction.replace(/^\d+\.\s*/, '')}
                  </Text>
                </View>
              ))}
            </Card.Content>
          </Card>

          {/* Warning Card */}
          <Card style={styles.warningCard}>
            <Card.Content>
              <View style={styles.warningContent}>
                <Icon name="alert-circle" size={24} color="#ff9800" />
                <Text style={styles.warningText}>
                  GFX settings cannot be applied automatically from this app. You need to
                  manually change them in BGMI settings. Higher graphics settings may cause
                  performance issues on some devices.
                </Text>
              </View>
            </Card.Content>
          </Card>
        </>
      )}

      {/* Copy All Button */}
      {activeTab === 'sensitivity' && sensitivitySettings && (
        <Button
          mode="contained"
          icon="content-copy"
          onPress={handleCopyAllSettings}
          style={styles.copyAllButtonBottom}
          buttonColor="#4caf50"
        >
          Copy All Sensitivity Settings
        </Button>
      )}

      <View style={styles.bottomSpace} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  headerCard: {
    marginBottom: 15,
    borderRadius: 12,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerText: {
    marginLeft: 15,
    flex: 1,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    fontSize: 12,
    opacity: 0.7,
  },
  tabContainer: {
    flexDirection: 'row',
    marginBottom: 15,
    backgroundColor: '#2a2a2a',
    borderRadius: 10,
    padding: 4,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
  },
  activeTab: {
    backgroundColor: '#ff6b35',
  },
  tabText: {
    marginLeft: 8,
    fontSize: 14,
    color: '#888',
  },
  activeTabText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  codeCard: {
    marginBottom: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ff6b35',
  },
  codeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  codeTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 10,
  },
  codeBox: {
    backgroundColor: '#1a1a2e',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  codeText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ff6b35',
    letterSpacing: 1,
    fontFamily: 'monospace',
  },
  codeActions: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 10,
  },
  codeButton: {
    flex: 1,
  },
  valuesCard: {
    marginBottom: 15,
    borderRadius: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tapHint: {
    fontSize: 12,
    opacity: 0.6,
    marginBottom: 10,
    fontStyle: 'italic',
  },
  valueRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 4,
    backgroundColor: 'rgba(255,255,255,0.05)',
  },
  valueLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  valueLabel: {
    marginLeft: 10,
    fontSize: 14,
  },
  valueRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  valueText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff6b35',
    marginRight: 10,
  },
  divider: {
    marginVertical: 15,
  },
  instructionsCard: {
    marginBottom: 15,
    borderRadius: 12,
  },
  instructionRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  instructionNumber: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#ff6b35',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  warningNumber: {
    backgroundColor: '#ff9800',
  },
  instructionNumberText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  instructionText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 22,
  },
  gfxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
  },
  gfxInfo: {
    marginLeft: 15,
    flex: 1,
  },
  gfxLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  gfxValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff6b35',
  },
  warningCard: {
    marginBottom: 15,
    borderRadius: 12,
    backgroundColor: 'rgba(255, 152, 0, 0.1)',
  },
  warningContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  warningText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 13,
    lineHeight: 20,
  },
  copyAllButton: {
    marginTop: 15,
  },
  copyAllButtonBottom: {
    marginTop: 10,
    marginBottom: 20,
  },
  bottomSpace: {
    height: 50,
  },
});

export default ApplySettingsGuide;
