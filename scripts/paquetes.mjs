const targets = [
  { platform: 'android', profile: 'ci-aab', ext: 'aab' },
  { platform: 'android', profile: 'ci-apk', ext: 'apk' },
  { platform: 'ios', profile: 'production', ext: 'ipa' },
];
const target = process.env.TARGET;
const include = targets.filter(({ platform, ext }) =>
  target === 'todos' || target === platform || target === ext
);
if (!include.length && target !== 'windows') throw new Error('Destino desconocido');
console.log('targets=' + JSON.stringify({ include }));
