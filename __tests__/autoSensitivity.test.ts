import { autoGenerateSensitivity } from '../services/autoSensitivityService';

const detect = (model: string) =>
  autoGenerateSensitivity(model, 'phone', '4-finger', 'Balanced', true).deviceInfo;

describe('device detection', () => {
  it.each([
    ['iPhone 13 Pro', 'iPhone 13 Pro'],
    ['Apple iPhone 15 Pro Max', 'iPhone 15 Pro Max'],
    ['iPhone 15 Plus', 'iPhone 15'],
    ['samsung Galaxy S23', 'Samsung S23'],
    ['Samsung Galaxy S24 Ultra', 'Samsung S24 Ultra'],
    ['S24', 'Samsung S24'],
  ])('matches "%s" to the %s profile', (input, expected) => {
    expect(detect(input).name).toBe(expected);
  });

  it('does not match a fragment of a known model name', () => {
    expect(detect('a')).toMatchObject({ name: 'a', screenSize: 'medium', processor: 'mid' });
  });

  it('treats an unknown "Ultra" tablet as a tablet, not a phone', () => {
    expect(detect('Galaxy Tab S9 Ultra').screenSize).toBe('tablet');
  });
});

describe('generated values', () => {
  it('keeps every value between 1 and 300 and honours the gyroscope switch', () => {
    const { settings } = autoGenerateSensitivity(
      'iPad Pro 11', 'ipad', '5-finger', 'Aggressive', false
    );
    const { enabled, ...gyro } = settings.gyroscope;
    expect(enabled).toBe(false);
    for (const value of Object.values({ ...settings.camera, ...gyro })) {
      expect(value).toBeGreaterThanOrEqual(1);
      expect(value).toBeLessThanOrEqual(300);
    }
  });
});
