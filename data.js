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
  friendwalk: 'Woman walking/Medium-Light/3D/woman_walking_3d_medium-light.png',
  friendstand: 'Woman standing/Medium-Light/3D/woman_standing_3d_medium-light.png',
  fairy: 'Woman fairy/Light/3D/woman_fairy_3d_light.png',
  trophy: 'Trophy/3D/trophy_3d.png',
  wilted: 'Wilted flower/3D/wilted_flower_3d.png',
  box: 'Package/3D/package_3d.png',
  heart: 'Growing heart/3D/growing_heart_3d.png',
};
const img = (k) => EMOJI_CDN + encodeURI(EMOJI[k] || EMOJI.star);

// Flowers you find on the map. weight = how often it shows up.
// days = how long it lives in your garden before it wilts. stars = stars per harvest.
const FLOWERS = {
  sunflower: { name: 'Sunflower', rarity: 'common', weight: 30, meaning: 'happiness', days: 1, stars: 1 },
  blossom:   { name: 'Daisy', rarity: 'common', weight: 26, meaning: 'cheerfulness', days: 1, stars: 1 },
  tulip:     { name: 'Tulip', rarity: 'common', weight: 24, meaning: 'good luck', days: 1, stars: 1 },
  rose:      { name: 'Rose', rarity: 'common', weight: 20, meaning: 'love', days: 1, stars: 1 },
  hibiscus:  { name: 'Hibiscus', rarity: 'uncommon', weight: 12, meaning: 'friendship', days: 2, stars: 2 },
  cherry:    { name: 'Cherry Blossom', rarity: 'uncommon', weight: 10, meaning: 'new beginnings', days: 2, stars: 2 },
  hyacinth:  { name: 'Hyacinth', rarity: 'rare', weight: 5, meaning: 'playfulness', days: 3, stars: 3 },
  lotus:     { name: 'Lotus', rarity: 'super rare', weight: 2, meaning: 'calm', days: 5, stars: 5 },
};
// order used by the mushroom to turn a flower into a rarer one
const RARITY_ORDER = ['common', 'uncommon', 'rare', 'super rare'];

// Hand-picked places around Washington Square. They only show up when you're near them;
// everywhere else, landmarks come from OpenStreetMap (see LANDMARK_KINDS below).
// icon = the emoji on the map. float = little emoji that bob around on the "You've collected" screen.
const LANDMARKS = [
  { id: 'wsp', name: 'Washington Square Park', short: 'the Fountain', lat: 40.73082, lng: -73.99733, icon: 'fountain', float: 'droplet', photo: null, tint: ['#BFF0FF', '#7FE1FF'], secretTheme: 'good luck', secretFlower: 'tulip' },
  { id: 'cube', name: 'Astor Place Cube', short: 'Astor Place Cube', lat: 40.73003, lng: -73.99104, icon: 'brick', float: 'brick', photo: 'assets/photos/astor-cube.jpg', tint: ['#E9E4DA', '#B9B2A6'], secretTheme: 'friendship', secretFlower: 'hibiscus' },
  { id: 'usq', name: 'Union Square', short: 'Union Square', lat: 40.73592, lng: -73.99062, icon: 'dove', float: 'dove', photo: null, tint: ['#FFF6CC', '#FFEEA0'], secretTheme: 'new beginnings', secretFlower: 'cherry' },
  { id: 'strand', name: 'Strand Bookstore', short: 'the Strand', lat: 40.73327, lng: -73.99069, icon: 'books', float: 'books', photo: null, tint: ['#FFE1EA', '#FFB0CA'], secretTheme: 'playfulness', secretFlower: 'hyacinth' },
  { id: 'jeff', name: 'Jefferson Market Garden', short: 'Jefferson Market Garden', lat: 40.73464, lng: -73.99905, icon: 'herb', float: 'butterfly', photo: null, tint: ['#E2F7D2', '#A8E08A'], secretTheme: 'calm', secretFlower: 'lotus' },
  { id: 'moic', name: 'Museum of Ice Cream', short: 'Museum of Ice Cream', lat: 40.72436, lng: -73.99729, icon: 'balloon', float: 'balloon', photo: null, tint: ['#FFE1EA', '#FFB0CA'], secretTheme: 'cheerfulness', secretFlower: 'blossom' },
];

