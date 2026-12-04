// All the made-up content for the prototype lives here.

// 3D emoji come straight from Microsoft's Fluent Emoji repo (MIT licence).
const EMOJI_CDN = 'https://raw.githubusercontent.com/microsoft/fluentui-emoji/main/assets/';
const EMOJI = {
  cherry: 'Cherry blossom/3D/cherry_blossom_3d.png',
  tulip: 'Tulip/3D/tulip_3d.png',
  rose: 'Rose/3D/rose_3d.png',
  sunflower: 'Sunflower/3D/sunflower_3d.png',
  hibiscus: 'Hibiscus/3D/hibiscus_3d.png',
  blossom: 'Blossom/3D/blossom_3d.png',
  hyacinth: 'Hyacinth/3D/hyacinth_3d.png',
  lotus: 'Lotus/3D/lotus_3d.png',
  house: 'House/3D/house_3d.png',
  tree: 'Deciduous tree/3D/deciduous_tree_3d.png',
  chipmunk: 'Chipmunk/3D/chipmunk_3d.png',
  clover: 'Four leaf clover/3D/four_leaf_clover_3d.png',
  seedling: 'Seedling/3D/seedling_3d.png',
  fountain: 'Fountain/3D/fountain_3d.png',
  dove: 'Dove/3D/dove_3d.png',
  mushroom: 'Mushroom/3D/mushroom_3d.png',
  butterfly: 'Butterfly/3D/butterfly_3d.png',
  star: 'Star/3D/star_3d.png',
  crown: 'Crown/3D/crown_3d.png',
  medal1: '1st place medal/3D/1st_place_medal_3d.png',
  medal2: '2nd place medal/3D/2nd_place_medal_3d.png',
  medal3: '3rd place medal/3D/3rd_place_medal_3d.png',
  brick: 'Brick/3D/brick_3d.png',
  anchor: 'Anchor/3D/anchor_3d.png',
  umbrella: 'Umbrella on ground/3D/umbrella_on_ground_3d.png',
  moai: 'Moai/3D/moai_3d.png',
  hook: 'Hook/3D/hook_3d.png',
  buoy: 'Ring buoy/3D/ring_buoy_3d.png',
  ship: 'Ship/3D/ship_3d.png',
  xmastree: 'Christmas tree/3D/christmas_tree_3d.png',
  gift: 'Wrapped gift/3D/wrapped_gift_3d.png',
  bee: 'Honeybee/3D/honeybee_3d.png',
  bug: 'Bug/3D/bug_3d.png',
  sparkles: 'Sparkles/3D/sparkles_3d.png',
  glowstar: 'Glowing star/3D/glowing_star_3d.png',
  bridge: 'Bridge at night/3D/bridge_at_night_3d.png',
  teddy: 'Teddy bear/3D/teddy_bear_3d.png',
  chair: 'Chair/3D/chair_3d.png',
  couch: 'Couch and lamp/3D/couch_and_lamp_3d.png',
  potted: 'Potted plant/3D/potted_plant_3d.png',
  rock: 'Rock/3D/rock_3d.png',
  lantern: 'Red paper lantern/3D/red_paper_lantern_3d.png',
  windchime: 'Wind chime/3D/wind_chime_3d.png',
  hourglass: 'Hourglass not done/3D/hourglass_not_done_3d.png',
  rainbow: 'Rainbow/3D/rainbow_3d.png',
  balloon: 'Balloon/3D/balloon_3d.png',
  kite: 'Kite/3D/kite_3d.png',
  party: 'Party popper/3D/party_popper_3d.png',
  droplet: 'Droplet/3D/droplet_3d.png',
  dizzy: 'Dizzy/3D/dizzy_3d.png',
  carousel: 'Carousel horse/3D/carousel_horse_3d.png',
  teapot: 'Teapot/3D/teapot_3d.png',
  snowman: 'Snowman/3D/snowman_3d.png',
  herb: 'Herb/3D/herb_3d.png',
  gem: 'Gem stone/3D/gem_stone_3d.png',
  tent: 'Tent/3D/tent_3d.png',
  books: 'Books/3D/books_3d.png',
  santa: 'Santa claus/Default/3D/santa_claus_3d_default.png',
  woman: 'Woman standing/Light/3D/woman_standing_3d_light.png',
  womanwalk: 'Woman walking/Light/3D/woman_walking_3d_light.png',
};
const img = (k) => EMOJI_CDN + encodeURI(EMOJI[k] || EMOJI.star);

