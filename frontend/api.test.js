import { expect, mock, test } from 'bun:test';

const platform = { OS: 'android' };
mock.module('react-native', () => ({ Platform: platform }));
mock.module('./src/lib/storage', () => ({ getSyncItem: () => null, setSyncItem() {} }));
const { getApiBaseUrl, getWebSocketUrl, resolveBackendUrl } = await import('./src/lib/api');

test('producción usa el dominio público en dispositivos y el origen en web', () => {
  globalThis.__DEV__ = false;
  process.env.EXPO_PUBLIC_API_URL = 'http://localhost:8000';
  for (const os of ['android', 'ios']) {
    platform.OS = os;
    expect(getApiBaseUrl()).toBe('https://egelsoft.astriom.org');
    expect(resolveBackendUrl('/biblioteca-files/a.pdf')).toBe(
      'https://egelsoft.astriom.org/biblioteca-files/a.pdf'
    );
    expect(getWebSocketUrl('a+b')).toBe('wss://egelsoft.astriom.org/api/ws?token=a%2Bb');
  }
  platform.OS = 'web';
  globalThis.window = { location: { origin: 'https://web.example' } };
  expect(getApiBaseUrl()).toBe('');
  expect(getWebSocketUrl('abc')).toBe('wss://web.example/api/ws?token=abc');
  globalThis.window.location.origin = 'https://tauri.localhost';
  expect(getApiBaseUrl()).toBe('https://egelsoft.astriom.org');
  expect(getWebSocketUrl('abc')).toBe('wss://egelsoft.astriom.org/api/ws?token=abc');
});

test('desarrollo acepta un servidor local', () => {
  globalThis.__DEV__ = true;
  platform.OS = 'android';
  process.env.EXPO_PUBLIC_API_URL = 'http://localhost:8000/';
  expect(getApiBaseUrl()).toBe('http://localhost:8000');
  expect(getWebSocketUrl('abc')).toBe('ws://localhost:8000/api/ws?token=abc');
});