// How a real place from OpenStreetMap looks in the game, by what kind of place it is.
// `match` = OpenStreetMap tags that count as this kind (key: list of values, or '*' for any).
// The first kind that matches wins, so put the specific ones first.
const LANDMARK_KINDS = [
  { kind: 'fountain', match: { amenity: ['fountain'] }, icon: 'fountain', float: 'droplet', tint: ['#BFF0FF', '#7FE1FF'], secretTheme: 'good luck', secretFlower: 'tulip' },
  { kind: 'library', match: { amenity: ['library'], shop: ['books'] }, icon: 'books', float: 'books', tint: ['#FFE1EA', '#FFB0CA'], secretTheme: 'playfulness', secretFlower: 'hyacinth' },
  { kind: 'garden', match: { leisure: ['garden'] }, icon: 'herb', float: 'butterfly', tint: ['#E2F7D2', '#A8E08A'], secretTheme: 'calm', secretFlower: 'lotus' },
  { kind: 'park', match: { leisure: ['park'] }, icon: 'tree', float: 'butterfly', tint: ['#E2F7D2', '#A8E08A'], secretTheme: 'calm', secretFlower: 'lotus' },
  { kind: 'playground', match: { leisure: ['playground'] }, icon: 'kite', float: 'balloon', tint: ['#FFF6CC', '#FFEEA0'], secretTheme: 'cheerfulness', secretFlower: 'blossom' },
  { kind: 'worship', match: { amenity: ['place_of_worship'] }, icon: 'dove', float: 'dove', tint: ['#FFF6CC', '#FFEEA0'], secretTheme: 'new beginnings', secretFlower: 'cherry' },
  { kind: 'theatre', match: { amenity: ['theatre', 'arts_centre'] }, icon: 'party', float: 'balloon', tint: ['#FFE1EA', '#FFB0CA'], secretTheme: 'cheerfulness', secretFlower: 'blossom' },
  { kind: 'museum', match: { tourism: ['museum', 'gallery'] }, icon: 'moai', float: 'sparkles', tint: ['#E9E4DA', '#B9B2A6'], secretTheme: 'friendship', secretFlower: 'hibiscus' },
  { kind: 'art', match: { tourism: ['artwork'] }, icon: 'gem', float: 'sparkles', tint: ['#E9E4DA', '#B9B2A6'], secretTheme: 'playfulness', secretFlower: 'hyacinth' },
  { kind: 'view', match: { tourism: ['viewpoint'] }, icon: 'rainbow', float: 'dizzy', tint: ['#BFF0FF', '#7FE1FF'], secretTheme: 'new beginnings', secretFlower: 'cherry' },
  { kind: 'history', match: { historic: '*' }, icon: 'brick', float: 'brick', tint: ['#E9E4DA', '#B9B2A6'], secretTheme: 'friendship', secretFlower: 'hibiscus' },
  { kind: 'sight', match: { tourism: ['attraction'] }, icon: 'star', float: 'sparkles', tint: ['#FFF6CC', '#FFEEA0'], secretTheme: 'good luck', secretFlower: 'tulip' },
];

// Surprise box items from secret gardens. You can't buy these in the shop.
const RARE_ITEMS = {
  clover:   { name: 'Four Leaf Clover' },
  gem:      { name: 'Garden Gem' },
  rainbow:  { name: 'Pocket Rainbow' },
  moai:     { name: 'Mini Moai' },
  umbrella: { name: 'Beach Umbrella' },
  fountain: { name: 'Tiny Fountain' },
};

