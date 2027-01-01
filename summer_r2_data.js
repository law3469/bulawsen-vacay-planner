// Summer 2027 Round 2 data (Phase 3: 8 stays + 9-10 unique experiences per place)
window.SUMMER_R2 = (function () {
  const places = [
  {
    "id": "turks",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 10,
    "name": "Turks & Caicos",
    "origin": "r1",
    "r1": "+5",
    "concerns": [
      "Passport needed",
      "Longer travel"
    ],
    "stays": [
      {
        "type": "🏝 Resort",
        "name": "Beaches Turks & Caicos",
        "url": "https://www.beaches.com/resorts/turks-caicos/",
        "note": "All-inclusive, waterpark"
      },
      {
        "type": "🏝 Resort",
        "name": "Grace Bay Club",
        "url": "https://www.gracebayclub.com/",
        "note": "Beachfront suites, pools"
      },
      {
        "type": "🏡 Shared house",
        "name": "Providenciales villas",
        "url": "https://www.airbnb.com/s/Providenciales,%20Turks%20and%20Caicos/homes",
        "note": "Pool, sleeps big group"
      },
      {
        "type": "🏢 Condo",
        "name": "Grace Bay condos",
        "url": "https://www.vrbo.com/search?destination=Grace%20Bay,%20Turks%20and%20Caicos",
        "note": "Kitchen, walkable beach"
      },
      {
        "type": "🏝 Resort",
        "name": "The Shore Club",
        "url": "https://www.theshoreclubtc.com/",
        "note": "Long Bay, calm water"
      },
      {
        "type": "🏨 Hotel",
        "name": "Seven Stars Resort",
        "url": "https://www.sevenstarsgracebay.com/",
        "note": "Central Grace Bay, pool"
      },
      {
        "type": "🏡 Shared house",
        "name": "Chalk Sound villas",
        "url": "https://www.airbnb.com/s/Chalk%20Sound,%20Turks%20and%20Caicos/homes",
        "note": "Waterfront, kayaks"
      },
      {
        "type": "🏢 Condo",
        "name": "Ocean Club Resorts",
        "url": "https://www.oceanclubresorts.com/",
        "note": "Suites with kitchens"
      }
    ],
    "exps": [
      {
        "title": "Snorkel Bight Reef",
        "emoji": "🤿",
        "tag": "Water"
      },
      {
        "title": "Chalk Sound paddleboarding",
        "emoji": "🏄",
        "tag": "Water"
      },
      {
        "title": "Grace Bay beach day",
        "emoji": "🏖",
        "tag": "Chill"
      },
      {
        "title": "Boat trip to iguana island",
        "emoji": "⛵",
        "tag": "Animals"
      },
      {
        "title": "Catamaran sunset sail",
        "emoji": "🌅",
        "tag": "Chill"
      },
      {
        "title": "Mangrove clear-kayak tour",
        "emoji": "🛶",
        "tag": "Water"
      },
      {
        "title": "Conch Farm & island tour",
        "emoji": "🐚",
        "tag": "Culture"
      },
      {
        "title": "Thursday Fish Fry night",
        "emoji": "🍤",
        "tag": "Food"
      },
      {
        "title": "Sapodilla Bay calm swim",
        "emoji": "🏊",
        "tag": "Water"
      },
      {
        "title": "Coral Gardens reef drift",
        "emoji": "🐠",
        "tag": "Animals"
      }
    ],
    "nearby": [
      {
        "name": "Grand Turk",
        "exps": [
          {
            "title": "Cockburn Town lighthouse walk",
            "emoji": "🗼"
          },
          {
            "title": "Governor's Beach swim",
            "emoji": "🏖"
          }
        ]
      },
      {
        "name": "Iguana Island (Little Water Cay)",
        "exps": [
          {
            "title": "Boardwalk iguana spotting",
            "emoji": "🦎"
          },
          {
            "title": "Kayak the cay",
            "emoji": "🛶"
          }
        ]
      }
    ]
  },
  {
    "id": "kauai",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 10,
    "name": "Kauai, HI",
    "origin": "r1",
    "r1": "+4",
    "concerns": [
      "Long flight"
    ],
    "stays": [
      {
        "type": "🏝 Resort",
        "name": "Grand Hyatt Kauai",
        "url": "https://www.hyatt.com/grand-hyatt/en-US/itogh-grand-hyatt-kauai-resort-and-spa",
        "note": "Pools, lagoon, Poipu"
      },
      {
        "type": "🏡 Shared house",
        "name": "Poipu vacation homes",
        "url": "https://www.airbnb.com/s/Poipu,%20Kauai,%20Hawaii/homes",
        "note": "Sleeps big groups"
      },
      {
        "type": "🏢 Condo",
        "name": "Princeville condos",
        "url": "https://www.vrbo.com/search?destination=Princeville,%20Kauai",
        "note": "Kitchen, ocean views"
      },
      {
        "type": "⛺ Camping",
        "name": "Anini Beach camping",
        "url": "https://www.kauai.gov/Government/Departments-Agencies/Parks-Recreation",
        "note": "County camping permit"
      },
      {
        "type": "🏝 Resort",
        "name": "1 Hotel Hanalei Bay",
        "url": "https://www.1hotels.com/hanalei-bay",
        "note": "Clifftop views, beach"
      },
      {
        "type": "🏝 Resort",
        "name": "Sheraton Kauai Coconut Beach",
        "url": "https://www.marriott.com/en-us/hotels/lihks-sheraton-kauai-coconut-beach-resort/overview/",
        "note": "Central East Shore"
      },
      {
        "type": "🏡 Shared house",
        "name": "Hanalei Bay homes",
        "url": "https://www.airbnb.com/s/Hanalei,%20Kauai,%20Hawaii/homes",
        "note": "Walkable to beach & town"
      },
      {
        "type": "🏢 Condo",
        "name": "Koloa Landing Resort",
        "url": "https://www.koloalandingresort.com/",
        "note": "Villas, huge pool"
      }
    ],
    "exps": [
      {
        "title": "Na Pali coast boat tour",
        "emoji": "🚤",
        "tag": "Adventure"
      },
      {
        "title": "Waimea Canyon lookouts",
        "emoji": "🏞",
        "tag": "Hiking"
      },
      {
        "title": "Tunnels Beach snorkeling",
        "emoji": "🤿",
        "tag": "Water"
      },
      {
        "title": "Wailua River kayak to falls",
        "emoji": "🛶",
        "tag": "Water"
      },
      {
        "title": "Mountain tubing irrigation canals",
        "emoji": "🛟",
        "tag": "Fun"
      },
      {
        "title": "Hanalei Bay surf lessons",
        "emoji": "🏄",
        "tag": "Water"
      },
      {
        "title": "Spouting Horn & Poipu turtles",
        "emoji": "🐢",
        "tag": "Animals"
      },
      {
        "title": "Kilauea Lighthouse seabirds",
        "emoji": "🗼",
        "tag": "Scenic"
      },
      {
        "title": "Shave ice in Kapaa town",
        "emoji": "🍧",
        "tag": "Food"
      },
      {
        "title": "Lydgate Beach protected pools",
        "emoji": "🏊",
        "tag": "Chill"
      }
    ],
    "nearby": [
      {
        "name": "Waimea Canyon",
        "exps": [
          {
            "title": "Canyon rim lookouts",
            "emoji": "🏞"
          },
          {
            "title": "Kokee trail hike",
            "emoji": "🥾"
          }
        ]
      },
      {
        "name": "Maui (2 nights)",
        "exps": [
          {
            "title": "Road to Hana",
            "emoji": "🛣"
          },
          {
            "title": "Molokini snorkel",
            "emoji": "🤿"
          }
        ]
      }
    ]
  },
  {
    "id": "costarica",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 10,
    "name": "Costa Rica",
    "origin": "r1",
    "r1": "+4",
    "concerns": [
      "Passport needed",
      "Long flight"
    ],
    "stays": [
      {
        "type": "🏝 Resort",
        "name": "Arenal Springs Resort",
        "url": "https://www.arenalsprings.com/",
        "note": "Volcano and hot springs"
      },
      {
        "type": "🏡 Shared house",
        "name": "Guanacaste beach villas",
        "url": "https://www.airbnb.com/s/Guanacaste,%20Costa%20Rica/homes",
        "note": "Pool, near beach"
      },
      {
        "type": "🛖 Cabins",
        "name": "Monteverde eco-lodges",
        "url": "https://www.vrbo.com/search?destination=Monteverde,%20Costa%20Rica",
        "note": "Cloud forest"
      },
      {
        "type": "⛺ Camping",
        "name": "Glamping near Manuel Antonio",
        "url": "https://www.airbnb.com/s/Manuel%20Antonio,%20Costa%20Rica/homes",
        "note": "Tent and treehouse stays"
      },
      {
        "type": "🏝 Resort",
        "name": "Tabacón Thermal Resort",
        "url": "https://www.tabacon.com/",
        "note": "Hot springs river, volcano"
      },
      {
        "type": "🏝 Resort",
        "name": "Westin Reserva Conchal",
        "url": "https://www.marriott.com/en-us/hotels/lirwi-the-westin-reserva-conchal-an-all-inclusive-golf-resort-and-spa/overview/",
        "note": "All-inclusive, beach"
      },
      {
        "type": "🏡 Shared house",
        "name": "Tamarindo surf houses",
        "url": "https://www.airbnb.com/s/Tamarindo,%20Costa%20Rica/homes",
        "note": "Pool, walkable town"
      },
      {
        "type": "🏨 Hotel",
        "name": "Arenas Del Mar",
        "url": "https://www.arenasdelmar.com/",
        "note": "Rainforest meets beach"
      }
    ],
    "exps": [
      {
        "title": "Arenal hanging bridges",
        "emoji": "🌉",
        "tag": "Hiking"
      },
      {
        "title": "Sloth and wildlife tour",
        "emoji": "🦥",
        "tag": "Animals"
      },
      {
        "title": "Zip line canopy",
        "emoji": "🪂",
        "tag": "Adventure"
      },
      {
        "title": "Manuel Antonio beach",
        "emoji": "🏖",
        "tag": "Chill"
      },
      {
        "title": "La Fortuna Waterfall swim",
        "emoji": "💧",
        "tag": "Water"
      },
      {
        "title": "Volcanic hot springs soak",
        "emoji": "♨️",
        "tag": "Chill"
      },
      {
        "title": "Chocolate & coffee farm tour",
        "emoji": "🍫",
        "tag": "Food"
      },
      {
        "title": "Gentle river safari float",
        "emoji": "🛶",
        "tag": "Animals"
      },
      {
        "title": "Night frog & wildlife walk",
        "emoji": "🐸",
        "tag": "Animals"
      },
      {
        "title": "Catamaran snorkel cove",
        "emoji": "⛵",
        "tag": "Water"
      }
    ],
    "nearby": [
      {
        "name": "Monteverde",
        "exps": [
          {
            "title": "Cloud forest hanging bridges",
            "emoji": "🌉"
          },
          {
            "title": "Night wildlife walk",
            "emoji": "🦉"
          }
        ]
      },
      {
        "name": "Manuel Antonio",
        "exps": [
          {
            "title": "National park beach hike",
            "emoji": "🥾"
          },
          {
            "title": "Sloth spotting",
            "emoji": "🦥"
          }
        ]
      }
    ]
  },
  {
    "id": "mccall",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 10,
    "name": "McCall, ID",
    "origin": "r1",
    "r1": "+4",
    "concerns": [],
    "stays": [
      {
        "type": "🏨 Lodge",
        "name": "Shore Lodge",
        "url": "https://www.shorelodge.com/",
        "note": "Lakefront, pool, walkable"
      },
      {
        "type": "🏡 Shared house",
        "name": "Payette Lake houses",
        "url": "https://www.airbnb.com/s/McCall,%20Idaho/homes",
        "note": "Kitchen, dock"
      },
      {
        "type": "🛖 Cabins",
        "name": "Cabins near Payette Lake",
        "url": "https://www.vrbo.com/search?destination=McCall,%20Idaho",
        "note": "Firepit"
      },
      {
        "type": "⛺ Camping",
        "name": "Ponderosa State Park",
        "url": "https://parksandrecreation.idaho.gov/parks/ponderosa/",
        "note": "Tent and RV sites"
      },
      {
        "type": "🏝 Resort",
        "name": "Tamarack Resort Lodge",
        "url": "https://tamarackidaho.com/",
        "note": "Lake, zip lines, pool"
      },
      {
        "type": "🏨 Hotel",
        "name": "Hotel McCall",
        "url": "https://www.hotelmccall.com/",
        "note": "Walkable downtown"
      },
      {
        "type": "🏡 Shared house",
        "name": "Meadows Valley homes",
        "url": "https://www.airbnb.com/s/New%20Meadows,%20Idaho/homes",
        "note": "Yard, quiet mountain vibe"
      },
      {
        "type": "🏢 Condo",
        "name": "Payette Lake condos",
        "url": "https://www.vrbo.com/search?destination=Payette%20Lake,%20Idaho",
        "note": "Kitchen, pool access"
      }
    ],
    "exps": [
      {
        "title": "Paddleboard Payette Lake",
        "emoji": "🏄",
        "tag": "Water"
      },
      {
        "title": "Ponderosa State Park hike",
        "emoji": "🥾",
        "tag": "Hiking"
      },
      {
        "title": "Lake cruise at sunset",
        "emoji": "⛵",
        "tag": "Chill"
      },
      {
        "title": "Tamarack zip line",
        "emoji": "🪂",
        "tag": "Adventure"
      },
      {
        "title": "Huckleberry ice cream stroll",
        "emoji": "🍦",
        "tag": "Food"
      },
      {
        "title": "Brundage scenic chairlift",
        "emoji": "🚡",
        "tag": "Scenic"
      },
      {
        "title": "Rent a pontoon boat",
        "emoji": "🚤",
        "tag": "Water"
      },
      {
        "title": "North Beach sandy swim",
        "emoji": "🏖",
        "tag": "Chill"
      },
      {
        "title": "Bike the Payette River trail",
        "emoji": "🚴",
        "tag": "Active"
      },
      {
        "title": "Goose Creek Falls hike",
        "emoji": "💧",
        "tag": "Hiking"
      }
    ],
    "nearby": [
      {
        "name": "Burgdorf Hot Springs",
        "exps": [
          {
            "title": "Soak in the historic pool",
            "emoji": "♨️"
          },
          {
            "title": "Forest cabin picnic",
            "emoji": "🧺"
          }
        ]
      },
      {
        "name": "Tamarack Resort",
        "exps": [
          {
            "title": "Zip line and aerial park",
            "emoji": "🪂"
          },
          {
            "title": "Village lake swim",
            "emoji": "🏊"
          }
        ]
      }
    ]
  },
  {
    "id": "glacier",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 10,
    "name": "Glacier Park, MT",
    "origin": "r1",
    "r1": "+4",
    "concerns": [
      "RV/camper veto"
    ],
    "stays": [
      {
        "type": "🏨 Lodge",
        "name": "Lake McDonald Lodge",
        "url": "https://www.glaciernationalparklodges.com/",
        "note": "In the park"
      },
      {
        "type": "🏡 Shared house",
        "name": "Whitefish & Columbia Falls homes",
        "url": "https://www.airbnb.com/s/Whitefish,%20Montana/homes",
        "note": "Kitchen, mountain views"
      },
      {
        "type": "🛖 Cabins",
        "name": "West Glacier cabins",
        "url": "https://www.vrbo.com/search?destination=West%20Glacier,%20Montana",
        "note": "Near park entrance"
      },
      {
        "type": "⛺ Camping",
        "name": "Apgar Campground",
        "url": "https://www.recreation.gov/search?q=Apgar%20Campground%20Glacier",
        "note": "Tent sites by the lake"
      },
      {
        "type": "🏨 Lodge",
        "name": "Many Glacier Hotel",
        "url": "https://www.glaciernationalparklodges.com/",
        "note": "Iconic turquoise lake views"
      },
      {
        "type": "🏝 Resort",
        "name": "Lodge at Whitefish Lake",
        "url": "https://www.lodgeatwhitefishlake.com/",
        "note": "Pool, beach, boat rentals"
      },
      {
        "type": "🏨 Hotel",
        "name": "Grouse Mountain Lodge",
        "url": "https://www.glacierparkcollection.com/lodging/grouse-mountain-lodge/",
        "note": "Pool, hot tubs, walkable"
      },
      {
        "type": "🛖 Cabins",
        "name": "Under Canvas Glacier",
        "url": "https://www.undercanvas.com/camps/glacier/",
        "note": "Glamping safari tents"
      }
    ],
    "exps": [
      {
        "title": "Going-to-the-Sun Road drive",
        "emoji": "🛣",
        "tag": "Scenic"
      },
      {
        "title": "Trail of the Cedars & Avalanche Lake",
        "emoji": "🥾",
        "tag": "Hiking"
      },
      {
        "title": "Lake McDonald kayak",
        "emoji": "🛶",
        "tag": "Water"
      },
      {
        "title": "Wildlife spotting at Many Glacier",
        "emoji": "🐻",
        "tag": "Animals"
      },
      {
        "title": "Red Jammer bus tour",
        "emoji": "🚌",
        "tag": "Scenic"
      },
      {
        "title": "Whitefish Lake beach day",
        "emoji": "🏖",
        "tag": "Chill"
      },
      {
        "title": "Flathead River scenic float",
        "emoji": "🛟",
        "tag": "Water"
      },
      {
        "title": "Huckleberry bear-claw bakery",
        "emoji": "🥐",
        "tag": "Food"
      },
      {
        "title": "Hidden Lake Overlook trail",
        "emoji": "🏔",
        "tag": "Hiking"
      },
      {
        "title": "Glacier boat tour",
        "emoji": "⛴",
        "tag": "Scenic"
      }
    ],
    "nearby": [
      {
        "name": "Whitefish",
        "exps": [
          {
            "title": "Lake beach and paddle",
            "emoji": "🛶"
          },
          {
            "title": "Downtown ice cream stroll",
            "emoji": "🍦"
          }
        ]
      },
      {
        "name": "Flathead Lake",
        "exps": [
          {
            "title": "Cherry stand stop",
            "emoji": "🍒"
          },
          {
            "title": "Boat and swim day",
            "emoji": "⛵"
          }
        ]
      }
    ]
  },
  {
    "id": "tahoe",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 9,
    "name": "Lake Tahoe",
    "origin": "r1",
    "r1": "+3",
    "concerns": [],
    "stays": [
      {
        "type": "🏝 Resort",
        "name": "Hyatt Regency Lake Tahoe",
        "url": "https://www.hyatt.com/hyatt-regency/en-US/tvlrl-hyatt-regency-lake-tahoe-resort-spa-and-casino",
        "note": "Beachfront, pool"
      },
      {
        "type": "🏡 Shared house",
        "name": "Tahoe vacation homes",
        "url": "https://www.airbnb.com/s/Lake%20Tahoe,%20California/homes",
        "note": "Hot tub, game room"
      },
      {
        "type": "🏢 Condo",
        "name": "Tahoe condos",
        "url": "https://www.vrbo.com/search?destination=Lake%20Tahoe",
        "note": "Pool, kitchen"
      },
      {
        "type": "⛺ Camping",
        "name": "D.L. Bliss State Park",
        "url": "https://www.parks.ca.gov/?page_id=506",
        "note": "Lakeside tents"
      },
      {
        "type": "🏝 Resort",
        "name": "Edgewood Tahoe Resort",
        "url": "https://edgewoodtahoe.com/",
        "note": "Lakefront pool, firepits"
      },
      {
        "type": "🏨 Lodge",
        "name": "Everline Resort & Spa",
        "url": "https://www.destinationhotels.com/everline-resort",
        "note": "Pools, waterslide, bikes"
      },
      {
        "type": "🏡 Shared house",
        "name": "Incline Village homes",
        "url": "https://www.airbnb.com/s/Incline%20Village,%20Nevada/homes",
        "note": "Quiet north shore beaches"
      },
      {
        "type": "🛖 Cabins",
        "name": "Tahoe Vista cabins",
        "url": "https://www.vrbo.com/search?destination=Tahoe%20Vista,%20California",
        "note": "Walkable to lake"
      }
    ],
    "exps": [
      {
        "title": "Emerald Bay kayak",
        "emoji": "🛶",
        "tag": "Water"
      },
      {
        "title": "Rim Trail bike ride",
        "emoji": "🚴",
        "tag": "Active"
      },
      {
        "title": "Sand Harbor beach day",
        "emoji": "🏖",
        "tag": "Chill"
      },
      {
        "title": "Heavenly gondola",
        "emoji": "🚡",
        "tag": "Scenic"
      },
      {
        "title": "M.S. Dixie II lake cruise",
        "emoji": "⛴",
        "tag": "Scenic"
      },
      {
        "title": "Vikingsholm Castle walk",
        "emoji": "🏰",
        "tag": "Culture"
      },
      {
        "title": "Truckee River gentle raft",
        "emoji": "🛟",
        "tag": "Water"
      },
      {
        "title": "Pope Beach picnic & swim",
        "emoji": "🧺",
        "tag": "Chill"
      },
      {
        "title": "Ropes course in the pines",
        "emoji": "🧗",
        "tag": "Fun"
      }
    ],
    "nearby": [
      {
        "name": "Truckee",
        "exps": [
          {
            "title": "Historic downtown stroll",
            "emoji": "🏘"
          },
          {
            "title": "Donner Lake paddle",
            "emoji": "🛶"
          },
          {
            "title": "River rafting",
            "emoji": "🚣"
          },
          {
            "title": "Train depot and shops",
            "emoji": "🚂"
          }
        ]
      }
    ]
  },
  {
    "id": "kiawah",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 9,
    "name": "Kiawah Island, SC",
    "origin": "r1",
    "r1": "+3",
    "concerns": [],
    "stays": [
      {
        "type": "🏝 Resort",
        "name": "The Sanctuary",
        "url": "https://www.kiawahresort.com/",
        "note": "Oceanfront resort"
      },
      {
        "type": "🏡 Shared house",
        "name": "Kiawah beach houses",
        "url": "https://www.airbnb.com/s/Kiawah%20Island,%20South%20Carolina/homes",
        "note": "Pool, bikes"
      },
      {
        "type": "🏢 Condo",
        "name": "Seabrook condos",
        "url": "https://www.vrbo.com/search?destination=Seabrook%20Island,%20South%20Carolina",
        "note": "Walkable to beach"
      },
      {
        "type": "⛺ Camping",
        "name": "James Island County Park",
        "url": "https://www.ccprc.com/",
        "note": "Tent camping near Charleston"
      },
      {
        "type": "🏡 Shared house",
        "name": "East Beach villas",
        "url": "https://www.vrbo.com/search?destination=East%20Beach%20Kiawah%20Island",
        "note": "Walkable to Night Heron Park"
      },
      {
        "type": "🏝 Resort",
        "name": "Kiawah Island Golf Resort Villas",
        "url": "https://kiawahresort.com/accommodations/villas/",
        "note": "Kitchens, resort pools"
      },
      {
        "type": "🏡 Shared house",
        "name": "Folly Beach homes",
        "url": "https://www.airbnb.com/s/Folly%20Beach,%20South%20Carolina/homes",
        "note": "Casual surf-town vibe"
      },
      {
        "type": "🏨 Hotel",
        "name": "Andell Inn",
        "url": "https://www.andellinn.com/",
        "note": "Freshfields Village, pool"
      }
    ],
    "exps": [
      {
        "title": "Bike the beach at low tide",
        "emoji": "🚴",
        "tag": "Active"
      },
      {
        "title": "Crab and dolphin boat tour",
        "emoji": "🐬",
        "tag": "Animals"
      },
      {
        "title": "Charleston day trip",
        "emoji": "🏛",
        "tag": "Culture"
      },
      {
        "title": "Beachcombing at Captain Sam's",
        "emoji": "🐚",
        "tag": "Chill"
      },
      {
        "title": "Night Heron Park nature center",
        "emoji": "🐢",
        "tag": "Animals"
      },
      {
        "title": "Kayak the tidal salt marsh",
        "emoji": "🛶",
        "tag": "Water"
      },
      {
        "title": "Freshfields Village ice cream",
        "emoji": "🍦",
        "tag": "Food"
      },
      {
        "title": "Angel Oak ancient tree visit",
        "emoji": "🌳",
        "tag": "Scenic"
      },
      {
        "title": "Sunset pier crabbing",
        "emoji": "🦀",
        "tag": "Fun"
      }
    ],
    "nearby": [
      {
        "name": "Charleston",
        "exps": [
          {
            "title": "Rainbow Row walk",
            "emoji": "🎨"
          },
          {
            "title": "Fort Sumter boat",
            "emoji": "⛴"
          },
          {
            "title": "Waterfront Park fountain",
            "emoji": "⛲"
          },
          {
            "title": "Market and beignets",
            "emoji": "🥐"
          }
        ]
      }
    ]
  },
  {
    "id": "jackson",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 9,
    "name": "Jackson Hole & Tetons",
    "origin": "ai",
    "why": "Matches hiking, national parks and animals votes; green dates and roughly an 8 hour drive from Boise.",
    "concerns": [],
    "stays": [
      {
        "type": "🏨 Lodge",
        "name": "Jackson Lake Lodge",
        "url": "https://www.gtlc.com/lodgingdining/jackson-lake-lodge",
        "note": "Inside Grand Teton NP"
      },
      {
        "type": "🏡 Shared house",
        "name": "Teton Village homes",
        "url": "https://www.airbnb.com/s/Jackson,%20Wyoming/homes",
        "note": "Kitchen, mountain views"
      },
      {
        "type": "🛖 Cabins",
        "name": "Moran cabins",
        "url": "https://www.vrbo.com/search?destination=Moran,%20Wyoming",
        "note": "Near Oxbow Bend"
      },
      {
        "type": "⛺ Camping",
        "name": "Gros Ventre Campground",
        "url": "https://www.recreation.gov/search?q=Gros%20Ventre%20Campground",
        "note": "Tent sites in the park"
      },
      {
        "type": "🏝 Resort",
        "name": "Snow King Resort",
        "url": "https://www.snowking.com/",
        "note": "Pool, coaster, walkable town"
      },
      {
        "type": "🏨 Hotel",
        "name": "The Lodge at Jackson Hole",
        "url": "https://www.lodgeatjh.com/",
        "note": "Pool, hot tub, breakfast"
      },
      {
        "type": "🛖 Cabins",
        "name": "Signal Mountain Lodge",
        "url": "https://www.signalmountainlodge.com/",
        "note": "Lakeside park cabins"
      },
      {
        "type": "🏢 Condo",
        "name": "Jackson Hole condos",
        "url": "https://www.vrbo.com/search?destination=Teton%20Village,%20Wyoming",
        "note": "Kitchen, gondola access"
      }
    ],
    "exps": [
      {
        "title": "Jenny Lake boat and hike",
        "emoji": "⛴",
        "tag": "Hiking"
      },
      {
        "title": "Snake River float trip",
        "emoji": "🛶",
        "tag": "Water"
      },
      {
        "title": "Wildlife safari",
        "emoji": "🦬",
        "tag": "Animals"
      },
      {
        "title": "Town Square and rodeo night",
        "emoji": "🤠",
        "tag": "Fun"
      },
      {
        "title": "Aerial Tram to peak waffles",
        "emoji": "🧇",
        "tag": "Food"
      },
      {
        "title": "Snow King alpine coaster",
        "emoji": "🎢",
        "tag": "Fun"
      },
      {
        "title": "Moulton Barn sunrise photo",
        "emoji": "📸",
        "tag": "Scenic"
      },
      {
        "title": "Moose spotting at Schwabacher",
        "emoji": "🫎",
        "tag": "Animals"
      },
      {
        "title": "Bike path to the park",
        "emoji": "🚴",
        "tag": "Active"
      }
    ],
    "nearby": [
      {
        "name": "Yellowstone day trip",
        "exps": [
          {
            "title": "Old Faithful",
            "emoji": "🌋"
          },
          {
            "title": "Bison valley drive",
            "emoji": "🦬"
          }
        ]
      },
      {
        "name": "Driggs, ID",
        "exps": [
          {
            "title": "Teton Valley farm stand",
            "emoji": "🌽"
          },
          {
            "title": "Grand Targhee summer lift",
            "emoji": "🚡"
          }
        ]
      }
    ]
  },
  {
    "id": "cda",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 9,
    "name": "Coeur d'Alene, ID",
    "origin": "ai",
    "why": "Fits lake and boating, waterpark and sports votes. Resort with pool and walkable, about an 8 hour drive from Boise.",
    "concerns": [],
    "stays": [
      {
        "type": "🏝 Resort",
        "name": "The Coeur d'Alene Resort",
        "url": "https://www.cdaresort.com/",
        "note": "Lakefront, pool, boardwalk"
      },
      {
        "type": "🏡 Shared house",
        "name": "Lake houses",
        "url": "https://www.airbnb.com/s/Coeur%20d'Alene,%20Idaho/homes",
        "note": "Dock, kitchen"
      },
      {
        "type": "🏢 Condo",
        "name": "Downtown condos",
        "url": "https://www.vrbo.com/search?destination=Coeur%20d'Alene,%20Idaho",
        "note": "Walkable"
      },
      {
        "type": "⛺ Camping",
        "name": "Heyburn State Park",
        "url": "https://parksandrecreation.idaho.gov/parks/heyburn/",
        "note": "Tent and cabin sites"
      },
      {
        "type": "🏨 Hotel",
        "name": "SpringHill Suites CDA",
        "url": "https://www.marriott.com/hotels/travel/gegsh-springhill-suites-coeur-dalene/",
        "note": "Pool, near riverfront"
      },
      {
        "type": "🏡 Shared house",
        "name": "Hayden Lake homes",
        "url": "https://www.airbnb.com/s/Hayden,%20Idaho/homes",
        "note": "Quiet lakefront docks"
      },
      {
        "type": "🏝 Resort",
        "name": "Triple Play Resort Hotel",
        "url": "https://www.3play.com/",
        "note": "Indoor waterpark & games"
      },
      {
        "type": "🛖 Cabins",
        "name": "Priest Lake cabins",
        "url": "https://www.vrbo.com/search?destination=Priest%20Lake,%20Idaho",
        "note": "North Idaho woods"
      }
    ],
    "exps": [
      {
        "title": "Lake cruise",
        "emoji": "⛵",
        "tag": "Chill"
      },
      {
        "title": "Silverwood theme park & waterpark",
        "emoji": "🎢",
        "tag": "Fun"
      },
      {
        "title": "Trail of the Coeur d'Alenes bike",
        "emoji": "🚴",
        "tag": "Active"
      },
      {
        "title": "Tubbs Hill hike and swim",
        "emoji": "🥾",
        "tag": "Hiking"
      },
      {
        "title": "Floating boardwalk sunset walk",
        "emoji": "🌅",
        "tag": "Scenic"
      },
      {
        "title": "City Beach paddleboards",
        "emoji": "🏄",
        "tag": "Water"
      },
      {
        "title": "Rent a family pontoon",
        "emoji": "🚤",
        "tag": "Water"
      },
      {
        "title": "Downtown ice cream & splash pad",
        "emoji": "🍦",
        "tag": "Fun"
      },
      {
        "title": "Mineral Ridge overlook hike",
        "emoji": "🏞",
        "tag": "Hiking"
      }
    ],
    "nearby": [
      {
        "name": "Sandpoint",
        "exps": [
          {
            "title": "Lake Pend Oreille beach",
            "emoji": "🏖"
          },
          {
            "title": "Schweitzer scenic lift",
            "emoji": "🚡"
          },
          {
            "title": "Bridge and boardwalk stroll",
            "emoji": "🌉"
          },
          {
            "title": "Local huckleberry treats",
            "emoji": "🫐"
          }
        ]
      }
    ]
  },
  {
    "id": "parkcity",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 9,
    "name": "Park City, UT",
    "origin": "ai",
    "why": "Summer mountain resort with sports, hiking and a pool-and-kitchen mix. About a 5 hour drive from Boise; early June is open.",
    "concerns": [],
    "stays": [
      {
        "type": "🏝 Resort",
        "name": "Park City Mountain Village",
        "url": "https://www.parkcitymountain.com/",
        "note": "Walkable base"
      },
      {
        "type": "🏡 Shared house",
        "name": "Deer Valley homes",
        "url": "https://www.airbnb.com/s/Park%20City,%20Utah/homes",
        "note": "Hot tub, game room"
      },
      {
        "type": "🏢 Condo",
        "name": "Canyons Village condos",
        "url": "https://www.vrbo.com/search?destination=Park%20City,%20Utah",
        "note": "Pool, kitchen"
      },
      {
        "type": "⛺ Camping",
        "name": "Jordanelle State Park",
        "url": "https://stateparks.utah.gov/parks/jordanelle/",
        "note": "Lakeside tents"
      },
      {
        "type": "🏝 Resort",
        "name": "Grand Summit Hotel",
        "url": "https://www.parkcitymountain.com/plan-your-trip/stay/grand-summit-hotel.aspx",
        "note": "Heated pool, suites"
      },
      {
        "type": "🏨 Hotel",
        "name": "Westgate Park City",
        "url": "https://www.westgateresorts.com/hotels/utah/park-city/westgate-park-city-resort/",
        "note": "Huge pools, game room"
      },
      {
        "type": "🏡 Shared house",
        "name": "Old Town walk-to-all homes",
        "url": "https://www.airbnb.com/s/Old%20Town%20Park%20City,%20Utah/homes",
        "note": "Walkable to Main Street"
      },
      {
        "type": "🏨 Lodge",
        "name": "Zermatt Utah Resort (Midway)",
        "url": "https://www.zermattresort.com/",
        "note": "Indoor/outdoor pool, near crater"
      }
    ],
    "exps": [
      {
        "title": "Alpine coaster",
        "emoji": "🎢",
        "tag": "Fun"
      },
      {
        "title": "Jordanelle paddleboards",
        "emoji": "🏄",
        "tag": "Water"
      },
      {
        "title": "Main Street stroll",
        "emoji": "🛍",
        "tag": "Chill"
      },
      {
        "title": "Mountain bike trails",
        "emoji": "🚵",
        "tag": "Active"
      },
      {
        "title": "Utah Olympic Park tubing & zip",
        "emoji": "🏅",
        "tag": "Adventure"
      },
      {
        "title": "Park Silly Sunday Market",
        "emoji": "🎪",
        "tag": "Food"
      },
      {
        "title": "Homestead Crater warm soak",
        "emoji": "♨️",
        "tag": "Water"
      },
      {
        "title": "Scenic chairlift & mountain slide",
        "emoji": "🚡",
        "tag": "Fun"
      },
      {
        "title": "Easy aspen grove hike",
        "emoji": "🥾",
        "tag": "Hiking"
      }
    ],
    "nearby": []
  },
  {
    "id": "sunvalley",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 9,
    "name": "Sun Valley, ID",
    "origin": "ai",
    "why": "Hiking, sports and a pool-and-kitchen setup. Only about 3 hours from Boise, so more time there.",
    "concerns": [],
    "stays": [
      {
        "type": "🏨 Lodge",
        "name": "Sun Valley Lodge",
        "url": "https://www.sunvalley.com/",
        "note": "Resort with pools"
      },
      {
        "type": "🏡 Shared house",
        "name": "Ketchum homes",
        "url": "https://www.airbnb.com/s/Ketchum,%20Idaho/homes",
        "note": "Kitchen, mountain views"
      },
      {
        "type": "🏢 Condo",
        "name": "Elkhorn condos",
        "url": "https://www.vrbo.com/search?destination=Sun%20Valley,%20Idaho",
        "note": "Pool, walkable"
      },
      {
        "type": "⛺ Camping",
        "name": "Easley & Baker Creek campgrounds",
        "url": "https://www.recreation.gov/search?q=Sawtooth%20National%20Forest%20Ketchum",
        "note": "Tent sites"
      },
      {
        "type": "🏨 Hotel",
        "name": "Limelight Hotel Ketchum",
        "url": "https://www.limelighthotels.com/ketchum",
        "note": "Pool, hot tubs, walkable"
      },
      {
        "type": "🏨 Lodge",
        "name": "Knob Hill Inn",
        "url": "https://www.knobhillinn.com/",
        "note": "Pool, gardens, bikes"
      },
      {
        "type": "🏡 Shared house",
        "name": "Hailey family homes",
        "url": "https://www.airbnb.com/s/Hailey,%20Idaho/homes",
        "note": "Yards, quiet valley"
      },
      {
        "type": "🛖 Cabins",
        "name": "Redfish Lake Lodge cabins",
        "url": "https://redfishlake.com/",
        "note": "Right on the water"
      }
    ],
    "exps": [
      {
        "title": "Bald Mountain scenic chairlift",
        "emoji": "🚡",
        "tag": "Scenic"
      },
      {
        "title": "Wood River bike path",
        "emoji": "🚴",
        "tag": "Active"
      },
      {
        "title": "Redfish Lake swim and paddle",
        "emoji": "🏄",
        "tag": "Water"
      },
      {
        "title": "Ice show and Main Street evening",
        "emoji": "⛸",
        "tag": "Fun"
      },
      {
        "title": "Sun Valley Village outdoor pool",
        "emoji": "🏊",
        "tag": "Chill"
      },
      {
        "title": "Sawtooth Botanical Garden",
        "emoji": "🌸",
        "tag": "Chill"
      },
      {
        "title": "Mini golf & village bowling",
        "emoji": "🎳",
        "tag": "Fun"
      },
      {
        "title": "Warm Springs Creek picnic",
        "emoji": "🧺",
        "tag": "Chill"
      },
      {
        "title": "Adams Gulch family hike",
        "emoji": "🥾",
        "tag": "Hiking"
      }
    ],
    "nearby": [
      {
        "name": "Redfish Lake",
        "exps": [
          {
            "title": "Boat across the lake",
            "emoji": "⛴"
          },
          {
            "title": "Sawtooth hike",
            "emoji": "🥾"
          }
        ]
      },
      {
        "name": "Craters of the Moon",
        "exps": [
          {
            "title": "Lava tube caves",
            "emoji": "🕳"
          },
          {
            "title": "Cinder cone climb",
            "emoji": "🌋"
          }
        ]
      }
    ]
  },
  {
    "id": "bend",
    "photos": true,
    "stayPhotos": 8,
    "expPhotos": 9,
    "name": "Bend, OR",
    "origin": "ai",
    "why": "Rivers, lakes, hiking and sports in one town. About a 5 hour drive from Boise, and June is prime.",
    "concerns": [],
    "stays": [
      {
        "type": "🏝 Resort",
        "name": "Sunriver Resort",
        "url": "https://www.sunriver-resort.com/",
        "note": "Pools, bikes, golf"
      },
      {
        "type": "🏡 Shared house",
        "name": "Bend vacation homes",
        "url": "https://www.airbnb.com/s/Bend,%20Oregon/homes",
        "note": "Hot tub, yard"
      },
      {
        "type": "🏢 Condo",
        "name": "Old Mill condos",
        "url": "https://www.vrbo.com/search?destination=Bend,%20Oregon",
        "note": "Walkable"
      },
      {
        "type": "⛺ Camping",
        "name": "Tumalo State Park",
        "url": "https://stateparks.oregon.gov/index.cfm?do=visit.park-detail&parkId=146",
        "note": "River tent sites"
      },
      {
        "type": "🏝 Resort",
        "name": "Tetherow Resort",
        "url": "https://www.tetherow.com/",
        "note": "Pool, firepits, views"
      },
      {
        "type": "🏨 Hotel",
        "name": "McMenamins Old St. Francis",
        "url": "https://www.mcmenamins.com/old-st-francis-school",
        "note": "Soaking pool, movie theater"
      },
      {
        "type": "🏡 Shared house",
        "name": "Sunriver homes with bikes",
        "url": "https://www.airbnb.com/s/Sunriver,%20Oregon/homes",
        "note": "SHARC waterpark passes"
      },
      {
        "type": "🏨 Lodge",
        "name": "Mount Bachelor Village",
        "url": "https://www.mtbachelorvillage.com/",
        "note": "River trail, pool"
      }
    ],
    "exps": [
      {
        "title": "Deschutes River float",
        "emoji": "🛟",
        "tag": "Water"
      },
      {
        "title": "Lava Butte and cinder cone",
        "emoji": "🌋",
        "tag": "Hiking"
      },
      {
        "title": "Brewery and food cart evening",
        "emoji": "🍔",
        "tag": "Food"
      },
      {
        "title": "Paddle Elk Lake",
        "emoji": "🏄",
        "tag": "Water"
      },
      {
        "title": "High Desert Museum wildlife",
        "emoji": "🦉",
        "tag": "Animals"
      },
      {
        "title": "SHARC waterpark & lazy river",
        "emoji": "🏊",
        "tag": "Fun"
      },
      {
        "title": "Old Mill District riverwalk",
        "emoji": "🌉",
        "tag": "Chill"
      },
      {
        "title": "Lava River Cave flashlight walk",
        "emoji": "🕳",
        "tag": "Adventure"
      },
      {
        "title": "Tumalo Falls viewpoint",
        "emoji": "💧",
        "tag": "Scenic"
      }
    ],
    "nearby": [
      {
        "name": "Smith Rock",
        "exps": [
          {
            "title": "Misery Ridge hike",
            "emoji": "🥾"
          },
          {
            "title": "Crooked River walk",
            "emoji": "🌊"
          }
        ]
      },
      {
        "name": "Crater Lake",
        "exps": [
          {
            "title": "Rim drive",
            "emoji": "🚗"
          },
          {
            "title": "Boat to Wizard Island",
            "emoji": "⛵"
          }
        ]
      }
    ]
  }
];
  places.forEach(p => {
    if (p.photos) p.imgs = [0, 1, 2, 3].map(i => "assets/summer/r2/" + p.id + "/place_" + i + ".jpg");
  });
  const dates = [
  {
    "id": "d1",
    "label": "May 30 – Jun 6",
    "note": "Open for Boise, Grumpies and CHS"
  },
  {
    "id": "d2",
    "label": "Jul 4 – 11",
    "note": "Fourth of July week"
  },
  {
    "id": "d3",
    "label": "Jul 31 – Aug 7",
    "note": "Late summer"
  }
];
  return { places, dates, gateHash: "6406913db6a65c580d78545b5e498a3771a59bb382842f434bd27f999bd526bc" };
})();
