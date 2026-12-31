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
    short: 'Two teams fight over nine blocks.',
    text: 'Two teams, one small arena and nine blocks in the middle. Fill the middle with your colour or knock out the other team to win the round.',
    facts: ['Two teams', '13 kits', '4 maps'] },
  { id: 'bedwars', mode: 'BEDWARS', name: 'Bedwars', color: '#5ab0ff', players: '8 to 16 players',
    short: 'Guard your bed, break the others.',
    text: 'Every team has an island and a bed. As long as your bed stands you come back after 5 seconds. Collect iron, gold, diamonds and emeralds, buy gear and take out the other beds.',
    facts: ['Four teams', 'Shop and team upgrades'] },
  { id: 'prophunt', mode: 'PROPHUNT', name: 'Prop Hunt', color: '#86f0a0', players: '4 to 12 players',
    short: 'Hide as a block, or go looking.',
    text: 'Props turn into something from the map and hide in plain sight. Hunters have to find them before the time runs out.',
    facts: ['Props and hunters', 'Greenhouse and Bank'] },
  { id: 'partygames', mode: 'PARTYGAMES', name: 'Party Games', color: '#ffd479', players: '4 to 12 players',
    short: '13 quick games, one winner.',
    text: 'Short games one after another, with points for each. Most points at the end wins.',
    facts: ['Anvil Rain', 'Color Floor', 'Hole in the Wall', 'Ice Sumo', 'King of the Hill', 'Meteor Mayhem', 'Pig Derby', 'Pillars of Fortune', 'Speed Builders', 'Spleef', 'TNT Run', 'Turf Wars', 'Wool Wars'] },
  { id: 'extraction', mode: 'DESCENT', name: 'Extraction', color: '#c79bff', players: 'Alone or with friends',
    short: 'Dig deep and get out alive.',
    text: 'Take the lift down from the camp, mine ore and fight what lives there. The deeper you go, the more your bag is worth, but you only keep it if you make it back up.',
    facts: ['100 floors', 'Bosses', 'Rivals: team against team'] },
];

// ---------------------------------------------------------------- VIP and ranks
// perks: what each star adds. Every star keeps the perks of the ones before it.
const STARS = [
  { icon: 'v1', color: '#e58f62', name: 'Copper', from: 1, when: 'From the first month', bots: 8, sparks: 500, crates: 1, lists: 5, drop: 1,
    perks: ['Fly in the hub', 'Nicknames with /nick', 'Private games for your party', 'Change the rules of your private games', 'Fast travel on the hub map', 'Play music with /music', 'Golden Crown and Blood Moon kill effects', 'Starlight Trail', 'Join and leave message', 'VIP role on Discord'] },
  { icon: 'v3', color: '#c9d1de', name: 'Iron', from: 3, when: 'After 3 months', bots: 12, sparks: 750, crates: 2, lists: 10, drop: 2,
    perks: ['A pet that follows you in the hub', '20 more join messages to choose from', 'Discord role in your star colour', 'Get into a hub when it is full'] },
  { icon: 'v6', color: '#ffd479', name: 'Gold', from: 6, when: 'After 6 months', bots: 16, sparks: 1000, crates: 3, lists: 15, drop: 3,
    perks: ['Ride a horse, camel or strider in the hub', 'Let anybody in the hub join your private game', 'Fireworks when you arrive in the hub'] },
  { icon: 'v12', color: '#4fdcc8', name: 'Diamond', from: 12, when: 'After 1 year', bots: 24, sparks: 1500, crates: 4, lists: 25, drop: 4,
    perks: ['Fly a happy ghast in the hub, with friends on it', 'Diamond kill effect, win effect and trail', 'Play new maps before everybody else', 'Glowing name in the hub'] },
  { icon: 'v24', color: '#fff7cf', name: 'Nether', from: 24, when: 'After 2 years', bots: 40, sparks: 2500, crates: 6, lists: 50, drop: 6,
    perks: ['Every cosmetic unlocked while you are VIP', 'Nether kill effect, win effect and trail', 'Lightning when you arrive in the hub', 'Your name on the wall at the harbour'] },
];
const PRICE = { normal: 10, first: 8, friend: 5, perFriend: 0.5, lowest: 5 };

