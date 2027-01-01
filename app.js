// Lumaris website. Everything you may want to change is at the top.
{
const SETTINGS = {
  address: '',   // server address. Leave empty until the server is open.
  discord: 'https://discord.gg/WeGTMtZXpb',   // Discord invite link
  store: '',     // link to the VIP store
  stats: 'https://raw.githubusercontent.com/Burpld/lumaris-website/stats-data/lumaris.json',
};

// To show a picture, put it in the img folder with this name: battlebox.png, bedwars.png, prophunt.png,
// partygames.png or extraction.png (16:9). Until then the page shows the game's colour and icon.
const GAMES = [
  { id: 'battlebox', mode: 'BATTLEBOX', name: 'Battle Box', color: '#ff7b93', players: '4 to 8 players',
    short: 'Fight over 9 blocks in the middle',
    text: 'Grab a kit and run for the middle. There are 9 blocks there and your team wants all of them in its colour. You get points for kills too, and the first team to 1,500 wins.',
    facts: ['2 teams', '13 kits', '4 maps'] },
  { id: 'bedwars', mode: 'BEDWARS', name: 'Bedwars', color: '#5ab0ff', players: '8 to 16 players',
    short: 'Break their beds, keep yours',
    text: 'Everyone starts on their own team island with a bed. As long as it\'s standing you come back 5 seconds after you die, but once somebody breaks it you\'re on your last life. You get iron and gold at home. For diamonds and emeralds you have to leave your island.',
    facts: ['4 teams', 'Item shop', 'Team upgrades'] },
  { id: 'prophunt', mode: 'PROPHUNT', name: 'Prop Hunt', color: '#86f0a0', players: '4 to 12 players',
    short: 'Hide as a block',
    text: 'If you\'re a prop, you have 30 seconds to turn into a block and find a good spot before the hunters come looking. They get 5 minutes to find all of you.',
    facts: ['Greenhouse map', 'Bank map'] },
  { id: 'partygames', mode: 'PARTYGAMES', name: 'Party Games', color: '#ffd479', players: '4 to 12 players',
    short: '13 small games, up to 7 in a row',
    text: 'There are 13 of these and a match picks up to 7. You collect points in each one and the most points at the end wins, so one bad round of Spleef won\'t ruin it.',
    facts: ['Anvil Rain', 'Color Floor', 'Hole in the Wall', 'Ice Sumo', 'King of the Hill', 'Meteor Mayhem', 'Pig Derby', 'Pillars of Fortune', 'Speed Builders', 'Spleef', 'TNT Run', 'Turf Wars', 'Wool Wars'] },
  { id: 'extraction', mode: 'DESCENT', name: 'Extraction', color: '#c79bff', players: '1 player or more',
    short: 'A mine that goes down 100 floors',
    text: 'You go down a mine, dig up ore and fight whatever lives there. The deeper you go, the more your bag is worth, but you only keep it if you make it back up in the lift. Die down there and it\'s gone.',
    facts: ['100 floors', 'Bosses', 'Rivals mode with teams'] },
];

// ---------------------------------------------------------------- VIP and ranks
// perks: what each Star adds.
const STARS = [
  { icon: 'v1', color: '#e58f62', name: 'Copper', from: 1, when: 'From the first month', bots: 8, sparks: 500, crates: 1, lists: 5, drop: 1,
    perks: ['Fly in the hub', 'Nicknames with /nick', 'Private games for your party', 'Change the rules of your private games', 'Fast travel on the hub map', 'Play music with /music', 'Golden Crown and Blood Moon kill effects', 'Starlight Trail', 'Join and leave message', 'VIP role on Discord'] },
  { icon: 'v3', color: '#c9d1de', name: 'Iron', from: 3, when: 'After 3 months', bots: 12, sparks: 750, crates: 2, lists: 10, drop: 2,
    perks: ['A pet that follows you in the hub', '20 more join messages to choose from', 'Discord role in your Star colour', 'Get into a hub when it is full'] },
  { icon: 'v6', color: '#ffd479', name: 'Gold', from: 6, when: 'After 6 months', bots: 16, sparks: 1000, crates: 3, lists: 15, drop: 3,
    perks: ['Ride a horse, camel or strider in the hub', 'Let anybody in the hub join your private game', 'Fireworks when you arrive in the hub'] },
  { icon: 'v12', color: '#4fdcc8', name: 'Diamond', from: 12, when: 'After 1 year', bots: 24, sparks: 1500, crates: 4, lists: 25, drop: 4,
    perks: ['Fly a happy ghast in the hub, with friends on it', 'Diamond kill effect, win effect and trail', 'Play new maps before everybody else', 'Glowing name in the hub'] },
  { icon: 'v24', color: '#fff7cf', name: 'Netherite', from: 24, when: 'After 2 years', bots: 40, sparks: 2500, crates: 6, lists: 50, drop: 6,
    perks: ['Every cosmetic unlocked while you are VIP', 'Netherite kill effect, win effect and trail', 'Lightning when you arrive in the hub', 'Your name on the wall at the harbour'] },
];
const PRICE = { normal: 10, first: 8, friend: 5, perFriend: 0.5, lowest: 5 };

const RANKS = [
  ['member', '#a0a6b0', 'Member', 'Can play every game', 'Everyone starts here'],
  ['v6', '#ffd479', 'VIP', 'Has the perks on this page', 'Paid monthly'],
  ['content_creator', '#ff9ee0', 'Content Creator', 'Has the Gold perks for free', '<a href="#apply-content_creator">How to get it</a>'],
  ['helper', '#86f0a0', 'Helper', 'Ask them if you\'re stuck. They also check reports', '<a href="#apply-helper">How to apply</a>'],
  ['builder', '#5ab0ff', 'Builder', 'Made the hub and the maps you play on', 'Picked by the team'],
  ['admin', '#ff7b93', 'Admin', 'Deals with bans and anything that goes wrong', 'Picked by the team'],
  ['head_builder', '#5ee7ff', 'Head Builder', 'In charge of the builders', 'Picked by the team'],
  ['head_admin', '#ff4d6d', 'Head Admin', 'In charge of the staff', 'Picked by the owner'],
  ['owner', '#b388ff', 'Owner', 'Runs Lumaris', ''],
];

const RULES = [
  ['Don\'t be a jerk', 'No insulting people, no bullying, and no slurs or hate speech.'],
  ['Don\'t spam', 'That includes ads and links to other servers.'],
  ['No threats or leaking', 'Don\'t post anybody\'s private info, and keep your own to yourself.'],
  ['Kids play here too', 'So keep your name, pictures and chat okay for them.'],
  ['No cheating', 'And if you\'re banned, don\'t come back on another account.'],
  ['Problem with staff or a ban?', 'Open a ticket on the Discord and tell us what happened.'],
];

// The people who made Lumaris, for the front page: name, rank, Minecraft id. Most important first.
// The ones with a rank stand in the front row, playtesters stand behind them.
const TEAM = [
  ['Burpld', 'owner', 'a431e6ae-6c3c-40d8-8e24-cfe6d20e3a5e'],
  ['SatelliteState', 'head_admin', 'ce46812c-db95-4211-9736-c04ae2b339ee'],
  ['BuffDiglet', 'head_builder', '41abc242-eb6e-4d76-b800-703d5938ce60'],
  ['Sergio_Aguero', 'admin', '1339f5f3-93ef-4a86-9087-fd6ef8595478'],
  ['ClodsireWooping', 'admin', '57dc7fc1-140c-446a-8774-d71d9b69b22d'],
  ['NearFireKing', 'builder', 'e0aba0f3-9eb8-49ec-93b4-9b6bd15c5466'],
  ['TheMilkman041', 'builder', '984878f4-4d87-4840-a726-af1056ec6d48'],
  ['KazikeKirigaya', 'helper', '5450c461-bbba-4e92-9fb0-db690b42f180'],
  ['Taohno', 'helper', 'a24ade66-c510-4677-a4a6-ba07637ef31b'],
  ['Milkcrate_Menace', 'helper', '2dbb925c-97d2-437c-a899-99fe3c09b5ec'],
  ['hudsonpikachu', 'content_creator', 'cee75dea-5b0d-4a04-9966-4c89b381a82f'],
  ['Matrik14', 'playtester', 'be447d19-a797-4ab9-9269-ef86e167131c'],
  ['Case_ohh', 'playtester', 'c6bc33ac-93c1-4585-9238-68b3cd0d17e3'],
  ['drdistructor101', 'playtester', 'fbd30704-b81a-4ec7-b008-def9b6e92683'],
  ['RedBu', 'playtester', '7399238f-6026-4553-b883-9993394ee0fd'],
  ['ErbyGerby', 'playtester', '74e10429-be6c-48a9-95dc-c9baf470e678'],
  ['iLikeSniper21', 'playtester', '5ffdb00a-9557-4919-be8a-7984304a3167'],
  ['septich09080', 'playtester', '3cb4dc9a-ca9d-4782-a7ce-952658a83a4d'],
  ['Mikayel4213', 'playtester', '2b926145-85c7-4c25-8ffa-a8056ce91ea9'],
  ['Autristan', 'playtester', '0658e184-48ed-46af-85e3-a47ecca95142'],
  ['DysfunctionalSam', 'playtester', 'db79434c-15e0-4e6b-89f6-4009bc64be95'],
  ['Jden_15', 'playtester', '08f2ab31-4ee1-4953-99da-7970afb52ba3'],
  ['S2Enriko', 'playtester', '35571d31-d446-48e8-8736-86c4624ddd77'],
  ['Huestar_', 'playtester', 'd8d38b06-a365-4947-ac97-3e473dc35678'],
];

// What you need for Content Creator and Helper, and what to write when you apply.
const APPLY = [
  { icon: 'content_creator', color: '#ff9ee0', name: 'Content Creator',
    text: 'For people who make videos or stream. You get the rank and the Gold VIP perks for free.',
    need: ['One of these: 250 YouTube subscribers, 500 TikTok followers, or about 10 viewers on your Twitch streams', 'At least 2 videos or streams on Lumaris in the last month', 'The channel is yours', 'No cheating in your videos'],
    send: ['Your Minecraft name', 'A link to your channel', 'Links to your Lumaris videos or streams'],
    end: 'If you stop making Lumaris videos, you go back to the rank you had before.' },
  { icon: 'helper', color: '#86f0a0', name: 'Helper',
    text: 'Helpers answer questions in chat and check reports. It\'s unpaid, and you can stop whenever you want.',
    need: ['You\'re 14 or older', 'You\'ve played here for at least 2 weeks', 'No bans or mutes in the last 3 months', 'You\'re on a few times a week', 'You\'re on our Discord'],
    send: ['Your Minecraft name and age', 'Your time zone and when you usually play', 'Why you want to be a Helper', 'What you\'d do if two players were fighting in chat'],
    end: 'Asking us about it every day won\'t make it faster. If it\'s a no, you can try again after a month.' },
];

const QUESTIONS = [
  ['Is it free?', 'Yes, you can play every game for free. VIP is extra.'],
  ['Can I join on Bedrock, a phone or a console?', 'No, only Minecraft Java Edition.'],
  ['Do I have to buy VIP to win?', 'No. VIP never makes you stronger in a game.'],
  ['How do I play with friends?', 'Make a party with /party and then their name. When you join a game, your party comes with you.'],
  ['I got banned and I think it\'s wrong.', 'Open a "Ban or mute appeal" ticket on the Discord and say what happened.'],
  ['I found a bug. Where do I send it?', 'Open a "Bug" ticket on the Discord and tell us which game it was in.'],
];

// ---------------------------------------------------------------- helpers
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const num = n => Number(n || 0).toLocaleString('en');
const money = n => '$' + (n % 1 ? n.toFixed(2) : n);
const face = p => `<img src="https://mc-heads.net/avatar/${encodeURIComponent(p.uuid)}/40" width="40" height="40" alt="" loading="lazy">`;
const link = name => '#player-' + encodeURIComponent(name);
const clock = ms => { const s = ms / 1000, m = Math.floor(s / 60); return m ? `${m}:${(s % 60).toFixed(1).padStart(4, '0')}` : s.toFixed(1) + ' s'; };
function icon(key, color, size) {
  const rgb = [1, 3, 5].map(i => parseInt(color.slice(i, i + 2), 16)), rows = ICONS[key] || ICONS.member;
  const px = rows.map((r, y) => [...r].map((c, x) => {
    if (c === '.') return '';
    const v = parseInt(c, 16) / 15, fill = v < 0.12 ? '#0e0e16' : `rgb(${rgb.map(n => Math.round(n * v))})`;
    return `<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${fill}"/>`;
  }).join('')).join('');
  return `<svg class="i" viewBox="0 0 ${rows[0].length} ${rows.length}" width="${size}" height="${size}" aria-hidden="true">${px}</svg>`;
}

// blocky edge between two colours, like the top of a Minecraft hill
let edges = 0;
function edge(top, bottom) {
  let n = ++edges * 7919 % 233280 + 1, h = 2, px = '';
  for (let x = 0; x < 120; x++) { n = (n * 9301 + 49297) % 233280; const v = n / 233280; if (v < 0.5) h = Math.max(1, Math.min(4, h + (v < 0.25 ? 1 : -1))); px += `<rect x="${x}" y="${4 - h}" width="1.05" height="${h + 1}"/>`; }
  return `<div class="edge" style="background:${top}"><svg viewBox="0 0 120 4" preserveAspectRatio="xMinYMax slice" fill="${bottom}" shape-rendering="crispEdges" aria-hidden="true">${px}</svg></div>`;
}
// The ground on the front page: grass, dirt, then stone. One square is 20 screen pixels.
const SOIL = { grass: ['#6fae3c', '#639f35', '#7cbb45'], dirt: ['#7a5636', '#6b4a2e', '#85603e', '#74512f'], stone: ['#6f6f74', '#66666b', '#77777c', '#6b6b70'] };
function dig() {
  const box = document.querySelector('.earth'); if (!box) return;
  const c = box.querySelector('canvas'), w = Math.ceil(box.clientWidth / 20), h = Math.ceil(box.clientHeight / 20), g = c.getContext('2d');
  if (c.width === w && c.height === h) return;
  c.width = w; c.height = h; c.style.width = w * 20 + 'px'; c.style.height = h * 20 + 'px';
  let n = 77, u = 0; const next = () => (n = (n * 9301 + 49297) % 233280) / 233280, pick = l => l[Math.floor(next() * l.length)];
  for (let x = 0; x < w; x++) {
    if (next() < .45) u = Math.max(-2, Math.min(2, u + (next() < .5 ? 1 : -1)));
    const top = 1 + Math.floor(next() * 2);
    for (let y = 0; y < h; y++) { g.fillStyle = pick(y < top ? SOIL.grass : y < 11 + u ? SOIL.dirt : SOIL.stone); g.fillRect(x, y, 1, 1); }
  }
}
addEventListener('resize', dig);
const DARK = '#242427', LOW = '#1b1b1e', TEAL = '#1c5a63';
const body = (p, h) => `<img src="https://mc-heads.net/body/${encodeURIComponent(p.uuid)}/${h}" alt="" height="${h}">`;
const podium = (rows, value) => `<div class="podium">${[1, 0, 2].filter(i => rows[i]).map(i => `<a href="${link(rows[i].name)}" class="p${i + 1}">${body(rows[i], 170)}<div><b>${i + 1}</b><strong>${esc(rows[i].name)}</strong><span>${value(rows[i])}</span></div></a>`).join('')}</div>`;

// ---------------------------------------------------------------- stats
let data = null, failed = false;
const players = () => Object.values(data?.players || {});
function board(id) {
  const ready = data?.leaderboards?.[id];
  if (ready) return ready;
  const g = GAMES.find(x => x.id === id); // older stats file: work it out from the profiles
  return g ? players().filter(p => p.modes?.[g.mode]?.games).map(p => ({ name: p.name, uuid: p.uuid, ...p.modes[g.mode] }))
    .sort((a, b) => id === 'extraction' ? b.wins - a.wins : b.elo - a.elo) : [];
}
const BOARDS = {
  level: { name: 'Level', color: '#ffd479', cols: ['', 'XP', 'Level'], row: r => ['', num(r.xp), num(r.level)] },
  battlebox: { cols: ['Kills', 'Wins', 'Elo'], row: r => [num(r.kills), num(r.wins), num(r.elo)] },
  bedwars: { cols: ['Kills', 'Wins', 'Elo'], row: r => [num(r.kills), num(r.wins), num(r.elo)] },
  prophunt: { cols: ['Points', 'Elo', 'Wins'], row: r => [num(r.points), num(r.elo), num(r.wins)] },
  partygames: { cols: ['Points', 'Elo', 'Wins'], row: r => [num(r.points), num(r.elo), num(r.wins)] },
  extraction: { cols: ['Kills', 'Deaths', 'Got out'], row: r => [num(r.kills), num(r.losses), num(r.wins)] },
  parkour: { name: 'Parkour', color: '#c9d1de', cols: ['', '', 'Best time'], row: r => ['', '', clock(r.ms)] },
};
for (const g of GAMES) Object.assign(BOARDS[g.id], { name: g.name, color: g.color });
const waiting = () => `<p class="mut">${failed ? "Can't get the stats right now. Try again in a minute." : 'Loading...'}</p>`;

// ---------------------------------------------------------------- pages
const PAGES = [['home', 'Home'], ['games', 'Games'], ['leaderboards', 'Leaderboards'], ['vip', 'Ranks'], ['apply', 'Apply'], ['rules', 'Rules']];
let tab = 'level', star = 2, friends = 3;

const draw = {
  home() {
    const row = list => { const out = []; list.forEach((p, i) => i % 2 ? out.push(p) : out.unshift(p)); return out; }; // first one in the middle, the rest outwards
    const rank = id => RANKS.find(r => r[0] === id) || ['', '#fff', 'Playtester'], on = data?.online || 0;
    const crowd = (list, cls) => `<div class="line ${cls}">${row(list).map(([name, r, uuid]) => `<a href="${link(name)}" aria-label="${esc(name)}, ${rank(r)[2]}"><span>${esc(name)}<i style="color:${rank(r)[1]}">${rank(r)[2]}</i></span>${body({ uuid }, 210)}</a>`).join('')}</div>`;
    return `<section class="sky"><div>
      <h1>Lumaris</h1>
      <p class="lead">A Minecraft server with Battle Box, Bedwars, Prop Hunt, Party Games and a very deep mine.</p>
      ${SETTINGS.address ? `<p class="lead"><b>${esc(SETTINGS.address)}</b></p><p><button class="btn dark" id="copy">Copy address</button></p>` : ''}
      ${SETTINGS.discord ? `<p><a class="btn dark" href="${esc(SETTINGS.discord)}">Join the Discord</a></p>` : ''}
      <p>${SETTINGS.address ? (on ? on + (on === 1 ? ' person is' : ' people are') + ' playing right now.' : '') : "We're not open yet. When we are, we'll post the address on the Discord."}</p>
    </div><div class="crowd">${crowd(TEAM.filter(p => p[1] === 'playtester'), 'back')}${crowd(TEAM.filter(p => p[1] !== 'playtester'), 'front')}</div></section>
    <div class="earth"><canvas aria-hidden="true"></canvas><section class="dirt"><p class="cap"><span>These are the people who made Lumaris. Staff and builders are in front, and our playtesters are behind them.</span></p>
      <div class="list">${GAMES.map(g => `<a href="#games-${g.id}" style="--c:${g.color}">${icon(g.id, g.color, 64)}<b>${g.name}</b><span>${g.short}</span><i>${g.players}</i></a>`).join('')}</div></section></div>`;
  },

  games() {
    return GAMES.map((g, i) => `<section id="games-${g.id}" class="band ink" style="--c:${g.color};background:${g.color}"><div class="game${i % 2 ? ' flip' : ''}">
      <div class="pic">${icon(g.id, g.color, 170)}<img src="img/${g.id}.png" alt="${g.name}" onerror="this.remove()"></div>
      <div>${i ? '<h2>' + g.name + '</h2>' : '<h1>' + g.name + '</h1>'}<p>${g.text}</p><ul class="facts"><li>${g.players}</li>${g.facts.map(f => `<li>${f}</li>`).join('')}</ul><a href="#leaderboards-${g.id}">See the leaderboard</a></div></div></section>${edge(g.color, GAMES[i + 1]?.color || '#151517')}`).join('');
  },

  leaderboards() {
    const b = BOARDS[tab], rows = board(tab).slice(0, 100);
    return `<section class="band ink" style="--c:${b.color};background:${b.color}"><h1>Leaderboards</h1><div class="tabs">${Object.entries(BOARDS).map(([k, v]) => `<button data-tab="${k}" aria-pressed="${k === tab}">${v.name}</button>`).join('')}</div>
      ${rows.length ? podium(rows, r => ({ level: 'Level ' + num(r.level), extraction: 'Got out ' + num(r.wins) + (r.wins === 1 ? ' time' : ' times'), parkour: clock(r.ms || 0) }[tab] || b.row(r)[2] + ' ' + b.cols[2].toLowerCase().replace('elo', 'Elo'))) : data ? '<p>Nobody\'s on this board yet, so first place is free.</p>' : waiting()}</section>${edge(b.color, DARK)}
      <section style="--c:${b.color}"><div class="board">${rows.length ? `<div class="head"><i></i><i></i><i></i>${b.cols.map((c, i) => `<span class="${i < 2 ? 'x' : ''}">${c}</span>`).join('')}</div>` +
        `<div>${rows.map((r, i) => `<a class="row" href="${link(r.name)}"><span class="n">${i + 1}</span>${face(r)}<b>${esc(r.name)}</b>${b.row(r).map((v, j) => `<span class="${j < 2 ? 'x' : 'v'}">${v}</span>`).join('')}</a>`).join('')}</div>` : ''}</div></section>`;
  },

  player(name) {
    if (!data) return `<section>${waiting()}</section>`;
    const p = players().find(x => x.name.toLowerCase() === name.toLowerCase());
    if (!p) return `<section><h1>${esc(name)}</h1><p>We don't know anyone with that name. Check the spelling. They might also have never joined, or hidden their stats.</p><a href="#leaderboards">Leaderboards</a></section>`;
    const played = GAMES.filter(g => p.modes?.[g.mode]?.games);
    const last = GAMES.flatMap(g => (p.matches?.[g.mode] || []).map(m => ({ ...m, g }))).sort((a, b) => b.t - a.t).slice(0, 12);
    const stat = (t, v) => `<dt>${t}</dt><dd>${v}</dd>`;
    const fav = played.slice().sort((x, y) => p.modes[y.mode].games - p.modes[x.mode].games)[0]?.color || '#ffd479';
    return `<section class="band ink" style="background:${fav}"><div class="who"><img src="https://mc-heads.net/body/${encodeURIComponent(p.uuid)}/250" alt="Skin of ${esc(p.name)}"><div>
      <h1>${esc(p.name)}</h1><p>${p.online ? 'Online now' : p.lastSeen ? 'Last seen ' + new Date(p.lastSeen).toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Offline'}${p.vip ? ', VIP' : ''}</p>
      <h3>Level ${num(p.level)}</h3><div class="xp"><i style="width:${Math.min(100, 100 * p.xpInto / (p.xpNeeded || 1))}%"></i></div>
      <p style="margin:8px 0 0">${num(p.xpInto)} of ${num(p.xpNeeded)} XP to the next level. ${num(p.cosmetics?.length)} of ${num(data.cosmeticCatalog?.length)} cosmetics${p.parkour ? '. Parkour ' + clock(p.parkour.ms) + ', place ' + p.parkour.rank : ''}</p></div></div></section>${edge(fav, LOW)}
    <section class="low"><h2>Games</h2>${played.length ? `<div class="cards">${played.map(g => { const m = p.modes[g.mode], x = g.id === 'extraction'; return `<article style="--c:${g.color}"><header><span>${g.name}</span><span>${m.rank ? 'Place ' + m.rank : ''}</span></header><dl>${
        x ? stat('Runs', num(m.games)) + stat('Got out', num(m.wins)) + stat('Died', num(m.losses)) + stat('Kills', num(m.kills))
          : stat('Elo', num(m.elo)) + stat('Wins', num(m.wins)) + stat('Losses', num(m.losses)) + (g.id === 'partygames' ? stat('Rounds won', num(m.kills)) : stat('Kills', num(m.kills)) + stat('Deaths', num(m.deaths)))}</dl></article>`; }).join('')}</div>` : '<p class="mut">Hasn\'t played any games yet.</p>'}</section>
    ${last.length ? `<section><h2>Last matches</h2><div class="last">${last.map(m => `<div style="--c:${m.g.color}"><b>${m.g.name}: ${m.g.id === 'extraction' ? (m.w ? 'got out' : 'died') : m.pl ? 'place ' + m.pl : m.w ? 'won' : 'lost'}</b><small>${new Date(m.t).toLocaleDateString('en', { day: 'numeric', month: 'short' })}${m.e ? ', ' + (m.e > 0 ? '+' : '') + m.e + ' Elo' : ''}</small></div>`).join('')}</div></section>` : ''}`;
  },

  vip() {
    return `<div id="stars"></div>
    <section class="low"><div class="two"><div><h2>Price</h2><div class="price">${money(PRICE.normal)} <small>US a month</small></div>
        <p style="margin-top:14px">Your first month is ${money(PRICE.first)}. We also drop it to ${money(PRICE.first)} when there's an event sale, and you get that price even if you already have VIP.</p>
        ${SETTINGS.store ? `<a class="btn" href="${esc(SETTINGS.store)}">Get VIP</a>` : '<p><b>You can\'t buy VIP yet.</b></p>'}</div>
      <div><h2>Or use Lumens</h2><div class="price">100 <small>Lumens for 30 days</small></div><p style="margin-top:14px">You do this in the game. It counts as a month for your Star, the same as paying.</p></div></div></section>${edge(LOW, DARK)}
    <section id="vip-codes"><h2>Friend codes</h2><p>Every VIP who pays the normal price gets a code to give to friends. It makes VIP cheaper for both of you.</p>
      <ol class="how"><li><b>1</b><p>You give your code to a friend who never had VIP.</p></li><li><b>2</b><p>They type it in when they buy VIP and pay ${money(PRICE.friend)} a month, not ${money(PRICE.normal)}.</p></li><li><b>3</b><p>Your own price goes down by 50 cents a month.</p></li></ol>
      <div class="two"><div><h3>What you pay</h3><p>Move the slider to see it. It counts friends who are paying right now, so if one of them stops, your price goes up by 50 cents again.</p>
        <div class="pals" id="pals"></div>
        <label for="friends" id="flabel"></label><input type="range" id="friends" min="0" max="10" value="${friends}"><div class="price" id="yours"></div>
        <p style="margin-top:14px">With 10 friends you pay ${money(PRICE.lowest)}, and that's the lowest it goes. You can still give your code to more people.</p></div>
      <div><h3>What your friend pays</h3><div class="price">${money(PRICE.friend)} <small>US a month</small></div>
        <p style="margin-top:14px">It stays ${money(PRICE.friend)} for as long as they keep paying. Because it's half price, they stay on the Copper Star and don't get a code of their own.</p>
        <p>Codes and sales don't add up. You just get whichever price is lower.</p></div></div></section>${edge(DARK, LOW)}
    <section class="low"><div class="two"><div><h2>If you stop paying</h2><p>You drop one Star for every month you don't pay, until you're back to Member. Netherite hangs on for two months before it drops.</p>
        <p>You keep the perks of whatever Star you're on. The monthly Sparks and crates stop right away, and so does your friend code. Come back later and you carry on from the Star you had left.</p></div>
      <div><h3>Months until you're back to Member</h3><div class="steps">${STARS.slice().reverse().map((s, i, all) => { const seq = all.slice(i).flatMap(t => t.name === 'Netherite' ? [t, t] : [t]); return `<div><b>${s.name}: ${s.drop}</b><i>${seq.map(t => `<s style="--c:${t.color}">${icon(t.icon, t.color, 24)}</s>`).join('')}${'<s style="--c:transparent"></s>'.repeat(6 - seq.length)}</i></div>`; }).join('')}</div></div></div></section>${edge(LOW, DARK)}
    <section id="ranks"><h2>All ranks</h2><div class="ranks">${RANKS.map(([k, c, n, d, h]) => `<div style="--c:${c}"><div class="sq">${icon(k, c, 48)}</div><div><b>${n}</b><p>${d}</p>${h ? `<span>${h}</span>` : ''}</div></div>`).join('')}</div></section>`;
  },

  apply() {
    return APPLY.map((a, i) => `<section id="apply-${a.icon}" class="band ink" style="--c:${a.color};background:${a.color}"><div class="role"><div class="sq">${icon(a.icon, a.color, 110)}</div><div>${i ? '<h2>' : '<h1>'}${a.name}${i ? '</h2>' : '</h1>'}<p>${a.text}</p></div></div></section>${edge(a.color, DARK)}
      <section style="--c:${a.color}"><div class="two"><div><h3>What you need</h3><ul class="perks one">${a.need.map(x => `<li>${x}</li>`).join('')}</ul></div>
      <div><h3>How to apply</h3><p>Open a "Help" ticket on the Discord and send us:</p><ul class="perks one">${a.send.map(x => `<li>${x}</li>`).join('')}</ul><p class="mut" style="margin:14px 0 18px">${a.end}</p>${SETTINGS.discord ? `<a class="btn" href="${esc(SETTINGS.discord)}">Open the Discord</a>` : ''}</div></div></section>${edge(DARK, APPLY[i + 1]?.color || '#151517')}`).join('');
  },

  rules() {
    const cols = ['#ff7b93', '#5ab0ff', '#86f0a0', '#ffd479', '#c79bff', '#4fdcc8'];
    return `<section class="band" style="background:${TEAL}"><h1>Rules</h1><p class="lead">These count in the game and on the Discord.</p></section>${edge(TEAL, DARK)}<section><ol class="rules">${RULES.map(([t, x], i) => `<li style="--c:${cols[i]}"><b>${i + 1}</b><div><h3>${t}</h3><p>${x}</p></div></li>`).join('')}</ol>${SETTINGS.discord ? `<p style="margin-top:20px"><a class="btn" href="${esc(SETTINGS.discord)}">Join the Discord</a></p>` : ''}</section>${edge(DARK, LOW)}
    <section class="low" id="rules-questions"><h2>Questions</h2><dl class="qa">${QUESTIONS.map(([q, a]) => `<div><dt>${q}</dt><dd>${a}</dd></div>`).join('')}</dl></section>`;
  },
};

function drawStars() {
  const s = STARS[star];
  $('stars').innerHTML = `<section class="band ink" style="--c:${s.color};background:${s.color}"><h1>VIP</h1><p class="lead">There's only one VIP to buy. The longer you have it, the better your Star gets, and the perks with it. None of them help you win.</p>
    <div class="pick">${STARS.map((x, i) => `<button data-star="${i}" aria-pressed="${i === star}" style="--c:${x.color}">${icon(x.icon, x.color, 52)}<div><b>${x.name}</b><span>${x.when}</span></div></button>`).join('')}</div></section>${edge(s.color, DARK)}
    <section style="--c:${s.color}"><div class="show"><div class="big">${icon(s.icon, s.color, 190)}<div class="chat">${icon(s.icon, s.color, 20)}<b>VIP</b> YourName: gg</div></div>
    <div><h2>${s.name} Star</h2><div class="nums">${[[s.bots, 'bots in private games'], [num(s.sparks), 'Sparks a month'], [s.crates, s.crates > 1 ? 'Lumen Crates a month' : 'Lumen Crate a month'], [s.lists, 'music lists']].map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>
    <ul class="perks">${s.perks.map(p => `<li>${p}</li>`).join('')}${star ? `<li class="all">And all the stuff before it</li>` : ''}</ul></div></div></section>${edge(DARK, LOW)}`;
}
function drawPrice() {
  $('flabel').textContent = friends === 1 ? '1 friend paying' : friends + ' friends paying';
  $('pals').innerHTML = Array.from({ length: 10 }, (_, i) => icon('pal', i < friends ? '#86f0a0' : '#55555b', 30)).join('');
  $('yours').innerHTML = `${money(Math.max(PRICE.lowest, PRICE.normal - PRICE.perFriend * friends))} <small>US a month for you</small>`;
}

// ---------------------------------------------------------------- which page is open
function show(jump) {
  let hash; try { hash = decodeURIComponent(location.hash.slice(1)); } catch { hash = ''; }
  hash = hash || 'home';
  const cut = hash.indexOf('-'), rest = cut < 0 ? '' : hash.slice(cut + 1); let page = cut < 0 ? hash : hash.slice(0, cut);
  if (page === 'ranks') page = 'vip';
  if (!draw[page]) page = 'home';
  if (page === 'leaderboards' && BOARDS[rest]) tab = rest;
  edges = 0;
  $('nav').innerHTML = PAGES.map(([k, t]) => `<a href="#${k}"${k === page ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  $('page').innerHTML = draw[page](rest);
  document.title = page === 'home' ? 'Lumaris' : (page === 'player' ? rest : PAGES.find(p => p[0] === page)[1]) + ' - Lumaris';
  if (page === 'vip') { drawStars(); drawPrice(); }
  if (page === 'home') dig();
  if (jump) { const at = document.getElementById(hash); at ? at.scrollIntoView() : scrollTo(0, 0); }
}
document.addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.tab) { tab = b.dataset.tab; show(); document.querySelector(`[data-tab="${tab}"]`).focus({ preventScroll: true }); }
  if (b.dataset.star) { star = +b.dataset.star; drawStars(); document.querySelector(`[data-star="${star}"]`).focus({ preventScroll: true }); }
  if (b.id === 'copy') { try { await navigator.clipboard.writeText(SETTINGS.address); b.textContent = 'Copied'; } catch { b.textContent = SETTINGS.address; } }
});
document.addEventListener('input', e => { if (e.target.id === 'friends') { friends = +e.target.value; drawPrice(); } });
$('find').addEventListener('submit', e => { e.preventDefault(); const n = $('who').value.trim(); if (n) location.hash = link(n); });
addEventListener('hashchange', () => show(true));

async function load() {
  try {
    const r = await fetch(SETTINGS.stats, { cache: 'no-cache' }); if (!r.ok) throw r.status;
    const first = !data; data = await r.json(); failed = false;
    $('names').innerHTML = players().map(p => `<option value="${esc(p.name)}">`).join('');
    $('fresh').textContent = 'Stats from ' + new Date(data.updated).toLocaleString('en', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
    if (!/^#(vip|ranks|apply|rules|games)/.test(location.hash) && (SETTINGS.address || !document.querySelector('.earth'))) show(first && location.hash.length > 1);
  } catch { failed = true; if (!data && !/^#(vip|ranks|apply|rules|games)/.test(location.hash) && !document.querySelector('.earth')) show(); }
}
show(true); load(); setInterval(load, 120000);
}
