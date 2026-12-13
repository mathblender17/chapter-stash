// node parse.test.js
const assert = require('assert');
const { parseShare } = require('./parse.js');

const cases = [
  [['Solo Leveling Chapter 120 - Asura Scans', '', 'https://asura.gg/solo-leveling-chapter-120/'], 'Solo Leveling', '120'],
  [['Read Omniscient Reader Ch. 201 | Flame Comics', '', 'https://x.com/a'], 'Omniscient Reader', '201'],
  [['Asura Scans | The Greatest Estate Developer Chapter 150.5', '', ''], 'The Greatest Estate Developer', '150.5'],
  [['', 'https://reaperscans.com/series/nano-machine/chapter-212', ''], 'Nano Machine', '212'],
  [['', 'look https://mangadex.org/title/abc/martial-peak-ch-3500', ''], 'Martial Peak', '3500'],
  [['', '', 'https://asuracomic.net/series/solo-leveling-ragnarok-5f3a9b21/chapter/45'], 'Solo Leveling Ragnarok', '45'],
  [['', '', 'https://www.webtoons.com/en/action/omniscient-reader/episode-201/viewer?title_no=2154&episode_no=202'], 'Omniscient Reader', '201'],
  [['Tower of God - Episode 600', '', 'https://webtoons.com/x?episode_no=600'], 'Tower of God', '600'],
];
for (const [args, name, ch] of cases) {
  const r = parseShare(...args);
  assert.deepStrictEqual([r.name, r.chapter], [name, ch], JSON.stringify(args));
}
console.log('ok', cases.length);