const RANKS = [
  ['member', '#a0a6b0', 'Member', 'Plays every game', 'Join the server'],
  ['v6', '#ffd479', 'VIP', 'Gets everything on this page', 'Monthly'],
  ['content_creator', '#ff9ee0', 'Content Creator', 'Gets the Gold perks', 'Makes videos or streams about Lumaris'],
  ['helper', '#86f0a0', 'Helper', 'Answers questions and handles reports', 'Picked by the team'],
  ['builder', '#5ab0ff', 'Builder', 'Builds the hub and the maps', 'Picked by the team'],
  ['admin', '#ff7b93', 'Admin', 'Handles bans and problems', 'Picked by the team'],
  ['head_builder', '#5ee7ff', 'Head Builder', 'Leads the builders', 'Picked by the team'],
  ['head_admin', '#ff4d6d', 'Head Admin', 'Leads the staff', 'Picked by the owner'],
  ['owner', '#b388ff', 'Owner', 'Runs Lumaris', ''],
];

const RULES = [
  ['Be kind', 'No insults, bullying, slurs or hate speech.'],
  ['Keep chat clean', 'No spam, adverts or links to other servers.'],
  ['Stay safe', 'No threats, and never share private details.'],
  ['Keep it suitable for everyone', 'This includes names and pictures.'],
  ['No cheating', 'And no second account to get around a ban.'],
  ['Problem with staff or a ban?', 'Open a ticket on our Discord.'],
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
const waiting = () => `<p class="mut">${failed ? "The stats can't be loaded right now. Try again in a minute." : 'Loading the stats.'}</p>`;

// ---------------------------------------------------------------- pages
const PAGES = [['home', 'Home'], ['games', 'Games'], ['leaderboards', 'Leaderboards'], ['vip', 'Ranks'], ['rules', 'Rules']];
let tab = 'level', star = 2, friends = 3;

const draw = {
  home() {
    const top = board('level').slice(0, 5), games = data ? Object.values(data.byMode || {}).reduce((a, b) => a + b, 0) : 0;
    return `<section><div class="hero"><div>
      <h1>Lumaris</h1>
      <p>A Minecraft server with five games: Battle Box, Bedwars, Prop Hunt, Party Games and Extraction. Play with friends or on your own.</p>
      <div class="now">${[['Online', data?.online], ['In a game', data && games], ['Players so far', data?.totalPlayers]].map(([t, n]) => `<div><b>${n == null ? '-' : num(n)}</b>${t}</div>`).join('')}</div>
      ${SETTINGS.address
        ? `<div class="join"><p><b>${esc(SETTINGS.address)}</b></p><p>Minecraft Java. Add it under Multiplayer.</p></div><p style="margin-top:12px"><button class="btn" id="copy">Copy address</button></p>`
        : `<div class="join"><p><b>Not open yet</b></p><p>The address will be posted on our Discord when we open.</p></div>`}
      ${SETTINGS.discord ? `<p style="margin-top:12px"><a class="btn" href="${esc(SETTINGS.discord)}">Join the Discord</a></p>` : ''}
    </div><div><h2>Highest levels</h2>
      ${top.length ? top.map((r, i) => `<a class="row" href="${link(r.name)}"><span class="n">${i + 1}</span>${face(r)}<b>${esc(r.name)}</b><span class="v">${num(r.level)}</span></a>`).join('') : waiting()}
      <p style="margin-top:12px"><a href="#leaderboards">All leaderboards</a></p></div></div></section>
    <section class="low"><h2>The games</h2><div class="games">${GAMES.map(g => `<a href="#games-${g.id}" style="--c:${g.color}"><div class="sq">${icon(g.id, g.color, 60)}</div><div><b>${g.name}</b><span>${g.short}</span></div></a>`).join('')}</div></section>`;
  },

  games() {
    return `<section style="padding-bottom:0"><h1>Games</h1></section>` + GAMES.map((g, i) => `<section id="games-${g.id}" class="${i % 2 ? 'low' : ''}" style="--c:${g.color}"><div class="game">
      <div class="pic">${icon(g.id, g.color, 110).replace('<svg', '<svg style="background:#1b1b1e;padding:16px;box-sizing:content-box"')}<img src="img/${g.id}.png" alt="${g.name}" onerror="this.remove()"></div>
      <div><h2>${g.name}</h2><p>${g.text}</p><ul class="facts"><li>${g.players}</li>${g.facts.map(f => `<li>${f}</li>`).join('')}</ul><a href="#leaderboards-${g.id}">${g.name} leaderboard</a></div></div></section>`).join('');
  },

  leaderboards() {
    const b = BOARDS[tab], rows = board(tab).slice(0, 100);
    return `<section style="--c:${b.color}"><h1>Leaderboards</h1><div class="tabs">${Object.entries(BOARDS).map(([k, v]) => `<button data-tab="${k}" aria-pressed="${k === tab}">${v.name}</button>`).join('')}</div>
      <div class="board">${rows.length ? `<div class="head"><i></i><i></i><i></i>${b.cols.map((c, i) => `<span class="${i < 2 ? 'x' : ''}">${c}</span>`).join('')}</div>` +
        `<div>${rows.map((r, i) => `<a class="row" href="${link(r.name)}"><span class="n">${i + 1}</span>${face(r)}<b>${esc(r.name)}</b>${b.row(r).map((v, j) => `<span class="${j < 2 ? 'x' : 'v'}">${v}</span>`).join('')}</a>`).join('')}</div>`
        : data ? '<p class="mut">Nobody is on this board yet.</p>' : waiting()}</div></section>`;
  },

  player(name) {
    if (!data) return `<section>${waiting()}</section>`;
    const p = players().find(x => x.name.toLowerCase() === name.toLowerCase());
    if (!p) return `<section><h1>${esc(name)}</h1><p>No profile with this name. The player may never have joined, or hides their stats.</p><a href="#leaderboards">Leaderboards</a></section>`;
    const played = GAMES.filter(g => p.modes?.[g.mode]?.games);
    const last = GAMES.flatMap(g => (p.matches?.[g.mode] || []).map(m => ({ ...m, g }))).sort((a, b) => b.t - a.t).slice(0, 12);
    const stat = (t, v) => `<dt>${t}</dt><dd>${v}</dd>`;
    return `<section><div class="who"><img src="https://mc-heads.net/body/${encodeURIComponent(p.uuid)}/250" alt="Skin of ${esc(p.name)}"><div>
      <h1>${esc(p.name)}</h1><p>${p.online ? 'Online now' : p.lastSeen ? 'Last seen ' + new Date(p.lastSeen).toLocaleDateString('en', { day: 'numeric', month: 'long', year: 'numeric' }) : 'Offline'}${p.vip ? ', VIP' : ''}</p>
      <h3>Level ${num(p.level)}</h3><div class="xp"><i style="width:${Math.min(100, 100 * p.xpInto / (p.xpNeeded || 1))}%"></i></div>
      <p class="mut" style="margin:8px 0 0">${num(p.xpInto)} of ${num(p.xpNeeded)} XP to the next level. ${num(p.cosmetics?.length)} of ${num(data.cosmeticCatalog?.length)} cosmetics${p.parkour ? '. Parkour ' + clock(p.parkour.ms) + ', place ' + p.parkour.rank : ''}.</p></div></div></section>
    <section class="low"><h2>Games</h2>${played.length ? `<div class="cards">${played.map(g => { const m = p.modes[g.mode], x = g.id === 'extraction'; return `<article style="--c:${g.color}"><header><span>${g.name}</span><span>${m.rank ? 'Place ' + m.rank : ''}</span></header><dl>${
        x ? stat('Runs', num(m.games)) + stat('Got out', num(m.wins)) + stat('Died', num(m.losses)) + stat('Kills', num(m.kills))
          : stat('Elo', num(m.elo)) + stat('Wins', num(m.wins)) + stat('Losses', num(m.losses)) + (g.id === 'partygames' ? stat('Rounds won', num(m.kills)) : stat('Kills', num(m.kills)) + stat('Deaths', num(m.deaths)))}</dl></article>`; }).join('')}</div>` : '<p class="mut">No games played yet.</p>'}</section>
    ${last.length ? `<section><h2>Last matches</h2><div class="last">${last.map(m => `<div style="--c:${m.g.color}"><b>${m.g.name}: ${m.g.id === 'extraction' ? (m.w ? 'got out' : 'died') : m.pl ? 'place ' + m.pl : m.w ? 'won' : 'lost'}</b><small>${new Date(m.t).toLocaleDateString('en', { day: 'numeric', month: 'short' })}${m.e ? ', ' + (m.e > 0 ? '+' : '') + m.e + ' Elo' : ''}</small></div>`).join('')}</div></section>` : ''}`;
  },

  vip() {
    return `<section><h1>VIP</h1><p>There is one VIP rank, paid monthly. The longer you have it, the better your star and your perks. Nothing in it helps you win.</p>
      <div id="stars"></div></section>
    <section class="low"><div class="two"><div><h2>Price</h2><div class="price">${money(PRICE.normal)} <small>US a month</small></div>
        <p style="margin-top:14px">Your first month is ${money(PRICE.first)}. During event sales, every month you pay for is ${money(PRICE.first)} too.</p><p>You can also trade 100 Lumens for 30 days of VIP in the game. That counts as a month.</p>
        ${SETTINGS.store ? `<a class="btn" href="${esc(SETTINGS.store)}">Get VIP</a>` : '<p class="mut">VIP is not on sale yet.</p>'}</div>
      <div><h2>Bring friends, pay less</h2><p>VIPs on the normal price get a code. A friend who uses it pays ${money(PRICE.friend)} a month for as long as they keep paying, and you pay 50 cents less for every friend who is still paying.</p>
        <label for="friends" id="flabel"></label><input type="range" id="friends" min="0" max="12" value="${friends}"><div class="price" id="yours"></div>
        <ul style="padding-left:20px;margin:16px 0 0"><li>Your price never goes below ${money(PRICE.lowest)}.</li><li>Codes are for people who never had VIP before.</li><li>With the ${money(PRICE.friend)} price you stay on the Copper star, and you don't get a code yourself.</li><li>Discounts don't add up. You always pay the lowest price you can get.</li></ul></div></div></section>
    <section><div class="two"><div><h2>If you stop paying</h2><p>You keep your star at first, then drop one star a month until you are a Member again. Nether stays for two months before it drops.</p>
        <p>You keep the perks of the star you are on. Monthly Sparks, crates and your friend code stop right away. If you start again, you carry on from the start of the star you are on.</p></div>
      <div><h3>Months until you are a Member</h3><div class="steps">${STARS.slice().reverse().map((s, i, all) => { const seq = all.slice(i).flatMap(t => t.name === 'Nether' ? [t, t] : [t]); return `<div><b>${s.name}: ${s.drop}</b><i>${seq.map(t => `<s style="--c:${t.color}"></s>`).join('')}${'<s style="--c:transparent"></s>'.repeat(6 - seq.length)}</i></div>`; }).join('')}</div></div></div></section>
    <section class="low" id="ranks"><h2>Every rank</h2><table><thead><tr><th>Rank</th><th>What they do</th><th>How you get it</th></tr></thead><tbody>${RANKS.map(([k, c, n, d, h]) => `<tr style="--c:${c}"><td><div class="r">${icon(k, c, 32)}${n}</div></td><td>${d}</td><td class="mut">${h}</td></tr>`).join('')}</tbody></table></section>`;
  },

  rules() {
    return `<section><h1>Rules</h1><p>They count in the game and on Discord.</p><ol class="rules">${RULES.map(([t, x], i) => `<li><b>${i + 1}</b><div><h3>${t}</h3><p>${x}</p></div></li>`).join('')}</ol></section>`;
  },
};

function drawStars() {
  const s = STARS[star], old = STARS.slice(0, star).reverse().flatMap(x => x.perks);
  $('stars').innerHTML = `<div class="pick">${STARS.map((x, i) => `<button data-star="${i}" aria-pressed="${i === star}" style="--c:${x.color}"><div class="sq" style="padding:7px">${icon(x.icon, x.color, 40)}</div><div><b>${x.name}</b><span>${x.when}</span></div></button>`).join('')}</div>
    <div class="show" style="--c:${s.color}"><div class="big"><div class="sq">${icon(s.icon, s.color, 120)}</div><div><h3>${s.name} star</h3>${s.when}</div><div class="chat">${icon(s.icon, s.color, 20)}<b>VIP</b> YourName: hi</div></div>
    <div><div class="nums">${[[s.bots, 'bots in a private game'], [num(s.sparks), 'Sparks every month'], [s.crates, s.crates > 1 ? 'Lumen Crates every month' : 'Lumen Crate every month'], [s.lists, 'music lists']].map(([n, t]) => `<div><b>${n}</b><span>${t}</span></div>`).join('')}</div>
    <div class="perks"><h3>${star ? 'New with this star' : 'What you get'}</h3><ul>${s.perks.map(p => `<li class="new">${p}</li>`).join('')}</ul>${old.length ? `<h3 style="margin-top:20px">You also keep</h3><ul>${old.map(p => `<li>${p}</li>`).join('')}</ul>` : ''}</div></div></div>`;
}
function drawPrice() {
  $('flabel').textContent = friends === 1 ? '1 friend is paying' : friends + ' friends are paying';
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
  $('nav').innerHTML = PAGES.map(([k, t]) => `<a href="#${k}"${k === page ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  $('page').innerHTML = draw[page](rest);
  document.title = page === 'home' ? 'Lumaris' : (page === 'player' ? rest : PAGES.find(p => p[0] === page)[1]) + ' - Lumaris';
  if (page === 'vip') { drawStars(); drawPrice(); }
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
    if (!/^#(vip|ranks|rules|games)/.test(location.hash)) show(first && location.hash.length > 1);
  } catch { failed = true; if (!data && !/^#(vip|ranks|rules|games)/.test(location.hash)) show(); }
}
show(true); load(); setInterval(load, 120000);
}
