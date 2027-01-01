/* A BuLawSen Kinda Vacay Planner — Upgraded Clean UI + Cloudflare Worker/D1 Sync */
(function () {
  "use strict";

  const STORAGE_KEY = "bulawsen_vacay_state_v5";
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DAYS_IN_MONTH_2027 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const START_DOW_2027 = [5, 1, 1, 4, 6, 2, 4, 0, 3, 5, 1, 3]; // Jan 1, 2027 = Friday
  const DOW_LABELS = ["S", "M", "T", "W", "T", "F", "S"];

  const AVATARS = [
    "😎", "🧑", "👩", "👨", "👵", "👴",
    "👧", "👦", "🧒", "👶", "🧔", "👩‍🦰",
    "🌴", "🐚", "🦩", "🐬", "🐢", "🦊",
    "🐻", "🦁", "🐶", "🐱", "🦄", "🦋",
    "🚀", "⛵", "🏕️", "🏔️", "🌻", "🍓",
    "🍦", "🍕", "🎨", "⚽", "🤸", "🎸"
  ];

  const HOUSING_STYLES = [
    { key: "shared_house", img: "assets/icons/shared_house.png", label: "Big shared house" },
    { key: "condos", img: "assets/icons/condos.png", label: "Separate condos" },
    { key: "cabins", img: "assets/icons/cabins.png", label: "Cabins / cottages" },
    { key: "resort", img: "assets/icons/resort.png", label: "Resort" },
    { key: "hotel", img: "assets/icons/hotel.png", label: "Hotel" },
    { key: "lodge", img: "assets/icons/lodge.png", label: "Boutique lodge" }
  ];

  const LODGING_FEATURES = [
    { key: "kitchen", img: "assets/icons/kitchen.png", label: "Full kitchen" },
    { key: "pool", img: "assets/icons/pool.png", label: "Pool / hot tub" },
    { key: "yard_firepit", img: "assets/icons/yard_firepit.png", label: "Yard & fire pit" },
    { key: "game_room", img: "assets/icons/game_room.png", label: "Game / bunk room" },
    { key: "walkable", img: "assets/icons/walkable.png", label: "Walkable" },
    { key: "laundry", img: "assets/icons/laundry.png", label: "Washer / dryer" },
    { key: "baby_gear", img: "assets/icons/baby_gear.png", label: "Baby gear" },
    { key: "water_bike", img: "assets/icons/water_bike.png", label: "Water / bike gear" }
  ];

  const KID_VIBES = [
    { key: "beach", img: "assets/icons/beach.png", label: "Beach & Ocean" },
    { key: "lake_boating", img: "assets/icons/lake_boating.png", label: "Lake & Boating" },
    { key: "waterpark", img: "assets/icons/waterpark.png", label: "Waterparks" },
    { key: "hiking", img: "assets/icons/hiking.png", label: "Mts & Hiking" },
    { key: "animals", img: "assets/icons/animals.png", label: "Wildlife & Zoo" },
    { key: "national_parks", img: "assets/icons/national_parks.png", label: "National Parks" },
    { key: "campfire", img: "assets/icons/campfire.png", label: "Campfires" },
    { key: "theme_park", img: "assets/icons/theme_park.png", label: "Theme Parks" },
    { key: "historic_towns", img: "assets/icons/historic_towns.png", label: "Historic Towns" },
    { key: "museums", img: "assets/icons/museums.png", label: "Museums" },
    { key: "trains", img: "assets/icons/trains.png", label: "Scenic Trains" },
    { key: "food_culture", img: "assets/icons/food_culture.png", label: "Food & Culture" },
    { key: "snow_winter", img: "assets/icons/snow_winter.png", label: "Snow & Winter" },
    { key: "relax_unplug", img: "assets/icons/relax_unplug.png", label: "Relax & Unplug" },
    { key: "sports_games", img: "assets/icons/sports_games.png", label: "Sports & Games" },
    { key: "live_shows", img: "assets/icons/live_shows.png", label: "Live Shows" },
    { key: "farms_orchards", img: "assets/icons/farms_orchards.png", label: "Farms & Orchards" },
    { key: "island_hopping", img: "assets/icons/island_hopping.png", label: "Island Hopping" }
  ];

  const GETTING_THERE_OPTS = [
    { key: "drive_4", img: "assets/icons/travel_drive_4.png", label: "Drive ≤4h" },
    { key: "drive_8", img: "assets/icons/travel_drive_8.png", label: "Drive 4–8h" },
    { key: "road_trip", img: "assets/icons/travel_road_trip.png", label: "Road trip 8h+" },
    { key: "fly_direct", img: "assets/icons/travel_fly_direct.png", label: "Direct flight" },
    { key: "fly_1stop", img: "assets/icons/travel_fly_1stop.png", label: "1-stop flight" },
    { key: "fly_longhaul", img: "assets/icons/travel_fly_longhaul.png", label: "Long haul OK" }
  ];

  const GETTING_AROUND_OPTS = [
    { key: "walk_bike", img: "assets/icons/walkable.png", label: "Walk / bike" },
    { key: "rental_van", img: "assets/icons/travel_rental_van.png", label: "Rental van" },
    { key: "park_stay", img: "assets/icons/travel_park_stay.png", label: "Park & stay" },
    { key: "shuttle_rail", img: "assets/icons/travel_shuttle_rail.png", label: "Shuttle / rail" },
    { key: "day_trip_1h", img: "assets/icons/compass.png", label: "Day trip ≤1h" },
    { key: "day_trip_2h", img: "assets/icons/travel_day_trip_2h.png", label: "Day trip 1–2h" },
    { key: "ferry_boat", img: "assets/icons/travel_ferry_boat.png", label: "Ferry / boat" },
    { key: "private_tour", img: "assets/icons/historic_towns.png", label: "Private tour" }
  ];

  const BETWEEN_VETO_OPTS = [
    { key: "long_drive", label: "Long drives" },
    { key: "short_flight", label: "Short flight" },
    { key: "train", label: "Train" },
    { key: "ferry", label: "Ferry / boat" },
    { key: "rv_camper", label: "RV / camper" },
    { key: "bus_coach", label: "Bus / coach" }
  ];

  const MAX_STOPS_OPTS = ["1", "2", "3", "4+"];

  const SUMMER_CONCEPTS = [
    {
      key: "home_base",
      title: "Near Home Relax",
      places: [
        { name: "Lake Tahoe, CA", img: "assets/summer/concepts/home_01_tahoe.jpg" },
        { name: "Outer Banks, NC", img: "assets/summer/concepts/home_02_obx.jpg" },
        { name: "Traverse City, MI", img: "assets/summer/concepts/home_03_traverse.jpg" },
        { name: "McCall, ID", img: "assets/summer/concepts/home_04_mccall.jpg" },
        { name: "Kiawah Island, SC", img: "assets/summer/concepts/home_05_kiawah.jpg" },
        { name: "San Juan Islands, WA", img: "assets/summer/concepts/home_06_sanjuan.jpg" },
        { name: "Cape Cod, MA", img: "assets/summer/concepts/home_07_capecod.jpg" },
        { name: "Whitefish, MT", img: "assets/summer/concepts/home_08_whitefish.jpg" },
        { name: "30A / Seaside, FL", img: "assets/summer/concepts/home_09_30a.jpg" },
        { name: "Bar Harbor, ME", img: "assets/summer/concepts/home_10_barharbor.jpg" }
      ]
    },
    {
      key: "road_loop",
      title: "Classic Road Loop",
      places: [
        { name: "Blue Ridge Pkwy, NC", img: "assets/summer/concepts/road_01_blueridge.jpg" },
        { name: "Utah Red Rocks, UT", img: "assets/summer/concepts/road_02_utah.jpg" },
        { name: "Oregon Coast, OR", img: "assets/summer/concepts/road_03_oregon.jpg" },
        { name: "Tetons & Valley, WY", img: "assets/summer/concepts/road_04_tetons.jpg" },
        { name: "Big Sur Coast, CA", img: "assets/summer/concepts/road_05_bigsur.jpg" },
        { name: "Vermont Loop, VT", img: "assets/summer/concepts/road_06_vermont.jpg" },
        { name: "Olympic Peninsula, WA", img: "assets/summer/concepts/road_07_olympic.jpg" },
        { name: "Golden Isles, GA", img: "assets/summer/concepts/road_08_goldenisles.jpg" },
        { name: "Black Hills, SD", img: "assets/summer/concepts/road_09_blackhills.jpg" },
        { name: "Glacier Park, MT", img: "assets/summer/concepts/road_10_glacier.jpg" }
      ]
    },
    {
      key: "bucket_list",
      title: "Bucket-List Adventure",
      places: [
        { name: "Maui, HI", img: "assets/summer/concepts/bucket_01_maui.jpg" },
        { name: "Alaska Glaciers, AK", img: "assets/summer/concepts/bucket_02_alaska.jpg" },
        { name: "Costa Rica", img: "assets/summer/concepts/bucket_03_costarica.jpg" },
        { name: "Swiss Alps", img: "assets/summer/concepts/bucket_04_swissalps.jpg" },
        { name: "Galápagos Islands", img: "assets/summer/concepts/bucket_05_galapagos.jpg" },
        { name: "Amalfi Coast, IT", img: "assets/summer/concepts/bucket_06_amalfi.jpg" },
        { name: "Iceland", img: "assets/summer/concepts/bucket_07_iceland.jpg" },
        { name: "Greek Islands", img: "assets/summer/concepts/bucket_08_greece.jpg" },
        { name: "Banff Rockies, AB", img: "assets/summer/concepts/bucket_09_banff.jpg" },
        { name: "Patagonia", img: "assets/summer/concepts/bucket_10_patagonia.jpg" }
      ]
    },
    {
      key: "resort",
      title: "All-in-One Resort",
      places: [
        { name: "Turks & Caicos", img: "assets/summer/concepts/resort_01_turks.jpg" },
        { name: "Kauai, HI", img: "assets/summer/concepts/resort_02_kauai.jpg" },
        { name: "Riviera Maya, MX", img: "assets/summer/concepts/resort_03_rivieramaya.jpg" },
        { name: "Amelia Island, FL", img: "assets/summer/concepts/resort_04_amelia.jpg" },
        { name: "Coeur d'Alene, ID", img: "assets/summer/concepts/resort_05_cda.jpg" },
        { name: "Hilton Head, SC", img: "assets/summer/concepts/resort_06_hiltonhead.jpg" },
        { name: "Beaver Creek, CO", img: "assets/summer/concepts/resort_07_beavercreek.jpg" },
        { name: "Paradise Island, BS", img: "assets/summer/concepts/resort_08_paradise.jpg" },
        { name: "Montego Bay, JM", img: "assets/summer/concepts/resort_09_montego.jpg" },
        { name: "San Diego Bay, CA", img: "assets/summer/concepts/resort_10_sandiego.jpg" }
      ]
    }
  ];

  function getSummerLocKey(conceptKey, placeName) {
    return `${conceptKey}:${placeName}`;
  }

  function getSummerLocTotals(trip, locKey) {
    const tot = { heart: 0, up: 0, neutral: 0, down: 0 };
    Object.values(trip.r1TravelByAdult || {}).forEach(tr => {
      const v = (tr?.locationVotes || {})[locKey];
      if (v === "heart" || v === "up" || v === "neutral" || v === "down") tot[v]++;
    });
    return tot;
  }

  function syncSummerCardVoteUI(card, conceptKey, placeName) {
    const trip = getTrip();
    const user = getUser();
    const locKey = getSummerLocKey(conceptKey, placeName);
    const myVote = ((trip.r1TravelByAdult || {})[user.id]?.locationVotes || {})[locKey] || "";
    const tot = getSummerLocTotals(trip, locKey);

    card.classList.remove("voted-heart", "voted-up", "voted-neutral", "voted-down");
    if (myVote) card.classList.add(`voted-${myVote}`);

    const badge = card.querySelector(".sc-vote-badge");
    if (badge) {
      badge.classList.remove("is-heart", "is-up", "is-neutral", "is-down", "hidden");
      if (myVote === "heart") { badge.textContent = "❤️"; badge.classList.add("is-heart"); }
      else if (myVote === "up") { badge.textContent = "👍"; badge.classList.add("is-up"); }
      else if (myVote === "neutral") { badge.textContent = "🤷"; badge.classList.add("is-neutral"); }
      else if (myVote === "down") { badge.textContent = "👎"; badge.classList.add("is-down"); }
      else { badge.textContent = ""; badge.classList.add("hidden"); }
    }

    const icons = { heart: "❤️", up: "👍", neutral: "🤷", down: "👎" };
    ["heart", "up", "neutral", "down"].forEach(val => {
      const btn = card.querySelector(`[data-sc-vote="${conceptKey}"][data-val="${val}"]`);
      if (!btn) return;
      btn.classList.remove("active-heart", "active-up", "active-neutral", "active-down");
      if (myVote === val) btn.classList.add(`active-${val}`);
      btn.innerHTML = `${icons[val]}${tot[val] ? `<span class="sc-cnt">${tot[val]}</span>` : ""}`;
    });
  }

  function stepSummerConceptCard(conceptKey, delta = 1) {
    const c = SUMMER_CONCEPTS.find(x => x.key === conceptKey);
    const card = document.querySelector(`[data-sc-card="${conceptKey}"]`);
    if (!c || !card) return;
    if (!window.__scIdx) window.__scIdx = { home_base: 0, road_loop: 0, bucket_list: 0, resort: 0 };
    const len = c.places.length;
    const nextIdx = (((window.__scIdx[conceptKey] || 0) + delta) % len + len) % len;
    window.__scIdx[conceptKey] = nextIdx;
    const place = c.places[nextIdx];
    const imgs = card.querySelectorAll(".sc-banner img");
    if (imgs.length === 2) {
      const active = imgs[0].classList.contains("is-active") ? imgs[0] : imgs[1];
      const standby = active === imgs[0] ? imgs[1] : imgs[0];
      standby.src = place.img;
      standby.alt = place.name;
      standby.classList.add("is-active");
      active.classList.remove("is-active");
      const preload = c.places[(nextIdx + 1) % len].img;
      setTimeout(() => { if (!active.classList.contains("is-active")) active.src = preload; }, 620);
    }
    const loc = card.querySelector(".sc-loc");
    if (loc) loc.textContent = place.name;
    const idxEl = card.querySelector(".sc-idx");
    if (idxEl) idxEl.textContent = `${nextIdx + 1}/${len}`;
    syncSummerCardVoteUI(card, conceptKey, place.name);
  }

  function ensureSummerConceptTimer() {
    if (window.__summerConceptTimer) clearInterval(window.__summerConceptTimer);
    window.__summerConceptTimer = setInterval(() => {
      if (!document.querySelector(".sc-grid")) {
        clearInterval(window.__summerConceptTimer);
        window.__summerConceptTimer = null;
        return;
      }
      SUMMER_CONCEPTS.forEach(c => stepSummerConceptCard(c.key, 1));
    }, 6500);
  }

  const THEME_META = [
    { id: "coastal", label: "Warm Coastal", img: "assets/theme_coastal.jpg" },
    { id: "editorial", label: "Modern Editorial", img: "assets/theme_editorial.jpg" },
    { id: "camp", label: "National Park", img: "assets/theme_camp.jpg" },
    { id: "scrapbook", label: "Scrapbook", img: "assets/theme_scrapbook.jpg" }
  ];

  const ROLE_LABELS = {
    adult: "Adult",
    kid_8plus: "Kid 8+",
    kid_3to7: "Kid 3–7",
    kid_under3: "Under 3"
  };

  function createSeedState() {
    const cfg = window.FAMILY_TRIP_CONFIG || {};
    return {
      settings: {
        appTitle: cfg.APP_TITLE || "A BuLawSen Kinda Vacay Planner",
        apiUrl: cfg.API_URL || "",
        familyPasscode: cfg.DEFAULT_FAMILY_PASSCODE || "family2027",
        adminPin: cfg.DEFAULT_ADMIN_PIN || "2027",
        globalTheme: "coastal",
        autoRoundTheme: false,
        roundThemes: { r1: "coastal", r2: "editorial", r3: "scrapbook", r4: "camp", r5: "coastal" }
      },
      households: [
        { id: "h1", name: "Boise Crew", subtitle: "Couple + 6 kids", isCouple: true },
        { id: "h2", name: "CHS Crew", subtitle: "Couple + 2 kids", isCouple: true },
        { id: "gp", name: "Grumpies", subtitle: "Couple", isCouple: true },
        { id: "bro", name: "Funkle", subtitle: "Solo (2 R2 votes)", isCouple: false }
      ],
      roster: [
        { id: "p_h1_a1", householdId: "h1", name: "Boise Mom", nickname: "Mom", avatarBase: "boise_mom", avatar: "assets/avatars/boise_mom_pixar.jpg", role: "adult" },
        { id: "p_h1_a2", householdId: "h1", name: "Boise Dad", nickname: "Dad", avatarBase: "boise_dad", avatar: "assets/avatars/boise_dad_pixar.jpg", role: "adult" },
        { id: "p_h1_k1", householdId: "h1", name: "Oldest (12)", nickname: "Oldest (12)", avatarBase: "boise_k1", avatar: "assets/avatars/boise_k1_pixar.jpg", role: "kid_8plus" },
        { id: "p_h1_k2", householdId: "h1", name: "2nd (9)", nickname: "2nd (9)", avatarBase: "boise_k2", avatar: "assets/avatars/boise_k2_pixar.jpg", role: "kid_8plus" },
        { id: "p_h1_k3", householdId: "h1", name: "3rd (8)", nickname: "3rd (8)", avatarBase: "boise_k3", avatar: "assets/avatars/boise_k3_pixar.jpg", role: "kid_8plus" },
        { id: "p_h1_k4", householdId: "h1", name: "4th (6)", nickname: "4th (6)", avatarBase: "boise_k4", avatar: "assets/avatars/boise_k4_pixar.jpg", role: "kid_3to7" },
        { id: "p_h1_k5", householdId: "h1", name: "5th (3)", nickname: "5th (3)", avatarBase: "boise_k5", avatar: "assets/avatars/boise_k5_pixar.jpg", role: "kid_3to7" },
        { id: "p_h1_k6", householdId: "h1", name: "Baby (4m)", nickname: "Baby", avatarBase: "boise_k6", avatar: "assets/avatars/boise_k6_pixar.jpg", role: "kid_under3" },
        { id: "p_h2_a1", householdId: "h2", name: "CHS Mom", nickname: "Mom", avatarBase: "chs_mom", avatar: "assets/avatars/chs_mom_pixar.jpg", role: "adult" },
        { id: "p_h2_a2", householdId: "h2", name: "CHS Dad", nickname: "Dad", avatarBase: "chs_dad", avatar: "assets/avatars/chs_dad_pixar.jpg", role: "adult" },
        { id: "p_h2_k1", householdId: "h2", name: "Oldest Girl", nickname: "Oldest", avatarBase: "chs_k1", avatar: "assets/avatars/chs_k1_pixar.jpg", role: "kid_8plus" },
        { id: "p_h2_k2", householdId: "h2", name: "Youngest", nickname: "Youngest", avatarBase: "chs_k2", avatar: "assets/avatars/chs_k2_pixar.jpg", role: "kid_3to7" },
        { id: "p_gp_1", householdId: "gp", name: "Grandma", nickname: "Grandma", avatarBase: "grumpies_grandma", avatar: "assets/avatars/grumpies_grandma_pixar.jpg", role: "adult" },
        { id: "p_gp_2", householdId: "gp", name: "Grandpa", nickname: "Grandpa", avatarBase: "grumpies_grandpa", avatar: "assets/avatars/grumpies_grandpa_pixar.jpg", role: "adult" },
        { id: "p_bro", householdId: "bro", name: "Funkle", nickname: "Funkle", avatarBase: "funkle", avatar: "assets/avatars/funkle_pixar.jpg", role: "adult" }
      ],
      trips: [
        {
          id: "trip_2027",
          title: "Summer 2027",
          subtitle: "Whole family · May–Aug 2027",
          status: "active",
          year: 2027,
          template: "standard5",
          invitedHouseholds: ["h1", "h2", "gp", "bro"],
          calMonths: [4, 5, 6, 7], // May–Aug 2027
          lockedSeason: "Summer 2027",
          r5WinningLocation: "",
          rounds: {
            r1: { open: true, revealed: false },
            r2: { open: false, revealed: false },
            r3: { open: false, revealed: false },
            r4: { open: false, revealed: false },
            r5: { open: false, revealed: false }
          },
          r1Surveys: {},
          r1TravelByAdult: {},
          r1KidIdeas: {},
          r1Availability: {},
          r2DateWindows: [],
          r2Options: [],
          r2Votes: {},
          r3Options: [],
          r3Votes: {},
          r4Options: [],
          r4Votes: {},
          r5Options: [],
          r5Votes: {}
        },
        createPortugalTrip()
      ]
    };
  }

  function createPortugalTrip() {
    return {
      id: "trip_pt_2027",
      title: "Portugal March 2027",
      subtitle: "Spring Break · Mar 20–Apr 3 (7 travelers)",
      status: "active",
      year: 2027,
      template: "anchored4",
      invitedHouseholds: ["h2", "gp", "bro"],
      calMonths: [2, 3], // Mar–Apr 2027
      lockedSeason: "Spring Break (Mar 20–Apr 3, 2027)",
      rounds: {
        r1: { open: true, revealed: false },
        r2: { open: false, revealed: false },
        r3: { open: false, revealed: false },
        r4: { open: false, revealed: false }
      },
      ptR2LockedOnce: true,
      r1Surveys: {},
      r1TravelByAdult: {},
      r1KidIdeas: {},
      r1Availability: {
        h2: {
          "2027-03-25": { status: "green", note: "AIMA Biometrics (Portimão) & Funkle's 29th!" }
        }
      },
      ptRoutes: [
        {
          id: "rt_iberia", name: "Lisbon → Algarve → Seville → Madrid", sub: "Classic Iberia Easter · 13 nights",
          img: "assets/portugal/route_iberia.jpg", codes: ["LIS", "FAO", "SVQ", "MAD"],
          highlights: [
            ["Lisbon", "Trams & Oceanário", "assets/portugal/hl_lisbon.jpg"],
            ["Algarve", "Sea caves & pool", "assets/portugal/hl_algarve.jpg"],
            ["Seville", "Canal boats & tapas", "assets/portugal/hl_seville.jpg"],
            ["Madrid", "Retiro park & boats", "assets/portugal/hl_madrid.jpg"]
          ]
        },
        {
          id: "rt_coast", name: "Lisbon → Algarve → Cascais / Sintra", sub: "All-Portugal Coastal pace",
          img: "assets/portugal/route_coast.jpg", codes: ["LIS", "FAO", "SIN", "LIS"],
          highlights: [
            ["Lisbon", "Trams & parks", "assets/portugal/hl_lisbon.jpg"],
            ["Algarve", "3n villa & coves", "assets/portugal/hl_algarve.jpg"],
            ["Sintra", "Fairytale castles", "assets/portugal/hl_sintra.jpg"],
            ["Riverfront", "Sunset pastéis", "assets/portugal/hl_lisbon_finale.jpg"]
          ]
        },
        {
          id: "rt_azores", name: "Lisbon → Algarve → Azores", sub: "Crater lakes & hot springs",
          img: "assets/portugal/route_azores.jpg", codes: ["LIS", "FAO", "PDL"],
          highlights: [
            ["Lisbon", "Trams & waterfront", "assets/portugal/hl_lisbon.jpg"],
            ["Algarve", "Cliffs & pool", "assets/portugal/hl_algarve.jpg"],
            ["Furnas", "Warm thermal pools", "assets/portugal/hl_furnas.jpg"],
            ["São Miguel", "Crater lakes & whales", "assets/portugal/hl_azores_coast.jpg"]
          ]
        },
        {
          id: "rt_marrakech", name: "Lisbon → Algarve → Marrakech", sub: "Warm desert pools & lanterns",
          img: "assets/portugal/route_marrakech.jpg", codes: ["LIS", "FAO", "RAK"],
          highlights: [
            ["Lisbon", "Trams & Oceanário", "assets/portugal/hl_lisbon.jpg"],
            ["Algarve", "Sea arches & pool", "assets/portugal/hl_algarve.jpg"],
            ["Marrakech", "Palm resort pool", "assets/portugal/hl_marrakech.jpg"],
            ["Agafay", "Camels & lanterns", "assets/portugal/hl_agafay.jpg"]
          ]
        },
        {
          id: "rt_budapest", name: "Lisbon → Algarve → Budapest", sub: "Danube views & thermal baths",
          img: "assets/portugal/route_budapest.jpg", codes: ["LIS", "FAO", "BUD"],
          highlights: [
            ["Lisbon", "Hills & trams", "assets/portugal/hl_lisbon.jpg"],
            ["Algarve", "Golden cliffs & pool", "assets/portugal/hl_algarve.jpg"],
            ["Danube", "Sunset river cruise", "assets/portugal/hl_danube.jpg"],
            ["Buda", "Castles & warm baths", "assets/portugal/hl_buda_baths.jpg"]
          ]
        }
      ],
      ptR1Decisions: {}, // adultId -> { routeIds: [], extraNight: "", birthdayPlan: "", lodgingStyle: "", sevilleVibe: "", note: "" }
      ptStops: ["Lisbon", "Algarve", "Seville", "Madrid"],
      ptStays: [
        { id: "st_lis_1", stop: "Lisbon", name: "Martinhal Lisbon Chiado", area: "Chiado · Family Aparthotel", url: "https://www.martinhal.com/locations/chiado/", desc: "Kids Club (+ evening Pyjama Club), bunk beds, in-unit laundry, 20m from LIS", proposedBy: "Plan Doc" },
        { id: "st_lis_2", stop: "Lisbon", name: "Magnificent 4-BR Apt (LovelyStay)", area: "Rato / Estrela · 4-BR Flat", url: "https://www.airbnb.com/rooms/812936231212760928", desc: "Entire flat (sleeps 7), laundry room, balcony, quiet walk to Estrela park", proposedBy: "Plan Doc" },
        { id: "st_lis_3", stop: "Lisbon", name: "The Lumiares Hotel & Spa", area: "Príncipe Real · 5-Star Suites", url: "https://www.myboutiquehotel.com/en/boutique-hotels-lisbon/the-lumiares-hotel-spa.html", desc: "Rooftop dining, kitchens, spa, 400m to Rossio Sintra train", proposedBy: "Plan Doc" },
        { id: "st_lis_4", stop: "Lisbon", name: "Estrela Luxury Apartment", area: "Estrela · 3-BR + Elevator", url: "https://www.booking.com/hotel/pt/estrela-luxury-apartment.html", desc: "Steps to Jardim da Estrela playground, rare elevator, sunny terrace", proposedBy: "Plan Doc" },
        { id: "st_alg_1", stop: "Algarve", name: "Casa Rosfra (4-BR Villa)", area: "Carvoeiro · Private Pool", url: "https://www.booking.com/hotel/pt/casa-rosfra.en-gb.html", desc: "Heated private pool, 2 wings, 6m walk to beach, 15m to Portimão", proposedBy: "Plan Doc" },
        { id: "st_alg_2", stop: "Algarve", name: "Carvoeiro 4-BR Sea-View Villa", area: "Carvoeiro · Fenced Garden", url: "https://www.airbnb.com/rooms/1333238081097246741", desc: "4 full baths, fenced yard for kids, BBQ terrace, optional pool heat", proposedBy: "Plan Doc" },
        { id: "st_alg_3", stop: "Algarve", name: "Martinhal Quinta do Lago", area: "Quinta do Lago · 4-BR Resort Villa", url: "https://www.martinhal.com/locations/quinta/4-bedroom-luxury-villa/", desc: "Private pool + resort clubhouse, playground & game room (40m to Portimão)", proposedBy: "Plan Doc" },
        { id: "st_alg_4", stop: "Algarve", name: "Tivoli Carvoeiro Resort", area: "Carvoeiro Cliffs · 5-Star", url: "https://www.booking.com/hotel/pt/tvalmansorcarveiro.html", desc: "Cliff views, indoor spa pool, Sky Bar sunset, 15m to Portimão", proposedBy: "Plan Doc" },
        { id: "st_sev_1", stop: "Seville", name: "Calma Places — OM Home Triana", area: "Triana · 4-BR / 4-BA House", url: "https://www.booking.com/hotel/es/calma-places-om-home-triana.html", desc: "4 full baths, quiet terrace, 6m to Triana Bridge & Good Friday parade", proposedBy: "Plan Doc" },
        { id: "st_sev_2", stop: "Seville", name: "Plaza España Family House", area: "El Porvenir · 4-BR / 4-BA", url: "https://www.booking.com/hotel/es/plaza-de-espana-family-house-sevilla.en-gb.html", desc: "5-min walk to Plaza de España & park playgrounds, quiet street", proposedBy: "Plan Doc" },
        { id: "st_sev_3", stop: "Seville", name: "Meliá Sevilla Hotel", area: "El Porvenir · 4-Star Pool", url: "https://www.melia.com/en/hotels/spain/seville/melia-sevilla", desc: "Year-round outdoor pool facing Plaza de España & María Luisa Park", proposedBy: "Plan Doc" },
        { id: "st_sev_4", stop: "Seville", name: "Riverside Apartment in Triana", area: "Triana · 4-BR / 2-BA Apt", url: "https://www.booking.com/hotel/es/riverside-apartment-in-triana-4bdr-2bath-ac-amp-wifi-sevilla.html", desc: "Bright flat 2m from Triana Bridge, market & river tapas", proposedBy: "Plan Doc" },
        { id: "st_mad_1", stop: "Madrid", name: "Retiro / Museums 4-BR Flat", area: "Retiro / Atocha · 4-BR / 3-BA", url: "https://www.airbnb.com/rooms/20304887", desc: "8-seat table, washer, quiet study; walkable to Retiro, Prado & Atocha", proposedBy: "Plan Doc" },
        { id: "st_mad_2", stop: "Madrid", name: "Petit Palace Savoy Alfonso XII", area: "Jerónimos · 4-Star Facing Retiro", url: "https://www.booking.com/hotel/es/petit-palace-savoy-alfonso-xii.html", desc: "Kids bunk room + doubles, 2m to El Retiro Park, 7m to Prado", proposedBy: "Plan Doc" },
        { id: "st_mad_3", stop: "Madrid", name: "Only YOU Hotel Atocha", area: "Atocha · 4-Star Boutique", url: "https://www.onlyyouhotels.com/en/hotels/only-you-hotel-atocha/", desc: "Across from Seville train station, 4m to Retiro, rooftop dining", proposedBy: "Plan Doc" },
        { id: "st_mad_4", stop: "Madrid", name: "Bright 4-BR Goya / Salamanca", area: "North Retiro · Elevator Flat", url: "https://www.booking.com/hotel/es/4-bedrooms-2-bathrooms-furnished-salamanca-largue-mintystay-madrid.html", desc: "Walkable to Calle de Ibiza tapas & Retiro, washer & elevator", proposedBy: "Plan Doc" },
        { id: "st_mad_5", stop: "Madrid", name: "Wellington Hotel & Spa", area: "Salamanca / Retiro · 5-Star", url: "https://www.hotel-wellington.com/en/", desc: "Grand classic hotel 3m from Retiro with full spa & wellness center", proposedBy: "Plan Doc" }
      ],
      ptStayVotes: {}, // adultId -> { stayIds: [], notes: {} }
      r2DateWindows: [],
      r2Options: [],
      r2Votes: {},
      r3Options: [
        { id: "pt_e_lis", name: "Lisbon", emoji: "🚋", optionA: "Sintra fairytale castles & gardens day trip", optionB: "Oceanário de Lisboa, Tram 28 & Belém pastéis" },
        { id: "pt_e_alg", name: "Algarve", emoji: "🌊", optionA: "Private Benagil Sea Caves boat + Rei das Praias sunset", optionB: "Seven Hanging Valleys cliff hike & heated pool chill day" },
        { id: "pt_e_sev", name: "Seville", emoji: "💃", optionA: "45m AVE day trip to Córdoba (Mezquita & patios)", optionB: "Relaxed Seville Monday: Plaza de España boats & tapas" },
        { id: "pt_e_mad", name: "Madrid", emoji: "🎨", optionA: "El Retiro rowboats, playgrounds & Calle de Ibiza tapas", optionB: "Prado Museum, Royal Palace & Mercado San Miguel" }
      ],
      r3Votes: {},
      ptExpIdeas: [], // [{ id, stop, text, proposedBy }]
      r4Options: [],
      r4Votes: {},
      r5Options: [
        {
          id: "pt_fin_2a",
          name: "Variant 2A · 3n Algarve Villa",
          emoji: "🏖️",
          sub: "Stay-together 4-BRs · Relaxed mid-trip exhale",
          travel: "SUVs coast + private van + AVE rail",
          lodging: "4-BR villas & flats w/ laundry",
          days: [
            ["Mar 20", "Depart CHS → LIS (overnight)"],
            ["Mar 21–22", "Lisbon parks, Oceanarium & Sintra"],
            ["Mar 23–25", "Algarve villa · Pool, AIMA Thu AM & Benagil Bday!"],
            ["Mar 26–29", "Seville Easter (Triana or El Porvenir)"],
            ["Mar 30–Apr 2", "Madrid · El Retiro, museums & tapas"],
            ["Apr 3", "Fly MAD → CHS"]
          ]
        },
        {
          id: "pt_fin_2b",
          name: "Variant 2B · 3n Lisbon/Sintra",
          emoji: "🏰",
          sub: "Extra Lisbon/Sintra time · Resort/Hotel mix",
          travel: "SUVs coast + private van + AVE rail",
          lodging: "Family hotels / aparthotels + mix",
          days: [
            ["Mar 20", "Depart CHS → LIS (overnight)"],
            ["Mar 21–23", "Lisbon + full unhurried Sintra castle day"],
            ["Mar 24–25", "Algarve · AIMA Thu AM + Funkle's 29th!"],
            ["Mar 26–29", "Seville Easter (Alcázar & processions)"],
            ["Mar 30–Apr 2", "Madrid finale & park days"],
            ["Apr 3", "Fly MAD → CHS"]
          ]
        }
      ],
      r5Votes: {}
    };
  }

  let state = loadState();
  let session = {
    unlocked: false,
    gatePickedAdultId: null,
    adminUnlocked: true,
    activeTripId: state.trips[0].id,
    activeTab: "r1",
    r1Step: "cal",           // "cal" | "kids" (Experiences) | "vibe" (Lodging & Travel)
    ptR1Step: "decisions",   // "decisions" | "routes" | "cal"
    ptStopFilter: "Lisbon",
    adminTab: "rounds",      // "rounds" | "digest" | "builder" | "families" | "themes" | "heatmap" | "backend"
    activeUserId: state.roster[0].id,
    pickerHouseholdId: state.households[0].id,
    calMonth: 5,
    calBrush: "green",
    calQuickPaint: false,
    calMode: "single",       // "single" | "range"
    calRangeStart: null,
    lastCalNote: "",
    adminCalMonth: 5,
    selectedKidId: null,
    r1VibeTab: "lodging",
    adminFamilyHhId: state.households[0].id,
    adminBuilderTab: "r2",
    r3MobileIdx: 0,
    r4MobileIdx: 0,
    profileAvatarChoice: "😎",
    emojiCallback: null
  };

  function ensureStateSchema(s) {
    if (!s || typeof s !== "object") return createSeedState();
    if (!s.settings) s.settings = {};
    if (!s.settings.roundThemes) s.settings.roundThemes = { r1: "coastal", r2: "editorial", r3: "scrapbook", r4: "camp", r5: "coastal" };
    if (!s.settings.roundThemes.r5) s.settings.roundThemes.r5 = "coastal";
    if (!Array.isArray(s.trips) || !s.trips.length) s.trips = createSeedState().trips;
    // Ensure Portugal March 2027 trip exists on existing D1 state
    if (!s.trips.some(t => t.id === "trip_pt_2027")) {
      s.trips.push(createPortugalTrip());
    }
    s.trips.forEach(t => {
      if (!t.template) t.template = (t.id === "trip_pt_2027") ? "anchored4" : "standard5";
      if (!Array.isArray(t.invitedHouseholds) || !t.invitedHouseholds.length) {
        t.invitedHouseholds = (t.id === "trip_pt_2027") ? ["h2", "gp", "bro"] : (s.households || []).map(h => h.id);
      }
      if (!Array.isArray(t.calMonths) || !t.calMonths.length) {
        t.calMonths = (t.id === "trip_pt_2027") ? [2, 3] : (t.id === "trip_2027" ? [4, 5, 6, 7] : [0,1,2,3,4,5,6,7,8,9,10,11]);
      }
      if (t.id === "trip_2027") {
        // Rename legacy title cleanly while preserving all saved responses
        if (!t.title || t.title === "2027 Family Trip") t.title = "Summer 2027";
        t.calMonths = [4, 5, 6, 7];
        if (!t.subtitle) t.subtitle = "Whole family · May–Aug 2027";
      }
      if (!t.rounds) t.rounds = {};
      const rKeys = t.template === "anchored4" ? ["r1", "r2", "r3", "r4"] : ["r1", "r2", "r3", "r4", "r5"];
      rKeys.forEach(rk => {
        if (!t.rounds[rk]) t.rounds[rk] = { open: rk === "r1", revealed: false };
      });
      if (typeof t.r5WinningLocation !== "string") t.r5WinningLocation = "";
      if (!t.r1TravelByAdult) t.r1TravelByAdult = {};
      if (!Array.isArray(t.r2DateWindows)) t.r2DateWindows = [];
      if (!Array.isArray(t.r2Options)) t.r2Options = [];
      if (!t.r2Votes) t.r2Votes = {};
      if (!Array.isArray(t.r3Options)) t.r3Options = [];
      if (!t.r3Votes) t.r3Votes = {};
      if (!Array.isArray(t.r4Options)) t.r4Options = [];
      if (!t.r4Votes) t.r4Votes = {};
      if (!Array.isArray(t.r5Options)) t.r5Options = [];
      if (!t.r5Votes) t.r5Votes = {};
      if (t.template === "anchored4") {
        if (!Array.isArray(t.ptRoutes)) t.ptRoutes = [];
        const ptDefaults = createPortugalTrip().ptRoutes;
        t.ptRoutes.forEach(r => {
          const def = ptDefaults.find(x => x.id === r.id);
          if (def) {
            if (!r.img) r.img = def.img;
            if (!Array.isArray(r.codes)) r.codes = def.codes;
            if (!Array.isArray(r.highlights) || !r.highlights.length || !r.highlights[0][2]) r.highlights = def.highlights;
            if (r.proposedBy === "Plan Doc" || r.proposedBy === "Sheet Idea") delete r.proposedBy;
          }
        });
        if (!t.ptR1Decisions) t.ptR1Decisions = {};
        if (!Array.isArray(t.ptStops)) t.ptStops = ["Stop 1"];
        if (!Array.isArray(t.ptStays)) t.ptStays = [];
        if (!t.ptStayVotes) t.ptStayVotes = {};
        if (!Array.isArray(t.ptExpIdeas)) t.ptExpIdeas = [];
        if (t.id === "trip_pt_2027" && !t.ptR2LockedOnce) {
          t.rounds.r2.open = false;
          t.rounds.r3.open = false;
          t.rounds.r4.open = false;
          t.ptR2LockedOnce = true;
        }
      }
    });
    return s;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return ensureStateSchema(JSON.parse(raw));
    } catch (_) {}
    return createSeedState();
  }

  let syncTimer = null;
  let syncInFlight = false;
  let syncPending = false;
  let syncStatusText = "";
  let syncStatusColor = "";
  const deletedItemIds = new Set();

  function setSyncBadge(text, color) {
    syncStatusText = text;
    syncStatusColor = color;
    const badge = document.getElementById("backendStatusBadge");
    if (badge) {
      badge.textContent = text;
      badge.style.color = color;
    }
  }

  function mergeById(remoteArr, localArr) {
    const map = new Map();
    (Array.isArray(remoteArr) ? remoteArr : []).forEach(it => {
      if (it && it.id && !deletedItemIds.has(it.id)) map.set(it.id, it);
    });
    (Array.isArray(localArr) ? localArr : []).forEach(it => {
      if (it && it.id && !deletedItemIds.has(it.id)) map.set(it.id, it);
    });
    return [...map.values()];
  }

  function mergeRemoteAndLocal(remote, local, user, isAdminEdit) {
    const merged = ensureStateSchema(JSON.parse(JSON.stringify(remote)));
    const hhId = user.householdId;
    const userId = user.id;
    const hhMemberIds = new Set((local.roster || []).filter(p => p.householdId === hhId).map(p => p.id));

    if (isAdminEdit) {
      merged.settings = local.settings;
      merged.households = local.households;
      merged.roster = local.roster;
    } else {
      // Preserve active user's own profile nickname/avatar edits without overwriting others
      const localMe = (local.roster || []).find(p => p.id === userId);
      if (localMe) {
        const idx = (merged.roster || []).findIndex(p => p.id === userId);
        if (idx >= 0) {
          merged.roster[idx] = { ...merged.roster[idx], nickname: localMe.nickname, avatar: localMe.avatar };
        }
      }
    }

    (local.trips || []).forEach(lt => {
      let rt = (merged.trips || []).find(x => x.id === lt.id);
      if (!rt) {
        if (isAdminEdit) merged.trips.push(lt);
        return;
      }
      if (isAdminEdit) {
        rt.title = lt.title;
        rt.subtitle = lt.subtitle;
        rt.status = lt.status;
        rt.year = lt.year;
        rt.template = lt.template;
        rt.invitedHouseholds = lt.invitedHouseholds;
        rt.calMonths = lt.calMonths;
        rt.lockedSeason = lt.lockedSeason;
        rt.r5WinningLocation = lt.r5WinningLocation;
        rt.rounds = lt.rounds;
        rt.r2DateWindows = lt.r2DateWindows;
        rt.r2Options = lt.r2Options;
        rt.r3Options = lt.r3Options;
        rt.r4Options = lt.r4Options;
        rt.r5Options = lt.r5Options;
      }
      // Shared R2 write-in destinations (merge by id so everyone's suggestions persist)
      if (Array.isArray(lt.r2WriteIns) && lt.r2WriteIns.length) {
        const byId = new Map();
        (rt.r2WriteIns || []).forEach(w => { if (w && w.id) byId.set(w.id, w); });
        lt.r2WriteIns.forEach(w => { if (w && w.id) byId.set(w.id, w); });
        rt.r2WriteIns = Array.from(byId.values());
      }
      // Per-household slices
      if (lt.r1Surveys && lt.r1Surveys[hhId] !== undefined) {
        rt.r1Surveys = rt.r1Surveys || {};
        rt.r1Surveys[hhId] = lt.r1Surveys[hhId];
      }
      if (lt.r1Availability && lt.r1Availability[hhId] !== undefined) {
        rt.r1Availability = rt.r1Availability || {};
        rt.r1Availability[hhId] = lt.r1Availability[hhId];
      }
      // Per-household kid/experience ideas
      if (lt.r1KidIdeas) {
        rt.r1KidIdeas = rt.r1KidIdeas || {};
        hhMemberIds.forEach(mid => {
          if (lt.r1KidIdeas[mid] !== undefined) rt.r1KidIdeas[mid] = lt.r1KidIdeas[mid];
        });
      }
      // Per-user voting/travel slices
      ["r1TravelByAdult", "r2Votes", "r3Votes", "r4Votes", "r5Votes", "ptR1Decisions", "ptStayVotes"].forEach(mapKey => {
        if (lt[mapKey] && lt[mapKey][userId] !== undefined) {
          rt[mapKey] = rt[mapKey] || {};
          rt[mapKey][userId] = lt[mapKey][userId];
        }
      });
      // Append-friendly shared proposal lists
      if (lt.template === "anchored4") {
        rt.ptRoutes = mergeById(rt.ptRoutes, lt.ptRoutes);
        rt.ptStays = mergeById(rt.ptStays, lt.ptStays);
        rt.ptExpIdeas = mergeById(rt.ptExpIdeas, lt.ptExpIdeas);
        rt.ptR1ExpIdeas = mergeById(rt.ptR1ExpIdeas, lt.ptR1ExpIdeas);
      }
    });
    return merged;
  }

  let pendingAdminSave = false;
  async function flushRemoteSave() {
    const api = (state.settings.apiUrl || "").replace(/\/+$/, "");
    if (!api || !session.unlocked) return;
    if (syncInFlight) { syncPending = true; return; }
    syncInFlight = true;
    const isAdminEdit = pendingAdminSave;
    pendingAdminSave = false;
    setSyncBadge("Saving…", "var(--accent)");
    try {
      const headers = { "X-Passcode": state.settings.familyPasscode || "family2027" };
      let payloadState = state;
      try {
        const getRes = await fetch(`${api}/api/state`, { headers });
        const getData = await getRes.json();
        if (getRes.ok && getData && getData.ok && getData.state) {
          payloadState = mergeRemoteAndLocal(getData.state, state, getUser(), isAdminEdit);
          const preservedUrl = api;
          state = payloadState;
          state.settings.apiUrl = preservedUrl;
          try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
        }
      } catch (_) {}
      const postRes = await fetch(`${api}/api/state`, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...headers },
        body: JSON.stringify({ state: payloadState })
      });
      if (postRes.ok) {
        setSyncBadge("Saved ✓", "var(--good)");
        clearTimeout(flushRemoteSave._fadeT);
        flushRemoteSave._fadeT = setTimeout(() => {
          if (!syncInFlight && !syncPending) setSyncBadge("Cloudflare D1 Live", "var(--good)");
        }, 2500);
      } else {
        setSyncBadge("Saved locally", "var(--accent)");
      }
    } catch (_) {
      setSyncBadge("Saved locally", "var(--accent)");
    } finally {
      syncInFlight = false;
      if (syncPending) {
        syncPending = false;
        flushRemoteSave();
      }
    }
  }

  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
    if (session.activeTab === "admin") pendingAdminSave = true;
    const api = (state.settings.apiUrl || "").replace(/\/+$/, "");
    if (api && session.unlocked) {
      setSyncBadge("Saving…", "var(--accent)");
      clearTimeout(syncTimer);
      syncTimer = setTimeout(flushRemoteSave, 300);
    }
  }

  const getTrip = () => state.trips.find(t => t.id === session.activeTripId) || state.trips[0];
  const getUser = () => state.roster.find(p => p.id === session.activeUserId) || state.roster[0];
  const getHousehold = (id) => state.households.find(h => h.id === id) || state.households[0];
  const getR2VoteBudget = (p) => (p.role !== "adult" ? 0 : (getHousehold(p.householdId)?.isCouple ? 1 : 2));

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add("hidden"), 2200);
  }

  function esc(str) {
    return String(str || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }

  const THEME_PACKS = {
    summer: Array.from({ length: 10 }, (_, i) => `assets/themes/summer/summer_${String(i + 1).padStart(2, "0")}.jpg`),
    portugal: Array.from({ length: 10 }, (_, i) => `assets/themes/portugal/pt_${String(i + 1).padStart(2, "0")}.jpg`)
  };
  let activeThemePackKey = null;
  let activeThemeIdx = 0;
  let activeBgLayer = "A";
  let themeRotateTimer = null;

  function getTripThemePackKey(trip) {
    if (!trip) return "summer";
    const id = String(trip.id || "").toLowerCase();
    const title = String(trip.title || "").toLowerCase();
    if (id.includes("pt") || title.includes("portugal")) return "portugal";
    return "summer";
  }

  function preloadBackdrop(url) {
    const img = new Image();
    img.src = url;
  }

  function crossfadeBackdrop(url) {
    const elA = document.getElementById("themeBgA");
    const elB = document.getElementById("themeBgB");
    if (!elA || !elB) return;
    const nextEl = activeBgLayer === "A" ? elB : elA;
    const prevEl = activeBgLayer === "A" ? elA : elB;
    nextEl.style.backgroundImage = `url("${url}")`;
    // Force reflow so opacity transition fires smoothly
    void nextEl.offsetWidth;
    nextEl.classList.add("is-visible");
    prevEl.classList.remove("is-visible");
    activeBgLayer = activeBgLayer === "A" ? "B" : "A";
  }

  function applyTheme(t) { document.body.setAttribute("data-theme", t || "coastal"); }

  function syncTheme() {
    const trip = getTrip();
    const packKey = getTripThemePackKey(trip);
    const pack = THEME_PACKS[packKey] || THEME_PACKS.summer;
    applyTheme("coastal");

    if (packKey !== activeThemePackKey) {
      activeThemePackKey = packKey;
      activeThemeIdx = 0;
      const elA = document.getElementById("themeBgA");
      const elB = document.getElementById("themeBgB");
      if (elA && elB) {
        if (!elA.style.backgroundImage && !elB.style.backgroundImage) {
          elA.style.backgroundImage = `url("${pack[0]}")`;
          elA.classList.add("is-visible");
          elB.classList.remove("is-visible");
          activeBgLayer = "A";
        } else {
          crossfadeBackdrop(pack[0]);
        }
      }
      preloadBackdrop(pack[1 % pack.length]);
      if (themeRotateTimer) clearInterval(themeRotateTimer);
      themeRotateTimer = setInterval(() => {
        if (document.hidden) return;
        const curPack = THEME_PACKS[activeThemePackKey] || THEME_PACKS.summer;
        activeThemeIdx = (activeThemeIdx + 1) % curPack.length;
        crossfadeBackdrop(curPack[activeThemeIdx]);
        preloadBackdrop(curPack[(activeThemeIdx + 1) % curPack.length]);
      }, 60000);
    }
  }

  function getAvgTripLength(trip) {
    const vals = Object.values(trip.r1Surveys || {}).map(s => Number(s.tripLength)).filter(n => n >= 3 && n <= 15);
    if (!vals.length) return null;
    return Math.round((vals.reduce((a, b) => a + b, 0) / vals.length) * 10) / 10;
  }

  function isImgAvatar(val) {
    return typeof val === "string" && (val.startsWith("assets/") || val.startsWith("http") || val.startsWith("data:"));
  }

  function renderAvatar(val, sizeCls = "avatar-img-md", textCls = "text-xl") {
    if (isImgAvatar(val)) {
      return `<img src="${esc(val)}" alt="Avatar" class="avatar-img ${sizeCls}" />`;
    }
    return `<span class="${textCls} leading-none">${esc(val || "🧑")}</span>`;
  }

  const AVATAR_VARIANTS_READY = new Set(["chs_mom", "chs_dad", "chs_k1", "chs_k2", "grumpies_grandma", "grumpies_grandpa", "funkle", "boise_mom", "boise_dad", "boise_k1", "boise_k2", "boise_k3", "boise_k4", "boise_k5", "boise_k6"]);

  function openEmojiPicker(onPick, person = null) {
    session.emojiCallback = onPick;
    const grid = document.getElementById("emojiModalGrid");
    let html = "";
    if (person && person.avatarBase) {
      const styles = [
        { suffix: "pixar", lbl: "Pixar" },
        { suffix: "1", lbl: "Watercolor" },
        { suffix: "2", lbl: "Vector" },
        { suffix: "3", lbl: "Retro" }
      ];
      html += `<div class="col-span-6 pb-2 mb-1 border-b space-y-2" style="border-color: var(--border);">
        <div class="text-[11px] font-bold uppercase tracking-wide" style="color: var(--muted);">4 Base Styles</div>
        <div class="grid grid-cols-4 gap-1.5">
          ${styles.map(s => {
            const path = `assets/avatars/${person.avatarBase}_${s.suffix}.jpg`;
            const active = person.avatar === path;
            return `<button type="button" data-em="${path}" class="flex flex-col items-center gap-1 p-1.5 rounded-xl border-2 bg-white/85 hover:scale-105 transition" style="border-color:${active ? "var(--primary)" : "var(--border)"};">
              <img src="${path}" alt="${s.lbl}" class="avatar-img avatar-img-md" />
              <span class="text-[10px] font-bold">${s.lbl}</span>
            </button>`;
          }).join("")}
        </div>
      </div>`;

      if (AVATAR_VARIANTS_READY.has(person.avatarBase)) {
        const varStyles = [
          { key: "pixar", lbl: "Pixar" },
          { key: "wc", lbl: "Watercolor" },
          { key: "vec", lbl: "Vector" },
          { key: "retro", lbl: "Retro" }
        ];
        html += `<div class="col-span-6 space-y-1.5 pt-1">
          <div class="text-[11px] font-bold uppercase tracking-wide" style="color: var(--muted);">Custom Activities & Looks (16)</div>
          <div class="grid grid-cols-4 gap-1.5 max-h-[46dvh] overflow-y-auto pr-0.5">
            ${varStyles.flatMap(vs => [1, 2, 3, 4].map(i => {
              const path = `assets/avatars/variants/${person.avatarBase}_${vs.key}_${i}.jpg`;
              const active = person.avatar === path;
              return `<button type="button" data-em="${path}" class="relative aspect-square rounded-xl overflow-hidden border-2 bg-white/90 hover:scale-105 transition p-0" style="border-color:${active ? "var(--primary)" : "var(--border)"};" title="${vs.lbl} ${i}">
                <img src="${path}" alt="${vs.lbl} ${i}" class="w-full h-full object-cover" loading="lazy" />
              </button>`;
            })).join("")}
          </div>
        </div>`;
      } else {
        html += `<div class="col-span-6 glass-sub p-3 text-center text-xs" style="color: var(--muted);">
          Personalized activity & look avatars for <strong>${esc(person.nickname || person.name)}</strong> are up next!
        </div>`;
      }
    } else {
      html += `<div class="col-span-6 glass-sub p-3 text-center text-xs" style="color: var(--muted);">Pick a family member first to view their custom avatars.</div>`;
    }
    grid.innerHTML = html;
    grid.querySelectorAll("[data-em]").forEach(btn => btn.addEventListener("click", () => {
      document.getElementById("emojiModal").classList.add("hidden");
      if (session.emojiCallback) session.emojiCallback(btn.dataset.em);
    }));
    document.getElementById("emojiModal").classList.remove("hidden");
  }

  function openPickerModal() {
    session.pickerHouseholdId = getUser().householdId;
    renderPickerModal();
    document.getElementById("pickerModal").classList.remove("hidden");
  }

  function getTripsForUser(user) {
    const u = user || getUser();
    return state.trips.filter(t => !Array.isArray(t.invitedHouseholds) || !t.invitedHouseholds.length || t.invitedHouseholds.includes(u.householdId));
  }

  function getTripRoundDefs(trip) {
    if (trip && trip.template === "anchored4") {
      return [
        ["r1", "1. Gather & Route", "1. Gather"],
        ["r2", "2. Lock & Stays", "2. Stays"],
        ["r3", "3. Experiences", "3. Exp."],
        ["r4", "4. Final Outline", "4. Final"]
      ];
    }
    return [
      ["r1", "1. Brainstorm", "1. Ideas"],
      ["r2", "2. Define", "2. Define"],
      ["r3", "3. Top 5", "3. Top 5"],
      ["r4", "4. Final 3", "4. Final 3"],
      ["r5", "5. Outline", "5. Outline"]
    ];
  }

  function getAllowedMonths(trip) {
    const ms = (trip && Array.isArray(trip.calMonths) && trip.calMonths.length) ? trip.calMonths : [0,1,2,3,4,5,6,7,8,9,10,11];
    return [...new Set(ms)].filter(m => m >= 0 && m <= 11).sort((a, b) => a - b);
  }

  function ensureCalMonthInTrip(trip) {
    const allowed = getAllowedMonths(trip);
    if (!allowed.includes(session.calMonth)) session.calMonth = allowed[0];
    if (!allowed.includes(session.adminCalMonth)) session.adminCalMonth = allowed[0];
  }

  function ensureValidTripForUser(user) {
    const allowed = getTripsForUser(user);
    if (allowed.length && !allowed.some(t => t.id === session.activeTripId)) {
      session.activeTripId = allowed[0].id;
    }
    const trip = getTrip();
    const validTabs = getTripRoundDefs(trip).map(([k]) => k);
    if (session.activeTab !== "admin" && !validTabs.includes(session.activeTab)) {
      session.activeTab = "r1";
    }
    ensureCalMonthInTrip(trip);
  }

  function selectActiveTrip(tripId) {
    const t = state.trips.find(x => x.id === tripId);
    if (!t) return;
    session.activeTripId = t.id;
    const validTabs = getTripRoundDefs(t).map(([k]) => k);
    if (session.activeTab !== "admin" && !validTabs.includes(session.activeTab)) {
      session.activeTab = "r1";
    }
    ensureCalMonthInTrip(t);
    if (t.template === "anchored4" && Array.isArray(t.ptStops) && t.ptStops.length && !t.ptStops.includes(session.ptStopFilter)) {
      session.ptStopFilter = t.ptStops[0];
    }
    syncTheme(); renderHeader(); renderActivePanel();
  }

  function renderPickerModal() {
    const hBar = document.getElementById("pickerHouseholds");
    hBar.innerHTML = state.households.map(h =>
      `<button type="button" data-ph="${h.id}" class="chip ${h.id === session.pickerHouseholdId ? "active" : ""}">${esc(h.name)}</button>`
    ).join("");
    hBar.querySelectorAll("[data-ph]").forEach(b => b.addEventListener("click", () => {
      session.pickerHouseholdId = b.dataset.ph;
      renderPickerModal();
    }));

    const grid = document.getElementById("pickerPeopleGrid");
    grid.innerHTML = state.roster.filter(p => p.householdId === session.pickerHouseholdId).map(p => `
      <button type="button" data-pp="${p.id}" class="avatar-tile ${p.id === session.activeUserId ? "active" : ""}">
        ${renderAvatar(p.avatar, "avatar-img-lg", "text-2xl")}
        <span class="text-xs font-bold truncate max-w-full">${esc(p.nickname || p.name)}</span>
        <span class="text-[10px] opacity-75">${ROLE_LABELS[p.role] || p.role}</span>
      </button>`).join("");
    grid.querySelectorAll("[data-pp]").forEach(b => b.addEventListener("click", () => {
      session.activeUserId = b.dataset.pp;
      session.selectedKidId = null;
      ensureValidTripForUser(getUser());
      renderPickerModal();
      renderHeader(); renderActivePanel();
    }));

    // Switch Vacation list filtered strictly to active user's household
    const tripList = document.getElementById("pickerTripList");
    if (tripList) {
      const allowedTrips = getTripsForUser(getUser());
      tripList.innerHTML = allowedTrips.map(t =>
        `<button type="button" data-picker-trip="${t.id}" class="chip ${t.id === session.activeTripId ? "active" : ""}">${esc(t.title)}</button>`
      ).join("");
      tripList.querySelectorAll("[data-picker-trip]").forEach(b => b.addEventListener("click", () => {
        selectActiveTrip(b.dataset.pickerTrip);
        document.getElementById("pickerModal").classList.add("hidden");
        toast(`Switched to ${getTrip().title}`);
      }));
    }
  }

  function renderHeader() {
    document.getElementById("headerTitle").textContent = state.settings.appTitle;
    document.getElementById("gateTitle").textContent = state.settings.appTitle;
    const badge = document.getElementById("backendStatusBadge");
    if (syncStatusText) {
      badge.textContent = syncStatusText;
      badge.style.color = syncStatusColor || "var(--good)";
    } else {
      badge.innerHTML = state.settings.apiUrl ? `<span class="hidden sm:inline">Cloudflare </span>D1 Live` : `<span class="sm:hidden">Local</span><span class="hidden sm:inline">Local Mode</span>`;
      badge.style.color = state.settings.apiUrl ? "var(--good)" : "var(--accent)";
    }

    const trip = getTrip();
    document.getElementById("headerTripBtn").textContent = trip.title + (trip.status === "archived" ? " (Archived)" : "");
    document.getElementById("archivedBanner").classList.toggle("hidden", trip.status !== "archived");

    const u = getUser();
    document.getElementById("headerAvatar").innerHTML = renderAvatar(u.avatar, "avatar-img-sm", "text-lg");
    document.getElementById("headerNickname").textContent = u.nickname || u.name;

    const nav = document.getElementById("navTabs");
    if (nav) {
      const defs = getTripRoundDefs(trip);
      const lockSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" style="display:inline-block;vertical-align:-1px;margin-left:3px;opacity:0.7;"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`;
      nav.innerHTML = defs.map(([k, label, shortLabel]) => {
        const locked = trip.rounds && trip.rounds[k] && trip.rounds[k].open === false;
        const lblHtml = shortLabel ? `<span class="sm:hidden">${esc(shortLabel)}</span><span class="hidden sm:inline">${esc(label)}</span>` : esc(label);
        return `<button data-tab="${k}" class="nav-tab whitespace-nowrap ${k === session.activeTab ? "active" : ""}" style="${locked ? "opacity:0.62;" : ""}">${lblHtml}${locked ? lockSvg : ""}</button>`;
      }).join("");
      nav.querySelectorAll(".nav-tab").forEach(btn => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
    }
    const gearBtn = document.getElementById("openAdminGearBtn");
    if (gearBtn) gearBtn.classList.toggle("active", session.activeTab === "admin");
  }

  function switchTab(tab) {
    session.activeTab = tab;
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.add("hidden"));
    document.getElementById("panel-" + tab).classList.remove("hidden");
    syncTheme(); renderHeader(); renderActivePanel();
  }

  function renderLockedRound(tabId, trip) {
    const def = getTripRoundDefs(trip).find(([k]) => k === tabId);
    const label = def ? def[1] : tabId.toUpperCase();
    const el = document.getElementById("panel-" + tabId);
    if (!el) return;
    el.innerHTML = `
      <div class="glass-panel p-6 sm:p-8 text-center flex flex-col items-center justify-center gap-3 my-auto">
        <div class="w-12 h-12 rounded-2xl flex items-center justify-center" style="background: rgba(15,118,110,0.1); color: var(--primary);">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
        <div class="font-head text-lg sm:text-xl font-bold">${esc(label)} is Locked</div>
        <p class="text-xs sm:text-sm max-w-sm" style="color: var(--muted);">We're wrapping up Round 1 first so the outcome shapes this round. Admin can unlock it anytime in <strong>Settings (⚙) → Rounds</strong>.</p>
        <button type="button" id="lockedGoR1Btn" class="btn-primary px-4 py-2 text-xs mt-1">← Back to Round 1</button>
      </div>`;
    const btn = document.getElementById("lockedGoR1Btn");
    if (btn) btn.addEventListener("click", () => switchTab("r1"));
  }

  function renderActivePanel() {
    const trip = getTrip();
    if (session.activeTab === "admin") { renderAdmin(); return; }
    if (session.activeTab === "r2" && isSummerR2Trip(trip) && window.SUMMER_R2) {
      if (trip.rounds.r2.open === false && !r2Staged()) renderSummerR2Locked(trip); else renderSummerR2();
      return;
    }
    if (trip.rounds && trip.rounds[session.activeTab] && trip.rounds[session.activeTab].open === false) {
      renderLockedRound(session.activeTab, trip);
      return;
    }
    if (trip.template === "anchored4") {
      if (session.activeTab === "r1") renderPtR1();
      if (session.activeTab === "r2") renderPtR2();
      if (session.activeTab === "r3") renderPtR3();
      if (session.activeTab === "r4") renderR5(); // Shared Final Outline adults-only view
      return;
    }
    if (session.activeTab === "r1") renderR1();
    if (session.activeTab === "r2") renderR2();
    if (session.activeTab === "r3") renderR3();
    if (session.activeTab === "r4") renderR4();
    if (session.activeTab === "r5") renderR5();
  }

  function getLengthDescriptor(d) {
    if (d <= 4) return "Quick Getaway";
    if (d <= 6) return "Long Weekend+";
    if (d <= 8) return "Classic Week";
    if (d <= 11) return "Extended Escape";
    return "Big Adventure";
  }

  // ===================== ROUND 1 (STEPPER + ICON TILES + RANGE CALENDAR) =====================
  // ===================== SHARED TAP-A-DAY CALENDAR EDITOR =====================
  function formatCalDateLabel(key) {
    const dt = new Date(key + "T12:00:00");
    return dt.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric", year: "numeric" });
  }

  function formatCalShort(key) {
    const dt = new Date(key + "T12:00:00");
    return dt.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }

  function groupCalNotePills(calData) {
    const keys = Object.keys(calData || {}).sort();
    const groups = [];
    for (const k of keys) {
      const info = calData[k];
      if (!info) continue;
      const status = info.status === "green" ? "green" : "red";
      const note = (info.note || "").trim();
      const prev = groups[groups.length - 1];
      if (prev && prev.status === status && prev.note === note) {
        const prevDt = new Date(prev.endKey + "T12:00:00");
        const curDt = new Date(k + "T12:00:00");
        if (Math.round((curDt - prevDt) / 86400000) === 1) {
          prev.endKey = k;
          prev.label = `${formatCalShort(prev.startKey)}–${curDt.getDate()}`;
          continue;
        }
      }
      groups.push({ startKey: k, endKey: k, status, note, label: formatCalShort(k) });
    }
    return groups;
  }

  function openCalDayEditor(trip, hhId, key, onDone) {
    const modal = document.getElementById("calDayModal");
    if (!modal) return;
    if (!trip.r1Availability[hhId]) trip.r1Availability[hhId] = {};
    const existing = trip.r1Availability[hhId][key];
    let selectedStatus = existing ? existing.status : (session.calBrush === "red" ? "red" : "green");

    document.getElementById("calDayModalTitle").textContent = formatCalDateLabel(key);
    const anc = document.getElementById("calDayModalAnchor");
    if (anc) anc.classList.toggle("hidden", !(trip.template === "anchored4" && key === "2027-03-25"));

    const noteInp = document.getElementById("calDayNoteInput");
    const endInp = document.getElementById("calDayEndInput");
    noteInp.value = existing?.note || "";
    endInp.value = "";
    endInp.min = key;

    const syncBtns = () => {
      modal.querySelectorAll("[data-cd-status]").forEach(btn => {
        const st = btn.dataset.cdStatus;
        btn.className = st === selectedStatus
          ? (st === "green" ? "active-pos" : st === "red" ? "active-neg" : "active-zero")
          : "";
      });
    };
    syncBtns();

    modal.querySelectorAll("[data-cd-status]").forEach(btn => {
      btn.onclick = () => { selectedStatus = btn.dataset.cdStatus; syncBtns(); };
    });
    modal.querySelectorAll("[data-cd-chip]").forEach(chip => {
      chip.onclick = () => { noteInp.value = chip.dataset.cdChip; noteInp.focus(); };
    });

    const close = () => modal.classList.add("hidden");
    document.getElementById("closeCalDayModal").onclick = close;
    document.getElementById("cancelCalDayBtn").onclick = close;
    document.getElementById("saveCalDayBtn").onclick = () => {
      const note = noteInp.value.trim();
      const endKey = endInp.value && endInp.value >= key ? endInp.value : key;
      const cur = new Date(key + "T12:00:00");
      const end = new Date(endKey + "T12:00:00");
      while (cur <= end) {
        const dk = cur.toISOString().slice(0, 10);
        if (selectedStatus === "clear") delete trip.r1Availability[hhId][dk];
        else trip.r1Availability[hhId][dk] = { status: selectedStatus, note };
        cur.setDate(cur.getDate() + 1);
      }
      saveState();
      close();
      if (onDone) onDone();
    };

    modal.classList.remove("hidden");
    setTimeout(() => noteInp.focus(), 60);
  }

  function renderR1() {
    const trip = getTrip();
    const user = getUser();
    const isAdult = user.role === "adult";
    const h = getHousehold(user.householdId);
    const survey = trip.r1Surveys[h.id] || {
      vibe: "", tripLength: 7, housingStyles: [], lodgingFeatures: [],
      lodgingNotes: "", inspirationLink: "", submitted: false, readyForR2: false
    };
    if (!trip.r1TravelByAdult) trip.r1TravelByAdult = {};
    const travel = trip.r1TravelByAdult[user.id] || {
      gettingThere: [], passportOk: false, gettingAround: [], maxStops: "1", betweenVeto: []
    };
    const readyCount = state.households.filter(hh => trip.r1Surveys[hh.id] && trip.r1Surveys[hh.id].readyForR2).length;
    const hasCal = Object.keys(trip.r1Availability[h.id] || {}).length > 0;
    const hasKidIdeas = state.roster.some(p => p.householdId === h.id && trip.r1KidIdeas[p.id] && ((trip.r1KidIdeas[p.id].vibes || []).length || (trip.r1KidIdeas[p.id].notes || []).length));

    let stepHtml = "";

    const adultBadge = `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0" style="background:rgba(15,118,110,0.12);color:var(--primary);">${esc(user.nickname || user.name)}${isAdult ? "" : " · Preview"}</span>`;
    const hasLodging = (survey.housingStyles || []).length > 0 || (survey.lodgingFeatures || []).length > 0 || Boolean((survey.lodgingNotes || "").trim());
    const hasTravel = (travel.gettingThere || []).length > 0 || Boolean(travel.passportOk) || Boolean((survey.vibe || "").trim());
    const hasPace = (travel.gettingAround || []).length > 0 || (travel.betweenVeto || []).length > 0 || String(travel.maxStops || "1") !== "1" || Object.values(travel.conceptVotes || {}).some(Boolean);

    if (session.r1Step === "vibe") {
      stepHtml = `
        <div class="glass-panel panel-fill pt-mobile-card p-3 sm:p-4 gap-2.5">
          <div class="panel-scroll flex flex-col gap-2.5 pr-0.5">
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wide mb-1" style="color: var(--muted);">Housing Styles (multi-select · ${esc(h.name)})</div>
              <div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
                ${HOUSING_STYLES.map(opt => {
                  const on = (survey.housingStyles || []).includes(opt.key) || (survey.housingStyles || []).includes(opt.label);
                  return `<button type="button" data-housing-style="${opt.key}" class="icon-tile tight-tile ${on ? "active" : ""}"><span class="icon-tile-check">✓</span><img src="${opt.img}" alt="" class="vec-icon" /><span>${esc(opt.label)}</span></button>`;
                }).join("")}
              </div>
            </div>
            <div>
              <div class="text-[10px] font-bold uppercase tracking-wide mb-1" style="color: var(--muted);">Preferred Features (multi-select)</div>
              <div class="grid grid-cols-4 gap-1.5 lg:gap-2">
                ${LODGING_FEATURES.map(opt => {
                  const on = (survey.lodgingFeatures || []).includes(opt.key) || (survey.lodgingFeatures || []).includes(opt.label);
                  return `<button type="button" data-lodging-feature="${opt.key}" class="icon-tile tight-tile ${on ? "active" : ""}"><span class="icon-tile-check">✓</span><img src="${opt.img}" alt="" class="vec-icon" /><span>${esc(opt.label)}</span></button>`;
                }).join("")}
              </div>
            </div>
            <div class="flex flex-col">
              <label class="block text-[10px] font-bold uppercase tracking-wide mb-1" style="color: var(--muted);">Lodging Notes (optional)</label>
              <textarea id="r1LodgingNotes" rows="2" class="field-input text-xs py-1.5" placeholder="Quiet nap room, bunk room, shaded porch...">${esc(survey.lodgingNotes)}</textarea>
            </div>
          </div>

          <div class="flex items-center justify-between gap-2 pt-2 border-t shrink-0" style="border-color: var(--border);">
            <button type="button" data-r1-go="kids" class="btn-soft px-3 py-1.5 text-xs">← Exp.</button>
            <button type="button" data-r1-go="travel" class="btn-primary px-3.5 py-1.5 text-xs">Next: Travel →</button>
          </div>
        </div>`;
    }

    if (session.r1Step === "travel") {
      stepHtml = `
        <div class="glass-panel panel-fill pt-mobile-card p-3 sm:p-4 gap-2.5">
          <div class="panel-scroll flex flex-col gap-2.5 pr-0.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">How far from home? (multi-select)</span>
              ${adultBadge}
            </div>
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
              ${GETTING_THERE_OPTS.map(opt => {
                const on = (travel.gettingThere || []).includes(opt.key);
                return `<button type="button" data-gt="${opt.key}" ${!isAdult ? "disabled" : ""} class="icon-tile tight-tile ${on ? "active" : ""}"><span class="icon-tile-check">✓</span><img src="${opt.img}" alt="" class="vec-icon" /><span>${esc(opt.label)}</span></button>`;
              }).join("")}
            </div>
            <label class="passport-banner ${travel.passportOk ? "active" : ""}">
              <div class="flex items-center gap-2 min-w-0">
                <img src="assets/icons/travel_passport.png" alt="" class="vec-icon vec-icon-sm" />
                <div class="min-w-0">
                  <div class="text-xs font-bold leading-tight">International / Passport OK</div>
                  <div class="text-[10px] leading-tight" style="color: var(--muted);">Open to leaving the US for this trip</div>
                </div>
              </div>
              <input id="r1PassportOk" type="checkbox" ${travel.passportOk ? "checked" : ""} ${!isAdult ? "disabled" : ""} style="width:16px;height:16px;accent-color:var(--accent);" />
            </label>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
              <div class="glass-sub p-2.5 space-y-1">
                <div class="flex items-center justify-between">
                  <label for="r1TripLength" class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Ideal Trip Length</label>
                  <span class="text-xs font-bold" style="color: var(--primary);" id="r1TripLengthReadout">${survey.tripLength || 7} days · ${getLengthDescriptor(survey.tripLength || 7)}</span>
                </div>
                <input id="r1TripLength" type="range" min="3" max="15" step="1" value="${survey.tripLength || 7}" class="trip-slider" />
                <div class="flex justify-between text-[10px] font-semibold" style="color: var(--muted);"><span>3d</span><span>7d</span><span>11d</span><span>15d</span></div>
              </div>
              <div class="flex flex-col gap-1.5">
                <textarea id="r1Vibe" rows="2" class="field-input text-xs py-1.5" placeholder="Dream vibe — what makes this trip unforgettable?">${esc(survey.vibe)}</textarea>
                <input id="r1InspLink" type="url" class="field-input py-1 text-xs" value="${esc(survey.inspirationLink || "")}" placeholder="Inspiration link (Airbnb, VRBO, guide...)" />
              </div>
            </div>
          </div>

          <div class="flex items-center justify-between gap-2 pt-2 border-t shrink-0" style="border-color: var(--border);">
            <button type="button" data-r1-go="vibe" class="btn-soft px-3 py-1.5 text-xs">← Lodging</button>
            <button type="button" data-r1-go="pace" class="btn-primary px-3.5 py-1.5 text-xs">Next: Pace →</button>
          </div>
        </div>`;
    }

    if (session.r1Step === "pace") {
      const showVeto = String(travel.maxStops || "1") !== "1";
      const locationVotes = travel.locationVotes || {};
      if (!window.__scIdx) window.__scIdx = { home_base: 0, road_loop: 0, bucket_list: 0, resort: 0 };
      const voteIconMap = { heart: "❤️", up: "👍", neutral: "🤷", down: "👎" };
      stepHtml = `
        <div class="glass-panel panel-fill pt-mobile-card p-2.5 sm:p-4 gap-2">
          <div class="panel-scroll flex flex-col gap-2 pr-0.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Getting Around once there (multi-select)</span>
              ${adultBadge}
            </div>
            <div class="grid grid-cols-4 gap-1.5 lg:gap-2">
              ${GETTING_AROUND_OPTS.map(opt => {
                const on = (travel.gettingAround || []).includes(opt.key);
                return `<button type="button" data-ga="${opt.key}" ${!isAdult ? "disabled" : ""} class="icon-tile tight-tile ${on ? "active" : ""}"><span class="icon-tile-check">✓</span><img src="${opt.img}" alt="" class="vec-icon" /><span>${esc(opt.label)}</span></button>`;
              }).join("")}
            </div>
            <div class="glass-sub px-2.5 py-1.5 flex items-center justify-between gap-2 flex-nowrap">
              <div class="text-xs font-bold leading-tight whitespace-nowrap shrink-0">Max Stay Locations</div>
              <div class="seg-vote shrink-0" style="min-width: 146px;">
                ${MAX_STOPS_OPTS.map(ms => {
                  const active = String(travel.maxStops || "1") === ms;
                  return `<button type="button" data-max-stops="${ms}" ${!isAdult ? "disabled" : ""} class="${active ? "active-pos" : ""}">${ms}</button>`;
                }).join("")}
              </div>
            </div>
            <div class="space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Vacation Concepts</span>
                ${showVeto
                  ? `<button type="button" id="openBetweenVetoBtn" class="veto-chip ${(travel.betweenVeto || []).length ? "active" : ""}" style="padding:0.14rem 0.5rem;font-size:10px;">${(travel.betweenVeto || []).length ? `✕ Vetoes (${(travel.betweenVeto || []).length})` : "Vetoes ✎"}</button>`
                  : `<span class="text-[9.5px] italic" style="color: var(--muted);">Vote each location</span>`}
              </div>
              <div class="sc-grid">
                ${SUMMER_CONCEPTS.map(c => {
                  const idx = (window.__scIdx[c.key] || 0) % c.places.length;
                  const place = c.places[idx];
                  const locKey = getSummerLocKey(c.key, place.name);
                  const myVote = locationVotes[locKey] || "";
                  const tot = getSummerLocTotals(trip, locKey);
                  const badgeCls = myVote ? `sc-vote-badge is-${myVote}` : "sc-vote-badge hidden";
                  return `
                    <div class="sc-card ${myVote ? `voted-${myVote}` : ""}" data-sc-card="${c.key}">
                      <div class="sc-banner">
                        <img class="sc-img-a is-active" src="${esc(place.img)}" alt="${esc(place.name)}" loading="eager" />
                        <img class="sc-img-b" src="${esc(c.places[(idx + 1) % c.places.length].img)}" alt="" loading="lazy" />
                        <div class="sc-scrim"></div>
                        <button type="button" class="sc-nav prev" data-sc-prev="${c.key}" aria-label="Previous ${esc(c.title)} location">‹</button>
                        <button type="button" class="sc-nav next" data-sc-next="${c.key}" aria-label="Next ${esc(c.title)} location">›</button>
                        <span class="${badgeCls}" aria-hidden="true">${voteIconMap[myVote] || ""}</span>
                        <div class="sc-loc-row">
                          <span class="sc-loc">${esc(place.name)}</span>
                          <span class="sc-idx">${idx + 1}/${c.places.length}</span>
                        </div>
                      </div>
                      <div class="sc-body">
                        <div class="sc-title">${esc(c.title)}</div>
                        <div class="sc-react-bar">
                          <button type="button" data-sc-vote="${c.key}" data-val="heart" ${!isAdult ? "disabled" : ""} class="sc-react-btn ${myVote === "heart" ? "active-heart" : ""}" aria-label="Heart ${esc(place.name)}">❤️${tot.heart ? `<span class="sc-cnt">${tot.heart}</span>` : ""}</button>
                          <button type="button" data-sc-vote="${c.key}" data-val="up" ${!isAdult ? "disabled" : ""} class="sc-react-btn ${myVote === "up" ? "active-up" : ""}" aria-label="Thumbs up ${esc(place.name)}">👍${tot.up ? `<span class="sc-cnt">${tot.up}</span>` : ""}</button>
                          <button type="button" data-sc-vote="${c.key}" data-val="neutral" ${!isAdult ? "disabled" : ""} class="sc-react-btn ${myVote === "neutral" ? "active-neutral" : ""}" aria-label="Neutral ${esc(place.name)}">🤷${tot.neutral ? `<span class="sc-cnt">${tot.neutral}</span>` : ""}</button>
                          <button type="button" data-sc-vote="${c.key}" data-val="down" ${!isAdult ? "disabled" : ""} class="sc-react-btn ${myVote === "down" ? "active-down" : ""}" aria-label="Thumbs down ${esc(place.name)}">👎${tot.down ? `<span class="sc-cnt">${tot.down}</span>` : ""}</button>
                        </div>
                      </div>
                    </div>`;
                }).join("")}
              </div>
            </div>
            <div class="text-[9.5px] italic" style="color: var(--muted);">Aggregate totals shown to family · Per-adult responses logged in backend</div>
          </div>

          <div class="flex items-center justify-between gap-2 pt-2 border-t shrink-0" style="border-color: var(--border);">
            <button type="button" data-r1-go="travel" class="btn-soft px-3 py-1.5 text-xs">← Travel</button>
            <div class="flex items-center gap-2.5">
              <label class="flex items-center gap-1.5 text-[11px] font-semibold cursor-pointer" style="color: ${survey.readyForR2 ? "var(--good)" : "var(--muted)"};">
                <input id="r1ReadyToggle" type="checkbox" ${survey.readyForR2 ? "checked" : ""} />
                <span>Ready R2</span>
              </label>
              <button type="button" id="saveR1SurveyBtn" class="btn-primary px-3.5 py-1.5 text-xs">Save</button>
            </div>
          </div>
        </div>`;
    }

    if (session.r1Step === "kids") {
      const members = state.roster.filter(p => p.householdId === h.id);
      if (members.length && !members.some(k => k.id === session.selectedKidId)) {
        const currentInHh = members.find(m => m.id === session.activeUserId);
        session.selectedKidId = currentInHh ? currentInHh.id : members[0].id;
      }
      const activeMember = members.find(k => k.id === session.selectedKidId);
      const expData = activeMember ? (trip.r1KidIdeas[activeMember.id] || { vibes: [], notes: [] }) : null;

      stepHtml = `
        <div class="glass-panel panel-fill pt-mobile-card p-2.5 sm:p-4 gap-2">
          <!-- Single-row horizontal avatar strip (never wraps!) -->
          <div class="avatar-strip no-scrollbar">
            ${members.map(m => `
              <button type="button" data-select-kid="${m.id}" class="avatar-tile avatar-tile-sm ${m.id === activeMember.id ? "active" : ""}">
                ${renderAvatar(m.avatar, "avatar-img-sm", "text-base")}
                <span class="text-[10px] font-bold truncate max-w-full">${esc(m.nickname || m.name)}</span>
              </button>`).join("")}
          </div>

          <div class="glass-sub p-2 sm:p-3 flex flex-col gap-1.5 min-h-0">
            <div class="grid grid-cols-3 sm:grid-cols-6 gap-1 shrink-0">
              ${KID_VIBES.map(v => {
                const on = (expData.vibes || []).includes(v.key) || (expData.vibes || []).includes(v.label);
                return `<button type="button" data-kid-vibe="${v.key}" class="icon-tile exp-tile exp-tile-compact ${on ? "active" : ""}"><span class="icon-tile-check">✓</span><img src="${v.img}" alt="" class="vec-icon" /><span>${v.label}</span></button>`;
              }).join("")}
            </div>

            <div class="flex gap-1.5 shrink-0">
              <input id="r1KidNoteInput" type="text" class="field-input flex-1 py-1 px-2.5 text-xs" placeholder="Add idea for ${esc(activeMember.nickname || activeMember.name)}..." />
              <button type="button" id="r1AddKidNoteBtn" class="btn-primary px-3 py-1 text-xs shrink-0">Add</button>
            </div>

            ${expData.notes.length > 0 ? `
              <ul class="space-y-1 text-xs max-h-[84px] overflow-y-auto pr-0.5">
                ${expData.notes.map((n, idx) => `
                  <li class="flex items-center justify-between gap-2 px-2.5 py-1 rounded-lg bg-white/80 border" style="border-color: var(--border);">
                    <span>✨ ${esc(n)}</span>
                    <button type="button" data-del-kid-note="${idx}" class="opacity-60 hover:opacity-100 font-bold">✕</button>
                  </li>`).join("")}
              </ul>` : ""}
          </div>

          <div class="flex items-center justify-between pt-1.5 border-t shrink-0" style="border-color: var(--border);">
            <button type="button" data-r1-go="cal" class="btn-soft px-3 py-1 text-xs">← Calendar</button>
            <button type="button" data-r1-go="vibe" class="btn-primary px-3.5 py-1 text-xs">Next: Lodging →</button>
          </div>
        </div>`;
    }

    if (session.r1Step === "cal") {
      const calData = trip.r1Availability[h.id] || {};
      ensureCalMonthInTrip(trip);
      const allowedMonths = getAllowedMonths(trip);
      const m = session.calMonth;
      const mIdx = allowedMonths.indexOf(m);
      const blanks = Array.from({ length: START_DOW_2027[m] }, () => `<div></div>`).join("");
      const daysHtml = Array.from({ length: DAYS_IN_MONTH_2027[m] }, (_, i) => {
        const d = i + 1;
        const key = `2027-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const info = calData[key];
        const cls = info ? (info.status === "green" ? "good" : "bad") : "";
        return `
          <button type="button" data-cal-day="${key}" class="cal-cell ${cls}" title="${esc(info?.note || "")}">
            <span class="cal-day-num">${d}</span>
            ${info && info.note ? `<span class="cal-note-dot"></span><span class="cal-note-label">${esc(info.note)}</span>` : ""}
          </button>`;
      }).join("");

      const pillItems = groupCalNotePills(calData);

      stepHtml = `
        <div class="glass-panel pt-mobile-card p-3 sm:p-4 flex flex-col gap-2 overflow-y-auto">
          <div class="cal-desktop-split grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_270px] gap-3 items-start">
            <div class="flex flex-col gap-2 min-w-0">
              <!-- Ultra-slim single-row month & Quick Paint toolbar -->
              <div class="flex items-center justify-between gap-1.5 shrink-0">
                <div class="flex items-center gap-1">
                  <button type="button" id="calPrevBtn" class="btn-soft px-2.5 py-1 text-xs" ${mIdx <= 0 ? "disabled style='opacity:0.4'" : ""}>←</button>
                  <span class="font-head text-sm sm:text-base font-bold min-w-[92px] text-center">${MONTHS[m].slice(0, 3)} 2027</span>
                  <button type="button" id="calNextBtn" class="btn-soft px-2.5 py-1 text-xs" ${mIdx >= allowedMonths.length - 1 ? "disabled style='opacity:0.4'" : ""}>→</button>
                </div>
                <button type="button" id="calQuickPaintToggle" class="chip py-1 px-2.5 text-[10px] font-bold shrink-0 ${session.calQuickPaint ? "active" : ""}">
                  ${session.calQuickPaint ? "✓ Paint On" : "Quick Paint"}
                </button>
              </div>

              ${session.calQuickPaint ? `
                <div class="seg-vote shrink-0">
                  <button type="button" data-brush="green" class="${session.calBrush === "green" ? "active-pos" : ""}" style="padding:0.26rem 0.3rem;font-size:0.68rem;">Good</button>
                  <button type="button" data-brush="red" class="${session.calBrush === "red" ? "active-neg" : ""}" style="padding:0.26rem 0.3rem;font-size:0.68rem;">Conflict</button>
                  <button type="button" data-brush="clear" class="${session.calBrush === "clear" ? "active-zero" : ""}" style="padding:0.26rem 0.3rem;font-size:0.68rem;">Clear</button>
                </div>` : `
                <div class="text-[10px] font-medium shrink-0" style="color: var(--muted);">Tap any day to mark Good/Conflict, add a note, or set a range.</div>`}

              <!-- Centered weekday header + calendar grid -->
              <div class="cal-grid-dow">
                ${DOW_LABELS.map(d => `<div class="text-center text-[10px] font-bold" style="color: var(--muted);">${d}</div>`).join("")}
              </div>
              <div class="cal-grid-wrap">
                ${blanks}${daysHtml}
              </div>

              <!-- Mobile-only single-row scrollable editable notes strip (zero vertical scroll) -->
              <div class="cal-notes-strip no-scrollbar lg:hidden pt-0.5">
                ${pillItems.length === 0
                  ? `<span class="text-[10px] italic" style="color: var(--muted);">No dates marked yet — tap a day above.</span>`
                  : pillItems.map(p => `<button type="button" data-cal-edit-pill="${p.startKey}" class="cal-note-pill ${p.status}">${p.status === "green" ? "●" : "●"} ${esc(p.label)}${p.note ? ` · ${esc(p.note)}` : ""}</button>`).join("")}
              </div>
            </div>

            <!-- Desktop-only live editable notes sidebar -->
            <aside class="hidden lg:flex flex-col gap-2 glass-sub p-3 text-xs">
              <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Marked Dates · ${esc(h.name)}</div>
              ${pillItems.length === 0
                ? `<div class="italic text-[11px]" style="color: var(--muted);">No dates marked yet. Click any day to add a status, note, or range.</div>`
                : `<div class="flex flex-col gap-1.5 max-h-[340px] overflow-y-auto pr-0.5">${pillItems.map(p => `<button type="button" data-cal-edit-pill="${p.startKey}" class="cal-note-pill ${p.status} w-full justify-between" style="border-radius:10px;padding:0.38rem 0.6rem;"><span class="truncate">● ${esc(p.note || (p.status === "green" ? "Good" : "Conflict"))}</span><span class="shrink-0 opacity-80">${esc(p.label)}</span></button>`).join("")}</div>`}
            </aside>
          </div>

          <div class="flex items-center justify-between pt-1.5 border-t shrink-0" style="border-color: var(--border);">
            <span class="text-[11px] font-medium" style="color: var(--muted);">${esc(h.name)} · Auto-saved</span>
            <button type="button" data-r1-go="kids" class="btn-primary px-3.5 py-1.5 text-xs">Next: Experiences →</button>
          </div>
        </div>`;
    }

    document.getElementById("panel-r1").innerHTML = `
      <div class="stepper stepper-5">
        <button type="button" data-r1-go="cal" class="step-item ${session.r1Step === "cal" ? "active" : hasCal ? "done" : ""}">
          <span class="step-dot">${hasCal ? "✓" : "1"}</span><span class="sm:hidden">Cal</span><span class="hidden sm:inline">Calendar</span>
        </button>
        <div class="step-line"></div>
        <button type="button" data-r1-go="kids" class="step-item ${session.r1Step === "kids" ? "active" : hasKidIdeas ? "done" : ""}">
          <span class="step-dot">${hasKidIdeas ? "✓" : "2"}</span><span class="sm:hidden">Exp.</span><span class="hidden sm:inline">Experiences</span>
        </button>
        <div class="step-line"></div>
        <button type="button" data-r1-go="vibe" class="step-item ${session.r1Step === "vibe" ? "active" : hasLodging ? "done" : ""}">
          <span class="step-dot">${hasLodging ? "✓" : "3"}</span><span>Lodging</span>
        </button>
        <div class="step-line"></div>
        <button type="button" data-r1-go="travel" class="step-item ${session.r1Step === "travel" ? "active" : hasTravel ? "done" : ""}">
          <span class="step-dot">${hasTravel ? "✓" : "4"}</span><span>Travel</span>
        </button>
        <div class="step-line"></div>
        <button type="button" data-r1-go="pace" class="step-item ${session.r1Step === "pace" ? "active" : hasPace ? "done" : ""}">
          <span class="step-dot">${hasPace ? "✓" : "5"}</span><span>Pace</span>
        </button>
        <span class="hidden md:inline text-[11px] font-semibold ml-auto shrink-0" style="color: var(--muted);">${esc(h.name)} · ${readyCount}/${state.households.length} ready</span>
      </div>
      ${stepHtml}
    `;

    // Bind events
    document.querySelectorAll("[data-r1-go]").forEach(b => b.addEventListener("click", () => {
      if (["vibe", "travel", "pace"].includes(session.r1Step)) syncVibeDraft();
      session.r1Step = b.dataset.r1Go;
      renderR1();
    }));
    const openSum = document.getElementById("openCalSummaryBtn");
    if (openSum) openSum.addEventListener("click", () => {
      const calData = trip.r1Availability[h.id] || {};
      const grouped = {};
      Object.entries(calData).forEach(([dt, info]) => {
        const gk = `${info.status}||${info.note || "(no note)"}`;
        if (!grouped[gk]) grouped[gk] = { status: info.status, note: info.note || "(no note)", count: 0 };
        grouped[gk].count++;
      });
      const items = Object.values(grouped);
      document.getElementById("calSummaryModalBody").innerHTML = items.length === 0
        ? `<div class="italic" style="color:var(--muted);">No dates marked yet for ${esc(h.name)}.</div>`
        : items.map(g => `<div class="px-3 py-2 rounded-lg font-semibold flex justify-between" style="background:${g.status === "green" ? "var(--good-soft)" : "var(--bad-soft)"}; color:${g.status === "green" ? "var(--good)" : "var(--bad)"};"><span>${g.status === "green" ? "🟢" : "🔴"} ${esc(g.note)}</span><span>${g.count}d</span></div>`).join("");
      document.getElementById("calSummaryModal").classList.remove("hidden");
    });
    const ensureSurvey = () => {
      if (!trip.r1Surveys[h.id]) trip.r1Surveys[h.id] = { vibe: "", tripLength: 7, housingStyles: [], lodgingFeatures: [], lodgingNotes: "", inspirationLink: "", submitted: false, readyForR2: false };
      return trip.r1Surveys[h.id];
    };
    const ensureTravel = () => {
      if (!trip.r1TravelByAdult) trip.r1TravelByAdult = {};
      if (!trip.r1TravelByAdult[user.id]) trip.r1TravelByAdult[user.id] = { gettingThere: [], passportOk: false, gettingAround: [], maxStops: "1", betweenVeto: [] };
      const t = trip.r1TravelByAdult[user.id];
      if (!Array.isArray(t.gettingThere)) t.gettingThere = [];
      if (!Array.isArray(t.gettingAround)) t.gettingAround = [];
      if (!Array.isArray(t.betweenVeto)) t.betweenVeto = [];
      if (!t.maxStops) t.maxStops = "1";
      return t;
    };

    const syncVibeDraft = () => {
      const s = ensureSurvey();
      const v = document.getElementById("r1Vibe"); if (v) s.vibe = v.value;
      const l = document.getElementById("r1TripLength"); if (l) s.tripLength = Number(l.value);
      const n = document.getElementById("r1LodgingNotes"); if (n) s.lodgingNotes = n.value;
      const i = document.getElementById("r1InspLink"); if (i) s.inspirationLink = i.value;
      if (isAdult) {
        const pp = document.getElementById("r1PassportOk");
        if (pp) ensureTravel().passportOk = pp.checked;
      }
      return s;
    };

    const slider = document.getElementById("r1TripLength");
    if (slider) slider.addEventListener("input", () => {
      const val = Number(slider.value);
      document.getElementById("r1TripLengthReadout").textContent = `${val} days · ${getLengthDescriptor(val)}`;
      ensureSurvey().tripLength = val;
    });
    document.querySelectorAll("[data-housing-style]").forEach(btn => btn.addEventListener("click", () => {
      const s = syncVibeDraft();
      const k = btn.dataset.housingStyle;
      s.housingStyles = (s.housingStyles || []).includes(k) ? s.housingStyles.filter(x => x !== k) : [...(s.housingStyles || []), k];
      saveState(); renderR1();
    }));
    document.querySelectorAll("[data-lodging-feature]").forEach(btn => btn.addEventListener("click", () => {
      const s = syncVibeDraft();
      const k = btn.dataset.lodgingFeature;
      s.lodgingFeatures = (s.lodgingFeatures || []).includes(k) ? s.lodgingFeatures.filter(x => x !== k) : [...(s.lodgingFeatures || []), k];
      saveState(); renderR1();
    }));
    document.querySelectorAll("[data-gt]").forEach(btn => btn.addEventListener("click", () => {
      if (!isAdult) return;
      syncVibeDraft();
      const t = ensureTravel();
      const k = btn.dataset.gt;
      t.gettingThere = t.gettingThere.includes(k) ? t.gettingThere.filter(x => x !== k) : [...t.gettingThere, k];
      t.updatedAt = new Date().toISOString();
      saveState(); renderR1();
    }));
    const ppEl = document.getElementById("r1PassportOk");
    if (ppEl) ppEl.addEventListener("change", () => {
      if (!isAdult) return;
      syncVibeDraft();
      const t = ensureTravel();
      t.passportOk = ppEl.checked;
      t.updatedAt = new Date().toISOString();
      saveState(); renderR1();
    });
    document.querySelectorAll("[data-ga]").forEach(btn => btn.addEventListener("click", () => {
      if (!isAdult) return;
      syncVibeDraft();
      const t = ensureTravel();
      const k = btn.dataset.ga;
      t.gettingAround = t.gettingAround.includes(k) ? t.gettingAround.filter(x => x !== k) : [...t.gettingAround, k];
      t.updatedAt = new Date().toISOString();
      saveState(); renderR1();
    }));
    function openBetweenVetoModal() {
      const modal = document.getElementById("betweenVetoModal");
      const body = document.getElementById("betweenVetoModalBody");
      const countEl = document.getElementById("betweenVetoModalCount");
      if (!modal || !body) return;
      const draw = () => {
        const t = ensureTravel();
        const cur = Array.isArray(t.betweenVeto) ? t.betweenVeto : [];
        body.innerHTML = BETWEEN_VETO_OPTS.map(opt => {
          const on = cur.includes(opt.key);
          return `<button type="button" data-modal-bv="${opt.key}" ${!isAdult ? "disabled" : ""} class="veto-chip ${on ? "active" : ""}">${on ? "✕ " : ""}${esc(opt.label)}</button>`;
        }).join("");
        if (countEl) countEl.textContent = cur.length ? `${cur.length} vetoed` : "No vetoes yet";
        body.querySelectorAll("[data-modal-bv]").forEach(b => b.addEventListener("click", () => {
          if (!isAdult) return;
          const tr = ensureTravel();
          const k = b.dataset.modalBv;
          tr.betweenVeto = tr.betweenVeto.includes(k) ? tr.betweenVeto.filter(x => x !== k) : [...tr.betweenVeto, k];
          tr.updatedAt = new Date().toISOString();
          saveState();
          draw();
          renderR1();
        }));
      };
      draw();
      modal.classList.remove("hidden");
    }
    document.querySelectorAll("[data-max-stops]").forEach(btn => btn.addEventListener("click", () => {
      if (!isAdult) return;
      syncVibeDraft();
      const t = ensureTravel();
      const nextVal = btn.dataset.maxStops;
      t.maxStops = nextVal;
      t.updatedAt = new Date().toISOString();
      saveState(); renderR1();
      if (nextVal !== "1") openBetweenVetoModal();
    }));
    const openBvBtn = document.getElementById("openBetweenVetoBtn");
    if (openBvBtn) openBvBtn.addEventListener("click", openBetweenVetoModal);
    document.querySelectorAll("[data-sc-vote]").forEach(btn => btn.addEventListener("click", () => {
      if (!isAdult) return;
      syncVibeDraft();
      const t = ensureTravel();
      if (!t.locationVotes) t.locationVotes = {};
      const key = btn.dataset.scVote;
      const c = SUMMER_CONCEPTS.find(x => x.key === key);
      if (!c) return;
      const idx = ((window.__scIdx && window.__scIdx[key]) || 0) % c.places.length;
      const place = c.places[idx];
      const locKey = getSummerLocKey(key, place.name);
      const val = btn.dataset.val;
      t.locationVotes[locKey] = t.locationVotes[locKey] === val ? "" : val;
      t.updatedAt = new Date().toISOString();
      saveState();
      const card = document.querySelector(`[data-sc-card="${key}"]`);
      if (card) syncSummerCardVoteUI(card, key, place.name);
      ensureSummerConceptTimer();
    }));
    document.querySelectorAll("[data-sc-prev]").forEach(btn => btn.addEventListener("click", () => {
      stepSummerConceptCard(btn.dataset.scPrev, -1);
      ensureSummerConceptTimer();
    }));
    document.querySelectorAll("[data-sc-next]").forEach(btn => btn.addEventListener("click", () => {
      stepSummerConceptCard(btn.dataset.scNext, 1);
      ensureSummerConceptTimer();
    }));
    if (session.r1Step === "pace") ensureSummerConceptTimer();
    const saveBtn = document.getElementById("saveR1SurveyBtn");
    if (saveBtn) saveBtn.addEventListener("click", () => {
      const s = syncVibeDraft();
      s.vibe = s.vibe.trim();
      s.lodgingNotes = s.lodgingNotes.trim();
      s.inspirationLink = s.inspirationLink.trim();
      s.submitted = true;
      if (isAdult) {
        ensureTravel().updatedAt = new Date().toISOString();
      }
      saveState(); toast("Saved!"); renderR1();
    });
    ["r1ReadyToggle", "r1ReadyToggleCal"].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("change", () => { const s = syncVibeDraft(); s.readyForR2 = el.checked; s.submitted = true; saveState(); toast(el.checked ? "Marked ready for Round 2!" : "Updated."); renderR1(); });
    });

    document.querySelectorAll("[data-select-kid]").forEach(b => b.addEventListener("click", () => { session.selectedKidId = b.dataset.selectKid; renderR1(); }));
    document.querySelectorAll("[data-kid-vibe]").forEach(b => b.addEventListener("click", () => {
      const kidId = session.selectedKidId;
      if (!trip.r1KidIdeas[kidId]) trip.r1KidIdeas[kidId] = { vibes: [], notes: [] };
      const k = b.dataset.kidVibe;
      const arr = trip.r1KidIdeas[kidId].vibes;
      trip.r1KidIdeas[kidId].vibes = arr.includes(k) ? arr.filter(x => x !== k) : [...arr, k];
      saveState(); renderR1();
    }));
    const addKid = document.getElementById("r1AddKidNoteBtn");
    if (addKid) addKid.addEventListener("click", () => {
      const val = document.getElementById("r1KidNoteInput").value.trim();
      if (!val) return;
      const kidId = session.selectedKidId;
      if (!trip.r1KidIdeas[kidId]) trip.r1KidIdeas[kidId] = { vibes: [], notes: [] };
      trip.r1KidIdeas[kidId].notes.push(val);
      saveState(); renderR1();
    });
    document.querySelectorAll("[data-del-kid-note]").forEach(b => b.addEventListener("click", () => {
      trip.r1KidIdeas[session.selectedKidId].notes.splice(Number(b.dataset.delKidNote), 1);
      saveState(); renderR1();
    }));

    const prev = document.getElementById("calPrevBtn");
    const next = document.getElementById("calNextBtn");
    if (prev) prev.addEventListener("click", () => {
      const am = getAllowedMonths(trip); const i = am.indexOf(session.calMonth);
      if (i > 0) { session.calMonth = am[i - 1]; renderR1(); }
    });
    if (next) next.addEventListener("click", () => {
      const am = getAllowedMonths(trip); const i = am.indexOf(session.calMonth);
      if (i >= 0 && i < am.length - 1) { session.calMonth = am[i + 1]; renderR1(); }
    });
    const qpt = document.getElementById("calQuickPaintToggle");
    if (qpt) qpt.addEventListener("click", () => { session.calQuickPaint = !session.calQuickPaint; renderR1(); });
    document.querySelectorAll("[data-brush]").forEach(b => b.addEventListener("click", () => { session.calBrush = b.dataset.brush; renderR1(); }));
    document.querySelectorAll("[data-cal-edit-pill]").forEach(b => b.addEventListener("click", () => {
      openCalDayEditor(trip, h.id, b.dataset.calEditPill, renderR1);
    }));
    document.querySelectorAll("[data-cal-day]").forEach(b => b.addEventListener("click", () => {
      const key = b.dataset.calDay;
      if (session.calQuickPaint) {
        if (!trip.r1Availability[h.id]) trip.r1Availability[h.id] = {};
        if (session.calBrush === "clear") delete trip.r1Availability[h.id][key];
        else trip.r1Availability[h.id][key] = { status: session.calBrush, note: (trip.r1Availability[h.id][key]?.note) || "" };
        saveState(); renderR1();
        return;
      }
      openCalDayEditor(trip, h.id, key, renderR1);
    }));
  }

  // ===================== SUMMER 2027 ROUND 2 (staged behind passcode) =====================
  const R2_STAGE_KEY = "bulawsen_r2_stage";
  const R2_REACTS = [["love", "❤️"], ["up", "👍"], ["meh", "🤷"], ["down", "👎"]];
  let r2ModalState = { placeId: null, tab: "stay" };
  let r2Page = 0;
  const r2IsDesktop = () => window.matchMedia("(min-width:768px)").matches;

  function isSummerR2Trip(trip) {
    return trip.template !== "anchored4" && /summer/i.test((trip.id || "") + (trip.title || "") + (trip.lockedSeason || ""));
  }
  function r2Staged() {
    try { return localStorage.getItem(R2_STAGE_KEY) === window.SUMMER_R2.gateHash; } catch (e) { return false; }
  }
  async function r2TryCode(code) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("bulawsen:" + code));
    const hex = Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join("");
    if (hex === window.SUMMER_R2.gateHash) { localStorage.setItem(R2_STAGE_KEY, hex); return true; }
    return false;
  }
  function renderSummerR2Locked(trip) {
    const el = document.getElementById("panel-r2");
    el.innerHTML = `
      <div class="glass-panel p-6 text-center flex flex-col items-center gap-3 my-auto">
        <div style="font-size:38px;">🔒</div>
        <div class="font-head text-xl font-bold">2. Define is Locked</div>
        <p class="text-xs max-w-xs" style="color:var(--muted);"><strong>Building in progress.</strong> Waiting until everyone finishes Round 1 to unlock.</p>
        <button type="button" id="r2PeekBtn" class="text-[10px]" style="color:var(--muted);opacity:.55;text-decoration:underline;">Preview</button>
        <div id="r2PeekBox" class="hidden flex items-center gap-2">
          <input id="r2PeekInput" type="password" inputmode="numeric" maxlength="4" autocomplete="off" class="field-input text-center" style="width:90px;" />
          <button type="button" id="r2PeekGo" class="btn-primary px-3 py-1.5 text-xs">Go</button>
        </div>
        <button type="button" id="lockedGoR1Btn" class="btn-primary px-4 py-2 text-xs">← Back to Round 1</button>
      </div>`;
    document.getElementById("lockedGoR1Btn").addEventListener("click", () => switchTab("r1"));
    document.getElementById("r2PeekBtn").addEventListener("click", () => document.getElementById("r2PeekBox").classList.toggle("hidden"));
    const go = async () => {
      const v = document.getElementById("r2PeekInput").value;
      if (await r2TryCode(v)) renderSummerR2(); else document.getElementById("r2PeekInput").value = "";
    };
    document.getElementById("r2PeekGo").addEventListener("click", go);
    document.getElementById("r2PeekInput").addEventListener("keydown", e => { if (e.key === "Enter") go(); });
  }
  function r2Mine(trip, user) {
    if (!trip.r2Votes[user.id]) trip.r2Votes[user.id] = {};
    const v = trip.r2Votes[user.id];
    if (!Array.isArray(v.dateRank)) v.dateRank = [];
    if (!v.placeVotes) v.placeVotes = {};
    if (!v.actVotes) v.actVotes = {};
    if (!Array.isArray(v.stayLikes)) v.stayLikes = [];
    return v;
  }
  function r2OriginBadge(p) {
    if (p.origin === "r1") return `<span class="r2-badge" title="Did well in Round 1 (${esc(p.r1 || "")})">🔥<b>R1</b></span>`;
    if (p.origin === "ai") return `<span class="r2-badge" title="New suggestion based on Round 1 trends">⭐</span>`;
    const person = (state.roster || []).find(x => x.id === p.by);
    return person ? `<span class="r2-badge" title="Suggested by ${esc(person.name)}">${renderAvatar(person.avatar, "avatar-img-sm", "text-sm")}</span>` : "";
  }
  function r2WarnIcon(p) {
    if (!p.concerns || !p.concerns.length) return "";
    const txt = p.concerns.join(" · ");
    return `<span class="r2-warn" tabindex="0" role="button" data-warn="${esc(txt)}" title="${esc(txt)}">⚠️</span>`;
  }
  function allR2Places(trip) {
    const D = window.SUMMER_R2;
    const base = (D && D.places) ? D.places : [];
    const writes = (trip && Array.isArray(trip.r2WriteIns)) ? trip.r2WriteIns : [];
    return [...base, ...writes];
  }
  function showR2WarnTip(el) {
    let tip = document.getElementById("r2WarnTip");
    if (!tip) { tip = document.createElement("div"); tip.id = "r2WarnTip"; tip.className = "r2-tip"; document.body.appendChild(tip); }
    const r = el.getBoundingClientRect();
    tip.textContent = el.dataset.warn;
    tip.style.left = Math.max(8, Math.min(window.innerWidth - 210, r.left - 80)) + "px";
    tip.style.top = (r.bottom + 6) + "px";
    tip.style.display = "block";
    clearTimeout(window._r2TipTimer);
    window._r2TipTimer = setTimeout(() => { tip.style.display = "none"; }, 3500);
  }
  function openR2SuggestModal() {
    let m = document.getElementById("r2SuggestModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "r2SuggestModal";
      m.className = "fixed inset-0 z-[75] flex items-center justify-center p-4";
      m.style.cssText = "background:rgba(15,25,30,.48);backdrop-filter:blur(8px);";
      document.body.appendChild(m);
      m.addEventListener("click", e => { if (e.target === m) m.style.display = "none"; });
    }
    m.innerHTML = `<div class="glass-modal w-full max-w-sm p-4 space-y-2.5 text-xs">
      <div class="flex items-center justify-between"><div class="font-head text-base font-bold">Suggest a spot</div><button type="button" id="r2SugClose" class="btn-soft px-2 py-0.5 text-xs">✕</button></div>
      <div style="color:var(--muted);">Adds it right into the shared pool with your avatar so everyone can react to it.</div>
      <input id="r2SugName" class="field-input text-xs py-1.5" placeholder="Destination name (e.g. San Diego, CA)" maxlength="50" />
      <input id="r2SugLink" class="field-input text-xs py-1.5" placeholder="Optional link (Airbnb, resort, park...)" />
      <textarea id="r2SugWhy" rows="2" class="field-input text-xs py-1.5" placeholder="Optional: why would it be great for our crew?"></textarea>
      <div class="flex justify-end gap-2 pt-1"><button type="button" id="r2SugCancel" class="btn-soft px-3 py-1.5 text-xs">Cancel</button><button type="button" id="r2SugSave" class="btn-primary px-4 py-1.5 text-xs">Add spot</button></div>
    </div>`;
    m.style.display = "flex";
    const close = () => { m.style.display = "none"; };
    m.querySelector("#r2SugClose").addEventListener("click", close);
    m.querySelector("#r2SugCancel").addEventListener("click", close);
    m.querySelector("#r2SugSave").addEventListener("click", () => {
      const name = (m.querySelector("#r2SugName").value || "").trim();
      if (!name) { m.querySelector("#r2SugName").focus(); return; }
      const url = (m.querySelector("#r2SugLink").value || "").trim();
      const why = (m.querySelector("#r2SugWhy").value || "").trim();
      const trip = getTrip(), user = getUser();
      if (!Array.isArray(trip.r2WriteIns)) trip.r2WriteIns = [];
      const slug = "wi_" + Date.now().toString(36);
      trip.r2WriteIns.push({
        id: slug,
        name,
        origin: "writein",
        by: user.id,
        why: why || `Suggested by ${user.nickname || user.name}`,
        link: url,
        concerns: [],
        imgs: ["assets/summer/concepts/home_02_obx.jpg"],
        stays: url ? [{ type: "🔗 Link", name: name + " idea", url, note: "Shared link" }] : [],
        exps: [],
        nearby: []
      });
      if (!trip.r2Votes[user.id]) trip.r2Votes[user.id] = { dateRank: [], placeVotes: {}, actVotes: {} };
      trip.r2Votes[user.id].placeVotes = trip.r2Votes[user.id].placeVotes || {};
      trip.r2Votes[user.id].placeVotes[slug] = "up";
      saveState();
      close();
      renderSummerR2();
    });
  }
  function renderSummerR2() {
    const trip = getTrip(), user = getUser();
    const D = window.SUMMER_R2;
    const allPlaces = allR2Places(trip);
    const el = document.getElementById("panel-r2");
    const mine = r2Mine(trip, user);
    const order = [...mine.dateRank.filter(id => D.dates.some(d => d.id === id)), ...D.dates.map(d => d.id).filter(id => !mine.dateRank.includes(id))];
    const stagedBanner = trip.rounds.r2.open === false
      ? `<div class="glass-panel px-3 py-2 text-[11px] font-semibold" style="background:rgba(255,243,205,.85);">🛠 Building in progress. Waiting until everyone finishes Round 1 to unlock. (Admin preview)</div>` : "";
    el.innerHTML = `
      ${stagedBanner}
      <div class="glass-panel p-3">
        <div class="font-head text-base font-bold">1. Rank the dates</div>
        <div class="text-[10px] mb-1" style="color:var(--muted);">Top = most preferred</div>
        ${order.map((id, i) => { const d = D.dates.find(x => x.id === id); return `
          <div class="r2-rank"><b>${i + 1}</b><div style="flex:1"><div class="text-sm font-semibold">${esc(d.label)}</div><div class="text-[10px]" style="color:var(--muted);">${esc(d.note)}</div></div>
          <button type="button" data-r2-mv="${id}" data-dir="-1">▲</button><button type="button" data-r2-mv="${id}" data-dir="1">▼</button></div>`; }).join("")}
      </div>
      <div class="glass-panel p-3">
        <div class="flex items-center justify-between gap-2">
          <div class="font-head text-base font-bold">2. Where to?</div>
          <button type="button" id="r2AddSuggestBtn" class="btn-soft px-2.5 py-1 text-[11px] font-semibold">+ Suggest spot</button>
        </div>
        <div class="text-[10px] mb-2" style="color:var(--muted);">🔥 did well in R1 · ⭐ new idea from R1 trends · ⚠️ tap for a heads-up</div>
        ${(() => {
          const desk = r2IsDesktop();
          const pages = Math.max(1, Math.ceil(allPlaces.length / 4));
          if (r2Page >= pages) r2Page = 0;
          const list = desk ? allPlaces : allPlaces.slice(r2Page * 4, r2Page * 4 + 4);
          const cards = list.map(p => { const my = mine.placeVotes[p.id]; const img0 = (p.imgs && p.imgs[0]) || "assets/summer/concepts/home_02_obx.jpg"; return `
            <div class="r2-place" data-r2-place="${p.id}">
              <div class="r2-place-img" data-r2-imgs="${p.id}" style="background-image:url('${img0}');">
                ${r2OriginBadge(p)}${r2WarnIcon(p)}
                <span class="r2-place-name">${esc(p.name)}</span>
              </div>
              <div class="r2-react">${R2_REACTS.map(([k, e]) => `<button type="button" data-r2-pv="${p.id}" data-k="${k}" class="${my === k ? "on" : ""}">${e}</button>`).join("")}</div>
            </div>`; }).join("");
          const nav = desk ? "" : `<div class="flex items-center justify-between mt-2"><button type="button" class="btn-soft px-3 py-1" data-r2-pg="-1">‹</button><span class="text-[11px]" style="color:var(--muted);">Page ${r2Page + 1} of ${pages}</span><button type="button" class="btn-soft px-3 py-1" data-r2-pg="1">›</button></div>`;
          return `<div class="${desk ? "r2-grid-desk" : "grid grid-cols-2 gap-2"}">${cards}</div>${nav}`;
        })()}
      </div>`;
    const sugBtn = document.getElementById("r2AddSuggestBtn");
    if (sugBtn) sugBtn.addEventListener("click", openR2SuggestModal);
    el.querySelectorAll("[data-r2-pg]").forEach(b => b.addEventListener("click", () => {
      const pages = Math.max(1, Math.ceil(allPlaces.length / 4));
      r2Page = (r2Page + +b.dataset.r2Pg + pages) % pages; renderSummerR2();
    }));
    if (!window._r2ResizeBound) { window._r2ResizeBound = true; let was = r2IsDesktop(); window.addEventListener("resize", () => { const now = r2IsDesktop(); if (now !== was) { was = now; if (session.activeTab === "r2" && document.getElementById("panel-r2").querySelector("[data-r2-place]")) renderSummerR2(); } }); }
    el.querySelectorAll("[data-r2-mv]").forEach(b => b.addEventListener("click", () => {
      const id = b.dataset.r2Mv, dir = +b.dataset.dir, i = order.indexOf(id), j = i + dir;
      if (j < 0 || j >= order.length) return;
      [order[i], order[j]] = [order[j], order[i]];
      mine.dateRank = order; saveState(); renderSummerR2();
    }));
    el.querySelectorAll("[data-r2-pv]").forEach(b => b.addEventListener("click", e => {
      e.stopPropagation();
      const id = b.dataset.r2Pv;
      mine.placeVotes[id] = mine.placeVotes[id] === b.dataset.k ? "" : b.dataset.k;
      saveState(); renderSummerR2();
    }));
    el.querySelectorAll(".r2-warn").forEach(w => w.addEventListener("click", e => {
      e.stopPropagation();
      showR2WarnTip(w);
    }));
    el.querySelectorAll("[data-r2-place]").forEach(c => c.addEventListener("click", () => openR2PlaceModal(c.dataset.r2Place)));
    // rotate photos every 60s
    if (window._r2Rot) clearInterval(window._r2Rot);
    window._r2Rot = setInterval(() => {
      if (!document.getElementById("panel-r2") || session.activeTab !== "r2") return;
      allR2Places(getTrip()).forEach(p => {
        if (!p.imgs || p.imgs.length < 2) return;
        p._i = ((p._i || 0) + 1) % p.imgs.length;
        const n = el.querySelector(`[data-r2-imgs="${p.id}"]`);
        if (n) n.style.backgroundImage = `url('${p.imgs[p._i]}')`;
      });
    }, 60000);
  }
  function openR2PlaceModal(placeId, tab) {
    r2ModalState = { placeId, tab: tab || "stay", stayPage: 0, expPage: 0, photoIdx: 0 };
    let m = document.getElementById("r2PlaceModal");
    if (!m) {
      m = document.createElement("div");
      m.id = "r2PlaceModal";
      m.className = "fixed inset-0 z-[70] flex items-center justify-center p-4";
      m.style.cssText = "background:rgba(15,25,30,.48);backdrop-filter:blur(8px);";
      document.body.appendChild(m);
      m.addEventListener("click", e => { if (e.target === m) m.style.display = "none"; });
    }
    m.style.display = "flex";
    renderR2PlaceModal();
  }
  function renderR2PlaceModal() {
    const trip = getTrip(), user = getUser();
    const p = allR2Places(trip).find(x => x.id === r2ModalState.placeId);
    if (!p) return;
    const m = document.getElementById("r2PlaceModal");
    const mine = r2Mine(trip, user);
    let tab = r2ModalState.tab;
    const stays = p.stays || [];
    const exps = p.exps || [];
    const nb = p.nearby || [];
    if (tab === "near" && !nb.length) tab = r2ModalState.tab = "stay";
    const imgs = (p.imgs && p.imgs.length) ? p.imgs : ["assets/summer/concepts/home_02_obx.jpg"];
    const pIdx = (r2ModalState.photoIdx || 0) % imgs.length;
    const bg = `background-image:url('${imgs[pIdx]}');`;
    const tbg = (kind, i) => p.photos ? `background-image:url('assets/summer/r2/${p.id}/${kind}_${i}.jpg');` : bg;
    let body = "";
    if (tab === "stay") {
      if (!stays.length) {
        body = `<div class="text-center py-6" style="color:var(--muted);">No stays added yet for this suggestion.</div>`;
      } else {
        const spages = Math.ceil(stays.length / 4);
        const sp = Math.min(r2ModalState.stayPage || 0, spages - 1);
        const slice = stays.slice(sp * 4, sp * 4 + 4);
        body = `<div class="grid grid-cols-2 gap-2">${slice.map((s, si) => {
          const gi = sp * 4 + si;
          const skey = `${p.id}:${gi}`;
          const liked = (mine.stayLikes || []).includes(skey);
          return `<a class="r2-tile" href="${esc(s.url)}" target="_blank" rel="noopener"><div class="r2-tile-img" style="${tbg("stay", gi % (p.stayPhotos || 4))}"><button type="button" class="r2-stay-heart ${liked ? "on" : ""}" data-r2-sh="${skey}" aria-label="Like ${esc(s.name)}">${liked ? "♥" : "♡"}</button><span class="r2-tile-type">${esc(s.type)}</span></div>
          <div class="r2-tile-t">${esc(s.name)}</div><div class="r2-tile-n">${esc(s.note)} ↗</div></a>`;
        }).join("")}</div>
          ${spages > 1 ? `<div class="flex items-center justify-between pt-2"><button type="button" class="btn-soft px-3 py-0.5" data-r2-mp="stay:-1">‹</button><span class="text-[10px]" style="color:var(--muted);">Stays ${sp + 1} / ${spages}</span><button type="button" class="btn-soft px-3 py-0.5" data-r2-mp="stay:1">›</button></div>` : ""}`;
      }
    } else if (tab === "near") {
      const tile = (x, key, loc, ti) => { const my = mine.actVotes[key]; return `
        <div class="r2-tile"><div class="r2-tile-img" style="${tbg("near", ti)}"><span class="r2-tile-emoji">${x.emoji}</span><span class="r2-tile-type">${esc(loc)}</span></div>
        <div class="r2-tile-t">${esc(x.title)}</div>
        <div class="r2-react">${R2_REACTS.map(([k, e]) => `<button type="button" data-r2-av="${key}" data-k="${k}" class="${my === k ? "on" : ""}">${e}</button>`).join("")}</div></div>`; };
      body = nb.map((n, ni) => `
        <div class="mb-2"><div class="font-head text-sm font-bold mb-1">📍 ${esc(n.name)}</div>
        <div class="grid grid-cols-2 gap-2">${n.exps.map((x, xi) => tile(x, p.id + ":near" + ni + ":" + xi, n.name, (nb.length === 1 ? xi : ni * 2 + xi) % 4)).join("")}</div></div>`).join("");
    } else {
      if (!exps.length) {
        body = `<div class="text-center py-6" style="color:var(--muted);">No experiences added yet for this suggestion.</div>`;
      } else {
        const epages = Math.ceil(exps.length / 4);
        const ep = Math.min(r2ModalState.expPage || 0, epages - 1);
        const slice = exps.slice(ep * 4, ep * 4 + 4);
        body = `<div class="grid grid-cols-2 gap-2">${slice.map((x, i) => { const gi = ep * 4 + i; const key = p.id + ":" + gi; const my = mine.actVotes[key]; return `
          <div class="r2-tile"><div class="r2-tile-img" style="${tbg("exp", gi % (p.expPhotos || 4))}"><span class="r2-tile-emoji">${x.emoji}</span><span class="r2-tile-type">${esc(x.tag)}</span></div>
          <div class="r2-tile-t">${esc(x.title)}</div>
          <div class="r2-react">${R2_REACTS.map(([k, e]) => `<button type="button" data-r2-av="${key}" data-k="${k}" class="${my === k ? "on" : ""}">${e}</button>`).join("")}</div></div>`; }).join("")}</div>
          ${epages > 1 ? `<div class="flex items-center justify-between pt-2"><button type="button" class="btn-soft px-3 py-0.5" data-r2-mp="exp:-1">‹</button><span class="text-[10px]" style="color:var(--muted);">Ideas ${ep + 1} / ${epages}</span><button type="button" class="btn-soft px-3 py-0.5" data-r2-mp="exp:1">›</button></div>` : ""}`;
      }
    }
    m.innerHTML = `<div class="glass-modal w-full max-w-md overflow-hidden p-0" style="max-height:92vh;overflow:auto;">
      <div class="relative h-32 bg-cover bg-center" style="${bg}transition:background-image .35s ease;"><div class="pt-route-scrim"></div>
        <button type="button" id="r2ModalClose" class="btn-soft px-2.5 py-1 text-xs" style="position:absolute;top:10px;right:10px;z-index:3;background:rgba(255,255,255,.92);">✕</button>
        ${imgs.length > 1 ? `<button type="button" id="r2BanPrev" class="pt-photo-nav" style="left:8px;" aria-label="Previous photo">‹</button><button type="button" id="r2BanNext" class="pt-photo-nav" style="right:8px;" aria-label="Next photo">›</button>` : ""}
        <div style="position:absolute;left:14px;right:14px;bottom:10px;z-index:2;display:flex;align-items:flex-end;justify-content:space-between;gap:8px;">
          <div class="font-head text-lg font-bold text-white leading-tight">${esc(p.name)} ${r2WarnIcon(p)}</div>
          ${imgs.length > 1 ? `<div class="text-[10px] font-semibold text-white/90" style="text-shadow:0 1px 3px rgba(0,0,0,.6);">${pIdx + 1}/${imgs.length}</div>` : ""}
        </div></div>
      <div class="p-3 text-xs space-y-2">
        ${p.why ? `<div style="color:var(--muted);">${p.origin === "writein" ? "💬" : "⭐"} ${esc(p.why)}</div>` : ""}
        <div class="flex gap-1.5">
          <button type="button" data-r2-tab="stay" class="chip flex-1 py-1 ${tab === "stay" ? "active" : ""}">Stay (${stays.length})</button>
          <button type="button" data-r2-tab="exp" class="chip flex-1 py-1 ${tab === "exp" ? "active" : ""}">Experiences (${exps.length})</button>
          ${nb.length ? `<button type="button" data-r2-tab="near" class="chip flex-1 py-1 ${tab === "near" ? "active" : ""}">Nearby (${nb.length})</button>` : ""}
        </div>
        ${body}</div></div>`;
    m.querySelector("#r2ModalClose").addEventListener("click", () => { m.style.display = "none"; });
    const bp = m.querySelector("#r2BanPrev"), bn = m.querySelector("#r2BanNext");
    if (bp) bp.addEventListener("click", () => { r2ModalState.photoIdx = (pIdx - 1 + imgs.length) % imgs.length; renderR2PlaceModal(); });
    if (bn) bn.addEventListener("click", () => { r2ModalState.photoIdx = (pIdx + 1) % imgs.length; renderR2PlaceModal(); });
    m.querySelectorAll("[data-r2-tab]").forEach(b => b.addEventListener("click", () => { r2ModalState.tab = b.dataset.r2Tab; renderR2PlaceModal(); }));
    m.querySelectorAll("[data-r2-mp]").forEach(b => b.addEventListener("click", () => {
      const [kind, dir] = b.dataset.r2Mp.split(":");
      if (kind === "stay") {
        const total = Math.ceil(stays.length / 4);
        r2ModalState.stayPage = ((r2ModalState.stayPage || 0) + +dir + total) % total;
      } else {
        const total = Math.ceil(exps.length / 4);
        r2ModalState.expPage = ((r2ModalState.expPage || 0) + +dir + total) % total;
      }
      renderR2PlaceModal();
    }));
    m.querySelectorAll("[data-r2-sh]").forEach(b => b.addEventListener("click", e => {
      e.preventDefault();
      e.stopPropagation();
      const k = b.dataset.r2Sh;
      if (!Array.isArray(mine.stayLikes)) mine.stayLikes = [];
      mine.stayLikes = mine.stayLikes.includes(k) ? mine.stayLikes.filter(x => x !== k) : [...mine.stayLikes, k];
      saveState(); renderR2PlaceModal();
    }));
    m.querySelectorAll("[data-r2-av]").forEach(b => b.addEventListener("click", () => {
      const k = b.dataset.r2Av;
      mine.actVotes[k] = mine.actVotes[k] === b.dataset.k ? "" : b.dataset.k;
      saveState(); renderR2PlaceModal();
    }));
    m.querySelectorAll(".r2-warn").forEach(w => w.addEventListener("click", e => { e.stopPropagation(); showR2WarnTip(w); }));
  }

  // ===================== ROUND 2 (SEGMENTED BAR + VETO REASON + LENGTH FINALIZER) =====================
  function renderR2() {
    const trip = getTrip();
    const user = getUser();
    const budget = getR2VoteBudget(user);
    const myVote = trip.r2Votes[user.id] || { allocations: {}, vetoReasons: {}, windows: [], preferredLength: "", note: "" };
    const used = Object.values(myVote.allocations || {}).reduce((s, v) => s + Math.abs(v), 0);
    const remaining = Math.max(0, budget - used);
    const avgLen = getAvgTripLength(trip);
    const aggScores = {};
    if (trip.rounds.r2.revealed) {
      Object.values(trip.r2Votes).forEach(v => Object.entries(v.allocations || {}).forEach(([id, val]) => {
        aggScores[id] = (aggScores[id] || 0) + val;
      }));
    }

    document.getElementById("panel-r2").innerHTML = `
      <div class="glass-panel p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <span class="font-head text-lg font-bold mr-2">${esc(trip.lockedSeason)} · Define Options</span>
          <span style="color: var(--muted);">${trip.rounds.r2.revealed ? "🔓 Anonymous totals revealed" : "🔒 Blind voting"}</span>
        </div>
        <div class="glass-sub px-3 py-1 font-bold" style="color: var(--primary);">
          ${budget > 0 ? `${remaining} / ${budget} vote${budget > 1 ? "s" : ""} left` : "Adults vote in R2"}
        </div>
      </div>

      ${trip.r2Options.length === 0 ? `<div class="glass-panel p-6 text-center text-sm" style="color: var(--muted);">No destinations added for Round 2 yet. Admins can add destinations and date windows in <strong>Admin → Builder</strong>.</div>` : `
        <div class="snap-deck">
          ${trip.r2Options.map(opt => {
            const val = (myVote.allocations && myVote.allocations[opt.id]) || 0;
            const choices = budget === 2 ? [-2, -1, 0, 1, 2] : [-1, 0, 1];
            return `
              <div class="glass-panel p-4 space-y-2.5">
                <div class="flex items-start justify-between gap-2">
                  <div class="flex items-center gap-2.5 min-w-0">
                    <span class="text-2xl">${opt.emoji || "📍"}</span>
                    <div class="min-w-0">
                      <div class="font-head text-base font-bold truncate">${esc(opt.name)}</div>
                      <div class="text-[11px]" style="color: var(--muted);">${esc(opt.tag || "")}</div>
                    </div>
                  </div>
                  ${trip.rounds.r2.revealed ? `<span class="text-xs font-bold px-2 py-0.5 rounded-md glass-sub">${(aggScores[opt.id] || 0) >= 0 ? "+" : ""}${aggScores[opt.id] || 0}</span>` : ""}
                </div>
                <p class="text-xs" style="color: var(--muted);">${esc(opt.desc || "")}</p>
                ${budget > 0 ? `
                  <div class="seg-vote">
                    ${choices.map(c => {
                      const cls = val === c ? (c < 0 ? "active-neg" : c > 0 ? "active-pos" : "active-zero") : "";
                      const lbl = c > 0 ? `+${c}` : c < 0 ? `−${Math.abs(c)}` : "0";
                      return `<button type="button" data-r2-vote="${opt.id}" data-val="${c}" class="${cls}">${lbl}</button>`;
                    }).join("")}
                  </div>
                  ${val < 0 ? `<input data-veto-reason="${opt.id}" type="text" class="field-input py-1.5 text-[11px]" value="${esc((myVote.vetoReasons || {})[opt.id] || "")}" placeholder="Optional private reason for vetoing (Admin only)..." />` : ""}
                ` : ""}
              </div>`;
          }).join("")}
        </div>

        <div class="glass-panel p-4 grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          ${trip.r2DateWindows.length ? `
            <div class="space-y-1.5">
              <div class="font-bold uppercase tracking-wide" style="color: var(--muted);">Date Windows</div>
              ${trip.r2DateWindows.map(w => `
                <label class="glass-sub px-3 py-2 flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" data-r2-win="${w.id}" ${(myVote.windows || []).includes(w.id) ? "checked" : ""} ${budget === 0 ? "disabled" : ""} />
                  <span><strong>${esc(w.label)}</strong> <span style="color:var(--muted);">${esc(w.meta || "")}</span></span>
                </label>`).join("")}
            </div>` : ""}
          <div class="space-y-2">
            <div>
              <div class="font-bold uppercase tracking-wide mb-1" style="color: var(--muted);">Trip Length Finalizer ${avgLen ? `(R1 avg: ${avgLen}d)` : ""}</div>
              <select id="r2PrefLength" class="field-input py-1.5 text-xs" ${budget === 0 ? "disabled" : ""}>
                <option value="">No preference</option>
                ${[4,5,6,7,8,10,12,14].map(d => `<option value="${d}" ${String(myVote.preferredLength) === String(d) ? "selected" : ""}>${d} days</option>`).join("")}
              </select>
            </div>
            ${budget > 0 ? `<textarea id="r2NoteInput" rows="2" class="field-input text-xs" placeholder="Experiences/activities wishlist for Round 3...">${esc(myVote.note || "")}</textarea>` : ""}
          </div>
        </div>
        ${budget > 0 ? `<div class="flex justify-end"><button type="button" id="saveR2Btn" class="btn-primary px-5 py-2 text-xs">Save Private R2 Vote</button></div>` : ""}
      `}
    `;

    const ensureV = () => {
      if (!trip.r2Votes[user.id]) trip.r2Votes[user.id] = { allocations: {}, vetoReasons: {}, windows: [], preferredLength: "", note: "" };
      return trip.r2Votes[user.id];
    };
    document.querySelectorAll("[data-r2-vote]").forEach(btn => btn.addEventListener("click", () => {
      const id = btn.dataset.r2Vote;
      const val = Number(btn.dataset.val);
      const v = ensureV();
      if (val === 0) delete v.allocations[id];
      else {
        const curAbs = Math.abs(v.allocations[id] || 0);
        const totalUsed = Object.values(v.allocations).reduce((s, x) => s + Math.abs(x), 0);
        if (totalUsed - curAbs + Math.abs(val) > budget) { toast(`Max ${budget} vote${budget > 1 ? "s" : ""}.`); return; }
        v.allocations[id] = val;
      }
      saveState(); renderR2();
    }));
    document.querySelectorAll("[data-veto-reason]").forEach(inp => inp.addEventListener("change", () => {
      const v = ensureV();
      v.vetoReasons = v.vetoReasons || {};
      v.vetoReasons[inp.dataset.vetoReason] = inp.value.trim();
      saveState();
    }));
    document.querySelectorAll("[data-r2-win]").forEach(cb => cb.addEventListener("change", () => {
      const v = ensureV();
      v.windows = cb.checked ? [...new Set([...(v.windows || []), cb.dataset.r2Win])] : (v.windows || []).filter(x => x !== cb.dataset.r2Win);
      saveState();
    }));
    const pl = document.getElementById("r2PrefLength");
    if (pl) pl.addEventListener("change", () => { ensureV().preferredLength = pl.value; saveState(); });
    const sb = document.getElementById("saveR2Btn");
    if (sb) sb.addEventListener("click", () => {
      const v = ensureV();
      const ni = document.getElementById("r2NoteInput");
      if (ni) v.note = ni.value.trim();
      saveState(); toast("Round 2 vote saved!");
    });
  }

  // ===================== ROUND 3: TOP 5 A | B (5 LOCATIONS × OPTION A vs B, ADULTS + KIDS 8+) =====================
  function renderR3() {
    const trip = getTrip();
    const user = getUser();
    const canVote = user.role === "adult" || user.role === "kid_8plus";
    const myVote = trip.r3Votes[user.id] || { tracks: {}, favorites: [], quote: "" };
    const voters = state.roster.filter(p => p.role === "adult" || p.role === "kid_8plus");
    if (!trip.r3Options) trip.r3Options = [];

    document.getElementById("panel-r3").innerHTML = `
      <div class="glass-panel p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
        <div>
          <span class="font-head text-base sm:text-lg font-bold mr-2">Top 5 A | B</span>
          <span style="color: var(--good); font-weight: 700;">Adults + Kids 8+ Equal (${voters.length})</span>
        </div>
        <span class="glass-sub px-2.5 py-1 font-semibold">${canVote ? "Pick A or B per location" : "Preview (<8)"}</span>
      </div>
      ${trip.r3Options.length === 0 ? `<div class="glass-panel p-6 text-center text-sm" style="color: var(--muted);">Round 3 (Top 5 A | B) isn't populated yet. Admins can add the 5 locations and their Option A / Option B experience tracks in <strong>Admin (⚙) → Builder</strong>.</div>` : `
        <div class="panel-scroll grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2.5 pr-0.5">
          ${trip.r3Options.map(loc => {
            const pickedTrack = (myVote.tracks || {})[loc.id] || "";
            const isFav = (myVote.favorites || []).includes(loc.id);
            const optA = loc.optionA || (loc.experiences && loc.experiences[0]) || "Option A track";
            const optB = loc.optionB || (loc.experiences && loc.experiences[1]) || "Option B track";
            return `
              <div class="glass-panel p-3.5 flex flex-col justify-between gap-2.5" style="${isFav ? "border:2px solid var(--primary);" : ""}">
                <div class="space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-2 min-w-0">
                      <span class="text-xl">${loc.emoji || "📍"}</span>
                      <h3 class="font-head text-base font-bold truncate">${esc(loc.name)}</h3>
                    </div>
                    ${canVote ? `<button type="button" data-r3-fav="${loc.id}" class="btn-soft px-2 py-0.5 text-[11px] shrink-0" style="${isFav ? "background:var(--primary);color:var(--primary-fg);border-color:var(--primary);" : ""}">${isFav ? "★ Top" : "☆ Top"}</button>` : ""}
                  </div>
                  <div class="space-y-1.5 text-xs">
                    <button type="button" data-r3-track="${loc.id}" data-val="A" ${!canVote ? "disabled" : ""} class="w-full text-left glass-sub px-2.5 py-2 transition" style="${pickedTrack === "A" ? "border:2px solid var(--primary);background:rgba(15,118,110,0.10);" : ""}">
                      <div class="text-[10px] font-bold uppercase" style="color: var(--primary);">Option A ${pickedTrack === "A" ? "✓" : ""}</div>
                      <div class="leading-tight">${esc(optA)}</div>
                    </button>
                    <button type="button" data-r3-track="${loc.id}" data-val="B" ${!canVote ? "disabled" : ""} class="w-full text-left glass-sub px-2.5 py-2 transition" style="${pickedTrack === "B" ? "border:2px solid var(--accent);background:var(--accent-soft);" : ""}">
                      <div class="text-[10px] font-bold uppercase" style="color: var(--accent);">Option B ${pickedTrack === "B" ? "✓" : ""}</div>
                      <div class="leading-tight">${esc(optB)}</div>
                    </button>
                  </div>
                </div>
              </div>`;
          }).join("")}
        </div>
        ${canVote ? `
          <div class="glass-panel p-2.5 flex gap-2 items-center text-xs shrink-0">
            <input id="r3QuoteInput" type="text" class="field-input flex-1 py-1.5 text-xs" value="${esc(myVote.quote || "")}" placeholder="What are you most excited for?" />
            <button type="button" id="saveR3QuoteBtn" class="btn-primary px-3.5 py-1.5 text-xs shrink-0">Save</button>
          </div>` : ""}
      `}
    `;

    const ensureV = () => {
      if (!trip.r3Votes[user.id]) trip.r3Votes[user.id] = { tracks: {}, favorites: [], quote: "" };
      if (!trip.r3Votes[user.id].tracks) trip.r3Votes[user.id].tracks = {};
      if (!trip.r3Votes[user.id].favorites) trip.r3Votes[user.id].favorites = [];
      return trip.r3Votes[user.id];
    };
    document.querySelectorAll("[data-r3-track]").forEach(b => b.addEventListener("click", () => {
      const v = ensureV();
      const id = b.dataset.r3Track;
      v.tracks[id] = v.tracks[id] === b.dataset.val ? "" : b.dataset.val;
      saveState(); renderR3();
    }));
    document.querySelectorAll("[data-r3-fav]").forEach(b => b.addEventListener("click", () => {
      const v = ensureV();
      const id = b.dataset.r3Fav;
      v.favorites = v.favorites.includes(id) ? v.favorites.filter(x => x !== id) : [...v.favorites, id];
      saveState(); renderR3();
    }));
    const sq = document.getElementById("saveR3QuoteBtn");
    if (sq) sq.addEventListener("click", () => { ensureV().quote = document.getElementById("r3QuoteInput").value.trim(); saveState(); toast("Saved!"); });
  }

  // ===================== ROUND 4: FINAL 3 (RANK 1ST / 2ND / 3RD, ADULTS + KIDS 8+) =====================
  function renderR4() {
    const trip = getTrip();
    const user = getUser();
    const canVote = user.role === "adult" || user.role === "kid_8plus";
    const voters = state.roster.filter(p => p.role === "adult" || p.role === "kid_8plus");
    if (!trip.r4Options) trip.r4Options = [];
    const myVote = trip.r4Votes[user.id] || { ranks: {}, note: "" };
    const ranks = myVote.ranks || {};

    document.getElementById("panel-r4").innerHTML = `
      <div class="glass-panel p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
        <div>
          <span class="font-head text-base sm:text-lg font-bold mr-2">Final 3 — Rank All 3</span>
          <span style="color: var(--good); font-weight: 700;">Adults + Kids 8+ Equal (${voters.length})</span>
        </div>
        <span class="glass-sub px-2.5 py-1 font-semibold">${canVote ? "Rank 1st, 2nd & 3rd" : "Preview (<8)"}</span>
      </div>
      ${trip.r4Options.length === 0 ? `<div class="glass-panel p-6 text-center text-sm" style="color: var(--muted);">Round 4 (Final 3) isn't populated yet. Admins can add the 3 finalist locations in <strong>Admin (⚙) → Builder</strong>.</div>` : `
        <div class="panel-scroll grid grid-cols-1 md:grid-cols-3 gap-3 pr-0.5">
          ${trip.r4Options.map(loc => {
            const myRank = ranks[loc.id] || 0;
            return `
              <div class="glass-panel p-4 flex flex-col justify-between gap-3" style="${myRank === 1 ? "border:2px solid var(--good);" : myRank === 2 ? "border:2px solid var(--primary);" : myRank === 3 ? "border:2px solid var(--accent);" : ""}">
                <div class="space-y-1.5">
                  <div class="flex items-center justify-between gap-2">
                    <span class="text-2xl">${loc.emoji || "🗺️"}</span>
                    ${myRank ? `<span class="text-xs font-bold px-2 py-0.5 rounded-full" style="background:${myRank===1?"var(--good)":myRank===2?"var(--primary)":"var(--accent)"};color:#fff;">#${myRank}</span>` : ""}
                  </div>
                  <h3 class="font-head text-lg font-bold">${esc(loc.name)}</h3>
                  <p class="text-xs" style="color: var(--muted);">${esc(loc.desc || loc.sub || "")}</p>
                </div>
                ${canVote ? `
                  <div class="rank-strip">
                    ${[1, 2, 3].map(r => `<button type="button" data-r4-rank="${loc.id}" data-rank="${r}" class="${myRank === r ? `r${r}` : ""}">${r === 1 ? "1st" : r === 2 ? "2nd" : "3rd"}</button>`).join("")}
                  </div>` : `<div class="text-center text-[11px] py-1.5 glass-sub" style="color: var(--muted);">Preview only (&lt;8)</div>`}
              </div>`;
          }).join("")}
        </div>
        ${canVote ? `
          <div class="glass-panel p-2.5 flex gap-2 items-center text-xs shrink-0">
            <input id="r4RankNoteInput" type="text" class="field-input flex-1 py-1.5 text-xs" value="${esc(myVote.note || "")}" placeholder="Optional note about your ranking..." />
            <button type="button" id="saveR4RankNoteBtn" class="btn-primary px-3.5 py-1.5 text-xs shrink-0">Save</button>
          </div>` : ""}
      `}
    `;

    const ensureV = () => {
      if (!trip.r4Votes[user.id]) trip.r4Votes[user.id] = { ranks: {}, note: "" };
      if (!trip.r4Votes[user.id].ranks) trip.r4Votes[user.id].ranks = {};
      return trip.r4Votes[user.id];
    };
    document.querySelectorAll("[data-r4-rank]").forEach(b => b.addEventListener("click", () => {
      const v = ensureV();
      const id = b.dataset.r4Rank;
      const rank = Number(b.dataset.rank);
      if (v.ranks[id] === rank) {
        delete v.ranks[id];
      } else {
        // Ensure unique ranks (1st / 2nd / 3rd)
        Object.keys(v.ranks).forEach(k => { if (v.ranks[k] === rank) delete v.ranks[k]; });
        v.ranks[id] = rank;
      }
      saveState(); renderR4();
    }));
    const sn = document.getElementById("saveR4RankNoteBtn");
    if (sn) sn.addEventListener("click", () => { ensureV().note = document.getElementById("r4RankNoteInput").value.trim(); saveState(); toast("Ranking saved!"); });
  }

  // ===================== ANCHORED 4-ROUND TEMPLATE (PORTUGAL MARCH 2027) =====================
  function renderPtR1() {
    const trip = getTrip();
    const user = getUser();
    const isAdult = user.role === "adult";
    const isFunkle = user.householdId === "bro";
    if (!trip.ptRoutes) trip.ptRoutes = [];
    if (!trip.ptR1Decisions) trip.ptR1Decisions = {};
    if (!trip.ptR1ExpIdeas) trip.ptR1ExpIdeas = [];
    const dec = trip.ptR1Decisions[user.id] || {
      routeIds: [], experiences: [], pace: "", rhythm: [], vetoes: [],
      lodgingStyle: "", mustHaves: [], arrivalFlex: "",
      birthdayVibe: [], birthdayText: "", note: ""
    };
    const validSteps = ["routes", "exp", "pace", "lodging", "cal"];
    const step = validSteps.includes(session.ptR1Step) ? session.ptR1Step : "routes";
    const h = getHousehold(user.householdId);
    const allowedMonths = getAllowedMonths(trip);
    ensureCalMonthInTrip(trip);
    const m = session.calMonth;
    const mIdx = allowedMonths.indexOf(m);

    const PT_EXP_OPTS = [
      { key: "beach", img: "assets/icons/beach.png", label: "Beaches" },
      { key: "caves", img: "assets/icons/pt_exp_caves.png", label: "Sea Caves" },
      { key: "boat", img: "assets/icons/travel_ferry_boat.png", label: "Boat & Sailing" },
      { key: "castles", img: "assets/icons/pt_exp_castle.png", label: "Castles" },
      { key: "towns", img: "assets/icons/historic_towns.png", label: "Old Towns" },
      { key: "pools", img: "assets/icons/pool.png", label: "Resort Pools" },
      { key: "thermal", img: "assets/icons/pt_exp_thermal.png", label: "Hot Springs" },
      { key: "hiking", img: "assets/icons/hiking.png", label: "Cliffs & Nature" },
      { key: "food", img: "assets/icons/food_culture.png", label: "Food & Tapas" },
      { key: "museums", img: "assets/icons/museums.png", label: "Museums & Art" },
      { key: "shows", img: "assets/icons/live_shows.png", label: "Live Shows" },
      { key: "easter", img: "assets/icons/pt_exp_easter.png", label: "Easter Trad." },
      { key: "animals", img: "assets/icons/animals.png", label: "Whales & Wild." },
      { key: "aquarium", img: "assets/icons/pt_exp_aquarium.png", label: "Aquariums" },
      { key: "parks", img: "assets/icons/pt_exp_parks.png", label: "Playgrounds" },
      { key: "island", img: "assets/icons/island_hopping.png", label: "Island Day" },
      { key: "trains", img: "assets/icons/trains.png", label: "Trains & Trams" },
      { key: "relax", img: "assets/icons/relax_unplug.png", label: "Relax & Unplug" }
    ];
    const PT_RHYTHM = [
      ["early", "Early risers", "assets/icons/pt_early_riser.png"],
      ["rest", "Afternoon rest", "assets/icons/pool.png"],
      ["carfree", "Car-free cities", "assets/icons/walkable.png"]
    ];
    const PT_VETOES = [
      ["mid_flight", "Mid-trip flights", "assets/icons/travel_fly_1stop.png"],
      ["long_drive", "Long drives", "assets/icons/travel_road_trip.png"],
      ["late_crowds", "Late crowds", "assets/icons/live_shows.png"],
      ["stairs", "Steep hills", "assets/icons/pt_stairs.png"],
      ["packed", "Packed days", "assets/icons/pt_packed.png"],
      ["borders", "Border crossings", "assets/icons/travel_passport.png"]
    ];
    const PT_MUSTS = [
      ["washer", "Washer / dryer", "assets/icons/laundry.png"],
      ["heated_pool", "Heated pool", "assets/icons/pool.png"],
      ["baths", "3–4+ baths", "assets/icons/pt_baths.png"],
      ["parks", "Near parks", "assets/icons/walkable.png"],
      ["quiet", "Quiet rooms", "assets/icons/lodge.png"]
    ];
    const PT_BDAY_VIBES = [["boat", "Boat & adventure"], ["sunset", "Sunset dinner"], ["rooftop", "Rooftop drinks"], ["beach", "Chill beach day"]];

    const decTile = (field, val, lbl, sub, iconHtml, isAccent = false) => {
      const on = dec[field] === val;
      return `<button type="button" data-pt-dec="${field}" data-val="${val}" ${!isAdult ? "disabled" : ""} class="pt-dec-card ${isAccent ? "accent" : ""} ${on ? "active" : ""}">
        <span class="pt-dec-stamp">✓</span>
        ${iconHtml}
        <span class="leading-tight">${esc(lbl)}</span>
        ${sub ? `<span class="text-[9px] font-medium opacity-70 leading-tight">${esc(sub)}</span>` : ""}
      </button>`;
    };
    const dotStrip = (codes) => {
      if (!Array.isArray(codes) || !codes.length) return "";
      return `<div class="pt-dot-strip">${codes.map((c, i) => `${i > 0 ? `<span class="seg"></span>` : ""}<span class="dot"></span><span>${esc(c)}</span>`).join("")}</div>`;
    };
    const funklePerson = state.roster.find(p => p.householdId === "bro");
    const funkleImg = funklePerson && isImgAvatar(funklePerson.avatar) ? funklePerson.avatar : "assets/avatars/funkle_pixar.jpg";

    let bodyHtml = "";
    if (step === "routes") {
      bodyHtml = `
        <div class="panel-scroll space-y-2 pr-0.5 text-xs">
          <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Tap a route for 4-point highlights · Tap Vote to pick</div>
          <div class="grid grid-cols-2 lg:grid-cols-3 gap-2">
            ${trip.ptRoutes.map(rt => {
              const on = (dec.routeIds || []).includes(rt.id);
              const vetoed = (dec.routeVetoes || []).includes(rt.id);
              const bannerImg = rt.img || getPtRouteBannerImg(rt);
              const bgStyle = bannerImg
                ? `background-image:url('${esc(bannerImg)}');`
                : `background:linear-gradient(135deg,#0f766e,#0d9488 45%,#d97706);`;
              return `
                <div class="pt-route-card ${on ? "active" : ""} ${vetoed ? "vetoed" : ""}" style="display:flex;flex-direction:column;">
                  <div data-pt-preview="${rt.id}" class="pt-route-banner" style="${bgStyle};cursor:pointer;" title="${esc(rt.name)}">
                    <div class="pt-route-scrim"></div>
                    <span class="pt-dec-stamp" style="top:5px;right:5px;z-index:2;">${vetoed ? "✕" : "✓"}</span>
                    <div style="position:absolute;left:6px;right:6px;bottom:6px;z-index:2;display:flex;align-items:center;justify-content:space-between;gap:3px;">
                      ${dotStrip(rt.codes)}
                      ${rt.proposedBy && !["Plan Doc","Sheet Idea","Plan"].includes(rt.proposedBy) ? `<span class="text-[8px] font-bold px-1.5 py-0.5 rounded-full truncate max-w-[64px]" style="background:rgba(255,255,255,0.9);color:var(--text);">${esc(rt.proposedBy)}</span>` : ""}
                    </div>
                  </div>
                  <div class="px-2 py-1.5 flex items-center justify-between gap-1">
                    <button type="button" data-pt-preview="${rt.id}" class="text-[10px] sm:text-[11px] font-bold underline decoration-dotted shrink-0" style="color: var(--primary);">Info</button>
                    ${isAdult ? `
                      <div class="flex items-center gap-1">
                        <button type="button" data-pt-route-veto="${rt.id}" class="btn-veto-soft ${vetoed ? "active" : ""} px-1.5 py-0.5 text-[9px] sm:text-[10px]" title="Soft veto this route">${vetoed ? "✕" : "Veto"}</button>
                        <button type="button" data-pt-route="${rt.id}" class="${on ? "btn-primary" : "btn-soft"} px-2 py-0.5 text-[9px] sm:text-[10px]">${on ? "✓" : "Vote"}</button>
                      </div>` : ""}
                  </div>
                </div>`;
            }).join("")}
            ${isAdult ? `
              <button type="button" id="openPtBuilderBtn" class="pt-route-card flex flex-col items-center justify-center p-2.5 text-center gap-1" style="border-style:dashed;border-color:rgba(15,118,110,0.45);background:rgba(15,118,110,0.04);min-height:118px;">
                <span class="w-8 h-8 rounded-full flex items-center justify-center font-bold text-base" style="background:rgba(15,118,110,0.12);color:var(--primary);">+</span>
                <span class="font-bold text-[11px]" style="color:var(--primary);">Build Route</span>
                <span class="text-[9px]" style="color:var(--muted);">2–4 stops</span>
              </button>` : ""}
          </div>
          ${!isAdult ? `<div class="text-[10px] italic" style="color: var(--muted);">Kids can vote on Experiences in the next tab!</div>` : ""}
        </div>`;
    } else if (step === "exp") {
      // Unlocked for EVERYONE traveling — Adults + Kids!
      const myExps = dec.experiences || [];
      bodyHtml = `
        <div class="panel-scroll space-y-2 pr-0.5 text-xs">
          <div class="flex items-center justify-between gap-2">
            <span class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">What sounds most fun? (Adults + Kids)</span>
            <span class="text-[10px] font-bold" style="color: var(--primary);">${myExps.length} picked</span>
          </div>
          <div class="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-1.5">
            ${PT_EXP_OPTS.map(opt => {
              const on = myExps.includes(opt.key);
              return `<button type="button" data-pt-r1-exp="${opt.key}" class="icon-tile exp-tile ${on ? "active" : ""}"><span class="icon-tile-check">✓</span><img src="${opt.img}" alt="" class="vec-icon" /><span>${esc(opt.label)}</span></button>`;
            }).join("")}
          </div>
          ${trip.ptR1ExpIdeas.length ? `
            <div class="glass-sub p-2 space-y-1">
              <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Family Wishes</div>
              <div class="flex flex-wrap gap-1.5">
                ${trip.ptR1ExpIdeas.map(w => `<span class="bg-white/85 border rounded-full px-2.5 py-0.5 text-[11px]" style="border-color:var(--border);">${esc(w.text)} <span class="opacity-60">(${esc(w.by)})</span></span>`).join("")}
              </div>
            </div>` : ""}
          <div class="glass-sub p-2 flex gap-1.5 items-center">
            <input id="ptR1WishInput" type="text" class="field-input py-1 text-xs flex-1" placeholder="Add a wish or must-do idea (${esc(user.nickname || user.name)})..." />
            <button type="button" id="ptR1WishBtn" class="btn-primary px-3 py-1 text-xs shrink-0">+ Add</button>
          </div>
        </div>`;
    } else if (step === "pace") {
      bodyHtml = `
        <div class="panel-scroll space-y-2 pr-0.5 text-xs">
          ${isFunkle ? `
            <div class="glass-sub p-2.5 space-y-1.5" style="border: 1.5px solid rgba(217,119,6,0.45); background: rgba(217,119,6,0.06);">
              <div class="flex items-center gap-2">
                <img src="${esc(funkleImg)}" alt="Funkle" class="avatar-img" style="width:26px;height:26px;border-radius:999px;border:1.5px solid var(--accent);" />
                <div>
                  <div class="text-xs font-bold" style="color: #9a3412;">Your 29th Birthday · Thu Mar 25</div>
                  <div class="text-[10px]" style="color: var(--muted);">Private to you &amp; Admin</div>
                </div>
              </div>
              <div class="flex flex-wrap gap-1">
                ${PT_BDAY_VIBES.map(([k, lbl]) => {
                  const on = (dec.birthdayVibe || []).includes(k);
                  return `<button type="button" data-pt-multi="birthdayVibe" data-val="${k}" class="chip ${on ? "active" : ""}">${on ? "✓ " : ""}${esc(lbl)}</button>`;
                }).join("")}
              </div>
              <div class="flex gap-1.5 items-start">
                <textarea id="ptBdayText" rows="2" class="field-input py-1 text-xs flex-1" placeholder="Write your dream 29th birthday plan...">${esc(dec.birthdayText || "")}</textarea>
                <button type="button" id="ptBdaySaveBtn" class="btn-primary px-3 py-1 text-xs shrink-0">Save</button>
              </div>
            </div>` : ""}

          <div class="glass-sub p-2 space-y-1.5">
            <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Ideal Trip Pace</div>
            <div class="grid grid-cols-3 gap-1.5">
              ${decTile("pace", "relaxed", "Relaxed", "1 thing/day", `<img src="assets/icons/relax_unplug.png" alt="" class="vec-icon vec-icon-sm" />`)}
              ${decTile("pace", "balanced", "Balanced", "Best mix", `<img src="assets/icons/compass.png" alt="" class="vec-icon vec-icon-sm" />`)}
              ${decTile("pace", "see_all", "See-it-all", "Full days", `<img src="assets/icons/hiking.png" alt="" class="vec-icon vec-icon-sm" />`)}
            </div>
          </div>

          <div class="glass-sub p-2 space-y-1.5">
            <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Daily Rhythm (multi-select)</div>
            <div class="grid grid-cols-3 gap-1.5">
              ${PT_RHYTHM.map(([k, lbl, img]) => {
                const on = (dec.rhythm || []).includes(k);
                return `<button type="button" data-pt-multi="rhythm" data-val="${k}" ${!isAdult ? "disabled" : ""} class="icon-tile exp-tile ${on ? "active" : ""}"><span class="icon-tile-check">✓</span><img src="${img}" alt="" class="vec-icon" /><span>${esc(lbl)}</span></button>`;
              }).join("")}
            </div>
          </div>

          <div class="veto-box space-y-1.5">
            <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--bad);">Please Skip / Soft Veto</div>
            <div class="grid grid-cols-3 gap-1.5">
              ${PT_VETOES.map(([k, lbl, img]) => {
                const on = (dec.vetoes || []).includes(k);
                return `<button type="button" data-pt-multi="vetoes" data-val="${k}" ${!isAdult ? "disabled" : ""} class="icon-tile exp-tile ${on ? "active" : ""}" style="${on ? "border-color:var(--bad);background:var(--bad-soft);color:var(--bad);" : ""}"><span class="icon-tile-check" style="${on ? "background:var(--bad);" : ""}">✕</span><img src="${img}" alt="" class="vec-icon" /><span>${esc(lbl)}</span></button>`;
              }).join("")}
            </div>
          </div>

          <div class="flex gap-2 items-center">
            <input id="ptPaceNote" type="text" class="field-input py-1.5 text-xs flex-1" value="${esc(dec.paceNote || "")}" ${!isAdult ? "disabled" : ""} placeholder="Add comments about pace, rhythm, or vetoes..." />
            ${isAdult ? `<button type="button" id="ptPaceSaveNote" class="btn-primary px-3.5 py-1.5 text-xs shrink-0">Save</button>` : ""}
          </div>
        </div>`;
    } else if (step === "lodging") {
      bodyHtml = `
        <div class="panel-scroll space-y-2.5 pr-0.5 text-xs">
          <div class="glass-sub p-2.5 space-y-1.5">
            <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Lodging Style</div>
            <div class="grid grid-cols-3 gap-1.5">
              ${decTile("lodgingStyle", "together", "4-BR Together", "One base", `<img src="assets/icons/shared_house.png" alt="" class="vec-icon vec-icon-sm" />`)}
              ${decTile("lodgingStyle", "hotels", "Hotels", "Family rms", `<img src="assets/icons/hotel.png" alt="" class="vec-icon vec-icon-sm" />`)}
              ${decTile("lodgingStyle", "mix", "Mix", "Best of both", `<span class="inline-flex items-center -space-x-1"><img src="assets/icons/shared_house.png" alt="" class="vec-icon" style="width:18px;height:18px;" /><img src="assets/icons/hotel.png" alt="" class="vec-icon" style="width:18px;height:18px;" /></span>`)}
            </div>
          </div>

          <div class="glass-sub p-2.5 space-y-1.5">
            <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Lodging Must-Haves (for Round 2)</div>
            <div class="grid grid-cols-3 sm:grid-cols-5 gap-1.5">
              ${PT_MUSTS.map(([k, lbl, img]) => {
                const on = (dec.mustHaves || []).includes(k);
                return `<button type="button" data-pt-multi="mustHaves" data-val="${k}" ${!isAdult ? "disabled" : ""} class="icon-tile exp-tile ${on ? "active" : ""}"><span class="icon-tile-check">✓</span><img src="${img}" alt="" class="vec-icon" /><span>${esc(lbl)}</span></button>`;
              }).join("")}
            </div>
          </div>

          <div class="flex gap-2 items-center">
            <input id="ptR1Note" type="text" class="field-input py-1.5 text-xs flex-1" value="${esc(dec.note || "")}" ${!isAdult ? "disabled" : ""} placeholder="Any other notes or wishes?" />
            ${isAdult ? `<button type="button" id="ptR1SaveNote" class="btn-primary px-3.5 py-1.5 text-xs shrink-0">Save</button>` : ""}
          </div>
        </div>`;
    } else {
      const calData = trip.r1Availability[h.id] || {};
      const blanks = Array.from({ length: START_DOW_2027[m] }, () => `<div></div>`).join("");
      const daysHtml = Array.from({ length: DAYS_IN_MONTH_2027[m] }, (_, i) => {
        const d = i + 1;
        const key = `2027-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const info = calData[key];
        const cls = info ? (info.status === "green" ? "good" : "bad") : "";
        const isAnchor = key === "2027-03-25";
        return `<button type="button" data-pt-cal-day="${key}" class="cal-cell ${cls}" style="${isAnchor ? "outline:2px solid var(--accent);" : ""}" title="${esc(info?.note || (isAnchor ? "AIMA Biometrics & Funkle's 29th!" : ""))}">
          ${isAnchor ? `<span class="cal-anchor-star">★</span>` : ""}
          <span class="cal-day-num">${d}</span>
          ${info && info.note ? `<span class="cal-note-dot"></span><span class="cal-note-label">${esc(info.note)}</span>` : ""}
        </button>`;
      }).join("");
      const ptPills = groupCalNotePills(calData);
      bodyHtml = `
        <div class="panel-scroll flex flex-col gap-2 text-xs">
          <div class="cal-desktop-split grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_270px] gap-3 items-start">
            <div class="flex flex-col gap-2 min-w-0">
              <div class="glass-sub p-2 flex flex-wrap items-center justify-between gap-1.5 shrink-0 lg:hidden">
                <span class="text-[10px] font-bold uppercase" style="color: var(--muted);">Arrival</span>
                <div class="flex flex-wrap gap-1">
                  ${[["early","Mar 19 early"],["standard","Mar 20–Apr 3"],["late","Stay later"]].map(([v,l]) =>
                    `<button type="button" data-pt-dec="arrivalFlex" data-val="${v}" ${!isAdult ? "disabled" : ""} class="chip py-0.5 px-2 text-[10px] ${dec.arrivalFlex === v ? "active" : ""}">${l}</button>`
                  ).join("")}
                </div>
              </div>
              <div class="flex items-center justify-between gap-1.5 shrink-0">
                <div class="flex items-center gap-1">
                  <button type="button" id="ptCalPrev" class="btn-soft px-2.5 py-1 text-xs" ${mIdx <= 0 ? "disabled style='opacity:0.4'" : ""}>←</button>
                  <span class="font-head text-sm font-bold min-w-[92px] text-center">${MONTHS[m].slice(0, 3)} 2027</span>
                  <button type="button" id="ptCalNext" class="btn-soft px-2.5 py-1 text-xs" ${mIdx >= allowedMonths.length - 1 ? "disabled style='opacity:0.4'" : ""}>→</button>
                </div>
                <div class="flex items-center gap-1.5">
                  <span class="hidden sm:inline text-[10px] font-semibold" style="color: var(--muted);">★ Mar 25</span>
                  <button type="button" id="ptCalQuickPaintToggle" class="chip py-1 px-2.5 text-[10px] font-bold shrink-0 ${session.calQuickPaint ? "active" : ""}">
                    ${session.calQuickPaint ? "✓ Paint On" : "Quick Paint"}
                  </button>
                </div>
              </div>
              ${session.calQuickPaint ? `
                <div class="seg-vote shrink-0">
                  <button type="button" data-brush="green" class="${session.calBrush === "green" ? "active-pos" : ""}" style="padding:0.25rem 0.3rem;font-size:0.68rem;">Good</button>
                  <button type="button" data-brush="red" class="${session.calBrush === "red" ? "active-neg" : ""}" style="padding:0.25rem 0.3rem;font-size:0.68rem;">Conflict</button>
                  <button type="button" data-brush="clear" class="${session.calBrush === "clear" ? "active-zero" : ""}" style="padding:0.25rem 0.3rem;font-size:0.68rem;">Clear</button>
                </div>` : `
                <div class="text-[10px] font-medium shrink-0" style="color: var(--muted);">Tap any day to mark Good/Conflict, add a note, or set a range.</div>`}
              <div class="cal-grid-dow">${DOW_LABELS.map(d => `<div class="text-center text-[10px] font-bold" style="color:var(--muted);">${d}</div>`).join("")}</div>
              <div class="cal-grid-wrap">${blanks}${daysHtml}</div>

              <!-- Mobile-only single-row scrollable editable notes strip -->
              <div class="cal-notes-strip no-scrollbar lg:hidden pt-0.5">
                ${ptPills.length === 0
                  ? `<span class="text-[10px] italic" style="color: var(--muted);">No dates marked yet — tap a day above.</span>`
                  : ptPills.map(p => `<button type="button" data-pt-cal-edit-pill="${p.startKey}" class="cal-note-pill ${p.status}">● ${esc(p.label)}${p.note ? ` · ${esc(p.note)}` : ""}</button>`).join("")}
              </div>
            </div>

            <!-- Desktop-only Arrival & Editable Notes sidebar -->
            <aside class="hidden lg:flex flex-col gap-3 glass-sub p-3 text-xs">
              <div class="space-y-1.5">
                <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Arrival Window</div>
                <div class="flex flex-col gap-1.5">
                  ${[["early","Mar 19 early arrival"],["standard","Mar 20 – Apr 3"],["late","Can stay later"]].map(([v,l]) =>
                    `<button type="button" data-pt-dec="arrivalFlex" data-val="${v}" ${!isAdult ? "disabled" : ""} class="chip py-1.5 px-2.5 text-[11px] text-left ${dec.arrivalFlex === v ? "active" : ""}">${l}</button>`
                  ).join("")}
                </div>
              </div>
              <div class="space-y-1.5 pt-2 border-t" style="border-color: var(--border);">
                <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Key Anchor</div>
                <div class="text-[11px] leading-snug" style="color: var(--text);"><strong>★ Thu Mar 25:</strong> AIMA Biometrics (Portimão) &amp; Funkle's 29th!</div>
              </div>
              <div class="space-y-1.5 pt-2 border-t" style="border-color: var(--border);">
                <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Marked Dates · ${esc(h.name)}</div>
                ${ptPills.length === 0
                  ? `<div class="italic text-[11px]" style="color: var(--muted);">No dates marked yet.</div>`
                  : `<div class="flex flex-col gap-1.5 max-h-[210px] overflow-y-auto pr-0.5">${ptPills.map(p => `<button type="button" data-pt-cal-edit-pill="${p.startKey}" class="cal-note-pill ${p.status} w-full justify-between" style="border-radius:10px;padding:0.35rem 0.55rem;"><span class="truncate">● ${esc(p.note || (p.status === "green" ? "Good" : "Conflict"))}</span><span class="shrink-0 opacity-80">${esc(p.label)}</span></button>`).join("")}</div>`}
              </div>
            </aside>
          </div>
        </div>`;
    }

    document.getElementById("panel-r1").innerHTML = `
      <div class="glass-panel panel-fill pt-mobile-card p-2.5 sm:p-4 gap-1.5 sm:gap-2">
        <div class="hidden sm:flex items-center justify-between gap-2 shrink-0">
          <div>
            <span class="font-head text-lg font-bold mr-2">Portugal · Gather &amp; Route</span>
            <span class="text-[11px] font-semibold" style="color: var(--muted);">Mar 20–Apr 3, 2027</span>
          </div>
        </div>
        <div class="pt-timeline no-scrollbar shrink-0">
          <span class="pt-tl-node"><span class="sm:hidden">Mar 20</span><span class="hidden sm:inline">Mar 20 · LIS</span></span>
          <span class="pt-tl-line"></span>
          <span class="pt-tl-node anchor"><span class="sm:hidden">★ Mar 25</span><span class="hidden sm:inline">★ Mar 25 · AIMA &amp; Bday</span></span>
          <span class="pt-tl-line"></span>
          <span class="pt-tl-node"><span class="sm:hidden">Easter</span><span class="hidden sm:inline">Mar 26–30 · Easter</span></span>
          <span class="pt-tl-line"></span>
          <span class="pt-tl-node"><span class="sm:hidden">Apr 3</span><span class="hidden sm:inline">Apr 3 · CHS</span></span>
        </div>
        <div class="seg-vote shrink-0">
          <button type="button" data-pt-r1="routes" class="${step === "routes" ? "active-zero" : ""}">Routes</button>
          <button type="button" data-pt-r1="exp" class="${step === "exp" ? "active-zero" : ""}">Exp.</button>
          <button type="button" data-pt-r1="pace" class="${step === "pace" ? "active-zero" : ""}">Pace</button>
          <button type="button" data-pt-r1="lodging" class="${step === "lodging" ? "active-zero" : ""}">Lodging</button>
          <button type="button" data-pt-r1="cal" class="${step === "cal" ? "active-zero" : ""}">Dates</button>
        </div>
        ${bodyHtml}
      </div>`;

    const ensureDec = () => {
      if (!trip.ptR1Decisions[user.id]) trip.ptR1Decisions[user.id] = {
        routeIds: [], experiences: [], pace: "", rhythm: [], vetoes: [],
        lodgingStyle: "", mustHaves: [], arrivalFlex: "",
        birthdayVibe: [], birthdayText: "", note: ""
      };
      return trip.ptR1Decisions[user.id];
    };
    const syncPtDrafts = () => {
      const d = ensureDec();
      const bt = document.getElementById("ptBdayText"); if (bt && isFunkle) d.birthdayText = bt.value;
      const pn = document.getElementById("ptPaceNote"); if (pn && isAdult) d.paceNote = pn.value;
      const ni = document.getElementById("ptR1Note"); if (ni && isAdult) d.note = ni.value;
    };
    document.querySelectorAll("[data-pt-r1]").forEach(b => b.addEventListener("click", () => { syncPtDrafts(); session.ptR1Step = b.dataset.ptR1; renderPtR1(); }));
    document.querySelectorAll("[data-pt-dec]").forEach(b => b.addEventListener("click", () => {
      if (!isAdult) return;
      syncPtDrafts();
      const d = ensureDec();
      d[b.dataset.ptDec] = d[b.dataset.ptDec] === b.dataset.val ? "" : b.dataset.val;
      saveState(); renderPtR1();
    }));
    document.querySelectorAll("[data-pt-multi]").forEach(b => b.addEventListener("click", () => {
      const field = b.dataset.ptMulti;
      if (field === "birthdayVibe" ? !isFunkle : !isAdult) return;
      syncPtDrafts();
      const d = ensureDec();
      if (!Array.isArray(d[field])) d[field] = [];
      const val = b.dataset.val;
      d[field] = d[field].includes(val) ? d[field].filter(x => x !== val) : [...d[field], val];
      saveState(); renderPtR1();
    }));
    document.querySelectorAll("[data-pt-r1-exp]").forEach(b => b.addEventListener("click", () => {
      const d = ensureDec();
      if (!Array.isArray(d.experiences)) d.experiences = [];
      const k = b.dataset.ptR1Exp;
      d.experiences = d.experiences.includes(k) ? d.experiences.filter(x => x !== k) : [...d.experiences, k];
      saveState(); renderPtR1();
    }));
    const wishBtn = document.getElementById("ptR1WishBtn");
    if (wishBtn) wishBtn.addEventListener("click", () => {
      const inp = document.getElementById("ptR1WishInput");
      const text = (inp?.value || "").trim();
      if (!text) return;
      trip.ptR1ExpIdeas.push({ id: "w_" + Date.now(), text, by: user.nickname || user.name });
      saveState(); toast("Wish added!"); renderPtR1();
    });
    const bdaySave = document.getElementById("ptBdaySaveBtn");
    if (bdaySave) bdaySave.addEventListener("click", () => {
      if (!isFunkle) return;
      ensureDec().birthdayText = (document.getElementById("ptBdayText")?.value || "").trim();
      saveState(); toast("Birthday wishes saved (private to you & Admin)!");
    });
    const psn = document.getElementById("ptPaceSaveNote");
    if (psn) psn.addEventListener("click", () => { ensureDec().paceNote = (document.getElementById("ptPaceNote")?.value || "").trim(); saveState(); toast("Saved!"); });
    const sn = document.getElementById("ptR1SaveNote");
    if (sn) sn.addEventListener("click", () => { ensureDec().note = (document.getElementById("ptR1Note")?.value || "").trim(); saveState(); toast("Saved!"); });
    document.querySelectorAll("[data-pt-route]").forEach(b => b.addEventListener("click", () => {
      if (!isAdult) return;
      const d = ensureDec();
      if (!Array.isArray(d.routeIds)) d.routeIds = [];
      if (!Array.isArray(d.routeVetoes)) d.routeVetoes = [];
      const id = b.dataset.ptRoute;
      if (d.routeIds.includes(id)) {
        d.routeIds = d.routeIds.filter(x => x !== id);
      } else {
        d.routeIds.push(id);
        d.routeVetoes = d.routeVetoes.filter(x => x !== id);
      }
      saveState(); renderPtR1();
    }));
    document.querySelectorAll("[data-pt-route-veto]").forEach(b => b.addEventListener("click", () => {
      if (!isAdult) return;
      const d = ensureDec();
      if (!Array.isArray(d.routeIds)) d.routeIds = [];
      if (!Array.isArray(d.routeVetoes)) d.routeVetoes = [];
      const id = b.dataset.ptRouteVeto;
      if (d.routeVetoes.includes(id)) {
        d.routeVetoes = d.routeVetoes.filter(x => x !== id);
      } else {
        d.routeVetoes.push(id);
        d.routeIds = d.routeIds.filter(x => x !== id);
      }
      saveState(); renderPtR1();
    }));
    document.querySelectorAll("[data-pt-preview]").forEach(el => el.addEventListener("click", () => {
      openPtRoutePreview(el.dataset.ptPreview);
    }));
    const openBld = document.getElementById("openPtBuilderBtn");
    if (openBld) openBld.addEventListener("click", openPtRouteBuilder);
    const cp = document.getElementById("ptCalPrev"), cn = document.getElementById("ptCalNext");
    if (cp) cp.addEventListener("click", () => { const am = getAllowedMonths(trip); const i = am.indexOf(session.calMonth); if (i > 0) { session.calMonth = am[i - 1]; renderPtR1(); } });
    if (cn) cn.addEventListener("click", () => { const am = getAllowedMonths(trip); const i = am.indexOf(session.calMonth); if (i >= 0 && i < am.length - 1) { session.calMonth = am[i + 1]; renderPtR1(); } });
    const pqpt = document.getElementById("ptCalQuickPaintToggle");
    if (pqpt) pqpt.addEventListener("click", () => { session.calQuickPaint = !session.calQuickPaint; renderPtR1(); });
    document.querySelectorAll("[data-brush]").forEach(b => b.addEventListener("click", () => { session.calBrush = b.dataset.brush; renderPtR1(); }));
    document.querySelectorAll("[data-pt-cal-edit-pill]").forEach(b => b.addEventListener("click", () => {
      openCalDayEditor(trip, h.id, b.dataset.ptCalEditPill, renderPtR1);
    }));
    document.querySelectorAll("[data-pt-cal-day]").forEach(b => b.addEventListener("click", () => {
      const key = b.dataset.ptCalDay;
      if (session.calQuickPaint) {
        if (!trip.r1Availability[h.id]) trip.r1Availability[h.id] = {};
        if (session.calBrush === "clear") delete trip.r1Availability[h.id][key];
        else trip.r1Availability[h.id][key] = { status: session.calBrush, note: (trip.r1Availability[h.id][key]?.note) || "" };
        saveState(); renderPtR1();
        return;
      }
      openCalDayEditor(trip, h.id, key, renderPtR1);
    }));
  }

  const PT_QUICK_STOPS = [
    ["Lisbon", "LIS"], ["Algarve", "FAO"], ["Cascais / Sintra", "SIN"],
    ["Porto / Douro", "OPO"], ["Seville", "SVQ"], ["Madrid", "MAD"],
    ["Azores", "PDL"], ["Marrakech", "RAK"], ["Budapest", "BUD"], ["Lagos", "LAG"]
  ];
  let ptBuilderStops = [["Lisbon", "LIS"], ["Algarve", "FAO"]];

  function cityToCode(name) {
    const known = PT_QUICK_STOPS.find(([n]) => n.toLowerCase() === name.toLowerCase());
    if (known) return known[1];
    return name.replace(/[^a-zA-Z]/g, "").slice(0, 3).toUpperCase() || "STP";
  }

  const PT_STOP_GUIDES = {
    lisbon: {
      title: "Lisbon",
      vibe: "Hills, tiles & riverfront light",
      photos: [
        "assets/portugal/hl_lisbon.jpg",
        "assets/portugal/stops/lisbon_2.jpg",
        "assets/portugal/stops/lisbon_3.jpg"
      ],
      pages: [
        { label: "Icons & Trams", items: ["Alfama Tram 28", "Belém Tower Stroll", "Santa Justa Lift", "Miradouro Sunset"] },
        { label: "Ocean & Culture", items: ["Oceanário de Lisboa", "Tile Painting Class", "Carmo Convent Arches", "MAAT Roof Walk"] },
        { label: "Parks & River", items: ["Tagus Sailboat Ride", "Jardim da Estrela", "Docas Waterfront", "Príncipe Real Garden"] },
        { label: "Food & Sweets", items: ["Pastéis de Belém", "Time Out Market", "Bica Coffee Stop", "Fado Dinner Night"] }
      ],
      routeEntry: {
        rt_iberia: { photo: 1, page: 0 },
        rt_coast: { photo: 2, page: 2 },
        rt_azores: { photo: 0, page: 1 },
        rt_marrakech: { photo: 1, page: 3 },
        rt_budapest: { photo: 2, page: 2 }
      }
    },
    algarve: {
      title: "Algarve",
      vibe: "Golden sea cliffs & warm pools",
      photos: [
        "assets/portugal/hl_algarve.jpg",
        "assets/portugal/stops/algarve_2.jpg",
        "assets/portugal/stops/algarve_3.jpg"
      ],
      pages: [
        { label: "Caves & Cliffs", items: ["Benagil Sea Cave", "Ponta da Piedade", "Kayak Rock Arches", "Seven Hanging Trail"] },
        { label: "Beaches & Coves", items: ["Praia da Marinha", "Praia da Falésia", "Tide Pool Explore", "Morning Cove Swim"] },
        { label: "Family Fun", items: ["Heated Villa Pool", "Dolphin Boat Cruise", "Castle Hill Picnic", "Mini Golf Evening"] },
        { label: "Towns & Sunsets", items: ["Lagos Old Town", "Alvor Boardwalk", "Sunset Cliff View", "Seafood Cataplana"] }
      ],
      routeEntry: {
        rt_iberia: { photo: 1, page: 0 },
        rt_coast: { photo: 2, page: 1 },
        rt_azores: { photo: 0, page: 2 },
        rt_marrakech: { photo: 1, page: 0 },
        rt_budapest: { photo: 2, page: 3 }
      }
    },
    seville: {
      title: "Seville",
      vibe: "Orange trees & tiled courtyards",
      photos: [
        "assets/portugal/hl_seville.jpg",
        "assets/portugal/stops/seville_2.jpg",
        "assets/portugal/stops/seville_3.jpg"
      ],
      pages: [
        { label: "Royal & Iconic", items: ["Plaza de España", "Real Alcázar Gardens", "Giralda Bell Tower", "Metropol Parasol"] },
        { label: "Stroll & Play", items: ["Canal Rowboats", "Maria Luisa Park", "Triana Bridge Walk", "Horse Carriage Loop"] },
        { label: "Tapas & Music", items: ["Churros & Chocolate", "Courtyard Tapas", "Flamenco Matinee", "Orange Tree Plaza"] }
      ]
    },
    madrid: {
      title: "Madrid",
      vibe: "Grand plazas & leafy parks",
      photos: [
        "assets/portugal/hl_madrid.jpg",
        "assets/portugal/stops/madrid_2.jpg",
        "assets/portugal/stops/madrid_3.jpg"
      ],
      pages: [
        { label: "Parks & Lakes", items: ["Retiro Boat Pond", "Crystal Palace Walk", "Botanical Gardens", "Casa de Campo"] },
        { label: "Plazas & Art", items: ["Plaza Mayor", "Prado Museum Highlights", "Royal Palace Courtyard", "Temple of Debod"] },
        { label: "Eats & Strolls", items: ["San Miguel Market", "Chocolatería San Ginés", "Gran Vía Lights", "Bookstore Quarter"] }
      ]
    },
    sintra: {
      title: "Sintra",
      vibe: "Fairytale palaces & misty pines",
      photos: [
        "assets/portugal/hl_sintra.jpg",
        "assets/portugal/stops/sintra_2.jpg",
        "assets/portugal/stops/sintra_3.jpg"
      ],
      pages: [
        { label: "Palaces & Wells", items: ["Pena Palace Colors", "Initiation Spiral Well", "Moorish Castle Walls", "Monserrate Gardens"] },
        { label: "Woods & Coast", items: ["Cabo da Roca", "Pine Forest Trail", "Mossy Grotto Walk", "Vintage Sintra Tram"] },
        { label: "Village Treats", items: ["Travesseiro Pastry", "Historic Village Square", "Ceramic Shop Browse", "Scenic Tuk-Tuk"] }
      ]
    },
    riverfront: {
      title: "Riverfront",
      vibe: "Pastel quays & sunset bridges",
      photos: [
        "assets/portugal/hl_lisbon_finale.jpg",
        "assets/portugal/stops/riverfront_2.jpg",
        "assets/portugal/stops/riverfront_3.jpg"
      ],
      pages: [
        { label: "Water & Bridges", items: ["Wooden Boat Cruise", "Iron Bridge Walk", "Riverside Promenade", "Golden Hour Pier"] },
        { label: "Cafes & Views", items: ["Waterfront Pastel Café", "Twilight String Lights", "Street Music Plaza", "Tile Facade Photo"] }
      ]
    },
    furnas: {
      title: "Furnas",
      vibe: "Steaming springs & lush ferns",
      photos: [
        "assets/portugal/hl_furnas.jpg",
        "assets/portugal/stops/furnas_2.jpg",
        "assets/portugal/stops/furnas_3.jpg"
      ],
      pages: [
        { label: "Hot Springs", items: ["Terra Nostra Pool", "Poça da Dona Beija", "Steaming Fumaroles", "Stone Footbridge Walk"] },
        { label: "Lake & Gardens", items: ["Furnas Lake Loop", "Cozido Volcano Feast", "Botanical Fern Path", "Warm Tea Tasting"] }
      ]
    },
    saomiguel: {
      title: "São Miguel",
      vibe: "Twin crater lakes & blue hydrangeas",
      photos: [
        "assets/portugal/hl_azores_coast.jpg",
        "assets/portugal/stops/saomiguel_2.jpg",
        "assets/portugal/stops/saomiguel_3.jpg"
      ],
      pages: [
        { label: "Lakes & Hills", items: ["Sete Cidades View", "Twin Lakes Bridge", "Lagoa do Fogo", "Hydrangea Lane Drive"] },
        { label: "Ocean & Tea", items: ["Whale Watching Boat", "Gorreana Tea Terrace", "Cliffside Chapel", "Pineapple Greenhouse"] }
      ]
    },
    marrakech: {
      title: "Marrakech",
      vibe: "Lantern souks & tranquil riads",
      photos: [
        "assets/portugal/hl_marrakech.jpg",
        "assets/portugal/stops/marrakech_2.jpg",
        "assets/portugal/stops/marrakech_3.jpg"
      ],
      pages: [
        { label: "Medina & Souks", items: ["Lantern Souk Stroll", "Spice Basket Alley", "Koutoubia Gardens", "Rooftop Mint Tea"] },
        { label: "Palaces & Tiles", items: ["Majorelle Garden", "Bahia Palace Tiles", "Riad Fountain Dip", "Mosaic Craft Class"] },
        { label: "Relax & Dine", items: ["Heated Palm Pool", "Tagine Cooking Class", "Henna Art Stop", "Lantern Courtyard Dinner"] }
      ]
    },
    agafay: {
      title: "Agafay",
      vibe: "Rocky dunes & starry skies",
      photos: [
        "assets/portugal/hl_agafay.jpg",
        "assets/portugal/stops/agafay_2.jpg",
        "assets/portugal/stops/agafay_3.jpg"
      ],
      pages: [
        { label: "Desert Days", items: ["Sunset Camel Trek", "Atlas Ridge View", "Desert Oasis Pool", "Mint Tea Tent"] },
        { label: "Starry Nights", items: ["Campfire Story Time", "Starlight Stargazing", "Lantern Feast Dinner", "Sunrise Dune Walk"] }
      ]
    },
    danube: {
      title: "Danube",
      vibe: "Glowing bridges & river trams",
      photos: [
        "assets/portugal/hl_danube.jpg",
        "assets/portugal/stops/danube_2.jpg",
        "assets/portugal/stops/danube_3.jpg"
      ],
      pages: [
        { label: "River Sights", items: ["Twilight Boat Cruise", "Parliament Glow View", "Chain Bridge Walk", "Riverside Tram 2"] },
        { label: "Stroll & Play", items: ["Margaret Island Bike", "Musical Fountain", "Promenade Gelato", "Sunset Quay Bench"] }
      ]
    },
    buda: {
      title: "Buda",
      vibe: "Fairytale turrets & warm baths",
      photos: [
        "assets/portugal/hl_buda_baths.jpg",
        "assets/portugal/stops/buda_2.jpg",
        "assets/portugal/stops/buda_3.jpg"
      ],
      pages: [
        { label: "Castle Hill", items: ["Fisherman's Bastion", "Castle Hill Funicular", "Matthias Church Roof", "Sunrise Turret View"] },
        { label: "Warm Waters", items: ["Széchenyi Outdoor Pool", "Steam Bath Soak", "Gellért Tile Hall", "Courtyard Poolside"] },
        { label: "Treats & Parks", items: ["Chimney Cake Stop", "Ruszwurm Pastry", "Cobblestone Alley", "Hilltop Lookout"] }
      ]
    }
  };

  function resolvePtStopKey(rawTitle) {
    const t = String(rawTitle || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (!t) return null;
    if (t.includes("lisbon") || t.includes("belem") || t.includes("alfama")) return "lisbon";
    if (t.includes("algarve") || t.includes("lagos") || t.includes("benagil") || t.includes("faro")) return "algarve";
    if (t.includes("seville") || t.includes("sevilla")) return "seville";
    if (t.includes("madrid") || t.includes("retiro")) return "madrid";
    if (t.includes("sintra") || t.includes("cascais")) return "sintra";
    if (t.includes("riverfront") || t.includes("porto") || t.includes("douro") || t.includes("ribeira")) return "riverfront";
    if (t.includes("furnas")) return "furnas";
    if (t.includes("sao miguel") || t.includes("azores") || t.includes("sete cidades")) return "saomiguel";
    if (t.includes("marrakech")) return "marrakech";
    if (t.includes("agafay")) return "agafay";
    if (t.includes("danube")) return "danube";
    if (t.includes("buda")) return "buda";
    return null;
  }

  function getPtRouteBannerImg(rt) {
    if (!rt) return "";
    if (rt.img) return rt.img;
    const stopNames = String(rt.name || "").split("→").map(s => s.trim()).filter(Boolean);
    const hlNames = Array.isArray(rt.highlights) ? rt.highlights.map(h => h && h[0]).filter(Boolean) : [];
    const keys = [...stopNames, ...hlNames].map(resolvePtStopKey).filter(Boolean);
    // Prefer the most distinctive non-hub stop photo, using the crisp 16:9 stops/*_2.jpg
    const preferred = [...keys].reverse().find(k => k !== "lisbon" && k !== "algarve") || keys[keys.length - 1];
    const guide = preferred ? PT_STOP_GUIDES[preferred] : null;
    if (!guide) return "";
    return guide.photos[1] || guide.photos[0] || "";
  }

  function resolvePtRouteHighlights(rt) {
    const existing = Array.isArray(rt.highlights) ? rt.highlights : [];
    const stopNames = String(rt.name || "").split("→").map(s => s.trim()).filter(Boolean);
    const count = Math.max(existing.length, stopNames.length);
    const out = [];
    for (let i = 0; i < Math.min(4, count); i++) {
      const ex = existing[i];
      const title = (ex && ex[0]) || stopNames[i] || `Stop ${i + 1}`;
      const stopKey = resolvePtStopKey(title);
      const guide = stopKey ? PT_STOP_GUIDES[stopKey] : null;
      const desc = (ex && ex[1]) || (guide ? guide.vibe : "Explore at a relaxed pace");
      const routeEntry = guide && guide.routeEntry && guide.routeEntry[rt.id];
      const img = (routeEntry ? guide.photos[routeEntry.photo || 0] : "")
        || (ex && ex[2])
        || (guide ? (guide.photos[1] || guide.photos[0]) : "");
      out.push([title, desc, img]);
    }
    return out.length ? out : [["Overview", rt.sub || "Explore at a relaxed pace.", getPtRouteBannerImg(rt) || ""]];
  }

  function getPtStopEntry(stopKey, routeId) {
    const guide = PT_STOP_GUIDES[stopKey];
    if (!guide) return { photo: 0, page: 0 };
    const mapped = (guide.routeEntry && guide.routeEntry[routeId]) || null;
    return mapped || { photo: 0, page: 0 };
  }

  let ptStopState = { stopKey: null, routeId: null, photoIdx: 0, pageIdx: 0 };

  function renderPtStopModal() {
    const guide = PT_STOP_GUIDES[ptStopState.stopKey];
    if (!guide) return;
    const trip = getTrip();
    const user = getUser();
    if (!trip.ptR1Decisions) trip.ptR1Decisions = {};
    const dec = trip.ptR1Decisions[user.id] || {};
    const hearted = Array.isArray(dec.heartedActivities) ? dec.heartedActivities : [];

    const totalPhotos = guide.photos.length;
    const pIdx = ((ptStopState.photoIdx % totalPhotos) + totalPhotos) % totalPhotos;
    ptStopState.photoIdx = pIdx;

    const totalPages = guide.pages.length;
    const pgIdx = ((ptStopState.pageIdx % totalPages) + totalPages) % totalPages;
    ptStopState.pageIdx = pgIdx;
    const page = guide.pages[pgIdx];

    const banner = document.getElementById("ptStopBanner");
    if (banner) banner.style.backgroundImage = `url('${guide.photos[pIdx]}')`;
    const titleEl = document.getElementById("ptStopTitle");
    if (titleEl) titleEl.textContent = guide.title;
    const vibeEl = document.getElementById("ptStopVibe");
    if (vibeEl) vibeEl.textContent = guide.vibe;

    const dotsEl = document.getElementById("ptStopPhotoDots");
    if (dotsEl) {
      dotsEl.innerHTML = guide.photos.map((_, i) =>
        `<button type="button" class="pt-photo-dot ${i === pIdx ? "active" : ""}" data-stop-photo="${i}" aria-label="Photo ${i + 1}"></button>`
      ).join("");
      dotsEl.querySelectorAll("[data-stop-photo]").forEach(btn => {
        btn.addEventListener("click", () => {
          ptStopState.photoIdx = Number(btn.dataset.stopPhoto);
          renderPtStopModal();
        });
      });
    }

    const pgLabel = document.getElementById("ptStopPageLabel");
    if (pgLabel) pgLabel.textContent = page.label;
    const cityHeartCount = hearted.filter(k => k.startsWith(ptStopState.stopKey + ":")).length;
    const hcEl = document.getElementById("ptStopHeartCount");
    if (hcEl) hcEl.textContent = cityHeartCount ? `♥ ${cityHeartCount} hearted` : "Tap to heart ideas";

    const pgDots = document.getElementById("ptStopPageDots");
    if (pgDots) pgDots.textContent = `${pgIdx + 1} / ${totalPages}`;

    const matrix = document.getElementById("ptStopMatrix");
    if (matrix) {
      matrix.innerHTML = page.items.map((item, idx) => {
        const key = `${ptStopState.stopKey}:${item}`;
        const isHearted = hearted.includes(key);
        const actImg = `assets/portugal/activities/${ptStopState.stopKey}_p${pgIdx}_${idx}.jpg`;
        return `
          <button type="button" class="pt-stop-act-card ${isHearted ? "hearted" : ""}" data-stop-act="${esc(key)}">
            <div class="pt-stop-act-img" style="background-image:url('${actImg}');">
              <span class="pt-stop-heart" aria-hidden="true">${isHearted ? "♥" : "♡"}</span>
            </div>
            <span class="pt-stop-act-title">${esc(item)}</span>
          </button>`;
      }).join("");
      matrix.querySelectorAll("[data-stop-act]").forEach(btn => {
        btn.addEventListener("click", () => {
          const key = btn.dataset.stopAct;
          if (!trip.ptR1Decisions[user.id]) trip.ptR1Decisions[user.id] = { routeIds: [] };
          const d = trip.ptR1Decisions[user.id];
          if (!Array.isArray(d.heartedActivities)) d.heartedActivities = [];
          d.heartedActivities = d.heartedActivities.includes(key)
            ? d.heartedActivities.filter(x => x !== key)
            : [...d.heartedActivities, key];
          saveState();
          renderPtStopModal();
        });
      });
    }
  }

  function openPtStopModal(stopKey, routeId) {
    if (!PT_STOP_GUIDES[stopKey]) return;
    const entry = getPtStopEntry(stopKey, routeId);
    ptStopState = { stopKey, routeId: routeId || null, photoIdx: entry.photo || 0, pageIdx: entry.page || 0 };
    renderPtStopModal();
    document.getElementById("ptRoutePreviewModal")?.classList.add("hidden");
    document.getElementById("ptStopModal")?.classList.remove("hidden");
  }

  function openPtRoutePreview(routeId) {
    const trip = getTrip();
    const user = getUser();
    const isAdult = user.role === "adult";
    const rt = (trip.ptRoutes || []).find(r => r.id === routeId);
    if (!rt) return;
    const dec = (trip.ptR1Decisions || {})[user.id] || { routeIds: [] };
    const picked = (dec.routeIds || []).includes(rt.id);

    const banner = document.getElementById("ptPrevBanner");
    const bannerImg = rt.img || getPtRouteBannerImg(rt);
    banner.style.backgroundImage = bannerImg ? `url('${bannerImg}')` : "linear-gradient(135deg,#0f766e,#0d9488 45%,#d97706)";
    document.getElementById("ptPrevTitle").textContent = rt.name;
    document.getElementById("ptPrevSub").textContent = rt.sub || "";
    const codes = Array.isArray(rt.codes) ? rt.codes : [];
    document.getElementById("ptPrevDotStrip").innerHTML = codes.length
      ? `<div class="pt-dot-strip">${codes.map((c, i) => `${i > 0 ? `<span class="seg"></span>` : ""}<span class="dot"></span><span>${esc(c)}</span>`).join("")}</div>`
      : "";
    const propEl = document.getElementById("ptPrevProposer");
    if (rt.proposedBy && !["Plan Doc","Sheet Idea","Plan"].includes(rt.proposedBy)) {
      propEl.textContent = `Proposed by ${rt.proposedBy}`;
      propEl.classList.remove("hidden");
    } else {
      propEl.classList.add("hidden");
    }
    const hl = resolvePtRouteHighlights(rt);
    const hlBox = document.getElementById("ptPrevHighlights");
    hlBox.className = "grid grid-cols-2 gap-2";
    hlBox.innerHTML = hl.slice(0, 4).map(([title, desc, img], i) => {
      const stopKey = resolvePtStopKey(title);
      const guide = stopKey ? PT_STOP_GUIDES[stopKey] : null;
      const routeEntry = guide && guide.routeEntry && guide.routeEntry[rt.id];
      const thumb = (routeEntry ? guide.photos[routeEntry.photo || 0] : "") || img || (guide ? guide.photos[0] : "");
      if (stopKey) {
        return `
          <button type="button" class="pt-hl-btn rounded-xl overflow-hidden border bg-white/90 flex flex-col text-left" style="border-color: var(--border);" data-open-stop="${esc(stopKey)}">
            <div class="relative h-20 w-full bg-cover bg-center" style="background-image:${thumb ? `url('${esc(thumb)}')` : "linear-gradient(135deg,#0f766e,#d97706)"};">
              <span style="position:absolute;top:5px;left:5px;width:18px;height:18px;border-radius:999px;background:rgba(15,23,42,0.72);color:#fff;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;">${i + 1}</span>
              <span style="position:absolute;bottom:4px;right:5px;padding:1px 6px;border-radius:999px;background:rgba(15,23,42,0.62);color:#fff;font-size:9px;font-weight:700;">Explore →</span>
            </div>
            <div class="px-2 py-1.5 leading-tight w-full">
              <div class="font-bold text-[11px] truncate">${esc(title)}</div>
              <div class="text-[10px] truncate" style="color:var(--muted);">${esc(desc)}</div>
            </div>
          </button>`;
      }
      return `
        <div class="rounded-xl overflow-hidden border bg-white/90 flex flex-col" style="border-color: var(--border);">
          <div class="relative h-20 bg-cover bg-center" style="background-image:${thumb ? `url('${esc(thumb)}')` : "linear-gradient(135deg,#0f766e,#d97706)"};">
            <span style="position:absolute;top:5px;left:5px;width:18px;height:18px;border-radius:999px;background:rgba(15,23,42,0.72);color:#fff;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;">${i + 1}</span>
          </div>
          <div class="px-2 py-1.5 leading-tight">
            <div class="font-bold text-[11px] truncate">${esc(title)}</div>
            <div class="text-[10px] truncate" style="color:var(--muted);">${esc(desc)}</div>
          </div>
        </div>`;
    }).join("");
    hlBox.querySelectorAll("[data-open-stop]").forEach(btn => {
      btn.addEventListener("click", () => openPtStopModal(btn.dataset.openStop, rt.id));
    });

    const voteBtn = document.getElementById("ptPrevVoteBtn");
    voteBtn.classList.toggle("hidden", !isAdult);
    voteBtn.className = `${picked ? "btn-soft" : "btn-primary"} px-4 py-2 text-xs`;
    voteBtn.textContent = picked ? "✓ In My Picks (Remove)" : "Vote for This Route";
    voteBtn.onclick = () => {
      if (!trip.ptR1Decisions) trip.ptR1Decisions = {};
      if (!trip.ptR1Decisions[user.id]) trip.ptR1Decisions[user.id] = { routeIds: [] };
      const d = trip.ptR1Decisions[user.id];
      if (!Array.isArray(d.routeIds)) d.routeIds = [];
      d.routeIds = d.routeIds.includes(rt.id) ? d.routeIds.filter(x => x !== rt.id) : [...d.routeIds, rt.id];
      saveState();
      document.getElementById("ptRoutePreviewModal").classList.add("hidden");
      renderPtR1();
    };

    const delBtn = document.getElementById("ptPrevDeleteBtn");
    const canDel = rt.proposedBy && rt.proposedBy === (user.nickname || user.name);
    delBtn.classList.toggle("hidden", !canDel);
    delBtn.onclick = () => {
      if (!confirm("Remove this proposed route?")) return;
      deletedItemIds.add(rt.id);
      trip.ptRoutes = trip.ptRoutes.filter(x => x.id !== rt.id);
      Object.values(trip.ptR1Decisions || {}).forEach(d => {
        if (Array.isArray(d.routeIds)) d.routeIds = d.routeIds.filter(x => x !== rt.id);
      });
      saveState();
      document.getElementById("ptRoutePreviewModal").classList.add("hidden");
      toast("Route removed.");
      renderPtR1();
    };

    document.getElementById("ptRoutePreviewModal").classList.remove("hidden");
  }

  function renderPtBuilderStops() {
    document.getElementById("ptBldDotPreview").textContent = ptBuilderStops.map(([, c]) => c).join(" → ");
    document.getElementById("ptBldSelectedStops").innerHTML = ptBuilderStops.map(([name], i) => `
      <span class="chip active py-0.5 px-2 text-[11px] flex items-center gap-1">${i + 1}. ${esc(name)} <button type="button" data-bld-rm="${i}" class="opacity-80 hover:opacity-100 ml-0.5">✕</button></span>`
    ).join("");
    document.querySelectorAll("[data-bld-rm]").forEach(b => b.addEventListener("click", () => {
      ptBuilderStops.splice(Number(b.dataset.bldRm), 1);
      renderPtBuilderStops();
    }));
    document.getElementById("ptBldQuickStops").innerHTML = PT_QUICK_STOPS.map(([name, code]) => `
      <button type="button" data-bld-add="${esc(name)}" data-bld-code="${code}" class="chip py-0.5 px-2 text-[10px]">+ ${esc(name)}</button>`
    ).join("");
    document.querySelectorAll("[data-bld-add]").forEach(b => b.addEventListener("click", () => {
      if (ptBuilderStops.length >= 4) { toast("Max 4 stops per route."); return; }
      ptBuilderStops.push([b.dataset.bldAdd, b.dataset.bldCode]);
      renderPtBuilderStops();
    }));
  }

  function openPtRouteBuilder() {
    ptBuilderStops = [["Lisbon", "LIS"], ["Algarve", "FAO"]];
    ["ptBldCustomStop", "ptBldSub", "ptBldH1", "ptBldH2", "ptBldH3", "ptBldH4"].forEach(id => {
      const el = document.getElementById(id); if (el) el.value = "";
    });
    renderPtBuilderStops();
    document.getElementById("ptRouteBuilderModal").classList.remove("hidden");
  }

  function renderPtR2() {
    const trip = getTrip();
    const user = getUser();
    const budget = getR2VoteBudget(user); // 1 for couples, 2 for Funkle, 0 for kids
    const stops = (trip.ptStops && trip.ptStops.length) ? trip.ptStops : ["Lisbon"];
    if (!stops.includes(session.ptStopFilter)) session.ptStopFilter = stops[0];
    const activeStop = session.ptStopFilter;
    if (!trip.ptStays) trip.ptStays = [];
    if (!trip.ptStayVotes) trip.ptStayVotes = {};
    const myVotes = trip.ptStayVotes[user.id] || { stayIds: [] };
    const staysInStop = trip.ptStays.filter(s => s.stop === activeStop);
    const usedInStop = staysInStop.filter(s => (myVotes.stayIds || []).includes(s.id)).length;

    const myR2 = myVotes;
    document.getElementById("panel-r2").innerHTML = `
      <div class="glass-panel panel-fill p-3 sm:p-4 gap-2">
        <div class="flex flex-wrap items-center justify-between gap-2 shrink-0 text-xs">
          <div>
            <span class="font-head text-base sm:text-lg font-bold mr-2">Lock Plan &amp; Stays · ${esc(activeStop)}</span>
            <span style="color: var(--muted);">No prices shown</span>
          </div>
          <span class="glass-sub px-2.5 py-1 font-bold" style="color: var(--primary);">${budget > 0 ? `${usedInStop} / ${budget} pick${budget > 1 ? "s" : ""} here` : "Read-Only Preview"}</span>
        </div>
        <div class="glass-sub p-2 flex flex-wrap items-center justify-between gap-2 text-[11px] shrink-0">
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-bold uppercase text-[10px]" style="color: var(--muted);">Night Split:</span>
            ${[["2a","2A: 3n Algarve"],["2b","2B: 3n Lisbon"],["either","Either"]].map(([v,l]) => `<button type="button" data-r2-lock="extraNight" data-val="${v}" ${budget === 0 ? "disabled" : ""} class="chip py-0.5 px-2 text-[10px] ${myR2.extraNight === v ? "active" : ""}">${l}</button>`).join("")}
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <span class="font-bold uppercase text-[10px]" style="color: var(--muted);">Seville:</span>
            ${[["triana","Triana"],["porvenir","El Porvenir"],["either","Either"]].map(([v,l]) => `<button type="button" data-r2-lock="sevilleVibe" data-val="${v}" ${budget === 0 ? "disabled" : ""} class="chip py-0.5 px-2 text-[10px] ${myR2.sevilleVibe === v ? "active" : ""}">${l}</button>`).join("")}
          </div>
        </div>
        <div class="flex flex-wrap gap-1.5 shrink-0">
          ${stops.map(st => {
            const cnt = trip.ptStays.filter(s => s.stop === st).length;
            return `<button type="button" data-pt-stop="${esc(st)}" class="chip ${st === activeStop ? "active" : ""}">${esc(st)} (${cnt})</button>`;
          }).join("")}
        </div>
        <div class="panel-scroll grid grid-cols-1 md:grid-cols-2 gap-2.5 pr-0.5 text-xs">
          ${staysInStop.map(st => {
            const picked = (myVotes.stayIds || []).includes(st.id);
            return `
              <div class="glass-sub p-3 flex flex-col justify-between gap-2" style="${picked ? "border:2px solid var(--primary);background:rgba(15,118,110,0.08);" : ""}">
                <div class="space-y-1">
                  <div class="flex items-start justify-between gap-2">
                    <div class="font-head text-sm font-bold leading-snug">${esc(st.name)}</div>
                    <span class="text-[10px] px-1.5 py-0.5 rounded bg-white/75 shrink-0" style="color: var(--muted);">${esc(st.proposedBy || "Plan")}</span>
                  </div>
                  <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--primary);">${esc(st.area || "")}</div>
                  <p class="text-[11px] leading-snug" style="color: var(--muted);">${esc(st.desc || "")}</p>
                </div>
                <div class="flex items-center justify-between gap-2 pt-1.5 border-t" style="border-color: var(--border);">
                  ${st.url ? `<a href="${esc(st.url)}" target="_blank" rel="noopener" class="underline font-semibold text-[11px]" style="color: var(--primary);">View stay ↗</a>` : `<span class="text-[10px]" style="color:var(--muted);">No link yet</span>`}
                  ${budget > 0 ? `<button type="button" data-pt-stay-vote="${st.id}" class="${picked ? "btn-primary" : "btn-soft"} px-3 py-1 text-[11px]">${picked ? "✓ Picked" : "Pick"}</button>` : ""}
                </div>
              </div>`;
          }).join("")}
        </div>
        ${budget > 0 ? `
          <div class="glass-sub p-2 flex flex-wrap gap-1.5 items-center text-xs shrink-0">
            <input id="ptNewStayName" type="text" class="field-input py-1 text-xs flex-1 min-w-[130px]" placeholder="Propose a stay in ${esc(activeStop)}..." />
            <input id="ptNewStayUrl" type="url" class="field-input py-1 text-xs w-40" placeholder="Link (optional)" />
            <input id="ptNewStayDesc" type="text" class="field-input py-1 text-xs w-44" placeholder="Why it fits..." />
            <button type="button" id="ptAddStayBtn" class="btn-primary px-3 py-1 text-xs shrink-0">+ Propose</button>
          </div>` : ""}
      </div>`;

    document.querySelectorAll("[data-pt-stop]").forEach(b => b.addEventListener("click", () => { session.ptStopFilter = b.dataset.ptStop; renderPtR2(); }));
    document.querySelectorAll("[data-r2-lock]").forEach(b => b.addEventListener("click", () => {
      if (budget === 0) return;
      if (!trip.ptStayVotes[user.id]) trip.ptStayVotes[user.id] = { stayIds: [] };
      const v = trip.ptStayVotes[user.id];
      v[b.dataset.r2Lock] = v[b.dataset.r2Lock] === b.dataset.val ? "" : b.dataset.val;
      saveState(); renderPtR2();
    }));
    document.querySelectorAll("[data-pt-stay-vote]").forEach(b => b.addEventListener("click", () => {
      if (!trip.ptStayVotes[user.id]) trip.ptStayVotes[user.id] = { stayIds: [] };
      const v = trip.ptStayVotes[user.id];
      const id = b.dataset.ptStayVote;
      if (v.stayIds.includes(id)) {
        v.stayIds = v.stayIds.filter(x => x !== id);
      } else {
        const curInStop = staysInStop.filter(s => v.stayIds.includes(s.id)).length;
        if (curInStop >= budget) { toast(`Max ${budget} pick${budget > 1 ? "s" : ""} per stop.`); return; }
        v.stayIds.push(id);
      }
      saveState(); renderPtR2();
    }));
    const addStay = document.getElementById("ptAddStayBtn");
    if (addStay) addStay.addEventListener("click", () => {
      const name = document.getElementById("ptNewStayName").value.trim();
      if (!name) return;
      const id = "st_" + Date.now();
      trip.ptStays.push({
        id, stop: activeStop, name,
        area: `${activeStop} · Proposed`,
        url: document.getElementById("ptNewStayUrl").value.trim(),
        desc: document.getElementById("ptNewStayDesc").value.trim(),
        proposedBy: user.nickname || user.name
      });
      saveState(); toast("Stay proposed!"); renderPtR2();
    });
  }

  function renderPtR3() {
    const trip = getTrip();
    const user = getUser();
    const canVote = user.role === "adult" || user.role === "kid_8plus";
    if (!trip.r3Options) trip.r3Options = [];
    if (!trip.r3Votes) trip.r3Votes = {};
    if (!trip.ptExpIdeas) trip.ptExpIdeas = [];
    const myVote = trip.r3Votes[user.id] || { tracks: {}, favorites: [], quote: "" };

    document.getElementById("panel-r3").innerHTML = `
      <div class="glass-panel panel-fill p-3 sm:p-4 gap-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
          <div>
            <span class="font-head text-base sm:text-lg font-bold mr-2">Experiences · A | B</span>
            <span style="color: var(--good); font-weight: 700;">Adults + Kids 8+ Equal</span>
          </div>
          <span class="glass-sub px-2.5 py-1 font-semibold">${canVote ? "Pick A or B + ★ Top" : "Preview (<8)"}</span>
        </div>
        <div class="panel-scroll space-y-2.5 pr-0.5 text-xs">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
            ${trip.r3Options.map(loc => {
              const pickedTrack = (myVote.tracks || {})[loc.id] || "";
              const isFav = (myVote.favorites || []).includes(loc.id);
              return `
                <div class="glass-sub p-3 space-y-2" style="${isFav ? "border:2px solid var(--primary);" : ""}">
                  <div class="flex items-center justify-between gap-2">
                    <div class="flex items-center gap-1.5 font-head text-sm font-bold"><span>${loc.emoji || "📍"}</span><span>${esc(loc.name)}</span></div>
                    ${canVote ? `<button type="button" data-r3-fav="${loc.id}" class="btn-soft px-2 py-0.5 text-[11px]" style="${isFav ? "background:var(--primary);color:var(--primary-fg);border-color:var(--primary);" : ""}">${isFav ? "★ Top" : "☆ Top"}</button>` : ""}
                  </div>
                  <div class="space-y-1.5">
                    <button type="button" data-r3-track="${loc.id}" data-val="A" ${!canVote ? "disabled" : ""} class="w-full text-left bg-white/80 rounded-xl px-2.5 py-2 border transition" style="${pickedTrack === "A" ? "border:2px solid var(--primary);background:rgba(15,118,110,0.08);" : "border-color:var(--border);"}">
                      <div class="text-[10px] font-bold uppercase" style="color: var(--primary);">Option A ${pickedTrack === "A" ? "✓" : ""}</div>
                      <div>${esc(loc.optionA || "")}</div>
                    </button>
                    <button type="button" data-r3-track="${loc.id}" data-val="B" ${!canVote ? "disabled" : ""} class="w-full text-left bg-white/80 rounded-xl px-2.5 py-2 border transition" style="${pickedTrack === "B" ? "border:2px solid var(--accent);background:var(--accent-soft);" : "border-color:var(--border);"}">
                      <div class="text-[10px] font-bold uppercase" style="color: var(--accent);">Option B ${pickedTrack === "B" ? "✓" : ""}</div>
                      <div>${esc(loc.optionB || "")}</div>
                    </button>
                  </div>
                </div>`;
            }).join("")}
          </div>
          ${trip.ptExpIdeas.length ? `
            <div class="glass-sub p-2.5 space-y-1">
              <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Proposed Experience Ideas</div>
              <div class="flex flex-wrap gap-1.5">
                ${trip.ptExpIdeas.map(e => `<span class="bg-white/85 border rounded-full px-2.5 py-0.5 text-[11px]" style="border-color:var(--border);"><strong>${esc(e.stop)}:</strong> ${esc(e.text)} <span class="opacity-60">(${esc(e.proposedBy)})</span></span>`).join("")}
              </div>
            </div>` : ""}
        </div>
        ${canVote ? `
          <div class="glass-sub p-2 flex flex-wrap gap-1.5 items-center text-xs shrink-0">
            <select id="ptExpStop" class="field-input py-1 text-xs w-28">
              ${(trip.ptStops || ["Lisbon"]).map(s => `<option value="${esc(s)}">${esc(s)}</option>`).join("")}
            </select>
            <input id="ptExpText" type="text" class="field-input py-1 text-xs flex-1 min-w-[150px]" placeholder="Propose an activity or experience..." />
            <button type="button" id="ptAddExpBtn" class="btn-primary px-3 py-1 text-xs shrink-0">+ Propose</button>
          </div>` : ""}
      </div>`;

    const ensureV = () => {
      if (!trip.r3Votes[user.id]) trip.r3Votes[user.id] = { tracks: {}, favorites: [], quote: "" };
      if (!trip.r3Votes[user.id].tracks) trip.r3Votes[user.id].tracks = {};
      if (!trip.r3Votes[user.id].favorites) trip.r3Votes[user.id].favorites = [];
      return trip.r3Votes[user.id];
    };
    document.querySelectorAll("[data-r3-track]").forEach(b => b.addEventListener("click", () => {
      const v = ensureV(); const id = b.dataset.r3Track;
      v.tracks[id] = v.tracks[id] === b.dataset.val ? "" : b.dataset.val;
      saveState(); renderPtR3();
    }));
    document.querySelectorAll("[data-r3-fav]").forEach(b => b.addEventListener("click", () => {
      const v = ensureV(); const id = b.dataset.r3Fav;
      v.favorites = v.favorites.includes(id) ? v.favorites.filter(x => x !== id) : [...v.favorites, id];
      saveState(); renderPtR3();
    }));
    const addExp = document.getElementById("ptAddExpBtn");
    if (addExp) addExp.addEventListener("click", () => {
      const text = document.getElementById("ptExpText").value.trim();
      if (!text) return;
      trip.ptExpIdeas.push({ id: "exp_" + Date.now(), stop: document.getElementById("ptExpStop").value, text, proposedBy: user.nickname || user.name });
      saveState(); toast("Idea proposed!"); renderPtR3();
    });
  }

  // ===================== ROUND 5: OUTLINE (WINNING LOCATION × 2–3 ITINERARY OUTLINES, ADULTS-ONLY) =====================
  function renderR5() {
    const trip = getTrip();
    const targetId = (trip.template === "anchored4") ? "panel-r4" : "panel-r5";
    const user = getUser();
    const isAdult = user.role === "adult";
    if (!trip.r5Options) trip.r5Options = [];
    if (!trip.r5Votes) trip.r5Votes = {};
    const myVote = trip.r5Votes[user.id] || { optionId: null, anyOk: false, note: "" };

    document.getElementById(targetId).innerHTML = `
      <div class="glass-panel p-3 sm:p-4 flex flex-wrap items-center justify-between gap-2 text-xs shrink-0">
        <div>
          <span class="font-head text-base sm:text-lg font-bold mr-2">${trip.r5WinningLocation ? esc(trip.r5WinningLocation) : "Winning Location"} · Outlines</span>
        </div>
        <span class="glass-sub px-2.5 py-1 font-semibold">${isAdult ? "Adults-Only Final Vote" : "Read-Only Preview"}</span>
      </div>
      ${trip.r5Options.length === 0 ? `<div class="glass-panel p-6 text-center text-sm" style="color: var(--muted);">Round 5 outlines aren't built yet. Admins can set the winning location and add 2–3 itinerary outlines in <strong>Admin (⚙) → Builder</strong>.</div>` : `
        <div class="panel-scroll grid grid-cols-1 ${trip.r5Options.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"} gap-3 pr-0.5">
          ${trip.r5Options.map(it => {
            const picked = myVote.optionId === it.id;
            return `
              <div class="glass-panel p-3.5 space-y-2.5" style="${picked && isAdult ? "border:2px solid var(--primary);" : ""}">
                <div>
                  <div class="text-xl">${it.emoji || "🗺️"}</div>
                  <h3 class="font-head text-lg font-bold">${esc(it.name)}</h3>
                  <p class="text-[11px]" style="color: var(--muted);">${esc(it.sub || "")}</p>
                </div>
                <div class="grid grid-cols-2 gap-1 text-[10px]">
                  <div class="glass-sub p-1.5"><strong>Pace/Travel:</strong> ${esc(it.travel || "TBD")}</div>
                  <div class="glass-sub p-1.5"><strong>Lodging:</strong> ${esc(it.lodging || "TBD")}</div>
                </div>
                <div class="space-y-1 text-xs">
                  ${(it.days || []).map(([d, t]) => `<div class="glass-sub px-2.5 py-1 flex gap-2"><strong class="w-12 shrink-0" style="color:var(--primary);">${esc(d)}</strong><span>${esc(t)}</span></div>`).join("")}
                </div>
                ${isAdult && trip.status !== "archived" ? `<button type="button" data-r5-pick="${it.id}" class="${picked ? "btn-primary" : "btn-soft"} w-full py-2 text-xs">${picked ? "✓ My Final Outline" : "Vote for This Outline"}</button>` : ""}
              </div>`;
          }).join("")}
        </div>
        ${isAdult && trip.status !== "archived" ? `
          <div class="glass-panel p-2.5 flex flex-wrap items-center gap-2 text-xs shrink-0">
            <label class="flex items-center gap-1.5 font-semibold cursor-pointer">
              <input id="r5AnyOk" type="checkbox" ${myVote.anyOk ? "checked" : ""} />
              <span>I can make any work</span>
            </label>
            <input id="r5NoteInput" type="text" class="field-input flex-1 min-w-[160px] py-1.5 text-xs" value="${esc(myVote.note || "")}" placeholder="Private final sign-off note for Admin..." />
            <button type="button" id="saveR5NoteBtn" class="btn-primary px-3.5 py-1.5 text-xs">Save</button>
          </div>` : ""}
      `}
    `;

    const ensureV = () => {
      if (!trip.r5Votes) trip.r5Votes = {};
      if (!trip.r5Votes[user.id]) trip.r5Votes[user.id] = { optionId: null, anyOk: false, note: "" };
      return trip.r5Votes[user.id];
    };
    document.querySelectorAll("[data-r5-pick]").forEach(b => b.addEventListener("click", () => {
      ensureV().optionId = b.dataset.r5Pick; saveState(); toast("Final outline vote saved!"); renderR5();
    }));
    const ao = document.getElementById("r5AnyOk");
    if (ao) ao.addEventListener("change", () => { ensureV().anyOk = ao.checked; saveState(); });
    const sn = document.getElementById("saveR5NoteBtn");
    if (sn) sn.addEventListener("click", () => { ensureV().note = document.getElementById("r5NoteInput").value.trim(); saveState(); toast("Sign-off note saved!"); });
  }

  // ===================== ADMIN (DIGEST + BUILDER + FAMILIES + THEMES + HEATMAP) =====================
  function renderAdmin() {
    const trip = getTrip();
    let bodyHtml = "";

    if (!["rounds", "digest", "builder", "families"].includes(session.adminTab)) session.adminTab = "rounds";
    if (!session.adminDigestView) session.adminDigestView = "summary";

    if (session.adminTab === "rounds") {
      const roundDefs = getTripRoundDefs(trip);
      const allowedM = getAllowedMonths(trip);
      bodyHtml = `
        <div class="glass-panel p-2.5 sm:p-5 space-y-2 sm:space-y-3 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="font-head text-base sm:text-lg font-bold">Manage Vacations &amp; Rounds</h3>
            <span class="glass-sub px-2.5 py-0.5 font-semibold text-[11px]" style="color: var(--primary);">${state.trips.length} vacations</span>
          </div>
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-2 sm:gap-3 items-start">
            <!-- Left column: Active trip, rounds Open/Reveal pill toggles, invited households -->
            <div class="space-y-2">
              <div class="glass-sub p-2.5 sm:p-3 space-y-1.5">
                <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Active Vacation</div>
                <div class="flex flex-wrap gap-1.5">
                  ${state.trips.map(t => `<button type="button" data-adm-trip="${t.id}" class="chip py-0.5 px-2.5 text-[11px] ${t.id === trip.id ? "active" : ""}">${esc(t.title)}${t.template === "anchored4" ? " · 4R" : " · 5R"}${t.status === "archived" ? " 📦" : ""}</button>`).join("")}
                </div>
              </div>
              <div class="glass-sub p-2.5 sm:p-3 space-y-1.5">
                <div class="flex items-center justify-between gap-2">
                  <span class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Rounds · Open &amp; Reveal</span>
                  <span class="text-[10px]" style="color: var(--muted);">${trip.template === "anchored4" ? "4R Anchored" : "5R Full"}</span>
                </div>
                <div class="space-y-1">
                  ${roundDefs.map(([rk, label]) => {
                    const isOpen = Boolean(trip.rounds[rk]?.open);
                    const isRev = Boolean(trip.rounds[rk]?.revealed);
                    return `
                      <div class="flex items-center justify-between gap-2 px-2 py-1 rounded-lg bg-white/75 border" style="border-color: var(--border);">
                        <span class="font-bold truncate text-[11px]">${esc(label)}</span>
                        <div class="flex gap-1 shrink-0">
                          <button type="button" data-round-open-btn="${rk}" class="chip py-0.5 px-2 text-[10px] ${isOpen ? "active" : ""}">${isOpen ? "Open" : "Locked"}</button>
                          <button type="button" data-round-reveal-btn="${rk}" class="chip py-0.5 px-2 text-[10px] ${isRev ? "active" : ""}">${isRev ? "Revealed" : "Hidden"}</button>
                        </div>
                      </div>`;
                  }).join("")}
                </div>
              </div>
              <div class="glass-sub p-2.5 sm:p-3 space-y-1.5">
                <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Invited Households (${(trip.invitedHouseholds || []).length})</div>
                <div class="flex flex-wrap gap-1.5">
                  ${state.households.map(hh => {
                    const on = (trip.invitedHouseholds || []).includes(hh.id);
                    return `<button type="button" data-inv-hh="${hh.id}" class="chip py-0.5 px-2 text-[11px] ${on ? "active" : ""}">${on ? "✓ " : ""}${esc(hh.name)}</button>`;
                  }).join("")}
                </div>
              </div>
            </div>

            <!-- Right column: Calendar months, season window, collapsible New Trip & Backend Sync -->
            <div class="space-y-2.5">
              <div class="glass-sub p-3 space-y-2">
                <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Calendar Months (${allowedM.map(i => MONTHS[i].slice(0, 3)).join(", ")})</div>
                <div class="grid grid-cols-6 gap-1">
                  ${MONTHS.map((mn, i) => {
                    const on = allowedM.includes(i);
                    return `<button type="button" data-trip-month="${i}" class="chip py-1 px-1 text-[10px] text-center justify-center ${on ? "active" : ""}">${mn.slice(0, 3)}</button>`;
                  }).join("")}
                </div>
              </div>
              <div class="glass-sub p-3 space-y-1.5">
                <label for="adminSeasonInput" class="block text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">Season / Window Label</label>
                <input id="adminSeasonInput" type="text" class="field-input py-1.5 text-xs" value="${esc(trip.lockedSeason || "")}" />
              </div>

              <details class="glass-sub p-3 group">
                <summary class="font-bold cursor-pointer list-none flex items-center justify-between" style="color: var(--primary);">
                  <span>+ Kick Off a New Vacation</span>
                  <span class="text-[10px] opacity-70">Toggle ▾</span>
                </summary>
                <div class="space-y-2 pt-2.5 mt-2 border-t" style="border-color: var(--border);">
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    <input id="newTripTitle" type="text" class="field-input py-1 text-xs" placeholder="Trip name (e.g. Ski 2028)" />
                    <select id="newTripTemplate" class="field-input py-1 text-xs">
                      <option value="standard5">5-Round Brainstorm</option>
                      <option value="anchored4">4-Round Anchored</option>
                    </select>
                    <input id="newTripYear" type="number" class="field-input py-1 text-xs" value="2028" min="2027" max="2032" />
                  </div>
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <div class="flex flex-wrap gap-2">
                      ${state.households.map(hh => `<label class="flex items-center gap-1 text-[11px] cursor-pointer"><input type="checkbox" data-new-trip-hh="${hh.id}" checked /> ${esc(hh.name)}</label>`).join("")}
                    </div>
                    <button type="button" id="adminNewTripBtn" class="btn-primary px-3.5 py-1.5 text-xs shrink-0">+ Create</button>
                  </div>
                </div>
              </details>

              <details class="glass-sub p-3">
                <summary class="font-bold cursor-pointer list-none flex items-center justify-between" style="color: var(--muted);">
                  <span>Connection &amp; Reset (Cloudflare D1)</span>
                  <span class="text-[10px] opacity-70">Toggle ▾</span>
                </summary>
                <div class="space-y-2 pt-2.5 mt-2 border-t" style="border-color: var(--border);">
                  <input id="adminApiUrl" type="url" class="field-input py-1 text-xs" value="${esc(state.settings.apiUrl)}" placeholder="https://bulawsen-vacay-api.law3469.workers.dev" />
                  <div class="flex gap-2">
                    <button type="button" id="saveApiBtn" class="btn-primary px-3.5 py-1.5 text-xs">Save URL</button>
                    <button type="button" id="resetDemoBtn" class="btn-soft px-3.5 py-1.5 text-xs" style="color: var(--bad);">Wipe Local Data</button>
                  </div>
                </div>
              </details>
            </div>
          </div>
        </div>`;
    }

    if (session.adminTab === "digest" && trip.template === "anchored4") {
      const invitedAdults = state.roster.filter(p => p.role === "adult" && (trip.invitedHouseholds || []).includes(p.householdId));
      const decs = trip.ptR1Decisions || {};
      const avStack = (ids) => {
        if (!ids.length) return `<span style="color:var(--muted);">—</span>`;
        return `<span class="pt-avatar-stack">${ids.map(id => {
          const p = state.roster.find(x => x.id === id);
          if (!p) return "";
          return isImgAvatar(p.avatar)
            ? `<img src="${esc(p.avatar)}" alt="${esc(p.nickname || p.name)}" title="${esc(p.nickname || p.name)}" />`
            : `<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-[10px]" title="${esc(p.nickname || p.name)}">${esc(p.avatar || "🧑")}</span>`;
        }).join("")}</span>`;
      };
      const rowGroup = (field, opts, isArr = false) => opts.map(([val, lbl]) => {
        const who = Object.entries(decs).filter(([, d]) => d && (isArr ? (d[field] || []).includes(val) : d[field] === val)).map(([uid]) => uid);
        return `<div class="flex items-center justify-between gap-2"><span>${esc(lbl)}</span><span class="flex items-center gap-1.5 shrink-0">${avStack(who)}<strong>${who.length}</strong></span></div>`;
      }).join("");
      const notes = Object.entries(decs).filter(([, d]) => d && (d.paceNote || d.note)).map(([uid, d]) => {
        const p = state.roster.find(x => x.id === uid);
        const parts = [];
        if (d.paceNote) parts.push(`Pace: ${d.paceNote}`);
        if (d.note) parts.push(`Lodging: ${d.note}`);
        return `<div><strong>${esc(p ? (p.nickname || p.name) : uid)}:</strong> ${esc(parts.join(" · "))}</div>`;
      }).join("");
      const funklePerson = state.roster.find(p => p.householdId === "bro");
      const funkleDec = funklePerson ? (decs[funklePerson.id] || {}) : {};
      const respondedAdults = invitedAdults.filter(p => decs[p.id]).length;
      const expKeys = [
        ["beach","Beaches"],["caves","Sea Caves"],["boat","Boat & Sailing"],
        ["castles","Castles"],["towns","Old Towns"],["pools","Resort Pools"],
        ["thermal","Hot Springs"],["hiking","Cliffs & Nature"],["food","Food & Tapas"],
        ["museums","Museums & Art"],["shows","Live Shows"],["easter","Easter Trad."],
        ["animals","Whales & Wild."],["aquarium","Aquariums"],["parks","Playgrounds"],
        ["island","Island Day"],["trains","Trains & Trams"],["relax","Relax & Unplug"]
      ];
      const adultStatusStrip = invitedAdults.map(p => {
        const done = Boolean(decs[p.id]);
        const av = isImgAvatar(p.avatar)
          ? `<img src="${esc(p.avatar)}" alt="${esc(p.nickname || p.name)}" class="w-5 h-5 rounded-full object-cover" />`
          : `<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-[10px]">${esc(p.avatar || "🧑")}</span>`;
        return `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-white/80 border text-[10px] font-semibold" style="border-color:${done ? "rgba(15,118,110,0.35)" : "var(--border)"};opacity:${done ? "1" : "0.52"};" title="${esc(p.nickname || p.name)}">${av}<span>${esc(p.nickname || p.name)}</span>${done ? `<span style="color:var(--good);">✓</span>` : ""}</span>`;
      }).join("");
      bodyHtml = `
        <div class="glass-panel p-5 space-y-3.5 text-xs">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="font-head text-lg font-bold">${esc(trip.title)} · Round 1 Digest</h3>
            <span class="glass-sub px-2.5 py-1 font-bold" style="color: var(--primary);">${respondedAdults} / ${invitedAdults.length} adults responded</span>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">${adultStatusStrip}</div>
          ${(funkleDec.birthdayText || (funkleDec.birthdayVibe || []).length) ? `
            <div class="glass-sub p-3 space-y-1" style="border:1.5px solid rgba(217,119,6,0.4);background:rgba(217,119,6,0.06);">
              <div class="font-bold uppercase" style="color:#9a3412;">Funkle's 29th Birthday Wishes (Admin View)</div>
              ${(funkleDec.birthdayVibe || []).length ? `<div><strong>Vibes:</strong> ${esc(funkleDec.birthdayVibe.join(", "))}</div>` : ""}
              ${funkleDec.birthdayText ? `<div><strong>Note:</strong> ${esc(funkleDec.birthdayText)}</div>` : ""}
            </div>` : ""}
          <div class="glass-sub p-3 space-y-1.5">
            <div class="font-bold uppercase" style="color:var(--muted);">Route Votes &amp; Vetoes</div>
            ${(trip.ptRoutes || []).map(rt => {
              const who = Object.entries(decs).filter(([, d]) => (d?.routeIds || []).includes(rt.id)).map(([uid]) => uid);
              const vetoWho = Object.entries(decs).filter(([, d]) => (d?.routeVetoes || []).includes(rt.id)).map(([uid]) => uid);
              return `<div class="flex items-center justify-between gap-2"><span class="truncate">${esc(rt.name)}</span><span class="flex items-center gap-2 shrink-0"><span class="flex items-center gap-1" style="color:var(--good);">${avStack(who)}<strong>+${who.length}</strong></span>${vetoWho.length ? `<span class="flex items-center gap-1" style="color:var(--bad);">${avStack(vetoWho)}<strong>-${vetoWho.length}</strong></span>` : ""}</span></div>`;
            }).join("")}
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 items-start">
            <div class="glass-sub p-3 space-y-1.5"><div class="font-bold uppercase" style="color:var(--muted);">Experiences (Adults + Kids)</div>${rowGroup("experiences", expKeys, true)}</div>
            <div class="glass-sub p-3 space-y-1.5">
              <div class="font-bold uppercase" style="color:var(--muted);">Pace &amp; Rhythm</div>
              ${rowGroup("pace", [["relaxed","Relaxed"],["balanced","Balanced"],["see_all","See-it-all"]])}
              <div class="pt-1 border-t" style="border-color:var(--border);">${rowGroup("rhythm", [["early","Early risers"],["rest","Afternoon rest"],["carfree","Car-free"]], true)}</div>
            </div>
            <div class="glass-sub p-3 space-y-1.5">
              <div class="font-bold uppercase" style="color:var(--bad);">Please Skip (Vetoes)</div>
              ${rowGroup("vetoes", [["mid_flight","Mid-trip flights"],["long_drive","Long drives"],["late_crowds","Late crowds"],["stairs","Steep hills/stairs"],["packed","Packed schedules"],["borders","Border crossings"]], true)}
            </div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3 items-start">
            <div class="glass-sub p-3 space-y-1.5"><div class="font-bold uppercase" style="color:var(--muted);">Lodging Style</div>${rowGroup("lodgingStyle", [["together","4-BR Together"],["hotels","Hotels"],["mix","Mix"]])}</div>
            <div class="glass-sub p-3 space-y-1.5"><div class="font-bold uppercase" style="color:var(--muted);">Lodging Must-Haves</div>${rowGroup("mustHaves", [["washer","Washer/dryer"],["heated_pool","Heated pool"],["baths","3–4+ baths"],["parks","Near parks"],["quiet","Quiet bedrooms"]], true)}</div>
            <div class="glass-sub p-3 space-y-1.5"><div class="font-bold uppercase" style="color:var(--muted);">Arrival Flexibility</div>${rowGroup("arrivalFlex", [["early","Mar 19 early"],["standard","Mar 20–Apr 3"],["late","Can stay later"]])}</div>
          </div>
          ${(() => {
            const heartMap = {};
            Object.entries(decs).forEach(([uid, d]) => {
              (d?.heartedActivities || []).forEach(key => {
                if (!heartMap[key]) heartMap[key] = [];
                if (!heartMap[key].includes(uid)) heartMap[key].push(uid);
              });
            });
            const entries = Object.entries(heartMap).sort((a, b) => b[1].length - a[1].length || a[0].localeCompare(b[0]));
            if (!entries.length) return "";
            const consensus = entries.filter(([, who]) => who.length >= 2);
            const byCity = {};
            entries.forEach(([key, who]) => {
              const [sk, ...rest] = key.split(":");
              if (!byCity[sk]) byCity[sk] = { title: (PT_STOP_GUIDES[sk] && PT_STOP_GUIDES[sk].title) || sk, items: [], totalHearts: 0 };
              byCity[sk].items.push({ label: rest.join(":"), who });
              byCity[sk].totalHearts += who.length;
            });
            const cityGroups = Object.values(byCity).sort((a, b) => b.totalHearts - a.totalHearts || a.title.localeCompare(b.title));
            return `
              <div class="glass-sub p-3 space-y-2.5">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="font-bold uppercase" style="color:#be123c;">♥ Hearted City Activities (${entries.length} unique)</div>
                  ${consensus.length ? `<span class="text-[10px] font-bold px-2 py-0.5 rounded-full" style="background:rgba(190,18,60,0.1);color:#be123c;">${consensus.length} shared match${consensus.length === 1 ? "" : "es"}</span>` : ""}
                </div>
                ${consensus.length ? `
                  <div class="space-y-1 pb-2 border-b" style="border-color:var(--border);">
                    <div class="text-[10px] font-bold uppercase" style="color:var(--muted);">Top Consensus (2+ hearts)</div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
                      ${consensus.map(([key, who]) => {
                        const [sk, ...rest] = key.split(":");
                        const cityLbl = (PT_STOP_GUIDES[sk] && PT_STOP_GUIDES[sk].title) || sk;
                        return `<div class="flex items-center justify-between gap-2"><span class="truncate"><strong>${esc(cityLbl)}:</strong> ${esc(rest.join(":"))}</span><span class="flex items-center gap-1.5 shrink-0">${avStack(who)}<strong style="color:#be123c;">♥ ${who.length}</strong></span></div>`;
                      }).join("")}
                    </div>
                  </div>` : ""}
                <div class="space-y-1">
                  <div class="text-[10px] font-bold uppercase" style="color:var(--muted);">Browse by City</div>
                  <div class="grid grid-cols-1 md:grid-cols-2 gap-1.5">
                    ${cityGroups.map(g => `
                      <details class="rounded-lg bg-white/65 border px-2.5 py-1.5" style="border-color:var(--border);">
                        <summary class="cursor-pointer font-semibold flex items-center justify-between gap-2 select-none">
                          <span>${esc(g.title)} <span class="text-[10px] font-normal" style="color:var(--muted);">(${g.items.length})</span></span>
                          <span class="text-[10px] font-bold" style="color:#be123c;">♥ ${g.totalHearts}</span>
                        </summary>
                        <div class="pt-1.5 space-y-1 border-t mt-1.5" style="border-color:var(--border);">
                          ${g.items.map(it => `<div class="flex items-center justify-between gap-2 text-[11px]"><span class="truncate">${esc(it.label)}</span><span class="flex items-center gap-1 shrink-0">${avStack(it.who)}<strong style="color:#be123c;">♥${it.who.length}</strong></span></div>`).join("")}
                        </div>
                      </details>`).join("")}
                  </div>
                </div>
              </div>`;
          })()}
          ${(trip.ptR1ExpIdeas || []).length ? `<div class="glass-sub p-3 space-y-1"><div class="font-bold uppercase" style="color:var(--muted);">Family Experience Wishes</div>${trip.ptR1ExpIdeas.map(w => `<div><strong>${esc(w.by)}:</strong> ${esc(w.text)}</div>`).join("")}</div>` : ""}
          ${notes ? `<div class="glass-sub p-3 space-y-1"><div class="font-bold uppercase" style="color:var(--muted);">Adult Notes</div>${notes}</div>` : ""}
          ${(() => {
            if (!trip.rounds?.r2?.open) {
              return `
                <div class="glass-sub p-3 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div class="font-bold uppercase" style="color:var(--muted);">Round 2 · Stays Summary</div>
                    <div class="text-[11px]" style="color:var(--muted);">🔒 <strong>2. Lock &amp; Stays is Locked</strong> — Waiting until Round 1 wraps up to unlock.</div>
                  </div>
                </div>`;
            }
            const sv = trip.ptStayVotes || {};
            const stays = trip.ptStays || [];
            const stayRows = stays.map(s => {
              const ids = Object.entries(sv).filter(([, v]) => (v?.stayIds || []).includes(s.id)).map(([uid]) => uid);
              return { s, ids };
            }).filter(r => r.ids.length).sort((a, b) => b.ids.length - a.ids.length);
            return `
              <div class="glass-sub p-3 space-y-1.5">
                <div class="font-bold uppercase" style="color:var(--muted);">Round 2 · Stays Summary</div>
                ${stayRows.length ? stayRows.map(r => `<div class="flex items-center justify-between gap-2 text-[11px]"><span class="truncate"><strong>${esc(r.s.stop || "")}:</strong> ${esc(r.s.name || r.s.id)}</span><span class="flex items-center gap-1 shrink-0" style="color:#be123c;">${avStack(r.ids)}<strong>♥${r.ids.length}</strong></span></div>`).join("") : `<div style="color:var(--muted);">No stay votes yet.</div>`}
              </div>`;
          })()}
        </div>`;
    } else if (session.adminTab === "digest") {
      const avgLen = getAvgTripLength(trip);
      const housingCounts = {}, featureCounts = {}, kidVibeCounts = {};
      const gtCounts = {}, gaCounts = {}, stopsCounts = {}, vetoCounts = {};
      let passportYes = 0, travelResp = 0;
      const links = [];
      Object.entries(trip.r1Surveys || {}).forEach(([hhId, s]) => {
        (s.housingStyles || []).forEach(k => housingCounts[k] = (housingCounts[k] || 0) + 1);
        (s.lodgingFeatures || []).forEach(k => featureCounts[k] = (featureCounts[k] || 0) + 1);
        if (s.inspirationLink) links.push({ hh: getHousehold(hhId).name, url: s.inspirationLink });
      });
      Object.values(trip.r1KidIdeas || {}).forEach(kd => (kd.vibes || []).forEach(k => kidVibeCounts[k] = (kidVibeCounts[k] || 0) + 1));
      const adultTotal = state.roster.filter(p => p.role === "adult").length;
      Object.values(trip.r1TravelByAdult || {}).forEach(t => {
        if (!t) return;
        travelResp++;
        if (t.passportOk) passportYes++;
        (t.gettingThere || []).forEach(k => gtCounts[k] = (gtCounts[k] || 0) + 1);
        (t.gettingAround || []).forEach(k => gaCounts[k] = (gaCounts[k] || 0) + 1);
        if (t.maxStops) stopsCounts[t.maxStops] = (stopsCounts[t.maxStops] || 0) + 1;
        (t.betweenVeto || []).forEach(k => vetoCounts[k] = (vetoCounts[k] || 0) + 1);
      });
      const labelFor = (list, key) => (list.find(x => x.key === key)?.label || key);
      const fmtCounts = (obj, list) => Object.entries(obj).sort((a,b) => b[1]-a[1]).map(([k,c]) => `<div>${esc(list ? labelFor(list, k) : k)}: <strong>${c}</strong></div>`).join("") || `<span style="color:var(--muted);">No data yet</span>`;

      bodyHtml = `
        <div class="glass-panel p-5 space-y-4 text-xs">
          <h3 class="font-head text-lg font-bold">Round 1 Summary Digest</h3>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div class="glass-sub p-3"><div style="color:var(--muted);">Ready for R2</div><div class="text-lg font-bold">${state.households.filter(h => trip.r1Surveys[h.id]?.readyForR2).length} / ${state.households.length}</div></div>
            <div class="glass-sub p-3"><div style="color:var(--muted);">Avg Trip Length</div><div class="text-lg font-bold">${avgLen ? `${avgLen}d` : "—"}</div></div>
            <div class="glass-sub p-3"><div style="color:var(--muted);">Adults Travel Logged</div><div class="text-lg font-bold">${travelResp} / ${adultTotal}</div></div>
            <div class="glass-sub p-3"><div style="color:var(--muted);">Passport OK</div><div class="text-lg font-bold">${passportYes} / ${travelResp || adultTotal}</div></div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div class="glass-sub p-3 space-y-1"><div class="font-bold uppercase" style="color:var(--muted);">Top Housing Styles</div>${fmtCounts(housingCounts, HOUSING_STYLES)}</div>
            <div class="glass-sub p-3 space-y-1"><div class="font-bold uppercase" style="color:var(--muted);">Top Features</div>${fmtCounts(featureCounts, LODGING_FEATURES)}</div>
            <div class="glass-sub p-3 space-y-1"><div class="font-bold uppercase" style="color:var(--muted);">Experiences Tally</div>${fmtCounts(kidVibeCounts, KID_VIBES)}</div>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
            <div class="glass-sub p-3 space-y-1"><div class="font-bold uppercase" style="color:var(--muted);">Getting There (Agg.)</div>${fmtCounts(gtCounts, GETTING_THERE_OPTS)}</div>
            <div class="glass-sub p-3 space-y-1"><div class="font-bold uppercase" style="color:var(--muted);">Getting Around (Agg.)</div>${fmtCounts(gaCounts, GETTING_AROUND_OPTS)}</div>
            <div class="glass-sub p-3 space-y-1"><div class="font-bold uppercase" style="color:var(--muted);">Max Stay Locations (Agg.)</div>${fmtCounts(stopsCounts, null)}</div>
            <div class="glass-sub p-3 space-y-1"><div class="font-bold uppercase" style="color:var(--bad);">Between-Stop Vetoes</div>${fmtCounts(vetoCounts, BETWEEN_VETO_OPTS)}</div>
          </div>
          ${(() => {
            const locMap = {};
            Object.entries(trip.r1TravelByAdult || {}).forEach(([uid, t]) => {
              const lv = t?.locationVotes || {};
              Object.entries(lv).forEach(([locKey, v]) => {
                if (v !== "heart" && v !== "up" && v !== "neutral" && v !== "down") return;
                if (!locMap[locKey]) {
                  const [ck, ...rest] = locKey.split(":");
                  const cObj = SUMMER_CONCEPTS.find(x => x.key === ck);
                  locMap[locKey] = { concept: cObj ? cObj.title : ck, name: rest.join(":"), heart: [], up: [], neutral: [], down: [] };
                }
                if (!locMap[locKey][v].includes(uid)) locMap[locKey][v].push(uid);
              });
            });
            const avRow = (ids) => ids.length ? `<span class="pt-avatar-stack">${ids.map(id => {
              const p = state.roster.find(x => x.id === id);
              if (!p) return "";
              return isImgAvatar(p.avatar)
                ? `<img src="${esc(p.avatar)}" alt="${esc(p.nickname || p.name)}" title="${esc(p.nickname || p.name)}" />`
                : `<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-[10px]" title="${esc(p.nickname || p.name)}">${esc(p.avatar || "🧑")}</span>`;
            }).join("")}</span>` : "";
            const rows = Object.values(locMap)
              .map(r => ({ ...r, score: r.heart.length * 2 + r.up.length - r.down.length }))
              .sort((a, b) => b.score - a.score || b.heart.length - a.heart.length || a.name.localeCompare(b.name));
            if (!rows.length) return "";
            return `
              <div class="glass-sub p-3 space-y-1.5">
                <div class="font-bold uppercase" style="color:var(--muted);">Favorite Summer Locations (R1 Pace · for Round 2)</div>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1.5">
                  ${rows.map(r => `
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <span class="truncate"><strong class="font-semibold">${esc(r.name)}</strong> <span class="text-[10px]" style="color:var(--muted);">· ${esc(r.concept)}</span></span>
                      <span class="flex items-center gap-2 shrink-0 text-[11px]">
                        ${r.heart.length ? `<span class="flex items-center gap-1" style="color:#be123c;">${avRow(r.heart)}<strong>❤️${r.heart.length}</strong></span>` : ""}
                        ${r.up.length ? `<span class="flex items-center gap-1" style="color:#047857;">${avRow(r.up)}<strong>👍${r.up.length}</strong></span>` : ""}
                        ${r.neutral.length ? `<span class="flex items-center gap-1" style="color:#475569;">${avRow(r.neutral)}<strong>🤷${r.neutral.length}</strong></span>` : ""}
                        ${r.down.length ? `<span class="flex items-center gap-1" style="color:#b91c1c;">${avRow(r.down)}<strong>👎${r.down.length}</strong></span>` : ""}
                        <span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/80" style="color:var(--primary);">${r.score >= 0 ? "+" : ""}${r.score}</span>
                      </span>
                    </div>`).join("")}
                </div>
              </div>`;
          })()}
          ${(() => {
            if (!isSummerR2Trip(trip) || !window.SUMMER_R2) return "";
            if (trip.rounds.r2.open === false && !r2Staged()) {
              return `
                <div class="glass-sub p-3 flex items-center justify-between gap-2 text-xs">
                  <div>
                    <div class="font-bold uppercase" style="color:var(--muted);">Round 2 Summary</div>
                    <div class="text-[11px]" style="color:var(--muted);">🔒 <strong>2. Define is Locked</strong> — Building in progress. Waiting until everyone finishes Round 1 to unlock.</div>
                  </div>
                </div>`;
            }
            const D = window.SUMMER_R2;
            const r2v = trip.r2Votes || {};
            const voters = Object.entries(r2v).filter(([, v]) => v && ((v.dateRank || []).length || Object.values(v.placeVotes || {}).some(Boolean) || Object.values(v.actVotes || {}).some(Boolean) || (v.stayLikes || []).length));
            if (!voters.length) return "";
            const avRow = (ids) => ids.length ? `<span class="pt-avatar-stack">${ids.map(id => {
              const p = state.roster.find(x => x.id === id);
              if (!p) return "";
              return isImgAvatar(p.avatar)
                ? `<img src="${esc(p.avatar)}" alt="${esc(p.nickname || p.name)}" title="${esc(p.nickname || p.name)}" />`
                : `<span class="inline-flex items-center justify-center w-5 h-5 rounded-full bg-white text-[10px]" title="${esc(p.nickname || p.name)}">${esc(p.avatar || "🧑")}</span>`;
            }).join("")}</span>` : "";
            // Borda score for dates (1st=3, 2nd=2, 3rd=1)
            const dateScores = D.dates.map(d => {
              let pts = 0; const firsts = [];
              voters.forEach(([uid, v]) => {
                const idx = (v.dateRank || []).indexOf(d.id);
                if (idx >= 0) { pts += Math.max(1, D.dates.length - idx); if (idx === 0) firsts.push(uid); }
              });
              return { ...d, pts, firsts };
            }).sort((a, b) => b.pts - a.pts);
            // Place reactions (love=2, up=1, down=-1)
            const placeRows = allR2Places(trip).map(pl => {
              const buckets = { love: [], up: [], meh: [], down: [] };
              voters.forEach(([uid, v]) => {
                const k = (v.placeVotes || {})[pl.id];
                if (k && buckets[k]) buckets[k].push(uid);
              });
              const score = buckets.love.length * 2 + buckets.up.length - buckets.down.length;
              const votes = buckets.love.length + buckets.up.length + buckets.meh.length + buckets.down.length;
              return { pl, buckets, score, votes };
            }).filter(r => r.votes > 0).sort((a, b) => b.score - a.score || b.buckets.love.length - a.buckets.love.length);
            // Hearted stays
            const stayRows = [];
            allR2Places(trip).forEach(pl => {
              (pl.stays || []).forEach((s, si) => {
                const skey = `${pl.id}:${si}`;
                const ids = voters.filter(([, v]) => (v.stayLikes || []).includes(skey)).map(([uid]) => uid);
                if (ids.length) stayRows.push({ label: `${pl.name} · ${s.name}`, ids });
              });
            });
            stayRows.sort((a, b) => b.ids.length - a.ids.length);
            // Top hearted/upvoted experiences & nearby experiences
            const actRows = [];
            allR2Places(trip).forEach(pl => {
              const tally = (key, label) => {
                let love = 0, up = 0, down = 0;
                voters.forEach(([, v]) => {
                  const k = (v.actVotes || {})[key];
                  if (k === "love") love++; else if (k === "up") up++; else if (k === "down") down++;
                });
                const sc = love * 2 + up - down;
                if (love || up || down) actRows.push({ label, love, up, down, sc });
              };
              (pl.exps || []).forEach((x, i) => tally(`${pl.id}:${i}`, `${pl.name} · ${x.title}`));
              (pl.nearby || []).forEach((n, ni) => (n.exps || []).forEach((x, xi) => tally(`${pl.id}:near${ni}:${xi}`, `${n.name} · ${x.title}`)));
            });
            actRows.sort((a, b) => b.sc - a.sc || b.love - a.love);
            return `
              <div class="glass-sub p-3 space-y-2">
                <div class="flex items-center justify-between"><span class="font-bold uppercase" style="color:var(--muted);">Round 2 Summary (${voters.length} voter${voters.length === 1 ? "" : "s"})</span><span class="text-[10px]" style="color:var(--muted);">${trip.rounds.r2.open === false ? "Staged preview" : "Live"}</span></div>
                ${dateScores.some(d => d.pts > 0) ? `
                  <div class="space-y-1">
                    <div class="text-[10px] font-bold uppercase" style="color:var(--muted);">Date Window Rankings (Borda)</div>
                    ${dateScores.map(d => `<div class="flex items-center justify-between gap-2 text-[11px]"><span><strong>${esc(d.label)}</strong></span><span class="flex items-center gap-2">${d.firsts.length ? `<span class="flex items-center gap-1" title="Ranked #1">${avRow(d.firsts)}<span class="text-[10px]" style="color:var(--muted);">#1</span></span>` : ""}<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/80" style="color:var(--primary);">${d.pts} pts</span></span></div>`).join("")}
                  </div>` : ""}
                ${placeRows.length ? `
                  <div class="space-y-1">
                    <div class="text-[10px] font-bold uppercase" style="color:var(--muted);">Top Places</div>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1">
                      ${placeRows.map(r => `<div class="flex items-center justify-between gap-2 text-[11px]"><span class="truncate"><strong>${esc(r.pl.name)}</strong>${r.pl.origin === "writein" ? " <span class='text-[10px]'>(write-in)</span>" : ""}</span><span class="flex items-center gap-1.5 shrink-0">${r.buckets.love.length ? `<span style="color:#be123c;">❤️${r.buckets.love.length}</span>` : ""}${r.buckets.up.length ? `<span style="color:#047857;">👍${r.buckets.up.length}</span>` : ""}${r.buckets.meh.length ? `<span style="color:#475569;">🤷${r.buckets.meh.length}</span>` : ""}${r.buckets.down.length ? `<span style="color:#b91c1c;">👎${r.buckets.down.length}</span>` : ""}<span class="text-[10px] font-bold px-1.5 py-0.5 rounded bg-white/80" style="color:var(--primary);">${r.score >= 0 ? "+" : ""}${r.score}</span></span></div>`).join("")}
                    </div>
                  </div>` : ""}
                ${stayRows.length ? `
                  <div class="space-y-1">
                    <div class="text-[10px] font-bold uppercase" style="color:var(--muted);">Hearted Stays</div>
                    ${stayRows.slice(0, 8).map(s => `<div class="flex items-center justify-between gap-2 text-[11px]"><span class="truncate">${esc(s.label)}</span><span class="flex items-center gap-1 shrink-0" style="color:#be123c;">${avRow(s.ids)}<strong>♥${s.ids.length}</strong></span></div>`).join("")}
                  </div>` : ""}
                ${actRows.length ? `
                  <div class="space-y-1">
                    <div class="text-[10px] font-bold uppercase" style="color:var(--muted);">Top Experiences &amp; Nearby Ideas</div>
                    ${actRows.slice(0, 8).map(a => `<div class="flex items-center justify-between gap-2 text-[11px]"><span class="truncate">${esc(a.label)}</span><span class="shrink-0 text-[10px] font-semibold">${a.love ? `❤️${a.love} ` : ""}${a.up ? `👍${a.up} ` : ""}${a.down ? `👎${a.down}` : ""}</span></div>`).join("")}
                  </div>` : ""}
              </div>`;
          })()}
          ${links.length ? `<div class="glass-sub p-3 space-y-1"><div class="font-bold uppercase" style="color:var(--muted);">Inspiration Links</div>${links.map(l=>`<div><strong>${esc(l.hh)}:</strong> <a class="underline" href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.url)}</a></div>`).join("")}</div>` : ""}
        </div>`;
    }

    if (session.adminTab === "builder") {
      const bt = ["r2","r3","r4","r5"].includes(session.adminBuilderTab) ? session.adminBuilderTab : "r2";
      let bPanel = "";
      if (bt === "r2") {
        bPanel = `
          <div class="glass-sub p-3 space-y-2.5">
            <h3 class="font-head text-sm sm:text-base font-bold">Round 2: Destinations &amp; Date Windows</h3>
            <div class="grid grid-cols-1 sm:grid-cols-4 gap-1.5">
              <input id="bR2Name" class="field-input py-1.5 text-xs" placeholder="Destination name" />
              <input id="bR2Tag" class="field-input py-1.5 text-xs" placeholder="Tag (e.g. Beach)" />
              <input id="bR2Desc" class="field-input py-1.5 text-xs" placeholder="Short description" />
              <button type="button" id="bAddR2Opt" class="btn-primary py-1.5 text-xs">+ Add Destination</button>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${trip.r2Options.map(o => `<span class="bg-white/80 border px-2 py-0.5 rounded-lg flex items-center gap-1.5" style="border-color:var(--border);">${o.emoji || "📍"} <strong>${esc(o.name)}</strong> <button type="button" data-del-r2="${o.id}" style="color:var(--bad);">✕</button></span>`).join("")}
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5 pt-2 border-t" style="border-color: var(--border);">
              <input id="bR2WinLabel" class="field-input py-1.5 text-xs" placeholder="Date window (e.g. June 12–19)" />
              <input id="bR2WinMeta" class="field-input py-1.5 text-xs" placeholder="Note (e.g. 0 conflicts)" />
              <button type="button" id="bAddR2Win" class="btn-soft py-1.5 text-xs">+ Add Date Window</button>
            </div>
            <div class="flex flex-wrap gap-1.5">
              ${trip.r2DateWindows.map(w => `<span class="bg-white/80 border px-2 py-0.5 rounded-lg flex items-center gap-1.5" style="border-color:var(--border);"><strong>${esc(w.label)}</strong> <button type="button" data-del-w="${w.id}" style="color:var(--bad);">✕</button></span>`).join("")}
            </div>
          </div>`;
      } else if (bt === "r3") {
        bPanel = `
          <div class="glass-sub p-3 space-y-2.5">
            <h3 class="font-head text-sm sm:text-base font-bold">Round 3: Top 5 A | B</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
              <input id="bR3Name" class="field-input py-1.5 text-xs" placeholder="Location name" />
              <input id="bR3OptA" class="field-input py-1.5 text-xs" placeholder="Option A experience track" />
              <input id="bR3OptB" class="field-input py-1.5 text-xs" placeholder="Option B experience track" />
            </div>
            <button type="button" id="bAddR3" class="btn-primary px-4 py-1.5 text-xs">+ Add R3 Location</button>
            <div class="flex flex-wrap gap-1.5">
              ${(trip.r3Options || []).map(o => `<span class="bg-white/80 border px-2 py-0.5 rounded-lg flex items-center gap-1.5" style="border-color:var(--border);"><strong>${esc(o.name)}</strong> <span class="opacity-70">(A | B)</span> <button type="button" data-del-r3="${o.id}" style="color:var(--bad);">✕</button></span>`).join("")}
            </div>
          </div>`;
      } else if (bt === "r4") {
        bPanel = `
          <div class="glass-sub p-3 space-y-2.5">
            <h3 class="font-head text-sm sm:text-base font-bold">Round 4: Final 3</h3>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
              <input id="bR4Name" class="field-input py-1.5 text-xs" placeholder="Finalist location name" />
              <input id="bR4Desc" class="field-input py-1.5 text-xs sm:col-span-2" placeholder="Short description (optional)" />
            </div>
            <button type="button" id="bAddR4" class="btn-primary px-4 py-1.5 text-xs">+ Add Final 3 Location</button>
            <div class="flex flex-wrap gap-1.5">
              ${(trip.r4Options || []).map(o => `<span class="bg-white/80 border px-2 py-0.5 rounded-lg flex items-center gap-1.5" style="border-color:var(--border);"><strong>${esc(o.name)}</strong> <button type="button" data-del-r4="${o.id}" style="color:var(--bad);">✕</button></span>`).join("")}
            </div>
          </div>`;
      } else {
        bPanel = `
          <div class="glass-sub p-3 space-y-2.5">
            <h3 class="font-head text-sm sm:text-base font-bold">Round 5: Outline (Adults-Only)</h3>
            <div class="flex flex-wrap items-center gap-2">
              <label class="font-bold whitespace-nowrap text-[11px]" style="color: var(--muted);">Winner:</label>
              <input id="bR5WinLoc" class="field-input py-1 text-xs flex-1 min-w-[160px]" value="${esc(trip.r5WinningLocation || "")}" placeholder="e.g. Oregon Coast" />
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              <input id="bR5Name" class="field-input py-1.5 text-xs" placeholder="Outline title (e.g. Relaxed Beach Pace)" />
              <input id="bR5Sub" class="field-input py-1.5 text-xs" placeholder="Dates / subtitle" />
              <input id="bR5Travel" class="field-input py-1.5 text-xs" placeholder="Pace / Travel" />
              <input id="bR5Lodging" class="field-input py-1.5 text-xs" placeholder="Lodging style" />
            </div>
            <textarea id="bR5Days" rows="3" class="field-input text-xs" placeholder="One day per line, e.g.&#10;Day 1: Arrive, pool swim, tacos&#10;Day 2: Beach morning &amp; ice cream"></textarea>
            <button type="button" id="bAddR5" class="btn-primary px-4 py-1.5 text-xs">+ Add R5 Outline</button>
            <div class="flex flex-wrap gap-1.5">
              ${(trip.r5Options || []).map(o => `<span class="bg-white/80 border px-2 py-0.5 rounded-lg flex items-center gap-1.5" style="border-color:var(--border);"><strong>${esc(o.name)}</strong> (${(o.days||[]).length}d) <button type="button" data-del-r5="${o.id}" style="color:var(--bad);">✕</button></span>`).join("")}
            </div>
          </div>`;
      }
      bodyHtml = `
        <div class="glass-panel p-2.5 sm:p-4 space-y-2.5 text-xs">
          <div class="seg-vote">
            ${[["r2","R2"],["r3","R3"],["r4","R4"],["r5","R5"]].map(([k,l]) => `<button type="button" data-btab="${k}" class="${bt === k ? "active-zero" : ""}" style="padding:0.28rem 0.35rem;font-size:0.72rem;">${l}</button>`).join("")}
          </div>
          ${bPanel}
        </div>`;
    }

    if (session.adminTab === "families") {
      if (!state.households.some(x => x.id === session.adminFamilyHhId)) {
        session.adminFamilyHhId = state.households[0].id;
      }
      const activeHh = state.households.find(x => x.id === session.adminFamilyHhId) || state.households[0];
      const members = state.roster.filter(p => p.householdId === activeHh.id);
      bodyHtml = `
        <div class="space-y-2">
          <div class="glass-panel p-1.5 grid grid-cols-2 sm:flex sm:flex-wrap gap-1">
            ${state.households.map(hh => {
              const cnt = state.roster.filter(p => p.householdId === hh.id).length;
              return `<button type="button" data-adm-hh="${hh.id}" class="chip py-1 px-2 text-[11px] text-center justify-center whitespace-nowrap ${hh.id === activeHh.id ? "active" : ""}">${esc(hh.name)} <span class="opacity-70">(${cnt})</span></button>`;
            }).join("")}
          </div>

          <div class="glass-panel p-2.5 sm:p-3.5 space-y-1.5">
            <div class="flex items-center justify-between gap-2 pb-0.5">
              <div class="flex items-baseline gap-2 min-w-0">
                <div class="font-head font-bold text-sm sm:text-base truncate">${esc(activeHh.name)}</div>
                <div class="text-[10px] whitespace-nowrap" style="color: var(--muted);">${activeHh.isCouple ? "Couple" : "Solo (2 R2)"} · ${members.length} ${members.length === 1 ? "person" : "people"}</div>
              </div>
              <button type="button" data-add-member-hh="${activeHh.id}" class="btn-soft px-2 py-0.5 text-[11px] shrink-0">+ Person</button>
            </div>
            <div class="space-y-1">
              ${members.map(p => `
                <div class="glass-sub px-2 py-1 flex items-center gap-1.5">
                  <button type="button" data-emoji-person="${p.id}" class="w-7 h-7 rounded-full bg-white/90 border flex items-center justify-center shrink-0 hover:scale-105 transition overflow-hidden" style="border-color: var(--border);">${renderAvatar(p.avatar, "avatar-img-sm", "text-sm")}</button>
                  <input data-nick-person="${p.id}" type="text" class="field-input py-0.5 px-2 text-xs flex-1 min-w-0" value="${esc(p.nickname || p.name)}" />
                  <select data-role-person="${p.id}" class="field-input py-0.5 px-1.5 text-[11px] w-[86px]">
                    <option value="adult" ${p.role === "adult" ? "selected" : ""}>Adult</option>
                    <option value="kid_8plus" ${p.role === "kid_8plus" ? "selected" : ""}>Kid 8+</option>
                    <option value="kid_3to7" ${p.role === "kid_3to7" ? "selected" : ""}>Kid 3–7</option>
                    <option value="kid_under3" ${p.role === "kid_under3" ? "selected" : ""}>Under 3</option>
                  </select>
                  <button type="button" data-del-person="${p.id}" class="text-xs font-bold px-1 opacity-60 hover:opacity-100" style="color:var(--bad);">✕</button>
                </div>`).join("")}
            </div>
          </div>

          <details class="glass-panel p-2.5">
            <summary class="font-bold text-xs cursor-pointer list-none flex items-center justify-between" style="color: var(--primary);">
              <span>+ Add New Household</span>
              <span class="text-[10px] opacity-70">Toggle ▾</span>
            </summary>
            <div class="flex items-center gap-1.5 pt-2 mt-2 border-t" style="border-color: var(--border);">
              <input id="newHhName" type="text" class="field-input py-1 px-2 text-xs flex-1 min-w-0" placeholder="Household name..." />
              <label class="flex items-center gap-1 text-[11px] shrink-0"><input id="newHhCouple" type="checkbox" checked /> Couple</label>
              <button type="button" id="addHhBtn" class="btn-primary px-2.5 py-1 text-[11px] shrink-0">+ Add</button>
            </div>
          </details>
        </div>`;
    }

    if (session.adminTab === "digest") {
      const digestViewToggle = `
        <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5">
          <div class="flex flex-wrap items-center gap-2">
            <div class="flex flex-wrap gap-1">
              ${state.trips.map(t => `<button type="button" data-adm-trip="${t.id}" class="chip py-0.5 px-2.5 text-[11px] ${t.id === trip.id ? "active" : ""}">${esc(t.title)}${t.template === "anchored4" ? " · 4R" : " · 5R"}</button>`).join("")}
            </div>
            <div class="seg-vote" style="min-width:170px;">
              <button type="button" data-dview="summary" class="${session.adminDigestView === "summary" ? "active-zero" : ""}" style="padding:0.28rem 0.6rem;font-size:0.72rem;">Summary</button>
              <button type="button" data-dview="heatmap" class="${session.adminDigestView === "heatmap" ? "active-zero" : ""}" style="padding:0.28rem 0.6rem;font-size:0.72rem;">Heatmap</button>
            </div>
          </div>
          ${session.adminDigestView === "summary" ? `<button type="button" id="copyDigestBtn" class="btn-soft px-3 py-1 text-[11px]">Copy Summary</button>` : ""}
        </div>`;
      if (session.adminDigestView === "heatmap") {
        ensureCalMonthInTrip(trip);
        const allowedM = getAllowedMonths(trip);
        const m = session.adminCalMonth;
        const mIdx = allowedM.indexOf(m);
        const blanks = Array.from({ length: START_DOW_2027[m] }, () => `<div></div>`).join("");
        const heatDays = Array.from({ length: DAYS_IN_MONTH_2027[m] }, (_, i) => {
          const d = i + 1;
          const key = `2027-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
          let g = 0, r = 0, notes = [];
          state.households.forEach(hh => {
            const info = (trip.r1Availability[hh.id] || {})[key];
            if (info) { if (info.status === "green") g++; if (info.status === "red") r++; if (info.note) notes.push(`${hh.name}: ${info.note}`); }
          });
          const cls = r > 0 && g === 0 ? "heat-bad" : r > 0 ? "heat-mixed" : g > 0 ? "heat-good" : "";
          const sel = session.adminHeatSelectedDay === key;
          return `<button type="button" data-heat-day="${key}" class="cal-cell ${cls}" style="${sel ? "outline:2px solid var(--primary);" : ""}" title="${esc(notes.join(" | "))}">
            <span class="cal-day-num">${d}</span>
            ${(g || r) ? `<span class="text-[9px] font-bold leading-none opacity-85">${g ? `+${g}` : ""}${g && r ? "/" : ""}${r ? `-${r}` : ""}</span>` : ""}
          </button>`;
        }).join("");
        const selKey = session.adminHeatSelectedDay;
        const selRows = selKey ? state.households.map(hh => {
          const info = (trip.r1Availability[hh.id] || {})[selKey];
          return info ? `<div class="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold" style="background:${info.status === "green" ? "var(--good-soft)" : "var(--bad-soft)"};color:${info.status === "green" ? "var(--good)" : "var(--bad)"};">${esc(hh.name)}: ${info.status === "green" ? "Good" : "Conflict"}${info.note ? ` · ${esc(info.note)}` : ""}</div>` : "";
        }).filter(Boolean).join("") : "";
        bodyHtml = `
          <div class="glass-panel p-3.5 sm:p-5 space-y-2.5 text-xs">
            ${digestViewToggle}
            <div class="cal-desktop-split grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_270px] gap-3 items-start">
              <div class="space-y-2 min-w-0">
                <div class="flex items-center justify-between gap-2">
                  <h3 class="font-head text-base sm:text-lg font-bold">${esc(trip.title)} · Overlap</h3>
                  <div class="flex items-center gap-1.5">
                    <button type="button" id="adminCalPrev" class="btn-soft px-2.5 py-1 text-xs" ${mIdx <= 0 ? "disabled style='opacity:0.4'" : ""}>←</button>
                    <span class="text-xs font-bold min-w-[84px] text-center">${MONTHS[m].slice(0, 3)} 2027</span>
                    <button type="button" id="adminCalNext" class="btn-soft px-2.5 py-1 text-xs" ${mIdx >= allowedM.length - 1 ? "disabled style='opacity:0.4'" : ""}>→</button>
                  </div>
                </div>
                <div class="cal-grid-dow">${DOW_LABELS.map(d => `<div class="text-center text-[10px] font-bold" style="color:var(--muted);">${d}</div>`).join("")}</div>
                <div class="cal-grid-wrap">${blanks}${heatDays}</div>
              </div>
              <aside class="glass-sub p-3 space-y-1.5 text-xs">
                <div class="text-[10px] font-bold uppercase tracking-wide" style="color: var(--muted);">${selKey ? formatCalDateLabel(selKey) : "Day Breakdown"}</div>
                ${selKey ? (selRows || `<div class="italic text-[11px]" style="color: var(--muted);">No households marked this date.</div>`) : `<div class="italic text-[11px]" style="color: var(--muted);">Tap any day on the heatmap to see who marked it.</div>`}
              </aside>
            </div>
          </div>`;
      } else {
        bodyHtml = digestViewToggle + bodyHtml;
      }
    }

    document.getElementById("panel-admin").innerHTML = `
      <div class="glass-sub admin-bar shrink-0 flex items-center justify-between gap-2 px-2.5 sm:px-3 py-1">
        <div class="admin-underline-tabs no-scrollbar flex-1" style="border-bottom:none;padding:0;">
          ${[["rounds","Trips"],["digest","Digest"],["builder","Builder"],["families","Households"]]
            .map(([k,l]) => `<button type="button" data-atab="${k}" class="admin-utab ${session.adminTab === k ? "active" : ""}">${l}</button>`).join("")}
        </div>
        <button type="button" id="adminBackToTripBtn" class="btn-soft px-2 sm:px-2.5 py-1 text-[11px] shrink-0" title="Back to trip" aria-label="Back to trip">←<span class="hidden sm:inline"> Back</span></button>
      </div>
      <div class="panel-scroll space-y-2.5 pr-0.5">${bodyHtml}</div>
    `;
    const activeAdmTab = document.querySelector("#panel-admin .admin-utab.active");
    if (activeAdmTab && activeAdmTab.scrollIntoView) activeAdmTab.scrollIntoView({ inline: "center", block: "nearest" });

    document.querySelectorAll("[data-atab]").forEach(b => b.addEventListener("click", () => { session.adminTab = b.dataset.atab; renderAdmin(); }));
    document.querySelectorAll("[data-btab]").forEach(b => b.addEventListener("click", () => { session.adminBuilderTab = b.dataset.btab; renderAdmin(); }));
    document.querySelectorAll("[data-dview]").forEach(b => b.addEventListener("click", () => { session.adminDigestView = b.dataset.dview; renderAdmin(); }));
    const backBtn = document.getElementById("adminBackToTripBtn");
    if (backBtn) backBtn.addEventListener("click", () => { session.activeTab = "r1"; renderHeader(); renderActivePanel(); });
    const copyBtn = document.getElementById("copyDigestBtn");
    if (copyBtn) copyBtn.addEventListener("click", () => {
      const txt = (document.querySelector("#panel-admin .panel-scroll")?.innerText || "").trim();
      if (navigator.clipboard && txt) navigator.clipboard.writeText(txt).then(() => toast("Summary copied!")).catch(() => toast("Copy failed"));
      else toast("Nothing to copy");
    });
    document.querySelectorAll("[data-heat-day]").forEach(b => b.addEventListener("click", () => { session.adminHeatSelectedDay = b.dataset.heatDay; renderAdmin(); }));
    document.querySelectorAll("[data-adm-trip]").forEach(b => b.addEventListener("click", () => { selectActiveTrip(b.dataset.admTrip); renderAdmin(); }));
    document.querySelectorAll("[data-inv-hh]").forEach(b => b.addEventListener("click", () => {
      const hhId = b.dataset.invHh;
      if (!Array.isArray(trip.invitedHouseholds)) trip.invitedHouseholds = [];
      if (trip.invitedHouseholds.includes(hhId)) {
        if (trip.invitedHouseholds.length <= 1) { toast("Keep at least 1 household invited."); return; }
        trip.invitedHouseholds = trip.invitedHouseholds.filter(x => x !== hhId);
      } else {
        trip.invitedHouseholds.push(hhId);
      }
      saveState(); renderAdmin();
    }));
    document.querySelectorAll("[data-trip-month]").forEach(b => b.addEventListener("click", () => {
      const mNum = Number(b.dataset.tripMonth);
      let am = getAllowedMonths(trip);
      if (am.includes(mNum)) {
        if (am.length <= 1) { toast("Keep at least 1 month."); return; }
        am = am.filter(x => x !== mNum);
      } else {
        am = [...am, mNum].sort((a, c) => a - c);
      }
      trip.calMonths = am;
      ensureCalMonthInTrip(trip);
      saveState(); renderAdmin();
    }));
    document.querySelectorAll("[data-round-open-btn]").forEach(b => b.addEventListener("click", () => {
      const rk = b.dataset.roundOpenBtn;
      trip.rounds[rk].open = !trip.rounds[rk].open;
      saveState(); renderAdmin();
    }));
    document.querySelectorAll("[data-round-reveal-btn]").forEach(b => b.addEventListener("click", () => {
      const rk = b.dataset.roundRevealBtn;
      trip.rounds[rk].revealed = !trip.rounds[rk].revealed;
      saveState(); toast("Reveal updated!"); renderAdmin();
    }));
    const sInp = document.getElementById("adminSeasonInput");
    if (sInp) sInp.addEventListener("change", () => { trip.lockedSeason = sInp.value.trim() || "TBD"; saveState(); });
    const ntBtn = document.getElementById("adminNewTripBtn");
    if (ntBtn) ntBtn.addEventListener("click", () => {
      const title = (document.getElementById("newTripTitle")?.value || "").trim();
      if (!title) { toast("Enter a vacation name first."); return; }
      const template = document.getElementById("newTripTemplate")?.value || "standard5";
      const year = Number(document.getElementById("newTripYear")?.value) || 2028;
      const invited = [...document.querySelectorAll("[data-new-trip-hh]:checked")].map(el => el.dataset.newTripHh);
      const nt = {
        id: "trip_" + Date.now(), title, subtitle: `${year} · ${invited.length} households`,
        status: "active", year, template,
        invitedHouseholds: invited.length ? invited : state.households.map(h => h.id),
        calMonths: [4, 5, 6, 7], lockedSeason: "TBD", r5WinningLocation: "",
        rounds: template === "anchored4"
          ? { r1: { open: true, revealed: false }, r2: { open: false, revealed: false }, r3: { open: false, revealed: false }, r4: { open: false, revealed: false } }
          : { r1: { open: true, revealed: false }, r2: { open: false, revealed: false }, r3: { open: false, revealed: false }, r4: { open: false, revealed: false }, r5: { open: false, revealed: false } },
        r1Surveys: {}, r1TravelByAdult: {}, r1KidIdeas: {}, r1Availability: {},
        r2DateWindows: [], r2Options: [], r2Votes: {},
        r3Options: [], r3Votes: {}, r4Options: [], r4Votes: {}, r5Options: [], r5Votes: {},
        ...(template === "anchored4" ? { ptRoutes: [], ptR1Decisions: {}, ptStops: ["Stop 1"], ptStays: [], ptStayVotes: {}, ptExpIdeas: [] } : {})
      };
      state.trips.push(nt); session.activeTripId = nt.id; saveState(); renderHeader(); renderAdmin(); toast("Vacation created!");
    });

    // Builder actions
    const addR2 = document.getElementById("bAddR2Opt");
    if (addR2) addR2.addEventListener("click", () => {
      const name = document.getElementById("bR2Name").value.trim();
      if (!name) return;
      trip.r2Options.push({ id: "opt_" + Date.now(), name, emoji: "📍", tag: document.getElementById("bR2Tag").value.trim(), desc: document.getElementById("bR2Desc").value.trim() });
      saveState(); toast("Destination added!"); renderAdmin();
    });
    document.querySelectorAll("[data-del-r2]").forEach(b => b.addEventListener("click", () => { trip.r2Options = trip.r2Options.filter(x => x.id !== b.dataset.delR2); saveState(); renderAdmin(); }));
    const addW = document.getElementById("bAddR2Win");
    if (addW) addW.addEventListener("click", () => {
      const label = document.getElementById("bR2WinLabel").value.trim();
      if (!label) return;
      trip.r2DateWindows.push({ id: "w_" + Date.now(), label, meta: document.getElementById("bR2WinMeta").value.trim() });
      saveState(); toast("Date window added!"); renderAdmin();
    });
    document.querySelectorAll("[data-del-w]").forEach(b => b.addEventListener("click", () => { trip.r2DateWindows = trip.r2DateWindows.filter(x => x.id !== b.dataset.delW); saveState(); renderAdmin(); }));

    const addR3 = document.getElementById("bAddR3");
    if (addR3) addR3.addEventListener("click", () => {
      const name = document.getElementById("bR3Name").value.trim();
      if (!name) return;
      const optionA = document.getElementById("bR3OptA").value.trim() || "Option A track";
      const optionB = document.getElementById("bR3OptB").value.trim() || "Option B track";
      if (!trip.r3Options) trip.r3Options = [];
      trip.r3Options.push({ id: "r3_" + Date.now(), name, emoji: "📍", optionA, optionB });
      saveState(); toast("R3 location added!"); renderAdmin();
    });
    document.querySelectorAll("[data-del-r3]").forEach(b => b.addEventListener("click", () => { trip.r3Options = (trip.r3Options || []).filter(x => x.id !== b.dataset.delR3); saveState(); renderAdmin(); }));

    const addR4 = document.getElementById("bAddR4");
    if (addR4) addR4.addEventListener("click", () => {
      const name = document.getElementById("bR4Name").value.trim();
      if (!name) return;
      if (!trip.r4Options) trip.r4Options = [];
      trip.r4Options.push({ id: "r4_" + Date.now(), name, emoji: "🗺️", desc: document.getElementById("bR4Desc").value.trim() });
      saveState(); toast("Final 3 location added!"); renderAdmin();
    });
    document.querySelectorAll("[data-del-r4]").forEach(b => b.addEventListener("click", () => { trip.r4Options = (trip.r4Options || []).filter(x => x.id !== b.dataset.delR4); saveState(); renderAdmin(); }));

    const r5WinInp = document.getElementById("bR5WinLoc");
    if (r5WinInp) r5WinInp.addEventListener("change", () => { trip.r5WinningLocation = r5WinInp.value.trim(); saveState(); toast("Winning location saved!"); });
    const addR5 = document.getElementById("bAddR5");
    if (addR5) addR5.addEventListener("click", () => {
      const name = document.getElementById("bR5Name").value.trim();
      if (!name) return;
      const days = document.getElementById("bR5Days").value.split("\n").map(l => l.trim()).filter(Boolean).map(l => {
        const idx = l.indexOf(":");
        return idx > -1 ? [l.slice(0, idx).trim(), l.slice(idx + 1).trim()] : ["Day", l];
      });
      if (!trip.r5Options) trip.r5Options = [];
      trip.r5Options.push({ id: "r5_" + Date.now(), name, emoji: "🗺️", sub: document.getElementById("bR5Sub").value.trim(), travel: document.getElementById("bR5Travel").value.trim(), lodging: document.getElementById("bR5Lodging").value.trim(), days });
      saveState(); toast("R5 outline added!"); renderAdmin();
    });
    document.querySelectorAll("[data-del-r5]").forEach(b => b.addEventListener("click", () => { trip.r5Options = (trip.r5Options || []).filter(x => x.id !== b.dataset.delR5); saveState(); renderAdmin(); }));

    // Family actions
    document.querySelectorAll("[data-adm-hh]").forEach(b => b.addEventListener("click", () => {
      session.adminFamilyHhId = b.dataset.admHh;
      renderAdmin();
    }));
    const addHh = document.getElementById("addHhBtn");
    if (addHh) addHh.addEventListener("click", () => {
      const name = document.getElementById("newHhName").value.trim();
      if (!name) return;
      state.households.push({ id: "hh_" + Date.now(), name, isCouple: document.getElementById("newHhCouple").checked });
      saveState(); renderHeader(); renderAdmin();
    });
    document.querySelectorAll("[data-add-member-hh]").forEach(b => b.addEventListener("click", () => {
      const nick = prompt("Nickname:"); if (!nick) return;
      state.roster.push({ id: "p_" + Date.now(), householdId: b.dataset.addMemberHh, name: nick.trim(), nickname: nick.trim(), avatar: "🙂", role: "adult" });
      saveState(); renderHeader(); renderAdmin();
    }));
    document.querySelectorAll("[data-emoji-person]").forEach(b => b.addEventListener("click", () => {
      const p = state.roster.find(x => x.id === b.dataset.emojiPerson);
      openEmojiPicker(em => {
        if (p) { p.avatar = em; saveState(); renderHeader(); renderAdmin(); }
      }, p);
    }));
    document.querySelectorAll("[data-nick-person]").forEach(inp => inp.addEventListener("change", () => {
      const p = state.roster.find(x => x.id === inp.dataset.nickPerson);
      if (p) { p.nickname = inp.value.trim() || p.name; saveState(); renderHeader(); }
    }));
    document.querySelectorAll("[data-role-person]").forEach(sel => sel.addEventListener("change", () => {
      const p = state.roster.find(x => x.id === sel.dataset.rolePerson);
      if (p) { p.role = sel.value; saveState(); renderHeader(); }
    }));
    document.querySelectorAll("[data-del-person]").forEach(b => b.addEventListener("click", () => {
      if (state.roster.length <= 1) return;
      state.roster = state.roster.filter(x => x.id !== b.dataset.delPerson);
      if (!state.roster.some(x => x.id === session.activeUserId)) session.activeUserId = state.roster[0].id;
      saveState(); renderHeader(); renderAdmin();
    }));

    const ap = document.getElementById("adminCalPrev"), an = document.getElementById("adminCalNext");
    if (ap) ap.addEventListener("click", () => {
      const am = getAllowedMonths(trip); const i = am.indexOf(session.adminCalMonth);
      if (i > 0) { session.adminCalMonth = am[i - 1]; renderAdmin(); }
    });
    if (an) an.addEventListener("click", () => {
      const am = getAllowedMonths(trip); const i = am.indexOf(session.adminCalMonth);
      if (i >= 0 && i < am.length - 1) { session.adminCalMonth = am[i + 1]; renderAdmin(); }
    });
    const sa = document.getElementById("saveApiBtn");
    if (sa) sa.addEventListener("click", () => { state.settings.apiUrl = document.getElementById("adminApiUrl").value.trim(); saveState(); renderHeader(); toast("Saved URL!"); });
    const rd = document.getElementById("resetDemoBtn");
    if (rd) rd.addEventListener("click", () => { if (!confirm("Wipe all local data?")) return; localStorage.removeItem(STORAGE_KEY); state = createSeedState(); session.activeTripId = state.trips[0].id; session.activeUserId = state.roster[0].id; syncTheme(); renderHeader(); renderAdmin(); toast("Cleared!"); });
  }

  // ===================== GLOBAL EVENTS =====================
  function renderStartupPicker() {
    const grid = document.getElementById("gateAdultsGrid");
    if (!grid) return;
    const adults = state.roster.filter(p => p.role === "adult");
    grid.innerHTML = adults.map(p => {
      const hh = getHousehold(p.householdId);
      return `
        <button type="button" data-start-adult="${p.id}" class="avatar-tile py-3 px-2">
          ${renderAvatar(p.avatar, "avatar-img-lg", "text-3xl")}
          <span class="text-xs font-bold truncate max-w-full mt-1">${esc(p.nickname || p.name)}</span>
          <span class="text-[10px] opacity-75 truncate max-w-full">${esc(hh ? hh.name : "")}</span>
        </button>`;
    }).join("");
    grid.querySelectorAll("[data-start-adult]").forEach(btn => {
      btn.addEventListener("click", () => {
        const picked = state.roster.find(p => p.id === btn.dataset.startAdult);
        session.activeUserId = btn.dataset.startAdult;
        session.selectedKidId = null;
        const allowed = getTripsForUser(picked);
        if (allowed.length <= 1) {
          if (allowed[0]) selectActiveTrip(allowed[0].id);
          session.unlocked = true;
          document.getElementById("gateOverlay").classList.add("hidden");
          syncTheme(); renderHeader(); renderActivePanel();
        } else {
          const hh = getHousehold(picked.householdId);
          document.getElementById("gateTripGreeting").textContent = `Hi ${picked.nickname || picked.name} (${hh.name}) — pick a trip to plan.`;
          const TRIP_ART = {
            trip_2027: ["assets/trips/summer_1.jpg", "assets/trips/summer_2.jpg", "assets/trips/summer_3.jpg"],
            trip_pt_2027: ["assets/trips/pt_1.jpg", "assets/trips/pt_2.jpg", "assets/trips/pt_3.jpg"]
          };
          const listEl = document.getElementById("gateTripList");
          listEl.innerHTML = allowed.map(t => {
            const imgs = TRIP_ART[t.id] || [];
            if (!imgs.length) {
              return `
                <button type="button" data-gate-trip="${t.id}" class="glass-sub p-3.5 text-left hover:scale-[1.01] transition border-2" style="border-color: var(--border);">
                  <div class="font-head text-base font-bold leading-tight">${esc(t.title)}</div>
                  <div class="text-[11px] mt-1" style="color: var(--muted);">${esc(t.subtitle || t.lockedSeason || `${t.year}`)}</div>
                  <div class="text-[10px] font-bold mt-1.5" style="color: var(--primary);">${t.template === "anchored4" ? "4 Rounds · Anchored Route" : "5 Rounds · Full Brainstorm"}</div>
                </button>`;
            }
            return `
              <button type="button" data-gate-trip="${t.id}" class="gate-trip-card">
                ${imgs.map((src, i) => `<div class="gate-trip-bg ${i === 0 ? "active" : ""}" data-slide="${i}" style="background-image:url('${esc(src)}');"></div>`).join("")}
                <div class="gate-trip-scrim"></div>
                <div class="gate-trip-dots">${imgs.map((_, i) => `<span class="${i === 0 ? "active" : ""}" data-dot="${i}"></span>`).join("")}</div>
                <div class="gate-trip-content">
                  <div class="font-head text-lg font-bold leading-tight" style="text-shadow:0 1px 4px rgba(0,0,0,0.5);">${esc(t.title)}</div>
                  <div class="text-[11px] mt-0.5 opacity-90">${esc(t.subtitle || t.lockedSeason || `${t.year}`)}</div>
                  <div class="text-[10px] font-bold mt-1" style="color:#fde68a;">${t.template === "anchored4" ? "4 Rounds · Anchored Route" : "5 Rounds · Full Brainstorm"}</div>
                </div>
              </button>`;
          }).join("");

          clearInterval(window._gateTripRotateTimer);
          let slideIdx = 0;
          window._gateTripRotateTimer = setInterval(() => {
            slideIdx = (slideIdx + 1) % 3;
            listEl.querySelectorAll(".gate-trip-card").forEach(card => {
              card.querySelectorAll(".gate-trip-bg").forEach(el => el.classList.toggle("active", Number(el.dataset.slide) === slideIdx));
              card.querySelectorAll(".gate-trip-dots span").forEach(el => el.classList.toggle("active", Number(el.dataset.dot) === slideIdx));
            });
          }, 10000);

          listEl.querySelectorAll("[data-gate-trip]").forEach(tb => {
            tb.addEventListener("click", () => {
              clearInterval(window._gateTripRotateTimer);
              selectActiveTrip(tb.dataset.gateTrip);
              session.unlocked = true;
              document.getElementById("gateOverlay").classList.add("hidden");
              document.getElementById("gateAdultStep").classList.remove("hidden");
              document.getElementById("gateTripStep").classList.add("hidden");
              syncTheme(); renderHeader(); renderActivePanel();
            });
          });
          document.getElementById("gateAdultStep").classList.add("hidden");
          document.getElementById("gateTripStep").classList.remove("hidden");
        }
      });
    });
  }
  const gateBack = document.getElementById("gateTripBackBtn");
  if (gateBack) gateBack.addEventListener("click", () => {
    clearInterval(window._gateTripRotateTimer);
    document.getElementById("gateTripStep").classList.add("hidden");
    document.getElementById("gateAdultStep").classList.remove("hidden");
  });

  async function loadRemoteState() {
    const api = (state.settings.apiUrl || "").replace(/\/+$/, "");
    if (!api) return;
    try {
      const res = await fetch(`${api}/api/state`, {
        headers: { "X-Passcode": state.settings.familyPasscode || "family2027" }
      });
      const data = await res.json();
      if (res.ok && data && data.ok && data.state) {
        const preservedUrl = api;
        state = ensureStateSchema(data.state);
        state.settings.apiUrl = preservedUrl;
        if (!state.settings.familyPasscode) state.settings.familyPasscode = "family2027";
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) {}
        if (!state.roster.some(p => p.id === session.activeUserId)) {
          session.activeUserId = state.roster[0].id;
        }
        ensureValidTripForUser(getUser());
        syncTheme(); renderHeader(); renderStartupPicker();
        if (session.unlocked) renderActivePanel();
      }
    } catch (_) {}
  }

  document.querySelectorAll(".nav-tab").forEach(btn => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
  const adminGearBtn = document.getElementById("openAdminGearBtn");
  if (adminGearBtn) adminGearBtn.addEventListener("click", () => switchTab("admin"));
  document.getElementById("openPickerBtn").addEventListener("click", openPickerModal);
  document.getElementById("closePickerModal").addEventListener("click", () => document.getElementById("pickerModal").classList.add("hidden"));
  document.getElementById("pickerDoneBtn").addEventListener("click", () => document.getElementById("pickerModal").classList.add("hidden"));
  document.getElementById("closeEmojiModal").addEventListener("click", () => document.getElementById("emojiModal").classList.add("hidden"));
  document.getElementById("closeCalSummaryModal").addEventListener("click", () => document.getElementById("calSummaryModal").classList.add("hidden"));
  const closePtPrev = document.getElementById("closePtPreviewModal");
  if (closePtPrev) closePtPrev.addEventListener("click", () => document.getElementById("ptRoutePreviewModal").classList.add("hidden"));
  const ptStopModalEl = document.getElementById("ptStopModal");
  const closePtStop = document.getElementById("closePtStopModal");
  if (closePtStop) closePtStop.addEventListener("click", () => ptStopModalEl?.classList.add("hidden"));
  const backPtStop = document.getElementById("ptStopBackBtn");
  if (backPtStop) backPtStop.addEventListener("click", () => {
    ptStopModalEl?.classList.add("hidden");
    if (ptStopState.routeId) openPtRoutePreview(ptStopState.routeId);
  });
  if (ptStopModalEl) ptStopModalEl.addEventListener("click", (e) => {
    if (e.target === ptStopModalEl) ptStopModalEl.classList.add("hidden");
  });
  const bvModalEl = document.getElementById("betweenVetoModal");
  const closeBv = document.getElementById("closeBetweenVetoModal");
  if (closeBv) closeBv.addEventListener("click", () => bvModalEl?.classList.add("hidden"));
  const doneBv = document.getElementById("doneBetweenVetoModal");
  if (doneBv) doneBv.addEventListener("click", () => bvModalEl?.classList.add("hidden"));
  if (bvModalEl) bvModalEl.addEventListener("click", (e) => {
    if (e.target === bvModalEl) bvModalEl.classList.add("hidden");
  });
  const ptPhotoPrev = document.getElementById("ptStopPhotoPrev");
  if (ptPhotoPrev) ptPhotoPrev.addEventListener("click", () => { ptStopState.photoIdx -= 1; renderPtStopModal(); });
  const ptPhotoNext = document.getElementById("ptStopPhotoNext");
  if (ptPhotoNext) ptPhotoNext.addEventListener("click", () => { ptStopState.photoIdx += 1; renderPtStopModal(); });
  const ptPagePrev = document.getElementById("ptStopPagePrev");
  if (ptPagePrev) ptPagePrev.addEventListener("click", () => { ptStopState.pageIdx -= 1; renderPtStopModal(); });
  const ptPageNext = document.getElementById("ptStopPageNext");
  if (ptPageNext) ptPageNext.addEventListener("click", () => { ptStopState.pageIdx += 1; renderPtStopModal(); });
  const closePtBld = document.getElementById("closePtBuilderModal");
  if (closePtBld) closePtBld.addEventListener("click", () => document.getElementById("ptRouteBuilderModal").classList.add("hidden"));
  const cancelPtBld = document.getElementById("cancelPtBuilderBtn");
  if (cancelPtBld) cancelPtBld.addEventListener("click", () => document.getElementById("ptRouteBuilderModal").classList.add("hidden"));
  const addCustomStopBtn = document.getElementById("ptBldAddCustomBtn");
  if (addCustomStopBtn) addCustomStopBtn.addEventListener("click", () => {
    const inp = document.getElementById("ptBldCustomStop");
    const name = (inp?.value || "").trim();
    if (!name) return;
    if (ptBuilderStops.length >= 4) { toast("Max 4 stops per route."); return; }
    ptBuilderStops.push([name, cityToCode(name)]);
    inp.value = "";
    renderPtBuilderStops();
  });
  const submitPtBld = document.getElementById("submitPtBuilderBtn");
  if (submitPtBld) submitPtBld.addEventListener("click", () => {
    if (ptBuilderStops.length < 2) { toast("Pick at least 2 stops."); return; }
    const trip = getTrip();
    const user = getUser();
    const name = ptBuilderStops.map(([n]) => n).join(" → ");
    const codes = ptBuilderStops.map(([, c]) => c);
    const sub = (document.getElementById("ptBldSub")?.value || "").trim() || `${ptBuilderStops.length} stops · Proposed`;
    const rawH = ptBuilderStops.slice(0, 4).map(([stopLbl], i) => {
      const id = ["ptBldH1", "ptBldH2", "ptBldH3", "ptBldH4"][i];
      const txt = (document.getElementById(id)?.value || "").trim();
      const stopKey = resolvePtStopKey(stopLbl);
      const guide = stopKey ? PT_STOP_GUIDES[stopKey] : null;
      const img = guide ? (guide.photos[1] || guide.photos[0] || "") : "";
      const desc = txt || (guide ? guide.vibe : "Explore at a relaxed pace");
      return [stopLbl, desc, img];
    });
    const id = "rt_" + Date.now();
    const draftRt = { id, name, sub, codes, highlights: rawH, proposedBy: user.nickname || user.name };
    draftRt.img = getPtRouteBannerImg(draftRt);
    if (!Array.isArray(trip.ptRoutes)) trip.ptRoutes = [];
    trip.ptRoutes.push(draftRt);
    if (!trip.ptR1Decisions) trip.ptR1Decisions = {};
    if (!trip.ptR1Decisions[user.id]) trip.ptR1Decisions[user.id] = { routeIds: [] };
    if (!Array.isArray(trip.ptR1Decisions[user.id].routeIds)) trip.ptR1Decisions[user.id].routeIds = [];
    trip.ptR1Decisions[user.id].routeIds.push(id);
    saveState();
    document.getElementById("ptRouteBuilderModal").classList.add("hidden");
    toast("Route proposed & added to your picks!");
    renderPtR1();
  });
  document.getElementById("pickerEditMineBtn").addEventListener("click", () => {
    document.getElementById("pickerModal").classList.add("hidden");
    const u = getUser(); session.profileAvatarChoice = u.avatar || "😎";
    document.getElementById("profileAvatarBtn").innerHTML = renderAvatar(session.profileAvatarChoice, "avatar-img-lg", "text-3xl");
    document.getElementById("profileNicknameInput").value = u.nickname || u.name;
    document.getElementById("profileModal").classList.remove("hidden");
  });
  document.getElementById("profileAvatarBtn").addEventListener("click", () => openEmojiPicker(em => {
    session.profileAvatarChoice = em;
    document.getElementById("profileAvatarBtn").innerHTML = renderAvatar(em, "avatar-img-lg", "text-3xl");
  }, getUser()));
  document.getElementById("closeProfileModal").addEventListener("click", () => document.getElementById("profileModal").classList.add("hidden"));
  document.getElementById("cancelProfileBtn").addEventListener("click", () => document.getElementById("profileModal").classList.add("hidden"));
  document.getElementById("saveProfileBtn").addEventListener("click", () => {
    const u = getUser(); u.avatar = session.profileAvatarChoice; u.nickname = document.getElementById("profileNicknameInput").value.trim() || u.name;
    saveState(); document.getElementById("profileModal").classList.add("hidden"); renderHeader(); renderActivePanel(); toast("Profile updated!");
  });
  document.getElementById("headerTripBtn").addEventListener("click", () => {
    const allowed = getTripsForUser(getUser());
    if (allowed.length <= 1) return;
    const idx = allowed.findIndex(t => t.id === session.activeTripId);
    selectActiveTrip(allowed[(idx + 1) % allowed.length].id);
  });
  document.getElementById("backToActiveTripBtn").addEventListener("click", () => {
    session.activeTripId = (state.trips.find(t => t.status === "active") || state.trips[0]).id;
    renderHeader(); renderActivePanel();
  });

  syncTheme(); renderHeader(); renderStartupPicker(); renderActivePanel();
  loadRemoteState();
})();
