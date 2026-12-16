const targets = [
  { platform: 'android', profile: 'production', ext: 'aab' },
  { platform: 'android', profile: 'preview', ext: 'apk' },
  { platform: 'ios', profile: 'production', ext: 'ipa' },
];
const target = process.env.TARGET;
const include = targets.filter(({ platform, ext }) =>
  target === 'todos' || target === platform || target === ext
);
if (!include.length && target !== 'windows') throw new Error('Destino desconocido');
console.log('targets=' + JSON.stringify({ include }));
