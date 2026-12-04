// Settings you can change without touching the rest of the code.

window.CONFIG = {
  // Google Maps JavaScript API key.
  // In Google Cloud Console, restrict it to your site's address
  // (Application restrictions → Websites), e.g. https://yourname.github.io/*
  GOOGLE_MAPS_KEY: 'AIzaSyBmyKT_jKwrWgw3jN_6NeB19W1Y12Kqj-w',

  // Where the map starts when "Use my location" is off (Washington Square Park).
  START: { lat: 40.7316, lng: -73.9952 },

  // How close you must be to collect, when following real GPS.
  COLLECT_RANGE_M: 40,

  // How many flowers float around you on the map, and how far out.
  FLOWER_COUNT: 12,
  FLOWER_RADIUS_M: 320,

  // Landmarks you are far from (more than this) get moved near you
  // when GPS is on, so you can test anywhere, not only in Manhattan.
  LANDMARKS_FOLLOW_ME_FROM_M: 3000,

  // Secret gardens.
  // DEMO: on = a couple of landmarks always have an open garden for 15 minutes
  // after you open the app. Off = the real schedule below.
  SECRET_GARDEN_DEMO: true,
  SECRET_GARDEN_CHANCE: 0.35,          // chance a landmark has one today
  SECRET_GARDEN_HOURS: [8, 12, 17, 20], // opens at these hours...
  SECRET_GARDEN_MINUTES_OPEN: 30,       // ...and stays open this long

  // XP
  XP_PER_LEVEL: 500,
  XP_FLOWER: 10,
  XP_LANDMARK: 50,
  XP_SECRET_PLANT: 20, // doubled inside a secret garden
};