// Flowers you find on the map. weight = how often it shows up.
const FLOWERS = {
  sunflower: { name: 'Sunflower', rarity: 'common', weight: 30, meaning: 'happiness' },
  blossom:   { name: 'Daisy', rarity: 'common', weight: 26, meaning: 'cheerfulness' },
  tulip:     { name: 'Tulip', rarity: 'common', weight: 24, meaning: 'good luck' },
  rose:      { name: 'Rose', rarity: 'common', weight: 20, meaning: 'love' },
  hibiscus:  { name: 'Hibiscus', rarity: 'uncommon', weight: 12, meaning: 'friendship' },
  cherry:    { name: 'Cherry Blossom', rarity: 'uncommon', weight: 10, meaning: 'new beginnings' },
  hyacinth:  { name: 'Hyacinth', rarity: 'rare', weight: 5, meaning: 'playfulness' },
  lotus:     { name: 'Lotus', rarity: 'rare', weight: 3, meaning: 'calm' },
};

// Real places around Washington Square. icon = the emoji on the map.
// float = little emoji that bob around on the "You've collected" screen.
const LANDMARKS = [
  { id: 'wsp', name: 'Washington Square Park', short: 'the Fountain', lat: 40.73082, lng: -73.99733, icon: 'fountain', float: 'droplet', photo: null, tint: ['#BFF0FF', '#7FE1FF'], secretTheme: 'good luck', secretFlower: 'tulip' },
  { id: 'cube', name: 'Astor Place Cube', short: 'Astor Place Cube', lat: 40.73003, lng: -73.99104, icon: 'brick', float: 'brick', photo: 'assets/photos/astor-cube.jpg', tint: ['#E9E4DA', '#B9B2A6'], secretTheme: 'friendship', secretFlower: 'hibiscus' },
  { id: 'usq', name: 'Union Square', short: 'Union Square', lat: 40.73592, lng: -73.99062, icon: 'dove', float: 'dove', photo: null, tint: ['#FFF6CC', '#FFEEA0'], secretTheme: 'new beginnings', secretFlower: 'cherry' },
  { id: 'strand', name: 'Strand Bookstore', short: 'the Strand', lat: 40.73327, lng: -73.99069, icon: 'books', float: 'books', photo: null, tint: ['#FFE1EA', '#FFB0CA'], secretTheme: 'playfulness', secretFlower: 'hyacinth' },
  { id: 'jeff', name: 'Jefferson Market Garden', short: 'Jefferson Market Garden', lat: 40.73464, lng: -73.99905, icon: 'herb', float: 'butterfly', photo: null, tint: ['#E2F7D2', '#A8E08A'], secretTheme: 'calm', secretFlower: 'lotus' },
  { id: 'moic', name: 'Museum of Ice Cream', short: 'Museum of Ice Cream', lat: 40.72436, lng: -73.99729, icon: 'balloon', float: 'balloon', photo: null, tint: ['#FFE1EA', '#FFB0CA'], secretTheme: 'cheerfulness', secretFlower: 'blossom' },
];

// Rare items from secret gardens.
const RARE_ITEMS = {
  clover:    { name: 'Four Leaf Clover' },
  gem:       { name: 'Garden Gem' },
  butterfly: { name: 'Blue Butterfly' },
  mushroom:  { name: 'Lucky Mushroom' },
  rainbow:   { name: 'Pocket Rainbow' },
};

// Decorations you buy with stars.
const SHOP = {
  chair:     { name: 'Garden Chair', price: 10 },
  potted:    { name: 'Potted Plant', price: 8 },
  rock:      { name: 'Mossy Rock', price: 5 },
  lantern:   { name: 'Paper Lantern', price: 15 },
  windchime: { name: 'Wind Chime', price: 12 },
  kite:      { name: 'Kite', price: 14 },
  teddy:     { name: 'Teddy Bear', price: 20 },
  snowman:   { name: 'Snowman', price: 18 },
  couch:     { name: 'Cozy Couch', price: 30 },
  carousel:  { name: 'Carousel Horse', price: 40 },
  tent:      { name: 'Little Tent', price: 35 },
  teapot:    { name: 'Teapot', price: 9 },
};

// Other players. weekXp drives the friends leaderboard.
const PEOPLE = {
  asheely:     { name: 'Ashley', level: 100, weekXp: 697, code: 'ASHLY1', streak: 88, landmarks: 140, flowers: 512, items: 96 },
  cindycandy:  { name: 'Cindy', level: 24, weekXp: 252, code: 'CINDY2', streak: 12, landmarks: 31, flowers: 140, items: 22 },
  jellyjelly:  { name: 'Jellyfish', level: 23, weekXp: 210, code: 'JELLY3', streak: 35, landmarks: 40, flowers: 204, items: 124 },
  'serga.99':  { name: 'Sergio', level: 14, weekXp: 150, code: 'SERGA9', streak: 4, landmarks: 9, flowers: 60, items: 8 },
  julia582:    { name: 'Julia', level: 100, weekXp: 640, code: 'JULIA5', streak: 61, landmarks: 204, flowers: 610, items: 124, note: 'friends with jellyjelly' },
  daniellej:   { name: 'Danielle', level: 20, weekXp: 120, code: 'DANI20', streak: 7, landmarks: 18, flowers: 90, items: 14, note: 'friends with asheely' },
  justin2299:  { name: 'Justin', level: 59, weekXp: 330, code: 'JUST59', streak: 20, landmarks: 77, flowers: 301, items: 40, note: 'friends with asheely, jellyjelly' },
  sunnyside:   { name: 'Sunny', level: 41, weekXp: 0, code: 'SUNNY4' },
  petalpusher: { name: 'Pia', level: 33, weekXp: 0, code: 'PETAL7' },
};

