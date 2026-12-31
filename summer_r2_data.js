// Summer 2027 Round 2 data (Phase 1: 4 stays + 4 experiences per place; more added in later phases)
window.SUMMER_R2 = (function () {
  const A = "assets/summer/concepts/";
  const air = (q) => "https://www.airbnb.com/s/" + encodeURIComponent(q) + "/homes";
  const vrbo = (q) => "https://www.vrbo.com/search?destination=" + encodeURIComponent(q);
  const rec = (q) => "https://www.recreation.gov/search?q=" + encodeURIComponent(q);
  const S = (type, name, url, note) => ({ type, name, url, note });
  const X = (title, emoji, tag) => ({ title, emoji, tag });
  const places = [
    { id: "turks", name: "Turks & Caicos", origin: "r1", r1: "+5", imgs: [A + "resort_01_turks.jpg"], concerns: ["Passport needed", "Longer travel"],
      stays: [S("🏝 Resort", "Beaches Turks & Caicos", "https://www.beaches.com/resorts/turks-caicos/", "All-inclusive, family focused"), S("🏝 Resort", "Grace Bay Club", "https://www.gracebayclub.com/", "Beachfront suites"), S("🏡 Shared house", "Providenciales villas", air("Providenciales, Turks and Caicos"), "Large villas with pool"), S("🏢 Condo", "Grace Bay condos", vrbo("Grace Bay, Turks and Caicos"), "Kitchen, walkable beach")],
      exps: [X("Snorkel Bight Reef", "🤿", "Water"), X("Chalk Sound paddleboarding", "🏄", "Water"), X("Grace Bay beach day", "🏖", "Chill"), X("Boat trip to iguana island", "⛵", "Animals")],
      nearby: [{"name": "Grand Turk", "exps": [{"title": "Cockburn Town lighthouse walk", "emoji": "🗼"}, {"title": "Governor's Beach swim", "emoji": "🏖"}]}, {"name": "Iguana Island (Little Water Cay)", "exps": [{"title": "Boardwalk iguana spotting", "emoji": "🦎"}, {"title": "Kayak the cay", "emoji": "🛶"}]}]  },
    { id: "kauai", name: "Kauai, HI", origin: "r1", r1: "+4", imgs: [A + "resort_02_kauai.jpg"], concerns: ["Long flight"],
      stays: [S("🏝 Resort", "Grand Hyatt Kauai", "https://www.hyatt.com/grand-hyatt/en-US/itogh-grand-hyatt-kauai-resort-and-spa", "Pools, lagoon, Poipu"), S("🏡 Shared house", "Poipu vacation homes", air("Poipu, Kauai, Hawaii"), "Sleeps big groups"), S("🏢 Condo", "Princeville condos", vrbo("Princeville, Kauai"), "Kitchen, ocean views"), S("⛺ Camping", "Anini Beach camping", "https://www.kauai.gov/Government/Departments-Agencies/Parks-Recreation", "County camping permit")],
      exps: [X("Na Pali coast boat tour", "🚤", "Adventure"), X("Waimea Canyon lookouts", "🏞", "Hiking"), X("Tunnels Beach snorkeling", "🤿", "Water"), X("Wailua River kayak to falls", "🛶", "Water")],
      nearby: [{"name": "Waimea Canyon", "exps": [{"title": "Canyon rim lookouts", "emoji": "🏞"}, {"title": "Kokee trail hike", "emoji": "🥾"}]}, {"name": "Maui (2 nights)", "exps": [{"title": "Road to Hana", "emoji": "🛣"}, {"title": "Molokini snorkel", "emoji": "🤿"}]}]  },
    { id: "costarica", name: "Costa Rica", origin: "r1", r1: "+4", imgs: [A + "bucket_03_costarica.jpg"], concerns: ["Passport needed", "Long flight"],
      stays: [S("🏝 Resort", "Arenal Springs Resort", "https://www.arenalsprings.com/", "Volcano and hot springs"), S("🏡 Shared house", "Guanacaste beach villas", air("Guanacaste, Costa Rica"), "Pool, near beach"), S("🛖 Cabins", "Monteverde eco-lodges", vrbo("Monteverde, Costa Rica"), "Cloud forest"), S("⛺ Camping", "Glamping near Manuel Antonio", air("Manuel Antonio, Costa Rica"), "Tent and treehouse stays")],
      exps: [X("Arenal hanging bridges", "🌉", "Hiking"), X("Sloth and wildlife tour", "🦥", "Animals"), X("Zip line canopy", "🪂", "Adventure"), X("Manuel Antonio beach", "🏖", "Chill")],
      nearby: [{"name": "Monteverde", "exps": [{"title": "Cloud forest hanging bridges", "emoji": "🌉"}, {"title": "Night wildlife walk", "emoji": "🦉"}]}, {"name": "Manuel Antonio", "exps": [{"title": "National park beach hike", "emoji": "🥾"}, {"title": "Sloth spotting", "emoji": "🦥"}]}]  },
    { id: "mccall", name: "McCall, ID", origin: "r1", r1: "+4", imgs: [A + "home_04_mccall.jpg"], concerns: [],
      stays: [S("🏨 Lodge", "Shore Lodge", "https://www.shorelodge.com/", "Lakefront, pool, walkable"), S("🏡 Shared house", "Payette Lake houses", air("McCall, Idaho"), "Kitchen, dock"), S("🛖 Cabins", "Cabins near Payette Lake", vrbo("McCall, Idaho"), "Firepit"), S("⛺ Camping", "Ponderosa State Park", "https://parksandrecreation.idaho.gov/parks/ponderosa/", "Tent and RV sites")],
      exps: [X("Paddleboard Payette Lake", "🏄", "Water"), X("Ponderosa State Park hike", "🥾", "Hiking"), X("Lake cruise at sunset", "⛵", "Chill"), X("Tamarack zip line", "🪂", "Adventure")],
      nearby: [{"name": "Burgdorf Hot Springs", "exps": [{"title": "Soak in the historic pool", "emoji": "♨️"}, {"title": "Forest cabin picnic", "emoji": "🧺"}]}, {"name": "Tamarack Resort", "exps": [{"title": "Zip line and aerial park", "emoji": "🪂"}, {"title": "Village lake swim", "emoji": "🏊"}]}]  },
    { id: "glacier", name: "Glacier Park, MT", origin: "r1", r1: "+4", imgs: [A + "road_10_glacier.jpg"], concerns: ["RV/camper veto"],
      stays: [S("🏨 Lodge", "Lake McDonald Lodge", "https://www.glaciernationalparklodges.com/", "In the park"), S("🏡 Shared house", "Whitefish and Columbia Falls homes", air("Whitefish, Montana"), "Kitchen, mountain views"), S("🛖 Cabins", "West Glacier cabins", vrbo("West Glacier, Montana"), "Near park entrance"), S("⛺ Camping", "Apgar Campground", rec("Apgar Campground Glacier"), "Tent sites by the lake")],
      exps: [X("Going-to-the-Sun Road drive", "🛣", "Scenic"), X("Trail of the Cedars and Avalanche Lake", "🥾", "Hiking"), X("Lake McDonald kayak", "🛶", "Water"), X("Wildlife spotting at Many Glacier", "🐻", "Animals")],
      nearby: [{"name": "Whitefish", "exps": [{"title": "Lake beach and paddle", "emoji": "🛶"}, {"title": "Downtown ice cream stroll", "emoji": "🍦"}]}, {"name": "Flathead Lake", "exps": [{"title": "Cherry stand stop", "emoji": "🍒"}, {"title": "Boat and swim day", "emoji": "⛵"}]}]  },
    { id: "tahoe", name: "Lake Tahoe", origin: "r1", r1: "+3", imgs: [A + "home_01_tahoe.jpg"], concerns: [],
      stays: [S("🏝 Resort", "Hyatt Regency Lake Tahoe", "https://www.hyatt.com/hyatt-regency/en-US/tvlrl-hyatt-regency-lake-tahoe-resort-spa-and-casino", "Beachfront, pool"), S("🏡 Shared house", "Tahoe vacation homes", air("Lake Tahoe, California"), "Hot tub, game room"), S("🏢 Condo", "Tahoe condos", vrbo("Lake Tahoe"), "Pool, kitchen"), S("⛺ Camping", "D.L. Bliss State Park", "https://www.parks.ca.gov/?page_id=506", "Lakeside tents")],
      exps: [X("Emerald Bay kayak", "🛶", "Water"), X("Rim Trail bike ride", "🚴", "Active"), X("Sand Harbor beach day", "🏖", "Chill"), X("Heavenly gondola", "🚡", "Scenic")],
      nearby: [{"name": "Truckee", "exps": [{"title": "Historic downtown stroll", "emoji": "🏘"}, {"title": "Donner Lake paddle", "emoji": "🛶"}, {"title": "River rafting", "emoji": "🚣"}, {"title": "Train depot and shops", "emoji": "🚂"}]}]  },
    { id: "kiawah", name: "Kiawah Island, SC", origin: "r1", r1: "+3", imgs: [A + "home_05_kiawah.jpg"], concerns: [],
      stays: [S("🏝 Resort", "The Sanctuary", "https://www.kiawahresort.com/", "Oceanfront resort"), S("🏡 Shared house", "Kiawah beach houses", air("Kiawah Island, South Carolina"), "Pool, bikes"), S("🏢 Condo", "Seabrook condos", vrbo("Seabrook Island, South Carolina"), "Walkable to beach"), S("⛺ Camping", "James Island County Park", "https://www.ccprc.com/", "Tent camping near Charleston")],
      exps: [X("Bike the beach at low tide", "🚴", "Active"), X("Crab and dolphin boat tour", "🐬", "Animals"), X("Charleston day trip", "🏛", "Culture"), X("Beachcombing at Captain Sam's", "🐚", "Chill")],
      nearby: [{"name": "Charleston", "exps": [{"title": "Rainbow Row walk", "emoji": "🎨"}, {"title": "Fort Sumter boat", "emoji": "⛴"}, {"title": "Waterfront Park fountain", "emoji": "⛲"}, {"title": "Market and beignets", "emoji": "🥐"}]}]  },
    { id: "jackson", name: "Jackson Hole & Tetons", origin: "ai", imgs: [A + "road_04_tetons.jpg"], why: "Matches hiking, national parks and animals votes; green dates and roughly an 8 hour drive from Boise.", concerns: [],
      stays: [S("🏨 Lodge", "Jackson Lake Lodge", "https://www.gtlc.com/lodgingdining/jackson-lake-lodge", "Inside Grand Teton NP"), S("🏡 Shared house", "Teton Village homes", air("Jackson, Wyoming"), "Kitchen, mountain views"), S("🛖 Cabins", "Moran cabins", vrbo("Moran, Wyoming"), "Near Oxbow Bend"), S("⛺ Camping", "Gros Ventre Campground", rec("Gros Ventre Campground"), "Tent sites in the park")],
      exps: [X("Jenny Lake boat and hike", "⛴", "Hiking"), X("Snake River float trip", "🛶", "Water"), X("Wildlife safari", "🦬", "Animals"), X("Town Square and rodeo night", "🤠", "Fun")],
      nearby: [{"name": "Yellowstone day trip", "exps": [{"title": "Old Faithful", "emoji": "🌋"}, {"title": "Bison valley drive", "emoji": "🦬"}]}, {"name": "Driggs, ID", "exps": [{"title": "Teton Valley farm stand", "emoji": "🌽"}, {"title": "Grand Targhee summer lift", "emoji": "🚡"}]}]  },
    { id: "cda", name: "Coeur d'Alene, ID", origin: "ai", imgs: [A + "resort_05_cda.jpg"], why: "Fits lake and boating, waterpark and sports votes. Resort with pool and walkable, about an 8 hour drive from Boise.", concerns: [],
      stays: [S("🏝 Resort", "The Coeur d'Alene Resort", "https://www.cdaresort.com/", "Lakefront, pool, boardwalk"), S("🏡 Shared house", "Lake houses", air("Coeur d'Alene, Idaho"), "Dock, kitchen"), S("🏢 Condo", "Downtown condos", vrbo("Coeur d'Alene, Idaho"), "Walkable"), S("⛺ Camping", "Heyburn State Park", "https://parksandrecreation.idaho.gov/parks/heyburn/", "Tent and cabin sites")],
      exps: [X("Lake cruise", "⛵", "Chill"), X("Silverwood theme park and waterpark", "🎢", "Fun"), X("Trail of the Coeur d'Alenes bike", "🚴", "Active"), X("Tubbs Hill hike and swim", "🥾", "Hiking")],
      nearby: [{"name": "Sandpoint", "exps": [{"title": "Lake Pend Oreille beach", "emoji": "🏖"}, {"title": "Schweitzer scenic lift", "emoji": "🚡"}, {"title": "Bridge and boardwalk stroll", "emoji": "🌉"}, {"title": "Local huckleberry treats", "emoji": "🫐"}]}]  },
    { id: "parkcity", name: "Park City, UT", origin: "ai", imgs: [A + "road_02_utah.jpg"], why: "Summer mountain resort with sports, hiking and a pool-and-kitchen mix. About a 5 hour drive from Boise; early June is open.", concerns: [],
      stays: [S("🏝 Resort", "Park City Mountain Village", "https://www.parkcitymountain.com/", "Walkable base"), S("🏡 Shared house", "Deer Valley homes", air("Park City, Utah"), "Hot tub, game room"), S("🏢 Condo", "Canyons Village condos", vrbo("Park City, Utah"), "Pool, kitchen"), S("⛺ Camping", "Jordanelle State Park", "https://stateparks.utah.gov/parks/jordanelle/", "Lakeside tents")],
      exps: [X("Alpine coaster", "🎢", "Fun"), X("Jordanelle paddleboards", "🏄", "Water"), X("Main Street stroll", "🛍", "Chill"), X("Mountain bike trails", "🚵", "Active")],
      nearby: []  }
  ];
  const dates = [
    { id: "d1", label: "May 30 – Jun 6", note: "Open for Boise, Grumpies and CHS" },
    { id: "d2", label: "Jul 4 – 11", note: "Fourth of July week" },
    { id: "d3", label: "Jul 31 – Aug 7", note: "Late summer" }
  ];
  return { places, dates, gateHash: "6406913db6a65c580d78545b5e498a3771a59bb382842f434bd27f999bd526bc" };
})();
