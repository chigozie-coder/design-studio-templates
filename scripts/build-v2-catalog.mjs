import { mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';

const root = new URL('..', import.meta.url).pathname;
const CDN = 'https://cdn.jsdelivr.net/gh/chigozie-coder/design-studio-templates@main/assets/';
const now = '2026-07-19T00:00:00.000Z';

function o(type, name, props = {}) {
  return { type, originX: 'left', originY: 'top', name, _vesselLayerName: name, ...props };
}
const rect = (name, left, top, width, height, fill, extra = {}) => o('rect', name, { left, top, width, height, fill, ...extra });
const line = (name, x1, y1, x2, y2, stroke, extra = {}) => o('line', name, { x1, y1, x2, y2, stroke, ...extra });
const text = (name, left, top, value, size, fill, extra = {}) => o('i-text', name, { left, top, text: value, fontSize: size, fill, fontFamily: 'Manrope', fontWeight: '700', lineHeight: 1, ...extra });
const copy = (name, left, top, width, value, size, fill, extra = {}) => o('textbox', name, { left, top, width, text: value, fontSize: size, fill, fontFamily: 'Manrope', fontWeight: '500', lineHeight: 1.25, ...extra });
const circle = (name, left, top, radius, fill, extra = {}) => o('circle', name, { left, top, radius, fill, ...extra });
const ellipse = (name, left, top, rx, ry, fill, extra = {}) => o('ellipse', name, { left, top, rx, ry, fill, ...extra });
const image = (name, asset, left, top, width, height, extra = {}) => {
  const src = `${CDN}${asset}`;
  return o('image', name, { left, top, width, height, scaleX: 1, scaleY: 1, src, _vesselSrc: src, crossOrigin: 'anonymous', ...extra });
};
const path = (name, value, fill, extra = {}) => o('path', name, { path: value, fill, ...extra });
const badge = (name, left, top, label, bg, fg, width = 172) => [
  rect(`${name} field`, left, top, width, 40, bg, { rx: 20, ry: 20 }),
  text(`${name} label`, left + 18, top + 10, label, 15, fg, { charSpacing: 90, fontWeight: '800' }),
];
const vds = (name, width, height, background, objects) => ({
  format: 'vds', version: 2, name, width, height, updatedAt: now,
  canvas: { version: '7.1.0', width, height, background, objects },
});

const templates = [
  {
    id: 'sunday-welcome', level: 'starter', name: 'Sunday, with us', format: 'Instagram post', size: '1080 × 1080',
    tags: ['welcome', 'Sunday', 'photo-led'], thumbnail: 'worship-gathering.png',
    description: 'An image-led welcome card with a clear invitation, warm light, and editable service details.',
    file: 'templates/starter/sunday-welcome.vds',
    canvas: vds('Sunday, with us', 1080, 1080, '#F6F0E8', [
      rect('Warm canvas', 0, 0, 1080, 1080, '#F6F0E8'),
      image('Gathering photograph', 'worship-gathering.png', 420, 0, 660, 1080),
      rect('Photo shadow veil', 420, 0, 660, 1080, 'rgba(16,28,38,0.18)'),
      path('Curved invitation edge', 'M 0 0 L 582 0 C 474 216 574 365 456 555 C 370 694 500 868 394 1080 L 0 1080 Z', '#F6F0E8'),
      ellipse('Saffron sun', 82, 120, 128, 128, '#E5A252', { opacity: 0.96 }),
      ellipse('Quiet cutout', 155, 193, 86, 86, '#F6F0E8'),
      line('Top measure', 82, 76, 346, 76, '#173D48', { strokeWidth: 3 }),
      text('Eyebrow', 82, 326, 'A PLACE TO EXHALE', 17, '#173D48', { charSpacing: 150, fontWeight: '800' }),
      text('Welcome title one', 78, 382, 'SUNDAY,', 107, '#123B47', { fontFamily: 'DM Serif Display', fontWeight: '400', charSpacing: -30 }),
      text('Welcome title two', 78, 476, 'WITH US.', 107, '#123B47', { fontFamily: 'DM Serif Display', fontWeight: '400', charSpacing: -30 }),
      rect('Invitation rule', 82, 606, 184, 7, '#E05E42'),
      copy('Invitation statement', 82, 652, 318, 'Bring your questions, your people, and your whole self.', 28, '#173D48', { fontFamily: 'Fraunces', fontWeight: '500', lineHeight: 1.34 }),
      rect('Service detail card', 78, 855, 370, 125, '#123B47', { rx: 18, ry: 18 }),
      text('Service time', 104, 880, 'SUNDAYS · 10:00 AM', 18, '#FFFFFF', { charSpacing: 60, fontWeight: '800' }),
      text('Service place', 104, 923, 'YOUR CHURCH NAME', 21, '#A8DED4', { charSpacing: 30, fontWeight: '800' }),
      rect('Picture label panel', 784, 858, 230, 132, 'rgba(255,255,255,0.92)', { rx: 16, ry: 16 }),
      text('Picture label', 810, 885, 'COME', 40, '#123B47', { fontFamily: 'DM Serif Display', fontWeight: '400' }),
      text('Picture label two', 810, 931, 'AS YOU ARE', 14, '#E05E42', { charSpacing: 130, fontWeight: '900' }),
      line('Image frame top', 954, 80, 1014, 80, '#F6F0E8', { strokeWidth: 4 }),
      line('Image frame right', 1014, 80, 1014, 202, '#F6F0E8', { strokeWidth: 4 }),
      circle('Corner dot', 972, 216, 9, '#E5A252'),
    ])
  },
  {
    id: 'verse-refuge', level: 'starter', name: 'Still / Psalm 46', format: 'Instagram portrait', size: '1080 × 1350',
    tags: ['scripture', 'devotional', 'quiet'], thumbnail: 'open-bible-olive.png',
    description: 'A contemplative scripture card built around stillness, texture, and a calm reading path.',
    file: 'templates/starter/verse-refuge.vds',
    canvas: vds('Still / Psalm 46', 1080, 1350, '#E8E0D4', [
      rect('Stone background', 0, 0, 1080, 1350, '#E8E0D4'),
      image('Open Bible photograph', 'open-bible-olive.png', 0, 818, 1080, 532),
      rect('Photo wash', 0, 818, 1080, 532, 'rgba(15,55,48,0.18)'),
      ellipse('Resting field', -168, -136, 600, 510, '#C9D7C5'),
      ellipse('Resting field cutout', -62, -35, 436, 382, '#E8E0D4'),
      circle('Olive marker', 720, 170, 116, '#315E55'),
      circle('Olive marker cutout', 766, 216, 70, '#E8E0D4'),
      line('Vertical guide', 90, 156, 90, 714, '#315E55', { strokeWidth: 2, opacity: 0.5 }),
      text('Reference', 132, 168, 'PSALM 46 : 10', 18, '#315E55', { charSpacing: 140, fontWeight: '900' }),
      text('Still word', 130, 256, 'BE', 69, '#315E55', { fontFamily: 'DM Serif Display', fontWeight: '400', charSpacing: -10 }),
      text('Still word two', 124, 310, 'STILL.', 142, '#315E55', { fontFamily: 'DM Serif Display', fontWeight: '400', charSpacing: -42 }),
      rect('Verse highlight', 130, 499, 198, 11, '#CC7653'),
      copy('Verse copy', 130, 550, 760, 'Let your mind settle. Let your heart remember who holds it all.', 38, '#315E55', { fontFamily: 'Fraunces', fontWeight: '500', lineHeight: 1.34 }),
      text('Reflection label', 130, 747, 'A QUIET MOMENT FOR TODAY', 16, '#315E55', { charSpacing: 130, fontWeight: '800' }),
      rect('Image caption plate', 718, 1120, 286, 132, '#F6F0E8', { rx: 8, ry: 8 }),
      text('Caption numeral', 746, 1145, '46', 62, '#315E55', { fontFamily: 'DM Serif Display', fontWeight: '400' }),
      text('Caption title', 830, 1173, 'BE STILL', 14, '#315E55', { charSpacing: 100, fontWeight: '800' }),
      line('Caption line', 748, 1218, 976, 1218, '#CC7653', { strokeWidth: 3 }),
      text('Church credit', 90, 1268, 'YOUR CHURCH NAME', 15, '#F7F2EA', { charSpacing: 120, fontWeight: '900' }),
      circle('Foot dot one', 920, 1290, 5, '#F7F2EA'),
      circle('Foot dot two', 942, 1290, 5, '#CC7653'),
      line('Photo edge', 0, 816, 1080, 816, '#F7F2EA', { strokeWidth: 8 }),
    ])
  },
  {
    id: 'sermon-series-path', level: 'starter', name: 'The way home', format: 'Sermon series', size: '1920 × 1080',
    tags: ['sermon', 'series', 'landscape'], thumbnail: 'open-bible-olive.png',
    description: 'A cinematic sermon-series cover with a visual route through the message, not a generic title card.',
    file: 'templates/starter/sermon-series-path.vds',
    canvas: vds('The way home', 1920, 1080, '#0F2E3D', [
      rect('Deep blue foundation', 0, 0, 1920, 1080, '#0F2E3D'),
      image('Bible landscape', 'open-bible-olive.png', 1020, 0, 900, 1080),
      rect('Image navy veil', 1020, 0, 900, 1080, 'rgba(12,34,47,0.18)'),
      path('Route field', 'M 0 0 L 1120 0 C 1032 184 1072 258 1010 410 C 949 559 906 737 1014 1080 L 0 1080 Z', '#0F2E3D'),
      path('The way forward', 'M 168 1015 C 336 824 512 866 643 678 C 748 527 666 408 822 235 C 886 165 918 111 924 52', 'rgba(0,0,0,0)', { stroke: '#E7AA61', strokeWidth: 13, strokeLineCap: 'round', strokeLineJoin: 'round', opacity: 0.95 }),
      circle('Route beginning', 151, 992, 15, '#E7AA61'),
      circle('Route waypoint', 612, 685, 12, '#E7AA61'),
      circle('Route arrival', 910, 52, 18, '#E7AA61'),
      text('Series eyebrow', 132, 120, 'A SERMON SERIES', 19, '#A8D7D2', { charSpacing: 160, fontWeight: '900' }),
      text('Series title one', 124, 235, 'THE', 128, '#F9F3E9', { fontFamily: 'DM Serif Display', fontWeight: '400', charSpacing: -30 }),
      text('Series title two', 112, 344, 'WAY', 190, '#F9F3E9', { fontFamily: 'DM Serif Display', fontWeight: '400', charSpacing: -52 }),
      text('Series title three', 122, 504, 'HOME.', 182, '#E7AA61', { fontFamily: 'DM Serif Display', fontWeight: '400', charSpacing: -47 }),
      copy('Series thesis', 132, 731, 585, 'A journey through grace, belonging, and the God who meets us on the road.', 31, '#D7E7E3', { fontFamily: 'Fraunces', lineHeight: 1.32 }),
      rect('Schedule panel', 132, 894, 518, 92, '#F9F3E9', { rx: 12, ry: 12 }),
      text('Schedule', 162, 918, 'STARTING THIS SUNDAY', 18, '#0F2E3D', { charSpacing: 110, fontWeight: '900' }),
      text('Schedule detail', 162, 952, 'YOUR CHURCH NAME', 17, '#B95743', { charSpacing: 90, fontWeight: '800' }),
      rect('Image reference card', 1384, 791, 408, 170, 'rgba(249,243,233,0.94)', { rx: 18, ry: 18 }),
      text('Card small', 1422, 826, '01 / 06', 16, '#0F2E3D', { charSpacing: 100, fontWeight: '900' }),
      text('Card title', 1422, 859, 'FINDING', 46, '#0F2E3D', { fontFamily: 'DM Serif Display', fontWeight: '400' }),
      text('Card title two', 1422, 907, 'OUR WAY', 46, '#0F2E3D', { fontFamily: 'DM Serif Display', fontWeight: '400' }),
      line('Card edge', 1749, 810, 1749, 940, '#E7AA61', { strokeWidth: 6 }),
      line('Top measure', 132, 72, 422, 72, '#E7AA61', { strokeWidth: 3 }),
    ])
  },
  {
    id: 'worship-night', level: 'medium', name: 'Open Heaven', format: 'Event poster', size: '1080 × 1350',
    tags: ['worship', 'event', 'night'], thumbnail: 'worship-gathering.png',
    description: 'A live, kinetic worship-night poster with a cinematic photo field and an event system that stays editable.',
    file: 'templates/medium/worship-night.vds',
    canvas: vds('Open Heaven', 1080, 1350, '#10172D', [
      rect('Indigo foundation', 0, 0, 1080, 1350, '#10172D'),
      image('Worship crowd', 'worship-gathering.png', 0, 0, 1080, 1350),
      rect('Photo dusk overlay', 0, 0, 1080, 1350, 'rgba(10,18,47,0.42)'),
      path('Light rupture', 'M 810 -40 C 744 278 887 491 710 750 C 620 882 688 1114 598 1400 L 1010 1400 C 1064 1082 960 860 1050 616 C 1139 374 1051 170 1120 -40 Z', '#7041D4', { opacity: 0.56 }),
      path('Light edge', 'M 858 -15 C 790 272 920 494 753 742 C 672 860 732 1112 655 1360', 'rgba(0,0,0,0)', { stroke: '#F6B858', strokeWidth: 7, opacity: 0.9 }),
      line('Top label rule', 82, 94, 378, 94, '#F5EEE4', { strokeWidth: 3 }),
      text('Worship label', 82, 128, 'ONE NIGHT OF WORSHIP', 18, '#F5EEE4', { charSpacing: 145, fontWeight: '900' }),
      text('Open title', 74, 288, 'OPEN', 161, '#F5EEE4', { fontFamily: 'Bebas Neue', charSpacing: -18 }),
      text('Heaven title', 70, 420, 'HEAVEN', 161, '#F5EEE4', { fontFamily: 'Bebas Neue', charSpacing: -18 }),
      rect('Orange title strike', 76, 568, 452, 16, '#F6B858'),
      copy('Event statement', 82, 625, 506, 'A room for worship, prayer, and the kind of hope that stays with you.', 31, '#F5EEE4', { fontFamily: 'Fraunces', lineHeight: 1.3 }),
      rect('Date field', 76, 839, 490, 155, '#F5EEE4', { rx: 18, ry: 18 }),
      text('Date day', 104, 868, 'FRI · 17', 27, '#10172D', { charSpacing: 60, fontWeight: '900' }),
      text('Date month', 106, 915, 'OCTOBER', 57, '#10172D', { fontFamily: 'Bebas Neue', charSpacing: 10 }),
      text('Date time', 352, 930, '7 PM', 21, '#7041D4', { charSpacing: 80, fontWeight: '900' }),
      rect('Location field', 76, 1026, 490, 94, 'rgba(16,23,45,0.85)', { stroke: '#F5EEE4', strokeWidth: 2, rx: 14, ry: 14 }),
      text('Location title', 104, 1050, 'YOUR CHURCH NAME', 17, '#F5EEE4', { charSpacing: 120, fontWeight: '900' }),
      text('Location detail', 104, 1082, 'CITY · ALL ARE WELCOME', 14, '#B9BCE2', { charSpacing: 95, fontWeight: '700' }),
      circle('Glow numeral', 754, 920, 124, '#F6B858', { opacity: 0.92 }),
      text('Glow numeral label', 787, 951, '17', 106, '#10172D', { fontFamily: 'Bebas Neue', charSpacing: -10 }),
      line('Lower frame one', 76, 1207, 348, 1207, '#F5EEE4', { strokeWidth: 3 }),
      text('Footer handle', 76, 1240, '@YOURCHURCH', 15, '#F5EEE4', { charSpacing: 120, fontWeight: '800' }),
      text('Footer note', 740, 1240, 'COME EXPECTANT', 14, '#F5EEE4', { charSpacing: 100, fontWeight: '800' }),
      circle('Footer dot', 1014, 1244, 6, '#F6B858'),
    ])
  },
  {
    id: 'youth-night', level: 'medium', name: 'After Hours', format: 'Instagram portrait', size: '1080 × 1350',
    tags: ['youth', 'social', 'event'], thumbnail: 'youth-blue-hour.png',
    description: 'A high-energy youth invite with an intentionally off-grid photo, color-blocked details, and a clear signature silhouette.',
    file: 'templates/medium/youth-night.vds',
    canvas: vds('After Hours', 1080, 1350, '#1464FF', [
      rect('Electric blue field', 0, 0, 1080, 1350, '#1464FF'),
      image('Youth photo', 'youth-blue-hour.png', 386, 0, 694, 840),
      path('Photo cut edge', 'M 346 0 L 473 0 L 405 838 L 278 838 Z', '#1464FF'),
      rect('Photo tint', 386, 0, 694, 840, 'rgba(21,19,80,0.14)'),
      path('Coral diagonal', 'M -80 854 L 1080 603 L 1080 846 L -80 1094 Z', '#FF5E55'),
      path('Ink diagonal', 'M -80 1095 L 1080 848 L 1080 1031 L -80 1283 Z', '#13285B'),
      text('Youth eyebrow', 70, 74, 'YOUR CHURCH YOUTH', 17, '#FFFFFF', { charSpacing: 160, fontWeight: '900' }),
      line('Eyebrow measure', 70, 120, 271, 120, '#FFD46E', { strokeWidth: 5 }),
      text('After title', 64, 172, 'AFTER', 134, '#FFFFFF', { fontFamily: 'Bebas Neue', charSpacing: -15 }),
      text('Hours title', 60, 290, 'HOURS', 134, '#FFFFFF', { fontFamily: 'Bebas Neue', charSpacing: -15 }),
      rect('Question tab', 66, 465, 295, 58, '#FFD46E', { rx: 29, ry: 29 }),
      text('Question tab text', 88, 481, 'WHAT ARE YOU UP TO?', 15, '#13285B', { charSpacing: 75, fontWeight: '900' }),
      text('One big number', 704, 674, '08', 174, '#FFFFFF', { fontFamily: 'Bebas Neue', opacity: 0.94, charSpacing: -20 }),
      circle('Number dot', 891, 787, 18, '#FFD46E'),
      rect('Info backdrop', 62, 906, 956, 265, '#FFFFFF', { rx: 26, ry: 26 }),
      text('Info day', 100, 945, 'FRIDAY / 7PM', 21, '#13285B', { charSpacing: 80, fontWeight: '900' }),
      text('Info place', 100, 1003, 'THE ROOM', 75, '#13285B', { fontFamily: 'Bebas Neue', charSpacing: -7 }),
      copy('Info description', 102, 1080, 652, 'Music. friends. food. A space to be fully yourself.', 23, '#13285B', { fontFamily: 'Fraunces', fontWeight: '600', lineHeight: 1.2 }),
      rect('Arrow block', 854, 963, 112, 112, '#FF5E55', { rx: 56, ry: 56 }),
      text('Arrow glyph', 883, 983, '→', 55, '#FFFFFF', { fontWeight: '400' }),
      text('Footer church', 70, 1237, 'YOUR CHURCH NAME', 16, '#FFFFFF', { charSpacing: 130, fontWeight: '900' }),
      text('Footer handle', 696, 1237, '@YOURCHURCH', 15, '#FFFFFF', { charSpacing: 100, fontWeight: '800' }),
      line('Footer underline', 70, 1282, 1012, 1282, '#FFFFFF', { strokeWidth: 3, opacity: 0.72 }),
      circle('Footer point one', 70, 1305, 6, '#FFD46E'),
      circle('Footer point two', 94, 1305, 6, '#FFFFFF'),
    ])
  },
  {
    id: 'sermon-quote', level: 'medium', name: 'A Better Question', format: 'Quote post', size: '1080 × 1080',
    tags: ['quote', 'sermon', 'typography'], thumbnail: 'editorial-paper.png',
    description: 'A sermon quote composition where type becomes architecture, with a real material image beneath the message.',
    file: 'templates/medium/sermon-quote.vds',
    canvas: vds('A Better Question', 1080, 1080, '#F5EADB', [
      rect('Paper foundation', 0, 0, 1080, 1080, '#F5EADB'),
      image('Tactile material photograph', 'editorial-paper.png', 0, 0, 1080, 1080, { opacity: 0.32 }),
      rect('Ink rail', 0, 0, 97, 1080, '#243F6D'),
      text('Ghost question mark', 664, -98, '?', 565, '#DB6E4E', { fontFamily: 'DM Serif Display', fontWeight: '400', opacity: 0.88, charSpacing: -60 }),
      rect('Quote card', 152, 178, 748, 595, '#F9F3EB', { rx: 4, ry: 4, shadow: { color: 'rgba(36,63,109,0.18)', blur: 22, offsetX: 14, offsetY: 18, affectStroke: false } }),
      rect('Top signal', 152, 178, 748, 18, '#D8A556'),
      text('Quote eyebrow', 204, 239, 'FROM SUNDAY’S MESSAGE', 16, '#243F6D', { charSpacing: 150, fontWeight: '900' }),
      line('Quote rule', 204, 288, 407, 288, '#DB6E4E', { strokeWidth: 5 }),
      text('Quote mark', 196, 317, '“', 112, '#D8A556', { fontFamily: 'DM Serif Display', fontWeight: '400' }),
      copy('Quote main', 258, 356, 555, 'Faith is not pretending the storm is small. It is remembering who is with you in it.', 47, '#243F6D', { fontFamily: 'DM Serif Display', fontWeight: '400', lineHeight: 1.12 }),
      line('Attribution line', 204, 669, 487, 669, '#243F6D', { strokeWidth: 2, opacity: 0.38 }),
      text('Speaker name', 204, 696, 'PASTOR ALEX MORGAN', 16, '#243F6D', { charSpacing: 95, fontWeight: '900' }),
      rect('Side paper tab', 849, 322, 96, 214, '#DB6E4E'),
      text('Side tab text', 875, 346, 'SUNDAY', 14, '#FFFFFF', { charSpacing: 60, fontWeight: '900', angle: 90 }),
      circle('Orange dot', 812, 827, 47, '#DB6E4E'),
      circle('Blue dot', 868, 877, 24, '#243F6D'),
      line('Lower editorial line', 151, 864, 925, 864, '#243F6D', { strokeWidth: 3 }),
      text('Lower label', 152, 898, 'MAKE ROOM FOR THE BETTER QUESTION', 15, '#243F6D', { charSpacing: 108, fontWeight: '900' }),
      text('Church label', 152, 971, 'YOUR CHURCH NAME', 17, '#243F6D', { charSpacing: 115, fontWeight: '900' }),
      text('Reference label', 720, 971, 'SERMON NOTES / 02', 14, '#243F6D', { charSpacing: 85, fontWeight: '800' }),
      rect('Bottom coral bar', 152, 1020, 190, 12, '#DB6E4E'),
      rect('Bottom gold bar', 356, 1020, 94, 12, '#D8A556'),
      rect('Bottom blue bar', 464, 1020, 232, 12, '#243F6D'),
    ])
  },
  {
    id: 'small-groups-table', level: 'advanced', name: 'Around the Table', format: 'Landscape invite', size: '1920 × 1080',
    tags: ['groups', 'community', 'photo-led'], thumbnail: 'worship-gathering.png',
    description: 'A community invitation built around a real shared table, with a flexible module system for dates and locations.',
    file: 'templates/advanced/small-groups-table.vds',
    canvas: vds('Around the Table', 1920, 1080, '#E2573F', [
      rect('Terracotta foundation', 0, 0, 1920, 1080, '#E2573F'),
      image('Small group photograph', 'worship-gathering.png', 758, 0, 1162, 1080),
      rect('Warm photo glaze', 758, 0, 1162, 1080, 'rgba(25,50,63,0.10)'),
      path('Table boundary', 'M 0 0 L 925 0 C 818 168 872 319 774 493 C 677 668 791 861 691 1080 L 0 1080 Z', '#E2573F'),
      ellipse('Soft apricot field', -156, 643, 425, 266, '#F1B57B', { opacity: 0.98 }),
      ellipse('Soft apricot cut', -35, 707, 308, 192, '#E2573F'),
      text('Groups eyebrow', 124, 109, 'SMALL GROUPS / THIS SEASON', 18, '#FFF9EF', { charSpacing: 145, fontWeight: '900' }),
      line('Groups rule', 124, 159, 498, 159, '#1A3C47', { strokeWidth: 5 }),
      text('Groups title one', 116, 242, 'AROUND', 137, '#FFF9EF', { fontFamily: 'DM Serif Display', fontWeight: '400', charSpacing: -35 }),
      text('Groups title two', 114, 374, 'THE TABLE.', 137, '#FFF9EF', { fontFamily: 'DM Serif Display', fontWeight: '400', charSpacing: -35 }),
      copy('Groups statement', 124, 561, 505, 'A table can hold questions, laughter, prayer, and a place to belong.', 31, '#FFF9EF', { fontFamily: 'Fraunces', lineHeight: 1.3 }),
      rect('Join panel', 124, 750, 512, 154, '#1A3C47', { rx: 18, ry: 18 }),
      text('Join title', 158, 785, 'FIND YOUR PEOPLE', 19, '#FFF9EF', { charSpacing: 105, fontWeight: '900' }),
      text('Join caption', 158, 828, 'GROUPS OPEN NOW', 23, '#F1B57B', { charSpacing: 60, fontWeight: '900' }),
      circle('Join arrow disc', 538, 787, 43, '#F1B57B'),
      text('Join arrow', 558, 797, '→', 42, '#1A3C47', { fontWeight: '400' }),
      rect('Photo information tile', 1392, 698, 398, 246, 'rgba(255,249,239,0.94)', { rx: 18, ry: 18 }),
      text('Tile number', 1426, 730, '03', 56, '#E2573F', { fontFamily: 'DM Serif Display', fontWeight: '400' }),
      text('Tile title', 1428, 803, 'A PLACE', 40, '#1A3C47', { fontFamily: 'DM Serif Display', fontWeight: '400' }),
      text('Tile title two', 1428, 846, 'AT THE TABLE', 40, '#1A3C47', { fontFamily: 'DM Serif Display', fontWeight: '400' }),
      line('Tile rule', 1428, 908, 1745, 908, '#E2573F', { strokeWidth: 5 }),
      line('Photo frame start', 1770, 116, 1842, 116, '#FFF9EF', { strokeWidth: 4 }),
      line('Photo frame side', 1842, 116, 1842, 258, '#FFF9EF', { strokeWidth: 4 }),
      circle('Photo frame dot', 1816, 286, 10, '#F1B57B'),
      text('Footer church', 124, 994, 'YOUR CHURCH NAME', 16, '#FFF9EF', { charSpacing: 135, fontWeight: '900' }),
      text('Footer signup', 1506, 994, 'JOIN ONLINE / IN PERSON', 15, '#FFF9EF', { charSpacing: 85, fontWeight: '900' }),
      line('Footer edge', 124, 1036, 1790, 1036, '#FFF9EF', { strokeWidth: 2, opacity: 0.62 }),
    ])
  },
  {
    id: 'kids-sunday', level: 'advanced', name: 'Little Lights', format: 'Instagram post', size: '1080 × 1080',
    tags: ['kids', 'family', 'Sunday'], thumbnail: 'youth-blue-hour.png',
    description: 'A joyful children’s-ministry design with playful structure, real photo content, and practical parent-facing details.',
    file: 'templates/advanced/kids-sunday.vds',
    canvas: vds('Little Lights', 1080, 1080, '#F9D64E', [
      rect('Sunshine foundation', 0, 0, 1080, 1080, '#F9D64E'),
      image('Kids activity photograph', 'youth-blue-hour.png', 466, 80, 554, 668),
      rect('Photo border', 442, 55, 602, 718, 'rgba(0,0,0,0)', { stroke: '#FFFFFF', strokeWidth: 18, rx: 32, ry: 32 }),
      rect('Photo warm tint', 466, 80, 554, 668, 'rgba(44,91,126,0.08)', { rx: 20, ry: 20 }),
      circle('Sky bubble', 78, 68, 88, '#3C9CCB'),
      circle('Sky bubble cutout', 113, 103, 53, '#F9D64E'),
      circle('Coral bubble', 850, 716, 91, '#F06152'),
      circle('Coral bubble cutout', 880, 746, 61, '#F9D64E'),
      path('Wavy divider', 'M -20 766 C 152 700 291 850 477 780 C 637 718 752 811 1100 728 L 1100 1080 L -20 1080 Z', '#FFFFFF'),
      text('Kids eyebrow', 68, 199, 'KIDS SUNDAY', 17, '#295B7E', { charSpacing: 155, fontWeight: '900' }),
      text('Little title', 59, 254, 'LITTLE', 108, '#295B7E', { fontFamily: 'Bebas Neue', charSpacing: -8 }),
      text('Lights title', 55, 345, 'LIGHTS', 108, '#295B7E', { fontFamily: 'Bebas Neue', charSpacing: -8 }),
      rect('Spark underline', 64, 465, 227, 14, '#F06152', { rx: 7, ry: 7 }),
      copy('Kids message', 66, 512, 352, 'Big wonder. kind leaders. space for every growing imagination.', 28, '#295B7E', { fontFamily: 'Fraunces', fontWeight: '600', lineHeight: 1.24 }),
      rect('Age badge', 66, 672, 267, 58, '#295B7E', { rx: 29, ry: 29 }),
      text('Age badge label', 89, 689, 'AGES 2–11 WELCOME', 15, '#FFFFFF', { charSpacing: 75, fontWeight: '900' }),
      text('Bottom title', 66, 835, 'SUNDAYS', 62, '#295B7E', { fontFamily: 'Bebas Neue', charSpacing: -5 }),
      text('Bottom time', 69, 900, '10:00 AM', 51, '#F06152', { fontFamily: 'Bebas Neue', charSpacing: 3 }),
      rect('Parent card', 472, 832, 502, 142, '#295B7E', { rx: 22, ry: 22 }),
      text('Parent card title', 506, 859, 'FOR PARENTS', 15, '#F9D64E', { charSpacing: 125, fontWeight: '900' }),
      text('Parent card copy', 506, 895, 'SAFE · JOYFUL · READY FOR THEM', 16, '#FFFFFF', { charSpacing: 55, fontWeight: '800' }),
      circle('Parent card dot', 908, 856, 14, '#F06152'),
      text('Footer church', 68, 1015, 'YOUR CHURCH NAME', 15, '#295B7E', { charSpacing: 120, fontWeight: '900' }),
      text('Footer handle', 696, 1015, '@YOURCHURCH', 15, '#295B7E', { charSpacing: 100, fontWeight: '800' }),
      line('Footer rule', 68, 1051, 1013, 1051, '#295B7E', { strokeWidth: 3, opacity: 0.55 }),
      circle('Footer sparkle', 1002, 218, 14, '#F06152'),
    ])
  },
];

for (const template of templates) {
  const path = join(root, template.file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(template.canvas, null, 2)}\n`);
}

const entries = templates.map(({ canvas, ...entry }) => ({
  ...entry,
  thumbnail: `${CDN}${entry.thumbnail}`,
  objectCount: canvas.canvas.objects.length,
}));
const pages = [entries.slice(0, 4), entries.slice(4)];
for (const [index, list] of pages.entries()) {
  const path = join(root, `catalog/pages/${index + 1}.json`);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify({ page: index + 1, templates: list }, null, 2)}\n`);
}
writeFileSync(join(root, 'catalog/v1.json'), `${JSON.stringify({
  version: '2.0.0',
  updatedAt: now,
  pageSize: 4,
  totalTemplates: entries.length,
  pages: [
    { page: 1, url: 'catalog/pages/1.json', count: pages[0].length },
    { page: 2, url: 'catalog/pages/2.json', count: pages[1].length },
  ],
  levels: [
    { id: 'starter', label: 'Starter', description: 'Quick, polished starting points', count: entries.filter((item) => item.level === 'starter').length },
    { id: 'medium', label: 'Medium', description: 'Layered event and social compositions', count: entries.filter((item) => item.level === 'medium').length },
    { id: 'advanced', label: 'Advanced', description: 'Full art-directed visual systems', count: entries.filter((item) => item.level === 'advanced').length },
  ],
}, null, 2)}\n`);

const oldFiles = [
  'templates/starter/quiet-invitation.vds', 'templates/starter/verse-note.vds', 'templates/starter/sermon-series.vds',
  'templates/medium/editorial-quote.vds', 'templates/advanced/holy-week-story.vds', 'templates/advanced/vision-sunday.vds',
];
for (const file of oldFiles) rmSync(join(root, file), { force: true });

writeFileSync(join(root, 'README.md'), `# Vessel Design Studio Templates\n\nAn open, editable VDS template catalog for Vessel Design Studio. The catalog is paginated for fast loading and grouped by Starter, Medium, and Advanced complexity. Each template uses real editable Fabric image objects, a purposeful object stack, and an art-directed reading path rather than a single generic layout.\n\n## Catalog\n\n- Catalog index: \`catalog/v1.json\`\n- Page manifests: \`catalog/pages/{page}.json\`\n- Templates: \`templates/{level}/{template}.vds\`\n- Image assets: \`assets/\`\n\nVessel loads the catalog from jsDelivr, fetches only the active page, and imports a template only after selection.\n`);

console.log(`Built ${templates.length} templates.`);