const START_FRIENDS = ['asheely', 'cindycandy', 'jellyjelly', 'serga.99'];
const RECOMMENDED = ['julia582', 'daniellej', 'justin2299'];

// Local (neighborhood) leaderboard — you sit at #25 to start.
const LOCAL_BOARD = [
  { user: 'asheely', xp: 4210 },
  { user: 'cindycandy', xp: 3980 },
  { user: 'jellyjelly', xp: 3622 },
];
const LOCAL_START_RANK = 25;

// What friends have been up to.
const FRIEND_ACTIVITY = [
  { user: 'julia582', text: 'Collected rare item from Kosciuszko Bridge in Queens at sunset.', photo: 'assets/photos/k-bridge.jpg', stamp: 'bridge', when: 'Dec 1, 4:45 pm' },
  { user: 'jellyjelly', text: 'Planted a hyacinth in the secret garden at Union Square.', stamp: 'hyacinth', when: 'Dec 1, 12:10 pm' },
  { user: 'cindycandy', text: 'Collected 12 sunflowers on a walk through the West Village.', stamp: 'sunflower', when: 'Nov 30, 6:02 pm' },
];

// Community meet ups. group = only shows after you join that group.
const MEETUPS = [
  { id: 'm1', emojis: ['anchor', 'umbrella', 'moai', 'hook', 'buoy', 'ship'], title: 'Collecting rare item drop!', when: 'Sat, Dec 12 at 12 pm', where: 'Chelsea Pier', going: 3, interested: 2,
    about: 'A rare item drops at the pier for one hour. Walk the waterfront together and plant in the secret garden if it opens.' },
  { id: 'm2', emojis: ['xmastree', 'santa', 'gift', 'snowman'], title: 'Holiday flower hunt', when: 'Sun, Dec 20 at 3 pm', where: 'Bryant Park', going: 14, interested: 9,
    about: 'Find winter flowers around the holiday market. Bring a friend — collect parties get bonus stars.' },
  { id: 'm3', group: true, emojis: ['cherry', 'tulip', 'bee', 'butterfly'], title: 'Group garden swap', when: 'Wed, Dec 16 at 6 pm', where: 'Washington Square Park', going: 6, interested: 4,
    about: 'Members only. Trade spare flowers and plant a group bed under the arch.' },
  { id: 'm4', group: true, emojis: ['books', 'teapot', 'blossom'], title: 'Bookstore bloom walk', when: 'Sat, Dec 19 at 10 am', where: 'Strand Bookstore', going: 5, interested: 7,
    about: 'Members only. Slow walk from the Strand to Union Square, collecting along Broadway.' },
];

// Codes that join a community group.
const GROUP_CODES = { BLOOM1: 'Village Bloomers', PETALS: 'Petal Pushers NYC' };

// Starting progress, matching the Figma screens.
function freshSave() {
  return {
    name: 'Audrey Yip', handle: 'audrey1144', code: 'SH29LK', joined: 2026,
    xp: 57, level: 10, weekXp: 170, localXp: 2105, stars: 57,
    flowersTotal: 54, itemsTotal: 20, landmarksTotal: 15,
    flowers: { cherry: 1, blossom: 2, tulip: 1 },
    decor: {},
    garden: [
      { id: 'g1', key: 'blossom', x: 18, y: 62, star: '' },
      { id: 'g2', key: 'sunflower', x: 38, y: 52, star: '' },
      { id: 'g3', key: 'tulip', x: 60, y: 38, star: '' },
      { id: 'g4', key: 'hibiscus', x: 78, y: 58, star: '' },
      { id: 'g5', key: 'cherry', x: 58, y: 72, star: '' },
    ],
    friends: START_FRIENDS.slice(),
    collected: {},     // landmark id -> date collected
    secretPlanted: {}, // "landmark|date" -> [{key,x,y}]
    groups: [],
    rsvp: {},
    activity: [
      { date: 'Nov 30', text: 'Collected rare item from Kosciuszko Bridge in Queens at sunset.', photo: 'assets/photos/k-bridge.jpg', stamp: 'bridge' },
      { date: 'Nov 30', text: 'Collected common sunflower on 3rd Ave / 14th Street.', stamp: 'sunflower' },
    ],
    rewardsBanner: true,
    gps: false,
  };
}
