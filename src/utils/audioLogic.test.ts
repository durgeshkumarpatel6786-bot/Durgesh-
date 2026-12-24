import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildPath,
  clampFrequency,
  clampVolume,
  computeDustSweepFrequency,
  computeMicLevelPercent,
  computeWaterSweepFrequency,
  formatDb,
  formatDuration,
  freqToMusicalNote,
  freqToSlider,
  getBoostMultiplier,
  hasValidationErrors,
  parseRoute,
  sliderToFreq,
  validateContactForm,
} from './audioLogic';

test('clampFrequency restricts values safely within audible bounds', () => {
  assert.equal(clampFrequency(5), 20);
  assert.equal(clampFrequency(30000), 20000);
  assert.equal(clampFrequency(165.44), 165.4);
  assert.equal(clampFrequency(Number.NaN), 165);
});

test('clampVolume stays between 0 and 1', () => {
  assert.equal(clampVolume(-0.2), 0);
  assert.equal(clampVolume(1.5), 1);
  assert.equal(clampVolume(0.75), 0.75);
});

test('getBoostMultiplier scales loudness across normal, loud, and max modes', () => {
  assert.equal(getBoostMultiplier('normal'), 1);
  assert.ok(getBoostMultiplier('loud') > 1.5);
  assert.ok(getBoostMultiplier('max') > getBoostMultiplier('loud'));
});

test('logarithmic slider conversion round-trips accurately', () => {
  const sliderMid = freqToSlider(440);
  const recovered = sliderToFreq(sliderMid);
  assert.ok(Math.abs(recovered - 440) < 5, `Expected ~440, got ${recovered}`);
  assert.equal(sliderToFreq(0), 20);
  assert.equal(sliderToFreq(1000), 20000);
});

test('freqToMusicalNote identifies standard concert pitches', () => {
  assert.equal(freqToMusicalNote(440), 'A4');
  assert.equal(freqToMusicalNote(261.63), 'C4');
  assert.equal(freqToMusicalNote(165), 'E3');
  assert.equal(freqToMusicalNote(0), '—');
});

test('water eject sweep frequencies stay inside expected mode bands', () => {
  const standardHz = computeWaterSweepFrequency('standard', 1.5);
  assert.ok(standardHz >= 160 && standardHz <= 170);

  const deepHz = computeWaterSweepFrequency('deep', 1.5);
  assert.ok(deepHz >= 130 && deepHz <= 240);

  const p0 = computeWaterSweepFrequency('pulse', 0.05);
  const p1 = computeWaterSweepFrequency('pulse', 0.3);
  assert.equal(p0, 165);
  assert.equal(p1, 210);
});

test('dust sweep cycles across expected frequency ranges', () => {
  assert.ok(computeDustSweepFrequency(0.5) >= 110 && computeDustSweepFrequency(0.5) <= 300);
  assert.ok(computeDustSweepFrequency(2.0) >= 300 && computeDustSweepFrequency(2.0) <= 480);
  assert.equal(computeDustSweepFrequency(2.8), 185);
  assert.equal(computeDustSweepFrequency(3.6), 135);
});

test('duration and decibel formatting', () => {
  assert.equal(formatDuration(0), '00:00');
  assert.equal(formatDuration(65), '01:05');
  assert.equal(formatDuration(-5), '00:00');
  assert.equal(formatDb(0), '-60 dB');
  assert.equal(formatDb(1), '0 dB');
  assert.equal(computeMicLevelPercent(0), 0);
  assert.equal(computeMicLevelPercent(1), 100);
});

test('route parsing and building handle all tool and legal pages', () => {
  assert.deepEqual(parseRoute('/'), { page: 'home' });
  assert.deepEqual(parseRoute('/tools/water-eject'), { page: 'tool', slug: 'water-eject' });
  assert.deepEqual(parseRoute('/tools/unknown-tool'), { page: 'tools' });
  assert.deepEqual(parseRoute('/guides/how-165hz-works'), { page: 'guide', slug: 'how-165hz-works' });
  assert.deepEqual(parseRoute('/privacy-policy/'), { page: 'privacy-policy' });
  assert.equal(buildPath({ page: 'tool', slug: 'stereo-test' }), '/tools/stereo-test');
  assert.equal(buildPath({ page: 'contact' }), '/contact');
});

test('contact form validation flags missing fields and accepts valid input', () => {
  const invalid = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    topic: '',
    message: 'Short',
  });
  assert.equal(hasValidationErrors(invalid), true);
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.topic);
  assert.ok(invalid.message);

  const valid = validateContactForm({
    name: 'Rohan Sharma',
    email: 'rohan@example.com',
    topic: 'Tool Feedback',
    message: 'The stereo channel check helped diagnose my left laptop speaker.',
  });
  assert.equal(hasValidationErrors(valid), false);
});
