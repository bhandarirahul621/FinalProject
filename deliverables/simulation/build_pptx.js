const pptxgen = require('pptxgenjs');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const sharp = require('sharp');
const fa = require('react-icons/fa');
const { applyTheme } = require('/root/.claude/skills/synced/bb6e8b55-2a97-477f-847b-01d9ceade9c4_2cba117a-98a8-40cc-a4fb-ebd184e42149/pptx/scripts/apply_theme.js');

const OUT = process.argv[2];
const THEME = {
  name: 'Blackjack Felt',
  headFontFace: 'Cambria',
  bodyFontFace: 'Calibri',
  colors: {
    dk1: '13261F', lt1: 'FDFDFB', dk2: '0E3B2C', lt2: 'F3F5F1',
    accent1: 'E9B949', accent2: 'C8473B', accent3: '7A5400', accent4: '3D4A44', accent5: 'BFD6CB', accent6: '0A2A20',
    hlink: '0E3B2C', folHlink: '7A5400',
  },
};
const H = THEME.colors; // hex, only where options need hex

async function icon(Comp, hex) {
  const svg = renderToStaticMarkup(React.createElement(Comp, { size: 256, color: '#' + hex }));
  const png = await sharp(Buffer.from(svg)).png().toBuffer();
  return 'image/png;base64,' + png.toString('base64');
}

