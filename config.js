// Settings you can change without touching the rest of the code.

window.CONFIG = {
  // Google Maps JavaScript API key.
  // In Google Cloud Console, restrict it to your site's address
  // (Application restrictions → Websites), e.g. https://yourname.github.io/*
  GOOGLE_MAPS_KEY: 'AIzaSyBmyKT_jKwrWgw3jN_6NeB19W1Y12Kqj-w',

  // Where the map starts when "Use my location" is off (Washington Square Park).
  START: { lat: 40.7316, lng: -73.9952 },

  // How close you must be to collect a flower or landmark (meters).
  COLLECT_RANGE_M: 55,

  // How many flowers float around you on the map, and how far out.
  FLOWER_COUNT: 12,
  FLOWER_RADIUS_M: 320,

  // Landmarks you are far from (more than this) get moved near you
  // when GPS is on, so you can test anywhere, not only in Manhattan.
  LANDMARKS_FOLLOW_ME_FROM_M: 3000,

  // Secret gardens.
  // DEMO: on = two landmarks have an open garden for the hour after you open the app.
  // Off = the real schedule: each day a couple of random landmarks open for one hour,
  // at a random hour between these two times.
  SECRET_GARDEN_DEMO: true,
  SECRET_GARDENS_PER_DAY: 2,
  SECRET_GARDEN_EARLIEST_HOUR: 9,
  SECRET_GARDEN_LATEST_HOUR: 20,
  SECRET_GARDEN_MINUTES_OPEN: 60,

  // XP
  XP_PER_LEVEL: 500,
  XP_FLOWER: 50,
  XP_LANDMARK: 100,
  XP_NEW_LANDMARK_BONUS: 50, // first time you ever visit a landmark
  XP_SECRET_PLANT: 50,       // doubled inside a secret garden
  XP_SWAP: 50,               // exchanging a flower with someone in a secret garden

  // Stars + items from a landmark
  LANDMARK_STARS: 3,
  NEW_LANDMARK_STARS: 2,     // extra stars the first time

  // Collect parties double your XP and stars.
  PARTY_MULTIPLIER: 2,

  // Friendship points needed for each friendship level (level 1 starts at 0).
  FRIENDSHIP_LEVELS: [0, 2, 5, 9, 14],
};