// Special items: drag one onto a flower in your garden.
const SPECIALS = {
  sparkles:  { name: 'Fairy Dust Fertilizer', does: 'Collect stars from a flower again, even if you already did today.' },
  fairy:     { name: 'Garden Fairy', does: 'Doubles the stars from a flower\'s next harvest.' },
  mushroom:  { name: 'Lucky Mushroom', does: 'Might turn a flower into a rarer one.' },
  butterfly: { name: 'Butterfly', does: 'Lets you harvest a wilted flower one more time.' },
  bee:       { name: 'Honeybee', does: 'Lets you harvest a wilted flower one more time.' },
};

// Achievements. stat = which counter in your save to check.
const ACHIEVEMENTS = [
  { id: 'flowers100', icon: 'sunflower', name: 'Flower Finder', goal: 100, stat: 'flowersTotal', text: 'Collect 100 flowers', reward: { stars: 20 } },
  { id: 'landmarks25', icon: 'fountain', name: 'Landmark Explorer', goal: 25, stat: 'landmarksTotal', text: 'Collect 25 landmarks', reward: { special: 'fairy', n: 1 } },
  { id: 'plant10', icon: 'seedling', name: 'Green Thumb', goal: 10, stat: 'plantedTotal', text: 'Plant 10 flowers in your garden', reward: { special: 'mushroom', n: 1 } },
  { id: 'secret3', icon: 'bug', name: 'Secret Gardener', goal: 3, stat: 'secretTotal', text: 'Plant in 3 secret gardens', reward: { flower: 'lotus', n: 1 } },
  { id: 'swap3', icon: 'box', name: 'Flower Picker', goal: 3, stat: 'swapTotal', text: 'Collect 3 flowers from others in secret gardens', reward: { decor: 'gem', n: 1 } },
  { id: 'friends6', icon: 'heart', name: 'Social Butterfly', goal: 6, stat: 'friendCount', text: 'Make 6 friends', reward: { special: 'butterfly', n: 2 } },
  { id: 'party1', icon: 'party', name: 'Party Starter', goal: 1, stat: 'partyTotal', text: 'Start a collect party', reward: { stars: 10 } },
  { id: 'gift5', icon: 'gift', name: 'Generous Gardener', goal: 5, stat: 'giftTotal', text: 'Send 5 gifts', reward: { special: 'sparkles', n: 2 } },
];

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
// badges / since (days as friends) / parties (collect parties together) show on profiles.
const PEOPLE = {
  asheely:     { name: 'Ashley', level: 100, weekXp: 697, code: 'ASHLY1', streak: 88, landmarks: 140, flowers: 512, items: 96 , badges: 31, since: 120, parties: 9 },
  cindycandy:  { name: 'Cindy', level: 24, weekXp: 252, code: 'CINDY2', streak: 12, landmarks: 31, flowers: 140, items: 22 , badges: 8, since: 41, parties: 3 },
  jellyjelly:  { name: 'Jellyfish', level: 23, weekXp: 210, code: 'JELLY3', streak: 35, landmarks: 40, flowers: 204, items: 124 , badges: 20, since: 35, parties: 5 },
  'serga.99':  { name: 'Sergio', level: 14, weekXp: 150, code: 'SERGA9', streak: 4, landmarks: 9, flowers: 60, items: 8 , badges: 4, since: 12, parties: 1 },
  julia582:    { name: 'Julia', level: 100, weekXp: 640, code: 'JULIA5', streak: 61, landmarks: 204, flowers: 610, items: 124, note: 'friends with jellyjelly' , badges: 20 },
  daniellej:   { name: 'Danielle', level: 20, weekXp: 120, code: 'DANI20', streak: 7, landmarks: 18, flowers: 90, items: 14, note: 'friends with asheely' , badges: 6 },
  justin2299:  { name: 'Justin', level: 59, weekXp: 330, code: 'JUST59', streak: 20, landmarks: 77, flowers: 301, items: 40, note: 'friends with asheely, jellyjelly' , badges: 14 },
  sunnyside:   { name: 'Sunny', level: 41, weekXp: 0, code: 'SUNNY4' , badges: 9 },
  petalpusher: { name: 'Pia', level: 33, weekXp: 0, code: 'PETAL7' , badges: 7 },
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
const HOUR = 3600 * 1000;
function freshSave() {
  const now = Date.now();
  return {
    name: 'Audrey Yip', handle: 'audrey1144', code: 'SH29LK', joined: 2026,
    xp: 57, level: 10, weekXp: 170, localXp: 2105, stars: 57,
    flowersTotal: 54, itemsTotal: 20, landmarksTotal: 15,
    plantedTotal: 5, secretTotal: 0, swapTotal: 0, partyTotal: 0, giftTotal: 0,
    flowers: { cherry: 1, blossom: 2, tulip: 1 },
    decor: {},
    specials: { sparkles: 1, fairy: 1, mushroom: 1, bee: 1 },
    // planted = when it went in the ground. star = day you last took its stars.
    garden: [
      { id: 'g1', key: 'blossom', x: 16, y: 62, star: '', planted: now - 18 * HOUR },
      { id: 'g2', key: 'sunflower', x: 36, y: 50, star: '', planted: now - 6 * HOUR },
      { id: 'g3', key: 'tulip', x: 58, y: 36, star: '', planted: now - 2 * HOUR },
      { id: 'g4', key: 'hibiscus', x: 80, y: 58, star: '', planted: now - 30 * HOUR },
      { id: 'g5', key: 'cherry', x: 56, y: 74, star: '', planted: now - 40 * HOUR },
      { id: 'g6', key: 'rose', x: 86, y: 24, star: '', planted: now - 30 * HOUR },
    ],
    friends: START_FRIENDS.slice(),
    friendship: {},    // user -> { pts, lastGift }
    requests: {},      // friend requests you sent that haven't been accepted yet
    collected: {},     // landmark id -> date collected
    everVisited: { wsp: 1, usq: 1 }, // landmarks you've been to before
    secretPlanted: {}, // "landmark|date" -> [{key,x,y}]
    swapped: {},       // "landmark|date|user" -> true once you collected their flower
    achievements: {},  // id -> true once claimed
    groups: [],
    rsvp: {},
    activity: [
      { date: 'Nov 30', text: 'Collected rare item from Kosciuszko Bridge in Queens at sunset.', photo: 'assets/photos/k-bridge.jpg', stamp: 'bridge' },
      { date: 'Nov 30', text: 'Collected common sunflower on 3rd Ave / 14th Street.', stamp: 'sunflower' },
    ],
    // Everything you've collected, newest first. Shown when you tap
    // flowers / items / landmarks on your profile. type: 'flower' | 'item' | 'landmark'.
    history: [
      { type: 'flower', key: 'cherry', date: 'Dec 12', from: 'near Washington Square Park' },
      { type: 'item', key: 'sparkles', n: 1, date: 'Dec 12', from: 'from Washington Square Park' },
      { type: 'landmark', key: 'fountain', name: 'Washington Square Park', date: 'Dec 12' },
      { type: 'flower', key: 'tulip', date: 'Dec 12', from: 'near Washington Square Park' },
      { type: 'flower', key: 'blossom', date: 'Dec 10', from: 'near Union Square' },
      { type: 'flower', key: 'blossom', date: 'Dec 10', from: 'near Union Square' },
      { type: 'item', key: 'sparkles', n: 1, date: 'Dec 10', from: 'from Union Square' },
      { type: 'landmark', key: 'dove', name: 'Union Square', date: 'Dec 10' },
      { type: 'item', key: 'gem', n: 1, date: 'Nov 30', from: 'from Kosciuszko Bridge' },
      { type: 'landmark', key: 'bridge', name: 'Kosciuszko Bridge', photo: 'assets/photos/k-bridge.jpg', date: 'Nov 30' },
      { type: 'flower', key: 'sunflower', date: 'Nov 30', from: 'on 3rd Ave / 14th Street' },
    ],
    rewardsBanner: true,
    gps: false,
  };
}