(async () => {
  const pres = new pptxgen();
  pres.layout = 'LAYOUT_16x9'; // 10 x 5.625 in
  pres.title = 'Blackjack Strategy Lab: final presentation';
  pres.author = 'Rahul Bhandari';
  pres.theme = { headFontFace: THEME.headFontFace, bodyFontFace: THEME.bodyFontFace };
  const C = pres.SchemeColor;

  // ---------- layouts ----------
  const eyebrow = (color) => ({ placeholder: { options: { name: 'eyebrow', type: 'body', x: 0.6, y: 0.4, w: 8.8, h: 0.35,
    fontSize: 11, bold: true, charSpacing: 2, color, valign: 'middle', margin: 0 }, text: '' } });
  pres.defineSlideMaster({
    title: 'Cover', background: { color: C.text2 },
    objects: [eyebrow(C.accent1),
      { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 1.0, w: 5.6, h: 1.9, fontSize: 44, bold: true,
        color: C.background1, valign: 'top', align: 'left', margin: 0 }, text: '' } }],
  });
  pres.defineSlideMaster({
    title: 'Dark', background: { color: C.text2 },
    objects: [eyebrow(C.accent1),
      { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.8, w: 8.8, h: 0.8, fontSize: 32, bold: true,
        color: C.background1, valign: 'top', align: 'left', margin: 0 }, text: '' } }],
    slideNumber: { x: 9.1, y: 5.15, w: 0.5, h: 0.3, fontSize: 10, color: C.accent5, align: 'right' },
  });
  pres.defineSlideMaster({
    title: 'Light', background: { color: C.background2 },
    objects: [eyebrow(C.accent3),
      { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.8, w: 8.8, h: 0.8, fontSize: 30, bold: true,
        color: C.text1, valign: 'top', align: 'left', margin: 0 }, text: '' } }],
    slideNumber: { x: 9.1, y: 5.15, w: 0.5, h: 0.3, fontSize: 10, color: C.accent4, align: 'right' },
  });
  pres.defineSlideMaster({
    title: 'Gold', background: { color: C.accent1 },
    objects: [eyebrow(C.text1),
      { placeholder: { options: { name: 'title', type: 'title', x: 0.6, y: 0.8, w: 8.8, h: 0.8, fontSize: 32, bold: true,
        color: C.text1, valign: 'top', align: 'left', margin: 0 }, text: '' } }],
    slideNumber: { x: 9.1, y: 5.15, w: 0.5, h: 0.3, fontSize: 10, color: C.text1, align: 'right' },
  });

  // ---------- helpers ----------
  const shadow = () => ({ type: 'outer', color: H.dk1, opacity: 0.12, blur: 8, offset: 2, angle: 90 });
  const card = (s, x, y, w, h, name, fill = C.background1) => s.addShape(pres.shapes.ROUNDED_RECTANGLE,
    { x, y, w, h, fill: { color: fill }, line: { type: 'none' }, rectRadius: 0.12, shadow: shadow(), objectName: name });
  const txt = (s, text, opt) => s.addText(text, { isTextBox: true, margin: 0, valign: 'top', ...opt });
  async function iconDot(s, Comp, x, y, name, dot = C.text2, glyph = H.accent1) {
    s.addShape(pres.shapes.OVAL, { x, y, w: 0.5, h: 0.5, fill: { color: dot }, line: { type: 'none' }, objectName: name + ' circle' });
    s.addImage({ data: await icon(Comp, glyph), x: x + 0.12, y: y + 0.12, w: 0.26, h: 0.26, altText: '', objectName: name + ' icon' });
  }
  const slide = (masterName, sectionTitle, eb, title) => {
    const s = pres.addSlide({ masterName, sectionTitle });
    s.addText(eb, { placeholder: 'eyebrow' });
    s.addText(title, { placeholder: 'title' });
    return s;
  };

  // ======================= SECTION 1: THE PAIN =======================
  pres.addSection({ title: 'The pain' });

  // 1 Cover
  {
    const s = slide('Cover', 'The pain', 'FINAL PRESENTATION · RAHUL BHANDARI', [{ text: 'Blackjack', options: { breakLine: true } }, { text: 'Strategy Lab' }]);
    txt(s, 'Learn the math before the casino teaches it to you.', { x: 0.6, y: 3.0, w: 5.6, h: 0.9, fontSize: 20, color: C.accent5, objectName: 'Tagline' });
    txt(s, 'Live app: myproject58.netlify.app  ·  Built with my own AI agent team', { x: 0.6, y: 4.85, w: 6.5, h: 0.3, fontSize: 12, color: C.accent5, objectName: 'Footer' });
    const gi = require('react-icons/gi');
    const playing = async (x, y, rot, rank, Suit, hex, name) => {
      const suit = renderToStaticMarkup(React.createElement(Suit, { size: 150, color: '#' + hex }));
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="440" height="600">
        <defs><filter id="sh" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="14" stdDeviation="14" flood-color="#000" flood-opacity="0.4"/></filter></defs>
        <rect x="40" y="30" width="350" height="490" rx="34" fill="#FDFDFB" filter="url(#sh)"/>
        <text x="78" y="160" font-family="Caladea, Cambria, serif" font-weight="700" font-size="130" fill="#${hex}">${rank}</text>
        <g transform="translate(212,330)">${suit}</g></svg>`;
      const png = await sharp(Buffer.from(svg)).png().toBuffer();
      s.addImage({ data: 'image/png;base64,' + png.toString('base64'), x, y, w: 2.2, h: 3.0, rotate: rot,
        altText: name, objectName: name });
    };
    await playing(6.05, 0.75, -8, 'A', gi.GiSpades, '13261F', 'Ace of spades');
    await playing(7.6, 1.95, 7, 'K', gi.GiHearts, 'B3261E', 'King of hearts');
    s.addNotes('[0:00–0:20] Hi, I’m Rahul Bhandari. This is Blackjack Strategy Lab: a free web app that teaches you the math of blackjack before the casino teaches it to you the expensive way. And I didn’t code it line by line. I built it with my own team of AI agents.');
  }

  // 2 Pain
  {
    const s = slide('Light', 'The pain', 'THE PAIN', 'Most players lose more than they have to');
    const habits = [
      [fa.FaCopy, 'HABIT 1', '“Hit until 17”', 'Copying the dealer feels safe, but it throws away the player’s only real advantage: choices.'],
      [fa.FaCut, 'HABIT 2', 'Scared to split 8s', '16 is the worst total there is. Splitting is right, but it feels wrong without a reason.'],
      [fa.FaRedo, 'HABIT 3', 'Double after a loss', 'The “Martingale” promises to win it back. Nobody can test it safely before trying it with real money.'],
    ];
    for (let k = 0; k < 3; k++) {
      const x = 0.6 + k * 2.997; const [I, tag, h, b] = habits[k];
      card(s, x, 1.85, 2.8, 2.55, `Habit card ${k + 1}`);
      await iconDot(s, I, x + 0.3, 2.1, `Habit ${k + 1}`, C.accent2, H.lt1);
      txt(s, tag, { x: x + 0.95, y: 2.22, w: 1.6, h: 0.3, fontSize: 11, bold: true, charSpacing: 2, color: C.accent2, objectName: `Habit ${k + 1} tag` });
      txt(s, h, { x: x + 0.3, y: 2.8, w: 2.3, h: 0.4, fontSize: 18, bold: true, fontFace: THEME.headFontFace, color: C.text1, objectName: `Habit ${k + 1} heading` });
      txt(s, b, { x: x + 0.3, y: 3.25, w: 2.25, h: 1.05, fontSize: 13, color: C.accent4, objectName: `Habit ${k + 1} text` });
    }
    txt(s, [{ text: 'The right moves exist (basic strategy), but a printed chart never says ' }, { text: 'why', options: { italic: true } },
      { text: ', and there is no safe place to practise.' }], { x: 0.6, y: 4.65, w: 8.4, h: 0.35, fontSize: 13, color: C.accent4, objectName: 'Pain note' });
    s.addNotes('[0:20–1:05] Here’s the pain. Blackjack is the one casino game where your decisions really matter, but most people play on gut feeling. They copy the dealer and hit until 17. They’re scared to split 8s. And when they lose, they double the next bet to win it back. Every one of these habits costs money. The right answers already exist. It’s called basic strategy. But a printed chart never tells you why, and there’s no safe place to practise, or to test a betting system, without risking real money. So people learn at the table, the expensive way.');
  }

  // 3 Person
  {
    const s = slide('Light', 'The pain', 'MAKE IT REAL', 'Meet Alex');
    s.addText('A', { shape: pres.shapes.OVAL, x: 0.8, y: 1.85, w: 2.1, h: 2.1, fill: { color: C.text2 }, line: { type: 'none' },
      fontSize: 72, bold: true, fontFace: THEME.headFontFace, color: C.accent1, align: 'center', valign: 'middle', objectName: 'Alex avatar' });
    txt(s, 'Illustrative customer', { x: 0.8, y: 4.05, w: 2.1, h: 0.3, fontSize: 11, color: C.accent4, align: 'center', objectName: 'Avatar caption' });
    const facts = [
      '27, visits Las Vegas once a year with a $500 budget',
      'Plays the way the dealer plays: hit below 17, stand on 17',
      'Has heard of card counting and the Martingale, and wonders if they work',
    ];
    const items = facts.map((f) => ({ text: f, options: { bullet: true, breakLine: true } }));
    items.push({ text: 'Doesn’t want a math lecture. Wants to know ', options: { bullet: true } });
    items.push({ text: 'what to do with this hand, and why', options: { bold: true, color: C.text1 } });
    txt(s, items, { x: 3.4, y: 1.9, w: 6.0, h: 2.4, fontSize: 17, color: C.accent4, paraSpaceAfter: 10, objectName: 'Alex facts' });
    txt(s, 'Based on the people the app is for: casual players, curious students, and anyone testing a “system”.', { x: 0.6, y: 4.75, w: 8.4, h: 0.3, fontSize: 12, color: C.accent4, objectName: 'Persona note' });
    s.addNotes('[1:05–1:40] Let me make it real. Meet Alex. Alex is an illustrative customer. Alex is 27, goes to Las Vegas once a year with five hundred dollars, and plays the way the dealer plays: hit below 17, stand on 17. Alex has heard about card counting and the Martingale and wonders whether they work. Alex doesn’t want a math lecture. Alex wants to know what to do with this hand, why, and whether a system is worth trying, before walking into the casino.');
  }

  // ======================= SECTION 2: THE PRODUCT =======================
  pres.addSection({ title: 'The product' });

  // 4 After
  {
    const s = slide('Light', 'The product', 'THE AFTER PICTURE', 'Every decision comes with a reason');
    card(s, 0.6, 1.75, 8.8, 1.3, 'Hint example', C.text2);
    txt(s, 'Hard 16 vs 10: Hit.', { x: 0.95, y: 1.95, w: 8.1, h: 0.45, fontSize: 24, bold: true, fontFace: THEME.headFontFace, color: C.accent1, objectName: 'Hint call' });
    txt(s, '“The dealer’s strong card will usually end on 17 or more, so a total of 16 or less has to try to improve.”', { x: 0.95, y: 2.45, w: 8.1, h: 0.45, fontSize: 14, color: C.accent5, objectName: 'Hint reason' });
    const feats = [[fa.FaLightbulb, 'Hint', 'The right move and one plain sentence on why.'],
      [fa.FaCalculator, 'Hi-Lo count', 'Learn card counting with a live counter.'],
      [fa.FaChartBar, 'Simulator', 'Test any strategy on 1M hands in seconds.']];
    for (let k = 0; k < 3; k++) {
      const x = 0.6 + k * 2.997; const [I, h, b] = feats[k];
      card(s, x, 3.3, 2.8, 1.55, `Feature card ${k + 1}`);
      await iconDot(s, I, x + 0.25, 3.5, `Feature ${k + 1}`);
      txt(s, h, { x: x + 0.9, y: 3.58, w: 1.8, h: 0.35, fontSize: 17, bold: true, fontFace: THEME.headFontFace, color: C.text1, objectName: `Feature ${k + 1} heading` });
      txt(s, b, { x: x + 0.25, y: 4.1, w: 2.35, h: 0.65, fontSize: 13, color: C.accent4, objectName: `Feature ${k + 1} text` });
    }
    s.addNotes('[1:40–2:10] Here’s the after picture. With Blackjack Strategy Lab, every decision comes with a reason. Alex holds a hard 16, the dealer shows a 10. Alex presses Hint, and the app says: Hit, because the dealer’s strong card will usually end on 17 or more. Alex can learn the Hi-Lo count with a live counter, and test any strategy against a million hands in a few seconds. Let me show you.');
  }

  // 5 Demo
  {
    const s = slide('Dark', 'The product', 'LIVE DEMO · MYPROJECT58.NETLIFY.APP', 'Watch it work');
    const steps = [['1', 'Play + Hint', 'Bet 10 chips, deal, press Hint and follow the advice.'],
      ['2', 'Hi-Lo count', 'Running count, true count and the suggested bet update with every card.'],
      ['3', 'Simulator', 'Basic strategy vs “mimic the dealer”, 1,000,000 hands each, same cards.']];
    for (let k = 0; k < 3; k++) {
      const x = 0.6 + k * 2.997; const [n, h, b] = steps[k];
      s.addShape(pres.shapes.LINE, { x, y: 2.35, w: 2.7, h: 0, line: { color: C.accent1, width: 2 }, objectName: `Step ${n} rule` });
      txt(s, n, { x, y: 2.5, w: 1, h: 0.7, fontSize: 40, bold: true, fontFace: THEME.headFontFace, color: C.accent1, objectName: `Step ${n} number` });
      txt(s, h, { x, y: 3.25, w: 2.7, h: 0.4, fontSize: 18, bold: true, fontFace: THEME.headFontFace, color: C.background1, objectName: `Step ${n} heading` });
      txt(s, b, { x, y: 3.7, w: 2.6, h: 0.9, fontSize: 13, color: C.accent5, objectName: `Step ${n} text` });
    }
    s.addNotes('[2:10–4:10, about 2 minutes. Switch to the browser at myproject58.netlify.app.]\n'
      + 'Step 1, Play tab: This is the Play tab. I start with 1,000 play chips; there’s no real money, ever. I’ll bet 10 and press Deal. The cards come from the free Deck of Cards API, and if that service is down, the app switches to its own shuffled shoe and tells you. Now, I’m not sure what to do, so I press Hint. [Read the hint out loud.] It gives the move and one plain sentence on why. I’ll follow it. [Play the hand out and read the result message.]\n'
      + 'Step 2, count panel: Down here is the Hi-Lo count. Cards 2 to 6 count plus one, 7 to 9 count zero, tens and aces minus one. The true count divides by the decks left, and the app suggests a bet size. You can hide the panel to practise counting in your head.\n'
      + 'Step 3, Simulator tab: Now the part Alex really needs. Strategy A: basic strategy, flat bet. Strategy B: mimic the dealer, flat bet. One million hands each, on the very same shuffled cards, so the luck cancels out. [Press Run and wait a few seconds.] It tells me in plain words which one is better and whether the difference is real at 95% confidence. [Read the verdict. With the default seed 12345 it should say A is better, by about 5.13% per unit bet.]\n'
      + 'Tip: rehearse this once. If a hand is boring, just deal another one.');
  }

  // ======================= SECTION 3: THE EVIDENCE =======================
  pres.addSection({ title: 'The evidence' });

  // 6 Data
  {
    const s = slide('Light', 'The evidence', 'THE STORY IN DATA · 1,000,000 HANDS PER TECHNIQUE', 'How you play changes what you lose');
    s.addChart(pres.charts.BAR, [{ name: 'Result per unit bet',
      labels: ['Basic strategy, flat', 'Mimic the dealer, flat', 'Basic + Martingale', 'Basic + Hi-Lo count ramp'],
      values: [-0.0047, -0.056, -0.0109, 0.0012] }], {
      x: 0.6, y: 1.65, w: 5.9, h: 3.2, barDir: 'bar', catAxisOrientation: 'maxMin',
      chartColors: [H.dk2, H.accent2, H.accent2, H.dk2], showLegend: false,
      showValue: true, dataLabelFormatCode: '+0.00%;−0.00%', dataLabelPosition: 'outEnd', dataLabelFontSize: 11, dataLabelColor: H.dk1,
      dataLabelFontFace: '+mn-lt',
      valAxisLabelFormatCode: '0%', valAxisMinVal: -0.07, valAxisMaxVal: 0.02, valAxisMajorUnit: 0.01,
      valAxisLabelColor: H.accent4, catAxisLabelColor: H.dk1, catAxisLabelFontSize: 12, valAxisLabelFontSize: 10,
      catAxisLabelFontFace: '+mn-lt', valAxisLabelFontFace: '+mn-lt', catAxisLabelPos: 'low',
      valGridLine: { color: 'D5DDD8', size: 0.5 }, catGridLine: { style: 'none' }, barGapWidthPct: 60,
      showTitle: true, title: 'Result per unit bet', titleFontSize: 12, titleColor: H.accent4, titleFontFace: '+mn-lt',
      objectName: 'Results chart', altText: 'Bar chart, result per unit bet over 1,000,000 hands: basic strategy flat −0.47%; mimic the dealer −5.60%; basic with Martingale −1.09%; basic with Hi-Lo ramp +0.12% (not proven).',
    });
    card(s, 6.8, 1.75, 2.6, 1.45, 'Martingale callout');
    txt(s, '24%', { x: 7.05, y: 1.9, w: 2.2, h: 0.55, fontSize: 30, bold: true, fontFace: THEME.headFontFace, color: C.accent2, objectName: 'Martingale stat' });
    txt(s, 'of Martingale sessions wiped out the whole bankroll (271 of 1,122)', { x: 7.05, y: 2.45, w: 2.2, h: 0.7, fontSize: 12, color: C.accent4, objectName: 'Martingale text' });
    card(s, 6.8, 3.4, 2.6, 1.45, 'Counting callout');
    txt(s, '12×', { x: 7.05, y: 3.55, w: 2.2, h: 0.55, fontSize: 30, bold: true, fontFace: THEME.headFontFace, color: C.text2, objectName: 'Ratio stat' });
    txt(s, 'more lost copying the dealer than playing basic strategy', { x: 7.05, y: 4.1, w: 2.2, h: 0.7, fontSize: 12, color: C.accent4, objectName: 'Ratio text' });
    txt(s, '95% margins: basic ±0.23%, mimic ±0.19%, Martingale ±0.78%, Hi-Lo ±0.31% (not proven). Source: the app’s own simulator, seed 12345, 6 decks, S17, DAS, 3:2.',
      { x: 0.6, y: 4.98, w: 8.4, h: 0.4, fontSize: 10, color: C.accent4, objectName: 'Source' });
    s.addNotes('[4:10–4:55] Here’s the story in data, straight from the app’s own simulator, one million hands of each technique. Basic strategy loses just under half a percent of each bet. Copying the dealer loses 5.6 percent: about twelve times worse. The Martingale feels safe, but it still loses more than basic strategy, and in 24 percent of sessions it wiped out the entire bankroll. And card counting with a Hi-Lo bet ramp pushes the edge toward the player, plus 0.12 percent. But the app is honest: at a million hands that difference is not yet proven. It could still be luck.');
  }

  // 7 Dollars
  {
    const s = slide('Gold', 'The evidence', 'WHAT IT MEANS IN DOLLARS', 'A four-hour night at $25 a hand');
    const big = [['$47', 'expected loss playing ', 'basic strategy'], ['$560', 'expected loss ', 'copying the dealer']];
    for (let k = 0; k < 2; k++) {
      const x = 0.6 + k * 4.2;
      txt(s, big[k][0], { x, y: 1.85, w: 3.8, h: 1.2, fontSize: 72, bold: true, fontFace: THEME.headFontFace, color: C.text1, objectName: `Big number ${k + 1}` });
      txt(s, [{ text: big[k][1] }, { text: big[k][2], options: { bold: true } }], { x, y: 3.1, w: 3.8, h: 0.45, fontSize: 18, color: C.text1, objectName: `Big label ${k + 1}` });
    }
    txt(s, 'About 400 hands × $25 × the loss rate from one million simulated hands. Same cards, same night: about 12 times less lost.',
      { x: 0.6, y: 4.6, w: 8.4, h: 0.45, fontSize: 13, color: C.text1, objectName: 'Dollar note' });
    s.addNotes('[4:55–5:15] In dollars: a four-hour night is about 400 hands at 25 dollars. Playing basic strategy, Alex expects to lose about 47 dollars. Copying the dealer, about 560. Same cards, same night. That difference is the value of the app.');
  }

  // ======================= SECTION 4: THE BUSINESS =======================
  pres.addSection({ title: 'The business' });

  // 8 Money
  {
    const s = slide('Light', 'The business', 'HOW IT MAKES MONEY', 'Free to learn, paid to master');
    const tiers = [[fa.FaGift, 'FREE', 'The lab', 'Play table, Hint, Hi-Lo count and simulator. Builds the audience.'],
      [fa.FaStar, 'PRO · ABOUT $4.99 / MONTH', 'Practice to master', 'Scored drills, custom house rules (spot bad tables like 6:5 payouts), longer simulations, progress tracking.'],
      [fa.FaChalkboardTeacher, 'CLASSROOM LICENCE', 'Teach with it', 'A ready-made lab on expected value and variance for statistics courses and responsible-gambling educators.']];
    for (let k = 0; k < 3; k++) {
      const x = 0.6 + k * 2.997; const [I, tag, h, b] = tiers[k];
      card(s, x, 1.75, 2.8, 2.75, `Tier card ${k + 1}`);
      await iconDot(s, I, x + 0.25, 1.98, `Tier ${k + 1}`);
      txt(s, tag, { x: x + 0.25, y: 2.65, w: 2.4, h: 0.3, fontSize: 10, bold: true, charSpacing: 1, color: C.accent3, objectName: `Tier ${k + 1} tag` });
      txt(s, h, { x: x + 0.25, y: 2.95, w: 2.4, h: 0.4, fontSize: 18, bold: true, fontFace: THEME.headFontFace, color: C.text1, objectName: `Tier ${k + 1} heading` });
      txt(s, b, { x: x + 0.25, y: 3.4, w: 2.35, h: 1.0, fontSize: 13, color: C.accent4, objectName: `Tier ${k + 1} text` });
    }
    txt(s, 'Proposed prices. The engine already reads every house rule from one settings object, so custom rules are a small step.',
      { x: 0.6, y: 4.75, w: 8.4, h: 0.3, fontSize: 12, color: C.accent4, objectName: 'Money note' });
    s.addNotes('[5:15–5:45] How does it make money? The lab stays free; that builds the audience. A Pro plan, around 4.99 a month, adds scored practice drills, custom house rules, so you learn to spot bad tables like 6-to-5 payouts, plus longer simulations and progress tracking. And a classroom licence: statistics instructors and responsible-gambling educators get a ready-made lab for teaching expected value and variance.');
  }

  // 9 Team
  {
    const s = slide('Light', 'The business', 'WHY WE WIN · 1 OF 2', 'Built by my AI agent team');
    const team = [[fa.FaClipboardList, 'PRODUCT OWNER', 'Priya', 'Wrote the user stories and what “done” means for each.'],
      [fa.FaChessKnight, 'BLACKJACK EXPERT', 'Vic', 'Wrote the rules, strategy tables, every hint’s “why” and the benchmarks.'],
      [fa.FaDraftingCompass, 'ARCHITECT', 'Design', 'A pure game engine and a seeded shuffle, so every run can be repeated.'],
      [fa.FaCode, 'DEV + TESTER', 'Build', 'Wrote the code and tested every chart cell against Vic’s tables.']];
    const w = 2.05, gap = (8.8 - 4 * w) / 3;
    for (let k = 0; k < 4; k++) {
      const x = 0.6 + k * (w + gap); const [I, role, name, b] = team[k];
      card(s, x, 1.75, w, 2.55, `Team card ${k + 1}`);
      await iconDot(s, I, x + 0.2, 1.95, `Team ${k + 1}`);
      txt(s, role, { x: x + 0.2, y: 2.6, w: w - 0.35, h: 0.25, fontSize: 10, bold: true, charSpacing: 1, color: C.accent3, objectName: `Team ${k + 1} role` });
      txt(s, name, { x: x + 0.2, y: 2.88, w: w - 0.35, h: 0.4, fontSize: 18, bold: true, fontFace: THEME.headFontFace, color: C.text1, objectName: `Team ${k + 1} name` });
      txt(s, b, { x: x + 0.2, y: 3.3, w: w - 0.35, h: 0.95, fontSize: 12, color: C.accent4, objectName: `Team ${k + 1} text` });
    }
    txt(s, [{ text: 'Me, the founder: ', options: { bold: true, color: C.text1 } }, { text: 'the idea, the direction, reviewing the work and deploying it to Netlify.' }],
      { x: 0.6, y: 4.55, w: 8.4, h: 0.4, fontSize: 16, color: C.accent4, objectName: 'Founder line' });
    s.addNotes('[5:45–6:25] Why do we win? It starts with how this was built. I followed the course guide and acted as the founder, with a team of AI agents. Priya, the product owner, wrote the user stories. Vic, the blackjack expert, wrote the rules, the strategy tables, the sentence behind every hint, and the benchmark numbers we test against. An architect agent designed a pure game engine and a seeded shuffle, so every simulation can be repeated exactly. Developer and tester agents built it and tested every cell of the strategy chart against Vic’s tables. My job was direction, review, and deploying it to Netlify.');
  }

  // 10 Why win
  {
    const s = slide('Light', 'The business', 'WHY WE WIN · 2 OF 2', 'The only option that teaches, lets you practise and proves it');
    const head = (t, us) => ({ text: t, options: { bold: true, color: us ? C.background1 : C.accent4, fill: { color: us ? C.text2 : C.background2 } } });
    const cell = (t, us) => ({ text: t, options: { bold: !!us, color: C.text1, fill: { color: us ? 'E3EEE8' : C.background1 } } });
    const rows = [
      [head(''), head('Printed chart'), head('Video tutorial'), head('Strategy Lab', true)],
      [cell('Explains why each move is right'), cell('No'), cell('Yes'), cell('Yes', true)],
      [cell('Practise safely, no real money'), cell('No'), cell('No'), cell('Yes', true)],
      [cell('Proves a strategy with data'), cell('No'), cell('No'), cell('Yes, 1M hands', true)],
      [cell('Free to start'), cell('Yes'), cell('Yes'), cell('Yes', true)],
    ];
    s.addTable(rows, { x: 0.6, y: 1.95, w: 8.8, colW: [3.5, 1.7, 1.7, 1.9], fontSize: 14, rowH: 0.48, valign: 'middle',
      border: { type: 'solid', pt: 0.75, color: 'D5DDD8' }, margin: [0, 0.12, 0, 0.12], objectName: 'Comparison table' });
    txt(s, 'Written specifications mean the agent team can add the next feature fast.', { x: 0.6, y: 4.65, w: 8.4, h: 0.3, fontSize: 13, color: C.accent4, objectName: 'Win note' });
    s.addNotes('[6:25–6:45] So, compared with a printed chart or a video, we’re the only option that explains why, lets you practise safely, and proves the result with data, and it’s free to start. And because my agent team works from written specifications, adding the next feature is fast.');
  }

  // 11 Ask
  {
    const s = slide('Dark', 'The business', 'MY ASK', 'Try it before your next casino trip');
    txt(s, 'myproject58.netlify.app', { x: 0.6, y: 1.7, w: 8.8, h: 0.6, fontSize: 30, bold: true, fontFace: THEME.headFontFace, color: C.accent1, objectName: 'App URL',
      hyperlink: { url: 'https://myproject58.netlify.app' } });
    const asks = [['1', 'Play 20 hands with Hint on.'], ['2', 'Run one simulation of your own “system”.'], ['3', 'Tell me what would make you use it every time.']];
    for (let k = 0; k < 3; k++) {
      const x = 0.6 + k * 2.997; const [n, b] = asks[k];
      s.addShape(pres.shapes.LINE, { x, y: 2.75, w: 2.7, h: 0, line: { color: C.accent1, width: 2 }, objectName: `Ask ${n} rule` });
      txt(s, n, { x, y: 2.9, w: 1, h: 0.6, fontSize: 32, bold: true, fontFace: THEME.headFontFace, color: C.accent1, objectName: `Ask ${n} number` });
      txt(s, b, { x, y: 3.55, w: 2.6, h: 0.7, fontSize: 15, color: C.background1, objectName: `Ask ${n} text` });
    }
    txt(s, 'Thank you  ·  Rahul Bhandari', { x: 0.6, y: 4.85, w: 6, h: 0.3, fontSize: 12, color: C.accent5, objectName: 'Thanks' });
    s.addNotes('[6:45–7:00] My ask: open myproject58.netlify.app today. Play twenty hands with Hint on, run one simulation of your own system, and tell me what would make you use it before your next casino trip. Thank you.');
  }

  await pres.writeFile({ fileName: OUT });
  await applyTheme(OUT, THEME);
  console.log('written', OUT);
})().catch((e) => { console.error(e); process.exit(1); });
