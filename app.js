/* A BuLawSen Kinda Vacay Planner — Compact Redesigned App + Cloudflare Worker/D1 Sync */
(function () {
  "use strict";

  const STORAGE_KEY = "bulawsen_vacay_state_v2";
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
    "🏡 One big shared house",
    "🏘️ Separate condos nearby",
    "🌲 Cabins / cottages",
    "🏨 Resort / hotel rooms",
    "🏔️ Boutique lodge"
  ];

  const LODGING_FEATURES = [
    "🍳 Full kitchen",
    "🏊 Pool / hot tub",
    "🛏️ Main-floor bedroom",
    "🌳 Yard / hang space",
    "🎮 Game / bunk room",
    "🚶 Walkable town/beach",
    "♿ Elevator / ramp",
    "🧺 Washer / dryer"
  ];

  const KID_VIBES = [
    "🏖️ Beach", "🎢 Theme Park", "🦓 Animals", "🏊 Waterpark",
    "🥾 Hiking", "🚂 Trains", "🍦 Ice Cream", "🏕️ Campfire", "🎨 Museums"
  ];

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
        roundThemes: { r1: "coastal", r2: "editorial", r3: "scrapbook", r4: "camp" }
      },
      households: [
        { id: "h1", name: "Household 1", subtitle: "Couple + 6 kids", isCouple: true },
        { id: "h2", name: "Household 2", subtitle: "Couple + 2 kids", isCouple: true },
        { id: "gp", name: "Grandparents", subtitle: "Couple", isCouple: true },
        { id: "bro", name: "Brother", subtitle: "Solo (2 R2 votes)", isCouple: false }
      ],
      roster: [
        { id: "p_h1_a1", householdId: "h1", name: "Parent 1A", nickname: "Mom 1", avatar: "👩", role: "adult" },
        { id: "p_h1_a2", householdId: "h1", name: "Parent 1B", nickname: "Dad 1", avatar: "👨", role: "adult" },
        { id: "p_h1_k1", householdId: "h1", name: "Kid 1", nickname: "Kid 1", avatar: "🐬", role: "kid_8plus" },
        { id: "p_h1_k2", householdId: "h1", name: "Kid 2", nickname: "Kid 2", avatar: "⚽", role: "kid_8plus" },
        { id: "p_h1_k3", householdId: "h1", name: "Kid 3", nickname: "Kid 3", avatar: "🤸", role: "kid_8plus" },
        { id: "p_h1_k4", householdId: "h1", name: "Kid 4", nickname: "Kid 4", avatar: "🍦", role: "kid_3to7" },
        { id: "p_h1_k5", householdId: "h1", name: "Kid 5", nickname: "Kid 5", avatar: "🦋", role: "kid_3to7" },
        { id: "p_h1_k6", householdId: "h1", name: "Kid 6", nickname: "Baby 6", avatar: "👶", role: "kid_under3" },
        { id: "p_h2_a1", householdId: "h2", name: "Parent 2A", nickname: "Mom 2", avatar: "🌻", role: "adult" },
        { id: "p_h2_a2", householdId: "h2", name: "Parent 2B", nickname: "Dad 2", avatar: "🧔", role: "adult" },
        { id: "p_h2_k1", householdId: "h2", name: "Kid A", nickname: "Kid A", avatar: "🚀", role: "kid_8plus" },
        { id: "p_h2_k2", householdId: "h2", name: "Kid B", nickname: "Kid B", avatar: "🦄", role: "kid_3to7" },
        { id: "p_gp_1", householdId: "gp", name: "Grandma", nickname: "Nana", avatar: "👵", role: "adult" },
        { id: "p_gp_2", householdId: "gp", name: "Grandpa", nickname: "Papa", avatar: "👴", role: "adult" },
        { id: "p_bro", householdId: "bro", name: "Brother", nickname: "Uncle", avatar: "😎", role: "adult" }
      ],
      trips: [
        {
          id: "trip_2027",
          title: "2027 Family Trip",
          status: "active",
          year: 2027,
          lockedSeason: "Summer 2027",
          rounds: {
            r1: { open: true, revealed: false },
            r2: { open: true, revealed: false },
            r3: { open: true, revealed: false },
            r4: { open: true, revealed: false }
          },
          r1Surveys: {
            h1: {
              vibe: "Sunny, calm water, room for everyone to hang out together, easy downtime for little kids.",
              tripLength: 7,
              housingStyles: ["🏡 One big shared house"],
              lodgingFeatures: ["🍳 Full kitchen", "🏊 Pool / hot tub", "🛏️ Main-floor bedroom", "🌳 Yard / hang space"],
              lodgingNotes: "Would love a shallow pool ledge and one quiet room for naps.",
              travelStyle: "drive_8",
              accessibility: "Minimal stairs; stroller-friendly paths.",
              submitted: true
            }
          },
          r1KidIdeas: {
            p_h1_k1: { vibes: ["🏊 Waterpark", "🏖️ Beach"], notes: ["Lazy river & kayaking"] },
            p_h1_k3: { vibes: ["🦓 Animals"], notes: ["Aquarium or dolphin boat"] },
            p_h2_k1: { vibes: ["🏖️ Beach", "🍦 Ice Cream"], notes: ["Boogie boarding"] }
          },
          r1Availability: {
            h1: {
              "2027-06-12": { status: "green", note: "School out!" },
              "2027-06-13": { status: "green", note: "School out!" },
              "2027-06-14": { status: "green", note: "School out!" },
              "2027-06-15": { status: "green", note: "School out!" },
              "2027-06-16": { status: "green", note: "School out!" },
              "2027-06-17": { status: "green", note: "School out!" },
              "2027-06-18": { status: "green", note: "School out!" },
              "2027-03-13": { status: "red", note: "Kid 3 gymnastics" },
              "2027-03-14": { status: "red", note: "Kid 3 gymnastics" }
            },
            gp: {
              "2027-06-12": { status: "green", note: "Wide open" },
              "2027-06-13": { status: "green", note: "Wide open" },
              "2027-06-14": { status: "green", note: "Wide open" },
              "2027-07-04": { status: "red", note: "Ohio reunion" }
            }
          },
          r2DateWindows: [
            { id: "w1", label: "June 12 – 19, 2027", meta: "7 nights · Best overlap" },
            { id: "w2", label: "July 10 – 17, 2027", meta: "7 nights · Check work notes" },
            { id: "w3", label: "August 7 – 14, 2027", meta: "7 nights · Before school" }
          ],
          r2Options: [
            { id: "obx", name: "Outer Banks, NC", tag: "Beach · Driveable", emoji: "🏖️", desc: "Shared oceanfront house, pool, lighthouse & calm sound water." },
            { id: "acadia", name: "Acadia / Bar Harbor, ME", tag: "Coast + Park", emoji: "🦞", desc: "Cool temps, lobster shacks, easy carriage roads & tide pools." },
            { id: "smokies", name: "Lake Lure, NC", tag: "Lake + Mountains", emoji: "⛰️", desc: "Boating, tubing, waterfalls & cozy porch views." },
            { id: "sd", name: "San Diego, CA", tag: "Zoo + Beach", emoji: "🦒", desc: "World-famous zoo, gentle beaches & direct flights." }
          ],
          r2Votes: {
            p_gp_1: { allocations: { obx: 1 }, windows: ["w1"], note: "Love an easy flat beach house." }
          },
          r3Options: [
            { id: "obx", name: "Outer Banks, NC", emoji: "🏖️", experiences: ["Dolphin boat & sound kayaking", "Wild horses 4×4 safari", "Aquarium, mini golf & pizza"] },
            { id: "acadia", name: "Acadia, ME", emoji: "🦞", experiences: ["Tide pool & sand beach day", "Scenic lobster boat cruise", "Carriage road picnic"] },
            { id: "sd", name: "San Diego, CA", emoji: "🦒", experiences: ["San Diego Zoo full day", "Gentle cove & sea lions", "Harbor boat + boardwalk"] }
          ],
          r3Votes: {},
          r4Options: [
            {
              id: "obx", name: "Outer Banks Oceanfront Week", sub: "June 12–19, 2027 · Shared 7BR House", emoji: "🏖️",
              days: [
                ["Day 1", "Arrive, pool swim, welcome taco bar"],
                ["Day 2", "Calm sound beach + wild horse safari"],
                ["Day 3", "Lighthouse stroll & aquarium"],
                ["Day 4", "Pool rest day + family cookout"],
                ["Day 5", "Dolphin cruise + boardwalk ice cream"],
                ["Day 6", "Mini golf + sunset bonfire"]
              ],
              fits: "Ramp, elevator, shallow pool ledge for 3–7s."
            },
            {
              id: "sd", name: "San Diego Coastal Explorer", sub: "June 12–19, 2027 · Two Villas", emoji: "🦒",
              days: [
                ["Day 1", "Arrive, sunset walk & casual dinner"],
                ["Day 2", "San Diego Zoo (shuttle friendly)"],
                ["Day 3", "Gentle cove beach & sea lions"],
                ["Day 4", "Balboa Park or pool downtime"],
                ["Day 5", "Harbor boat + Coronado ice cream"],
                ["Day 6", "Beach picnic & farewell dinner"]
              ],
              fits: "Separate quiet villas, direct flights, paved paths."
            }
          ],
          r4Votes: {}
        },
        {
          id: "trip_2026",
          title: "2026 Blue Ridge Cabin",
          status: "archived",
          year: 2026,
          lockedSeason: "Fall 2026",
          rounds: {
            r1: { open: false, revealed: true },
            r2: { open: false, revealed: true },
            r3: { open: false, revealed: true },
            r4: { open: false, revealed: true }
          },
          r1Surveys: {}, r1KidIdeas: {}, r1Availability: {},
          r2DateWindows: [], r2Options: [], r2Votes: {},
          r3Options: [], r3Votes: {},
          r4Options: [
            {
              id: "br", name: "Blue Ridge Fall Leaf Weekend", sub: "Oct 16–19, 2026 · Completed", emoji: "🍂",
              days: [
                ["Day 1", "Cabin arrival, chili & board games"],
                ["Day 2", "Apple orchard + scenic train"],
                ["Day 3", "Waterfall trail + s'mores"]
              ],
              fits: "2026 family trip winner!"
            }
          ],
          r4Votes: {}
        }
      ]
    };
  }

  let state = loadState();
  let session = {
    unlocked: false,
    adminUnlocked: false,
    activeTripId: state.trips[0].id,
    activeTab: "r1",
    r1Step: "vibe",          // "vibe" | "kids" | "cal"
    adminTab: "rounds",      // "rounds" | "families" | "themes" | "heatmap" | "backend"
    activeUserId: state.roster[0].id,
    pickerHouseholdId: state.households[0].id,
    calMonth: 5,             // June 2027
    calBrush: "green",
    lastCalNote: "",
    adminCalMonth: 5,
    selectedKidId: null,
    profileAvatarChoice: "😎",
    emojiCallback: null,
    expandedHouseholdId: state.households[0].id
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return createSeedState();
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
    const api = (state.settings.apiUrl || "").replace(/\/+$/, "");
    if (api && session.unlocked) {
      fetch(`${api}/api/state`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "X-Passcode": state.settings.familyPasscode || ""
        },
        body: JSON.stringify({ state })
      }).catch(() => {});
    }
  }

  function getTrip() {
    return state.trips.find(t => t.id === session.activeTripId) || state.trips[0];
  }

  function getUser() {
    return state.roster.find(p => p.id === session.activeUserId) || state.roster[0];
  }

  function getHousehold(id) {
    return state.households.find(h => h.id === id) || state.households[0];
  }

  function getR2VoteBudget(person) {
    if (person.role !== "adult") return 0;
    const h = getHousehold(person.householdId);
    return h && h.isCouple ? 1 : 2;
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add("hidden"), 2200);
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyTheme(theme) {
    document.body.setAttribute("data-theme", theme || "coastal");
  }

  function syncTheme() {
    if (state.settings.autoRoundTheme && state.settings.roundThemes[session.activeTab]) {
      applyTheme(state.settings.roundThemes[session.activeTab]);
    } else {
      applyTheme(state.settings.globalTheme || "coastal");
    }
  }

  // Reusable Visual 6x6 Emoji Picker Popover (replaces all clunky 34-option dropdowns!)
  function openEmojiPicker(onPick) {
    session.emojiCallback = onPick;
    const grid = document.getElementById("emojiModalGrid");
    grid.innerHTML = AVATARS.map(a =>
      `<button type="button" data-em="${a}" class="h-10 rounded-xl text-xl flex items-center justify-center bg-white/80 border hover:scale-105 transition" style="border-color: var(--border);">${a}</button>`
    ).join("");
    grid.querySelectorAll("[data-em]").forEach(btn => {
      btn.addEventListener("click", () => {
        document.getElementById("emojiModal").classList.add("hidden");
        if (session.emojiCallback) session.emojiCallback(btn.dataset.em);
      });
    });
    document.getElementById("emojiModal").classList.remove("hidden");
  }

  // Compact 2-Step "Who are you?" Picker
  function openPickerModal() {
    const u = getUser();
    session.pickerHouseholdId = u.householdId;
    renderPickerModal();
    document.getElementById("pickerModal").classList.remove("hidden");
  }

  function renderPickerModal() {
    const hBar = document.getElementById("pickerHouseholds");
    hBar.innerHTML = state.households.map(h => `
      <button type="button" data-ph="${h.id}" class="chip ${h.id === session.pickerHouseholdId ? "active" : ""}">${esc(h.name)}</button>
    `).join("");
    hBar.querySelectorAll("[data-ph]").forEach(btn => {
      btn.addEventListener("click", () => {
        session.pickerHouseholdId = btn.dataset.ph;
        renderPickerModal();
      });
    });

    const members = state.roster.filter(p => p.householdId === session.pickerHouseholdId);
    const grid = document.getElementById("pickerPeopleGrid");
    grid.innerHTML = members.map(p => `
      <button type="button" data-pp="${p.id}" class="avatar-tile ${p.id === session.activeUserId ? "active" : ""}">
        <span class="text-2xl">${esc(p.avatar || "🧑")}</span>
        <span class="text-xs font-bold truncate max-w-full">${esc(p.nickname || p.name)}</span>
        <span class="text-[10px] opacity-75">${ROLE_LABELS[p.role] || p.role}</span>
      </button>
    `).join("");
    grid.querySelectorAll("[data-pp]").forEach(btn => {
      btn.addEventListener("click", () => {
        session.activeUserId = btn.dataset.pp;
        session.selectedKidId = null;
        document.getElementById("pickerModal").classList.add("hidden");
        renderHeader();
        renderActivePanel();
      });
    });
  }

  function renderHeader() {
    document.getElementById("headerTitle").textContent = state.settings.appTitle;
    document.getElementById("gateTitle").textContent = state.settings.appTitle;
    const badge = document.getElementById("backendStatusBadge");
    badge.textContent = state.settings.apiUrl ? "Cloudflare D1 Live" : "Local Mode";
    badge.style.color = state.settings.apiUrl ? "var(--good)" : "var(--accent)";

    const trip = getTrip();
    document.getElementById("headerTripBtn").textContent = trip.title + (trip.status === "archived" ? " (Archived)" : "");
    document.getElementById("archivedBanner").classList.toggle("hidden", trip.status !== "archived");

    const u = getUser();
    document.getElementById("headerAvatar").textContent = u.avatar || "🧑";
    document.getElementById("headerNickname").textContent = u.nickname || u.name;

    document.querySelectorAll(".nav-tab").forEach(btn => {
      const active = btn.dataset.tab === session.activeTab;
      btn.style.background = active ? "var(--primary)" : "rgba(255,255,255,0.68)";
      btn.style.color = active ? "var(--primary-fg)" : "var(--text)";
      btn.style.border = active ? "1px solid transparent" : "1px solid var(--border)";
    });
  }

  function switchTab(tab) {
    if (tab === "admin" && !session.adminUnlocked) {
      document.getElementById("adminPinError").classList.add("hidden");
      document.getElementById("adminPinInput").value = "";
      document.getElementById("adminPinModal").classList.remove("hidden");
      return;
    }
    session.activeTab = tab;
    document.querySelectorAll(".tab-panel").forEach(p => p.classList.add("hidden"));
    document.getElementById("panel-" + tab).classList.remove("hidden");
    syncTheme();
    renderHeader();
    renderActivePanel();
  }

  function renderActivePanel() {
    if (session.activeTab === "r1") renderR1();
    if (session.activeTab === "r2") renderR2();
    if (session.activeTab === "r3") renderR3();
    if (session.activeTab === "r4") renderR4();
    if (session.activeTab === "admin") renderAdmin();
  }

  // ===================== ROUND 1 (3 COMPACT SUB-STEPS — NO GIANT SCROLL) =====================
  function getLengthDescriptor(d) {
    if (d <= 4) return "Quick Getaway";
    if (d <= 6) return "Long Weekend+";
    if (d <= 8) return "Classic Week";
    if (d <= 11) return "Extended Escape";
    return "Big Adventure";
  }

  function renderR1() {
    const trip = getTrip();
    const user = getUser();
    const h = getHousehold(user.householdId);
    const survey = trip.r1Surveys[h.id] || {
      vibe: "", tripLength: 7, housingStyles: [], lodgingFeatures: [],
      lodgingNotes: "", travelStyle: "drive_8", accessibility: "", submitted: false
    };
    const submittedCount = state.households.filter(hh => trip.r1Surveys[hh.id] && trip.r1Surveys[hh.id].submitted).length;

    let stepHtml = "";

    if (session.r1Step === "vibe") {
      stepHtml = `
        <div class="glass-panel p-5 space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="space-y-3">
              <div>
                <label class="block text-xs font-bold uppercase tracking-wide mb-1" style="color: var(--muted);">Dream Vacation Vibe</label>
                <textarea id="r1Vibe" rows="3" class="field-input" placeholder="What would make this trip unforgettable?">${esc(survey.vibe)}</textarea>
              </div>
              <div class="glass-sub p-3.5 space-y-2">
                <div class="flex items-center justify-between gap-2">
                  <label for="r1TripLength" class="text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Ideal Trip Length</label>
                  <span class="text-xs font-bold" style="color: var(--primary);" id="r1TripLengthReadout">${survey.tripLength || 7} days · ${getLengthDescriptor(survey.tripLength || 7)}</span>
                </div>
                <input id="r1TripLength" type="range" min="3" max="15" step="1" value="${survey.tripLength || 7}" class="trip-slider" />
                <div class="flex justify-between text-[10px] font-semibold" style="color: var(--muted);">
                  <span>3d</span><span>7d</span><span>11d</span><span>15d</span>
                </div>
              </div>
              <div class="grid grid-cols-2 gap-2">
                <div>
                  <label class="block text-[11px] font-bold uppercase mb-1" style="color: var(--muted);">Travel</label>
                  <select id="r1TravelStyle" class="field-input py-2 text-xs">
                    <option value="drive_4" ${survey.travelStyle === "drive_4" ? "selected" : ""}>Drive ≤4 hrs</option>
                    <option value="drive_8" ${survey.travelStyle === "drive_8" ? "selected" : ""}>Drive ≤8 hrs</option>
                    <option value="fly_open" ${survey.travelStyle === "fly_open" ? "selected" : ""}>Open to flying</option>
                    <option value="fly_direct" ${survey.travelStyle === "fly_direct" ? "selected" : ""}>Direct flights</option>
                  </select>
                </div>
                <div>
                  <label class="block text-[11px] font-bold uppercase mb-1" style="color: var(--muted);">Needs / Dietary</label>
                  <input id="r1Accessibility" type="text" class="field-input py-2 text-xs" value="${esc(survey.accessibility)}" placeholder="Stairs, allergies..." />
                </div>
              </div>
            </div>

            <!-- Lodging split cleanly into 3 compact sections -->
            <div class="space-y-3">
              <div class="space-y-1.5">
                <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Housing Styles (multi-select)</div>
                <div class="flex flex-wrap gap-1.5">
                  ${HOUSING_STYLES.map(opt => `<button type="button" data-housing-style="${esc(opt)}" class="chip py-1.5 px-2.5 text-xs ${(survey.housingStyles || []).includes(opt) ? "active" : ""}">${esc(opt)}</button>`).join("")}
                </div>
              </div>
              <div class="space-y-1.5">
                <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Preferred Features (multi-select)</div>
                <div class="flex flex-wrap gap-1.5">
                  ${LODGING_FEATURES.map(opt => `<button type="button" data-lodging-feature="${esc(opt)}" class="chip py-1.5 px-2.5 text-xs ${(survey.lodgingFeatures || []).includes(opt) ? "active" : ""}">${esc(opt)}</button>`).join("")}
                </div>
              </div>
              <div>
                <label class="block text-xs font-bold uppercase tracking-wide mb-1" style="color: var(--muted);">Lodging Notes (optional)</label>
                <textarea id="r1LodgingNotes" rows="2" class="field-input text-xs" placeholder="Quiet nap room, bunk room, shaded porch...">${esc(survey.lodgingNotes)}</textarea>
              </div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 pt-2 border-t" style="border-color: var(--border);">
            <button type="button" id="saveR1SurveyBtn" class="btn-primary px-5 py-2 text-xs">Save Survey</button>
            <button type="button" data-r1-go="kids" class="btn-soft px-4 py-2 text-xs">Next: Kids 3+ →</button>
          </div>
        </div>`;
    }

    if (session.r1Step === "kids") {
      const kids = state.roster.filter(p => p.householdId === h.id && p.role !== "adult");
      if (kids.length && !kids.some(k => k.id === session.selectedKidId)) session.selectedKidId = kids[0].id;
      const activeKid = kids.find(k => k.id === session.selectedKidId);
      const kidData = activeKid ? (trip.r1KidIdeas[activeKid.id] || { vibes: [], notes: [] }) : null;

      stepHtml = `
        <div class="glass-panel p-5 space-y-4">
          ${!kids.length ? `
            <div class="glass-sub p-6 text-center text-sm" style="color: var(--muted);">
              No kids listed under <strong>${esc(h.name)}</strong>.
            </div>
          ` : `
            <div class="flex flex-wrap gap-1.5">
              ${kids.map(k => `
                <button type="button" data-select-kid="${k.id}" class="chip ${k.id === activeKid.id ? "active" : ""}">
                  <span>${esc(k.avatar)}</span><span>${esc(k.nickname || k.name)}</span>
                </button>`).join("")}
            </div>
            <div class="glass-sub p-4 space-y-3">
              <div class="flex items-center justify-between">
                <div class="flex items-center gap-2 font-bold text-sm">
                  <span class="text-2xl">${esc(activeKid.avatar)}</span>
                  <span>${esc(activeKid.nickname || activeKid.name)}</span>
                </div>
                <span class="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/80" style="color: ${activeKid.role === "kid_8plus" ? "var(--good)" : "var(--muted)"};">
                  ${activeKid.role === "kid_8plus" ? "R3 Equal Voter (8+)" : ROLE_LABELS[activeKid.role]}
                </span>
              </div>
              <div class="flex flex-wrap gap-1.5">
                ${KID_VIBES.map(v => `<button type="button" data-kid-vibe="${esc(v)}" class="chip py-1 px-2.5 text-xs ${kidData.vibes.includes(v) ? "active" : ""}">${esc(v)}</button>`).join("")}
              </div>
              <div class="flex gap-2">
                <input id="r1KidNoteInput" type="text" class="field-input flex-1 py-2 text-xs" placeholder="Add an idea for ${esc(activeKid.nickname || activeKid.name)}..." />
                <button type="button" id="r1AddKidNoteBtn" class="btn-primary px-4 py-2 text-xs shrink-0">Add</button>
              </div>
              <ul class="space-y-1.5 text-xs">
                ${kidData.notes.length === 0 ? `<li class="italic" style="color: var(--muted);">No notes yet.</li>` : kidData.notes.map((n, idx) => `
                  <li class="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-white/80 border" style="border-color: var(--border);">
                    <span>✨ ${esc(n)}</span>
                    <button type="button" data-del-kid-note="${idx}" class="opacity-60 hover:opacity-100 font-bold">✕</button>
                  </li>`).join("")}
              </ul>
            </div>
          `}
          <div class="flex items-center justify-between pt-2 border-t" style="border-color: var(--border);">
            <button type="button" data-r1-go="vibe" class="btn-soft px-4 py-2 text-xs">← Vibe &amp; Lodging</button>
            <button type="button" data-r1-go="cal" class="btn-primary px-4 py-2 text-xs">Next: 2027 Calendar →</button>
          </div>
        </div>`;
    }

    if (session.r1Step === "cal") {
      const calData = trip.r1Availability[h.id] || {};
      const m = session.calMonth;
      const blanks = Array.from({ length: START_DOW_2027[m] }, () => `<div class="min-h-[54px]"></div>`).join("");
      const daysHtml = Array.from({ length: DAYS_IN_MONTH_2027[m] }, (_, i) => {
        const d = i + 1;
        const key = `2027-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        const info = calData[key];
        const cls = info ? (info.status === "green" ? "good" : "bad") : "";
        return `
          <button type="button" data-cal-day="${key}" class="cal-cell ${cls}" style="min-height:56px;">
            <div class="w-full flex items-center justify-between text-xs font-bold">
              <span>${d}</span>
              <span class="text-[10px]">${info ? (info.status === "green" ? "🟢" : "🔴") : ""}</span>
            </div>
            ${info && info.note ? `<span class="text-[9px] leading-tight line-clamp-2 w-full opacity-90">${esc(info.note)}</span>` : ""}
          </button>`;
      }).join("");

      const grouped = {};
      Object.entries(calData).forEach(([dt, info]) => {
        const gk = `${info.status}||${info.note || "(no note)"}`;
        if (!grouped[gk]) grouped[gk] = { status: info.status, note: info.note || "(no note)", count: 0 };
        grouped[gk].count++;
      });

      stepHtml = `
        <div class="glass-panel p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-1.5">
              <button type="button" id="calPrevBtn" class="btn-soft px-3 py-1.5 text-xs" ${m === 0 ? "disabled style='opacity:0.4'" : ""}>←</button>
              <span class="font-head text-base font-bold min-w-[118px] text-center">${MONTHS[m]} 2027</span>
              <button type="button" id="calNextBtn" class="btn-soft px-3 py-1.5 text-xs" ${m === 11 ? "disabled style='opacity:0.4'" : ""}>→</button>
            </div>
            <div class="flex items-center gap-1">
              <button type="button" data-brush="green" class="chip py-1 px-2.5 text-xs ${session.calBrush === "green" ? "active" : ""}">🟢 Good</button>
              <button type="button" data-brush="red" class="chip py-1 px-2.5 text-xs ${session.calBrush === "red" ? "active" : ""}">🔴 Bad</button>
              <button type="button" data-brush="clear" class="chip py-1 px-2.5 text-xs ${session.calBrush === "clear" ? "active" : ""}">🧽</button>
            </div>
          </div>

          <input id="r1CalNoteInput" type="text" class="field-input py-1.5 text-xs" placeholder="Optional note attached when you tap a day (e.g., Gymnastics meet, work travel)" value="${esc(session.lastCalNote || "")}" />

          <div class="grid grid-cols-7 gap-1">
            ${DOW_LABELS.map(d => `<div class="text-center text-[10px] font-bold" style="color: var(--muted);">${d}</div>`).join("")}
            ${blanks}
            ${daysHtml}
          </div>

          ${Object.values(grouped).length ? `
            <div class="flex flex-wrap gap-1.5 pt-1 text-[11px]">
              ${Object.values(grouped).map(g => `
                <span class="px-2.5 py-0.5 rounded-full font-semibold" style="background:${g.status === "green" ? "var(--good-soft)" : "var(--bad-soft)"}; color:${g.status === "green" ? "var(--good)" : "var(--bad)"};">
                  ${g.status === "green" ? "🟢" : "🔴"} ${esc(g.note)} (${g.count}d)
                </span>`).join("")}
            </div>` : ""}

          <div class="flex items-center justify-between pt-2 border-t" style="border-color: var(--border);">
            <button type="button" data-r1-go="kids" class="btn-soft px-4 py-2 text-xs">← Kids 3+</button>
            <span class="text-xs font-semibold" style="color: var(--good);">Auto-saved for ${esc(h.name)} ✓</span>
          </div>
        </div>`;
    }

    document.getElementById("panel-r1").innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="subtab-bar">
          <button type="button" data-r1-go="vibe" class="subtab-btn ${session.r1Step === "vibe" ? "active" : ""}">1. Vibe &amp; Lodging</button>
          <button type="button" data-r1-go="kids" class="subtab-btn ${session.r1Step === "kids" ? "active" : ""}">2. Kids 3+</button>
          <button type="button" data-r1-go="cal" class="subtab-btn ${session.r1Step === "cal" ? "active" : ""}">3. 2027 Calendar</button>
        </div>
        <div class="glass-sub px-3 py-1.5 text-xs font-semibold">
          ${esc(h.name)} · <span style="color: var(--good);">${submittedCount}/${state.households.length} done</span>
        </div>
      </div>
      ${stepHtml}
    `;

    // Wire sub-step tabs
    document.querySelectorAll("[data-r1-go]").forEach(btn => {
      btn.addEventListener("click", () => {
        session.r1Step = btn.dataset.r1Go;
        renderR1();
      });
    });

    const ensureSurvey = () => {
      if (!trip.r1Surveys[h.id]) trip.r1Surveys[h.id] = { vibe: "", tripLength: 7, housingStyles: [], lodgingFeatures: [], lodgingNotes: "", travelStyle: "drive_8", accessibility: "", submitted: false };
      return trip.r1Surveys[h.id];
    };

    const slider = document.getElementById("r1TripLength");
    if (slider) {
      slider.addEventListener("input", () => {
        const val = Number(slider.value);
        document.getElementById("r1TripLengthReadout").textContent = `${val} days · ${getLengthDescriptor(val)}`;
        ensureSurvey().tripLength = val;
      });
    }
    document.querySelectorAll("[data-housing-style]").forEach(btn => {
      btn.addEventListener("click", () => {
        const s = ensureSurvey();
        const opt = btn.dataset.housingStyle;
        s.housingStyles = s.housingStyles || [];
        if (s.housingStyles.includes(opt)) s.housingStyles = s.housingStyles.filter(x => x !== opt);
        else s.housingStyles.push(opt);
        saveState();
        renderR1();
      });
    });
    document.querySelectorAll("[data-lodging-feature]").forEach(btn => {
      btn.addEventListener("click", () => {
        const s = ensureSurvey();
        const opt = btn.dataset.lodgingFeature;
        s.lodgingFeatures = s.lodgingFeatures || [];
        if (s.lodgingFeatures.includes(opt)) s.lodgingFeatures = s.lodgingFeatures.filter(x => x !== opt);
        else s.lodgingFeatures.push(opt);
        saveState();
        renderR1();
      });
    });
    const saveBtn = document.getElementById("saveR1SurveyBtn");
    if (saveBtn) {
      saveBtn.addEventListener("click", () => {
        const s = ensureSurvey();
        s.vibe = document.getElementById("r1Vibe").value.trim();
        s.tripLength = Number(document.getElementById("r1TripLength").value);
        s.lodgingNotes = document.getElementById("r1LodgingNotes").value.trim();
        s.travelStyle = document.getElementById("r1TravelStyle").value;
        s.accessibility = document.getElementById("r1Accessibility").value.trim();
        s.submitted = true;
        saveState();
        toast("Survey saved!");
        renderR1();
      });
    }

    document.querySelectorAll("[data-select-kid]").forEach(b => b.addEventListener("click", () => { session.selectedKidId = b.dataset.selectKid; renderR1(); }));
    document.querySelectorAll("[data-kid-vibe]").forEach(b => b.addEventListener("click", () => {
      const kidId = session.selectedKidId;
      if (!trip.r1KidIdeas[kidId]) trip.r1KidIdeas[kidId] = { vibes: [], notes: [] };
      const v = b.dataset.kidVibe;
      const arr = trip.r1KidIdeas[kidId].vibes;
      if (arr.includes(v)) trip.r1KidIdeas[kidId].vibes = arr.filter(x => x !== v);
      else arr.push(v);
      saveState();
      renderR1();
    }));
    const addKid = document.getElementById("r1AddKidNoteBtn");
    if (addKid) addKid.addEventListener("click", () => {
      const val = document.getElementById("r1KidNoteInput").value.trim();
      if (!val) return;
      const kidId = session.selectedKidId;
      if (!trip.r1KidIdeas[kidId]) trip.r1KidIdeas[kidId] = { vibes: [], notes: [] };
      trip.r1KidIdeas[kidId].notes.push(val);
      saveState();
      renderR1();
    });
    document.querySelectorAll("[data-del-kid-note]").forEach(b => b.addEventListener("click", () => {
      trip.r1KidIdeas[session.selectedKidId].notes.splice(Number(b.dataset.delKidNote), 1);
      saveState();
      renderR1();
    }));

    const prev = document.getElementById("calPrevBtn");
    const next = document.getElementById("calNextBtn");
    if (prev) prev.addEventListener("click", () => { if (session.calMonth > 0) { session.calMonth--; renderR1(); } });
    if (next) next.addEventListener("click", () => { if (session.calMonth < 11) { session.calMonth++; renderR1(); } });
    document.querySelectorAll("[data-brush]").forEach(b => b.addEventListener("click", () => { session.calBrush = b.dataset.brush; renderR1(); }));
    const noteInp = document.getElementById("r1CalNoteInput");
    if (noteInp) noteInp.addEventListener("input", () => { session.lastCalNote = noteInp.value; });
    document.querySelectorAll("[data-cal-day]").forEach(b => b.addEventListener("click", () => {
      const key = b.dataset.calDay;
      if (!trip.r1Availability[h.id]) trip.r1Availability[h.id] = {};
      if (session.calBrush === "clear") delete trip.r1Availability[h.id][key];
      else trip.r1Availability[h.id][key] = { status: session.calBrush, note: session.lastCalNote || "" };
      saveState();
      renderR1();
    }));
  }

  // ===================== ROUND 2 (COMPACT 2x2) =====================
  function renderR2() {
    const trip = getTrip();
    const user = getUser();
    const budget = getR2VoteBudget(user);
    const myVote = trip.r2Votes[user.id] || { allocations: {}, windows: [], note: "" };
    const used = Object.values(myVote.allocations).reduce((s, v) => s + Math.abs(v), 0);
    const remaining = Math.max(0, budget - used);
    const adults = state.roster.filter(p => p.role === "adult");
    const aggScores = {};
    if (trip.rounds.r2.revealed) {
      Object.values(trip.r2Votes).forEach(v => Object.entries(v.allocations || {}).forEach(([id, val]) => {
        aggScores[id] = (aggScores[id] || 0) + val;
      }));
    }

    document.getElementById("panel-r2").innerHTML = `
      <div class="glass-panel p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <span class="font-head text-lg font-bold mr-2">${esc(trip.lockedSeason)} · Narrow Options</span>
          <span style="color: var(--muted);">${trip.rounds.r2.revealed ? "🔓 Anonymous totals revealed" : "🔒 Blind voting active"}</span>
        </div>
        <div class="glass-sub px-3 py-1 font-bold" style="color: var(--primary);">
          ${budget > 0 ? `${remaining} / ${budget} vote${budget > 1 ? "s" : ""} left` : "Adults vote in R2"}
        </div>
      </div>

      ${trip.r2DateWindows.length ? `
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          ${trip.r2DateWindows.map(w => `
            <label class="glass-panel px-3 py-2.5 flex items-center gap-2 cursor-pointer">
              <input type="checkbox" data-r2-win="${w.id}" ${(myVote.windows || []).includes(w.id) ? "checked" : ""} ${budget === 0 ? "disabled" : ""} />
              <span class="truncate"><strong>${esc(w.label)}</strong> · <span style="color:var(--muted);">${esc(w.meta)}</span></span>
            </label>`).join("")}
        </div>` : ""}

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${trip.r2Options.map(opt => {
          const val = (myVote.allocations && myVote.allocations[opt.id]) || 0;
          return `
            <div class="glass-panel p-4 space-y-2.5">
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-center gap-2.5 min-w-0">
                  <span class="text-2xl">${opt.emoji}</span>
                  <div class="min-w-0">
                    <div class="font-head text-base font-bold truncate">${esc(opt.name)}</div>
                    <div class="text-[11px]" style="color: var(--muted);">${esc(opt.tag)}</div>
                  </div>
                </div>
                ${trip.rounds.r2.revealed ? `<span class="text-xs font-bold px-2 py-0.5 rounded-full glass-sub">${(aggScores[opt.id] || 0) >= 0 ? "+" : ""}${aggScores[opt.id] || 0}</span>` : ""}
              </div>
              <p class="text-xs" style="color: var(--muted);">${esc(opt.desc)}</p>
              ${budget > 0 ? `
                <div class="flex flex-wrap gap-1">
                  <button type="button" data-r2-vote="${opt.id}" data-val="1" class="btn-soft px-2.5 py-1 text-xs" style="${val === 1 ? "background:var(--good);color:#fff;border-color:var(--good);" : "color:var(--good);"}">+1</button>
                  ${budget === 2 ? `<button type="button" data-r2-vote="${opt.id}" data-val="2" class="btn-soft px-2.5 py-1 text-xs" style="${val === 2 ? "background:var(--good);color:#fff;border-color:var(--good);" : "color:var(--good);"}">+2</button>` : ""}
                  <button type="button" data-r2-vote="${opt.id}" data-val="-1" class="btn-soft px-2.5 py-1 text-xs" style="${val === -1 ? "background:var(--bad);color:#fff;border-color:var(--bad);" : "color:var(--bad);"}">−1 Veto</button>
                  ${budget === 2 ? `<button type="button" data-r2-vote="${opt.id}" data-val="-2" class="btn-soft px-2.5 py-1 text-xs" style="${val === -2 ? "background:var(--bad);color:#fff;border-color:var(--bad);" : "color:var(--bad);"}">−2</button>` : ""}
                </div>` : ""}
            </div>`;
        }).join("")}
      </div>

      <div class="glass-panel p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div class="flex flex-wrap gap-1">
          ${adults.map(a => {
            const done = !!trip.r2Votes[a.id];
            return `<span class="px-2 py-0.5 rounded-full" style="background:${done ? "var(--good-soft)" : "var(--surface-soft)"}; color:${done ? "var(--good)" : "var(--muted)"};">${done ? "✓" : "…"} ${esc(a.avatar)} ${esc(a.nickname)}</span>`;
          }).join("")}
        </div>
        ${budget > 0 ? `<button type="button" id="saveR2NoteQuick" class="btn-primary px-4 py-1.5 text-xs">Save Vote</button>` : ""}
      </div>
    `;

    document.querySelectorAll("[data-r2-vote]").forEach(btn => btn.addEventListener("click", () => {
      const id = btn.dataset.r2Vote;
      const delta = Number(btn.dataset.val);
      if (!trip.r2Votes[user.id]) trip.r2Votes[user.id] = { allocations: {}, windows: [], note: "" };
      const alloc = trip.r2Votes[user.id].allocations;
      if (alloc[id] === delta) delete alloc[id];
      else {
        const curAbs = Math.abs(alloc[id] || 0);
        const totalUsed = Object.values(alloc).reduce((s, v) => s + Math.abs(v), 0);
        if (totalUsed - curAbs + Math.abs(delta) > budget) { toast(`Max ${budget} vote${budget > 1 ? "s" : ""}.`); return; }
        alloc[id] = delta;
      }
      saveState();
      renderR2();
    }));
    document.querySelectorAll("[data-r2-win]").forEach(cb => cb.addEventListener("change", () => {
      if (!trip.r2Votes[user.id]) trip.r2Votes[user.id] = { allocations: {}, windows: [], note: "" };
      const w = trip.r2Votes[user.id].windows || [];
      trip.r2Votes[user.id].windows = cb.checked ? [...new Set([...w, cb.dataset.r2Win])] : w.filter(x => x !== cb.dataset.r2Win);
      saveState();
    }));
    const saveBtn = document.getElementById("saveR2NoteQuick");
    if (saveBtn) saveBtn.addEventListener("click", () => { saveState(); toast("Private Round 2 vote saved!"); });
  }

  // ===================== ROUND 3 (COMPACT 3-COLUMN) =====================
  function renderR3() {
    const trip = getTrip();
    const user = getUser();
    const canVote = user.role === "adult" || user.role === "kid_8plus";
    const myVote = trip.r3Votes[user.id] || { locationId: null, experiences: [] };
    const voters = state.roster.filter(p => p.role === "adult" || p.role === "kid_8plus");

    document.getElementById("panel-r3").innerHTML = `
      <div class="glass-panel p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div>
          <span class="font-head text-lg font-bold mr-2">Top 3 × 3 Experiences</span>
          <span style="color: var(--good); font-weight: 700;">Kids 8+ = Equal 1:1 Vote (${voters.length} total)</span>
        </div>
        <span class="glass-sub px-3 py-1 font-semibold">${canVote ? "Pick 1 location + any experiences" : "Preview only (<8)"}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        ${trip.r3Options.map(loc => {
          const picked = myVote.locationId === loc.id;
          return `
            <div class="glass-panel p-4 flex flex-col justify-between gap-3" style="${picked ? "border:2px solid var(--primary);" : ""}">
              <div class="space-y-2">
                <div class="flex items-center gap-2">
                  <span class="text-2xl">${loc.emoji}</span>
                  <h3 class="font-head text-lg font-bold">${esc(loc.name)}</h3>
                </div>
                ${loc.experiences.map((ex, i) => {
                  const key = `${loc.id}_${i}`;
                  return `
                    <label class="glass-sub px-2.5 py-2 flex items-center gap-2 text-xs cursor-pointer">
                      <input type="checkbox" data-r3-exp="${key}" ${(myVote.experiences || []).includes(key) ? "checked" : ""} ${!canVote ? "disabled" : ""} />
                      <span>${esc(ex)}</span>
                    </label>`;
                }).join("")}
              </div>
              ${canVote ? `<button type="button" data-r3-loc="${loc.id}" class="${picked ? "btn-primary" : "btn-soft"} w-full py-2 text-xs">${picked ? "✓ Top Pick" : "Pick Location"}</button>` : ""}
            </div>`;
        }).join("")}
      </div>
    `;
    document.querySelectorAll("[data-r3-loc]").forEach(b => b.addEventListener("click", () => {
      if (!trip.r3Votes[user.id]) trip.r3Votes[user.id] = { locationId: null, experiences: [] };
      trip.r3Votes[user.id].locationId = b.dataset.r3Loc;
      saveState(); toast("Location vote saved!"); renderR3();
    }));
    document.querySelectorAll("[data-r3-exp]").forEach(cb => cb.addEventListener("change", () => {
      if (!trip.r3Votes[user.id]) trip.r3Votes[user.id] = { locationId: null, experiences: [] };
      const ex = trip.r3Votes[user.id].experiences || [];
      trip.r3Votes[user.id].experiences = cb.checked ? [...new Set([...ex, cb.dataset.r3Exp])] : ex.filter(x => x !== cb.dataset.r3Exp);
      saveState();
    }));
  }

  // ===================== ROUND 4 (COMPACT SIDE-BY-SIDE) =====================
  function renderR4() {
    const trip = getTrip();
    const user = getUser();
    const isAdult = user.role === "adult";
    const myVote = trip.r4Votes[user.id] || { optionId: null, note: "" };

    document.getElementById("panel-r4").innerHTML = `
      <div class="glass-panel p-4 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span class="font-head text-lg font-bold">Final 2 Itineraries</span>
        <span class="glass-sub px-3 py-1 font-semibold">${isAdult ? "Adults-Only Final Vote" : "🔒 Read-Only Preview"}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${trip.r4Options.map(it => {
          const picked = myVote.optionId === it.id;
          return `
            <div class="glass-panel p-4 space-y-3" style="${picked && isAdult ? "border:2px solid var(--primary);" : ""}">
              <div>
                <div class="text-2xl">${it.emoji}</div>
                <h3 class="font-head text-xl font-bold">${esc(it.name)}</h3>
                <p class="text-[11px]" style="color: var(--muted);">${esc(it.sub)}</p>
              </div>
              <div class="space-y-1 text-xs">
                ${(it.days || []).map(([d, t]) => `<div class="glass-sub px-2.5 py-1.5 flex gap-2"><strong class="w-11 shrink-0" style="color:var(--primary);">${esc(d)}</strong><span>${esc(t)}</span></div>`).join("")}
              </div>
              <div class="text-[11px] px-2.5 py-1.5 rounded-lg" style="background:var(--good-soft);color:var(--good);"><strong>Fit:</strong> ${esc(it.fits)}</div>
              ${isAdult && trip.status !== "archived" ? `<button type="button" data-r4-pick="${it.id}" class="${picked ? "btn-primary" : "btn-soft"} w-full py-2 text-xs">${picked ? "✓ My Final Vote" : "Vote for This Plan"}</button>` : ""}
            </div>`;
        }).join("")}
      </div>
    `;
    document.querySelectorAll("[data-r4-pick]").forEach(b => b.addEventListener("click", () => {
      if (!trip.r4Votes[user.id]) trip.r4Votes[user.id] = { optionId: null, note: "" };
      trip.r4Votes[user.id].optionId = b.dataset.r4Pick;
      saveState(); toast("Final vote saved!"); renderR4();
    }));
  }

  // ===================== TABBED ADMIN (NO MONSTER SCROLL, NO DROPDOWN SPAM) =====================
  function renderAdmin() {
    const trip = getTrip();
    let bodyHtml = "";

    if (session.adminTab === "rounds") {
      bodyHtml = `
        <div class="glass-panel p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="font-head text-lg font-bold">Trips &amp; Round Controls</h3>
            <button type="button" id="adminNewTripBtn" class="btn-primary px-3.5 py-1.5 text-xs">+ New Trip</button>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${state.trips.map(t => `<button type="button" data-adm-trip="${t.id}" class="chip ${t.id === trip.id ? "active" : ""}">${esc(t.title)}${t.status === "archived" ? " 📦" : ""}</button>`).join("")}
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            ${["r1", "r2", "r3", "r4"].map(rk => `
              <div class="glass-sub px-3 py-2.5 flex items-center justify-between">
                <span class="font-bold">Round ${rk[1]}</span>
                <div class="flex gap-3">
                  <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" data-round-open="${rk}" ${trip.rounds[rk].open ? "checked" : ""} /> Open</label>
                  <label class="flex items-center gap-1 cursor-pointer"><input type="checkbox" data-round-reveal="${rk}" ${trip.rounds[rk].revealed ? "checked" : ""} /> Reveal</label>
                </div>
              </div>`).join("")}
          </div>
          <div class="flex flex-wrap items-center gap-2 pt-2 border-t text-xs" style="border-color: var(--border);">
            <label class="font-bold" style="color: var(--muted);">R2 Locked Season:</label>
            <input id="adminSeasonInput" type="text" class="field-input py-1.5 text-xs w-48" value="${esc(trip.lockedSeason)}" />
          </div>
        </div>`;
    }

    if (session.adminTab === "families") {
      bodyHtml = `
        <div class="space-y-3">
          <div class="glass-panel p-3.5 flex flex-wrap items-center gap-2">
            <input id="newHhName" type="text" class="field-input py-1.5 text-xs flex-1 min-w-[160px]" placeholder="New household name..." />
            <label class="flex items-center gap-1 text-xs"><input id="newHhCouple" type="checkbox" checked /> Couple</label>
            <button type="button" id="addHhBtn" class="btn-primary px-3 py-1.5 text-xs">+ Household</button>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${state.households.map(h => {
              const members = state.roster.filter(p => p.householdId === h.id);
              return `
                <div class="glass-panel p-4 space-y-2.5">
                  <div class="flex items-center justify-between">
                    <div>
                      <div class="font-head font-bold text-base">${esc(h.name)}</div>
                      <div class="text-[11px]" style="color: var(--muted);">${h.isCouple ? "Couple (2 adults)" : "Solo (2 R2 votes)"} · ${members.length} people</div>
                    </div>
                    <button type="button" data-add-member-hh="${h.id}" class="btn-soft px-2.5 py-1 text-[11px]">+ Person</button>
                  </div>
                  <div class="space-y-1.5">
                    ${members.map(p => `
                      <div class="glass-sub px-2.5 py-1.5 flex items-center gap-2">
                        <button type="button" data-emoji-person="${p.id}" class="w-8 h-8 rounded-lg bg-white/90 border text-base flex items-center justify-center shrink-0 hover:scale-105 transition" style="border-color: var(--border);" title="Change avatar">${esc(p.avatar)}</button>
                        <input data-nick-person="${p.id}" type="text" class="field-input py-1 px-2 text-xs flex-1 min-w-0" value="${esc(p.nickname || p.name)}" />
                        <select data-role-person="${p.id}" class="field-input py-1 px-1.5 text-[11px] w-24">
                          <option value="adult" ${p.role === "adult" ? "selected" : ""}>Adult</option>
                          <option value="kid_8plus" ${p.role === "kid_8plus" ? "selected" : ""}>Kid 8+</option>
                          <option value="kid_3to7" ${p.role === "kid_3to7" ? "selected" : ""}>Kid 3–7</option>
                          <option value="kid_under3" ${p.role === "kid_under3" ? "selected" : ""}>Under 3</option>
                        </select>
                        <button type="button" data-del-person="${p.id}" class="text-xs font-bold px-1 opacity-60 hover:opacity-100" style="color:var(--bad);">✕</button>
                      </div>`).join("")}
                  </div>
                </div>`;
            }).join("")}
          </div>
        </div>`;
    }

    if (session.adminTab === "themes") {
      bodyHtml = `
        <div class="glass-panel p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h3 class="font-head text-lg font-bold">Global Theme</h3>
            <label class="flex items-center gap-2 text-xs cursor-pointer">
              <input id="adminAutoRoundTheme" type="checkbox" ${state.settings.autoRoundTheme ? "checked" : ""} />
              <span>Different theme per round</span>
            </label>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            ${THEME_META.map(t => `
              <button type="button" data-pick-global-theme="${t.id}" class="theme-thumb ${state.settings.globalTheme === t.id ? "active" : ""}" style="background-image:url('${t.img}')">
                <span class="theme-thumb-label">${t.label}</span>
              </button>`).join("")}
          </div>
          ${state.settings.autoRoundTheme ? `
            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 border-t text-xs" style="border-color: var(--border);">
              ${["r1", "r2", "r3", "r4"].map(rk => `
                <div class="glass-sub p-2.5 space-y-1.5">
                  <div class="font-bold uppercase">Round ${rk[1]}</div>
                  <div class="grid grid-cols-2 gap-1">
                    ${THEME_META.map(t => `<button type="button" data-rt="${rk}:${t.id}" class="h-8 rounded-lg border-2 bg-cover bg-center" style="background-image:url('${t.img}');border-color:${state.settings.roundThemes[rk] === t.id ? "var(--primary)" : "transparent"};" title="${t.label}"></button>`).join("")}
                  </div>
                </div>`).join("")}
            </div>` : ""}
        </div>`;
    }

    if (session.adminTab === "heatmap") {
      const m = session.adminCalMonth;
      const blanks = Array.from({ length: START_DOW_2027[m] }, () => `<div class="min-h-[50px]"></div>`).join("");
      const heatDays = Array.from({ length: DAYS_IN_MONTH_2027[m] }, (_, i) => {
        const d = i + 1;
        const key = `2027-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
        let g = 0, r = 0, notes = [];
        state.households.forEach(hh => {
          const info = (trip.r1Availability[hh.id] || {})[key];
          if (info) {
            if (info.status === "green") g++;
            if (info.status === "red") r++;
            if (info.note) notes.push(`${hh.name}: ${info.note}`);
          }
        });
        const cls = r > 0 && g === 0 ? "heat-bad" : r > 0 ? "heat-mixed" : g > 0 ? "heat-good" : "";
        return `<div class="cal-cell ${cls}" style="cursor:default;min-height:50px;" title="${esc(notes.join(" | "))}"><div class="w-full flex justify-between text-[11px] font-bold"><span>${d}</span><span>${g ? `🟢${g}` : ""}${r ? `🔴${r}` : ""}</span></div>${notes[0] ? `<span class="text-[9px] line-clamp-1">${esc(notes[0])}</span>` : ""}</div>`;
      }).join("");

      bodyHtml = `
        <div class="glass-panel p-4 sm:p-5 space-y-3">
          <div class="flex items-center justify-between">
            <h3 class="font-head text-lg font-bold">2027 Overlap Heatmap</h3>
            <div class="flex items-center gap-1.5">
              <button type="button" id="adminCalPrev" class="btn-soft px-3 py-1 text-xs" ${m === 0 ? "disabled" : ""}>←</button>
              <span class="text-xs font-bold min-w-[100px] text-center">${MONTHS[m]} 2027</span>
              <button type="button" id="adminCalNext" class="btn-soft px-3 py-1 text-xs" ${m === 11 ? "disabled" : ""}>→</button>
            </div>
          </div>
          <div class="grid grid-cols-7 gap-1">
            ${DOW_LABELS.map(d => `<div class="text-center text-[10px] font-bold" style="color:var(--muted);">${d}</div>`).join("")}
            ${blanks}${heatDays}
          </div>
        </div>`;
    }

    if (session.adminTab === "backend") {
      bodyHtml = `
        <div class="glass-panel p-5 space-y-3">
          <h3 class="font-head text-lg font-bold">Cloudflare Worker + D1 Connection</h3>
          <p class="text-xs" style="color: var(--muted);">Paste your deployed Worker URL (from <code>cloudflare-worker/</code>) to sync all data to D1 instead of browser storage.</p>
          <input id="adminApiUrl" type="url" class="field-input text-xs" value="${esc(state.settings.apiUrl)}" placeholder="https://bulawsen-vacay-api.<subdomain>.workers.dev" />
          <div class="flex gap-2">
            <button type="button" id="saveApiBtn" class="btn-primary px-4 py-2 text-xs">Save URL</button>
            <button type="button" id="resetDemoBtn" class="btn-soft px-4 py-2 text-xs" style="color: var(--bad);">Reset Demo Data</button>
          </div>
        </div>`;
    }

    document.getElementById("panel-admin").innerHTML = `
      <div class="subtab-bar">
        <button type="button" data-atab="rounds" class="subtab-btn ${session.adminTab === "rounds" ? "active" : ""}">Rounds</button>
        <button type="button" data-atab="families" class="subtab-btn ${session.adminTab === "families" ? "active" : ""}">Families</button>
        <button type="button" data-atab="themes" class="subtab-btn ${session.adminTab === "themes" ? "active" : ""}">Themes</button>
        <button type="button" data-atab="heatmap" class="subtab-btn ${session.adminTab === "heatmap" ? "active" : ""}">Heatmap</button>
        <button type="button" data-atab="backend" class="subtab-btn ${session.adminTab === "backend" ? "active" : ""}">Backend</button>
      </div>
      ${bodyHtml}
    `;

    document.querySelectorAll("[data-atab]").forEach(b => b.addEventListener("click", () => { session.adminTab = b.dataset.atab; renderAdmin(); }));
    document.querySelectorAll("[data-adm-trip]").forEach(b => b.addEventListener("click", () => { session.activeTripId = b.dataset.admTrip; renderHeader(); renderAdmin(); }));
    document.querySelectorAll("[data-round-open]").forEach(cb => cb.addEventListener("change", () => { trip.rounds[cb.dataset.roundOpen].open = cb.checked; saveState(); }));
    document.querySelectorAll("[data-round-reveal]").forEach(cb => cb.addEventListener("change", () => { trip.rounds[cb.dataset.roundReveal].revealed = cb.checked; saveState(); toast("Reveal updated!"); }));
    const sInp = document.getElementById("adminSeasonInput");
    if (sInp) sInp.addEventListener("change", () => { trip.lockedSeason = sInp.value.trim() || "Summer 2027"; saveState(); });
    const ntBtn = document.getElementById("adminNewTripBtn");
    if (ntBtn) ntBtn.addEventListener("click", () => {
      const title = prompt("New trip name (e.g., 2028 Family Trip):");
      if (!title) return;
      const nt = { id: "trip_" + Date.now(), title: title.trim(), status: "active", year: 2028, lockedSeason: "TBD", rounds: { r1: { open: true, revealed: false }, r2: { open: false, revealed: false }, r3: { open: false, revealed: false }, r4: { open: false, revealed: false } }, r1Surveys: {}, r1KidIdeas: {}, r1Availability: {}, r2DateWindows: [], r2Options: trip.r2Options, r2Votes: {}, r3Options: trip.r3Options, r3Votes: {}, r4Options: [], r4Votes: {} };
      state.trips.unshift(nt); session.activeTripId = nt.id; saveState(); renderHeader(); renderAdmin(); toast("Trip created!");
    });

    const addHh = document.getElementById("addHhBtn");
    if (addHh) addHh.addEventListener("click", () => {
      const name = document.getElementById("newHhName").value.trim();
      if (!name) return;
      state.households.push({ id: "hh_" + Date.now(), name, isCouple: document.getElementById("newHhCouple").checked });
      saveState(); renderHeader(); renderAdmin(); toast("Household added!");
    });
    document.querySelectorAll("[data-add-member-hh]").forEach(b => b.addEventListener("click", () => {
      const nick = prompt("Nickname for the new family member:");
      if (!nick) return;
      state.roster.push({ id: "p_" + Date.now(), householdId: b.dataset.addMemberHh, name: nick.trim(), nickname: nick.trim(), avatar: "🙂", role: "adult" });
      saveState(); renderHeader(); renderAdmin(); toast("Added!");
    }));
    document.querySelectorAll("[data-emoji-person]").forEach(b => b.addEventListener("click", () => {
      openEmojiPicker((em) => {
        const p = state.roster.find(x => x.id === b.dataset.emojiPerson);
        if (p) { p.avatar = em; saveState(); renderHeader(); renderAdmin(); }
      });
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

    document.querySelectorAll("[data-pick-global-theme]").forEach(b => b.addEventListener("click", () => {
      state.settings.globalTheme = b.dataset.pickGlobalTheme;
      saveState(); syncTheme(); renderAdmin();
    }));
    const autoRt = document.getElementById("adminAutoRoundTheme");
    if (autoRt) autoRt.addEventListener("change", () => { state.settings.autoRoundTheme = autoRt.checked; saveState(); syncTheme(); renderAdmin(); });
    document.querySelectorAll("[data-rt]").forEach(b => b.addEventListener("click", () => {
      const [rk, tid] = b.dataset.rt.split(":");
      state.settings.roundThemes[rk] = tid;
      saveState(); syncTheme(); renderAdmin();
    }));

    const ap = document.getElementById("adminCalPrev");
    const an = document.getElementById("adminCalNext");
    if (ap) ap.addEventListener("click", () => { if (session.adminCalMonth > 0) { session.adminCalMonth--; renderAdmin(); } });
    if (an) an.addEventListener("click", () => { if (session.adminCalMonth < 11) { session.adminCalMonth++; renderAdmin(); } });

    const sa = document.getElementById("saveApiBtn");
    if (sa) sa.addEventListener("click", () => {
      state.settings.apiUrl = document.getElementById("adminApiUrl").value.trim();
      saveState(); renderHeader(); toast("Cloudflare Worker URL saved!");
    });
    const rd = document.getElementById("resetDemoBtn");
    if (rd) rd.addEventListener("click", () => {
      if (!confirm("Reset local demo data?")) return;
      localStorage.removeItem(STORAGE_KEY);
      state = createSeedState();
      session.activeTripId = state.trips[0].id;
      session.activeUserId = state.roster[0].id;
      syncTheme(); renderHeader(); renderAdmin(); toast("Reset!");
    });
  }

  // ===================== GLOBAL EVENTS =====================
  document.getElementById("gateForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const entered = document.getElementById("gatePasscodeInput").value.trim();
    const err = document.getElementById("gateError");
    const api = (state.settings.apiUrl || "").replace(/\/+$/, "");
    if (api) {
      try {
        const res = await fetch(`${api}/api/state`, { headers: { "X-Passcode": entered } });
        const data = await res.json();
        if (res.ok && data.ok) {
          if (data.state) state = data.state;
          state.settings.apiUrl = api;
          state.settings.familyPasscode = entered;
          session.unlocked = true;
          document.getElementById("gateOverlay").classList.add("hidden");
          syncTheme(); renderHeader(); renderActivePanel();
          return;
        }
        err.textContent = data.error || "Incorrect passcode.";
        err.classList.remove("hidden");
        return;
      } catch (_) {
        err.textContent = "Could not reach Cloudflare Worker API.";
        err.classList.remove("hidden");
        return;
      }
    }
    if (entered === state.settings.familyPasscode) {
      session.unlocked = true;
      document.getElementById("gateOverlay").classList.add("hidden");
      syncTheme(); renderHeader(); renderActivePanel();
    } else {
      err.textContent = `Incorrect passcode (demo: ${state.settings.familyPasscode})`;
      err.classList.remove("hidden");
    }
  });

  document.querySelectorAll(".nav-tab").forEach(btn => btn.addEventListener("click", () => switchTab(btn.dataset.tab)));
  document.getElementById("openPickerBtn").addEventListener("click", openPickerModal);
  document.getElementById("closePickerModal").addEventListener("click", () => document.getElementById("pickerModal").classList.add("hidden"));
  document.getElementById("pickerDoneBtn").addEventListener("click", () => document.getElementById("pickerModal").classList.add("hidden"));
  document.getElementById("closeEmojiModal").addEventListener("click", () => document.getElementById("emojiModal").classList.add("hidden"));
  document.getElementById("pickerEditMineBtn").addEventListener("click", () => {
    document.getElementById("pickerModal").classList.add("hidden");
    const u = getUser();
    session.profileAvatarChoice = u.avatar || "😎";
    document.getElementById("profileAvatarBtn").textContent = session.profileAvatarChoice;
    document.getElementById("profileNicknameInput").value = u.nickname || u.name;
    document.getElementById("profileModal").classList.remove("hidden");
  });
  document.getElementById("profileAvatarBtn").addEventListener("click", () => {
    openEmojiPicker((em) => {
      session.profileAvatarChoice = em;
      document.getElementById("profileAvatarBtn").textContent = em;
    });
  });
  document.getElementById("closeProfileModal").addEventListener("click", () => document.getElementById("profileModal").classList.add("hidden"));
  document.getElementById("cancelProfileBtn").addEventListener("click", () => document.getElementById("profileModal").classList.add("hidden"));
  document.getElementById("saveProfileBtn").addEventListener("click", () => {
    const u = getUser();
    u.avatar = session.profileAvatarChoice;
    u.nickname = document.getElementById("profileNicknameInput").value.trim() || u.name;
    saveState();
    document.getElementById("profileModal").classList.add("hidden");
    renderHeader(); renderActivePanel();
    toast("Profile updated!");
  });

  document.getElementById("headerTripBtn").addEventListener("click", () => {
    const idx = state.trips.findIndex(t => t.id === session.activeTripId);
    session.activeTripId = state.trips[(idx + 1) % state.trips.length].id;
    renderHeader(); renderActivePanel();
    toast(`Switched to ${getTrip().title}`);
  });
  document.getElementById("backToActiveTripBtn").addEventListener("click", () => {
    const act = state.trips.find(t => t.status === "active") || state.trips[0];
    session.activeTripId = act.id;
    renderHeader(); renderActivePanel();
  });

  document.getElementById("cancelAdminPinBtn").addEventListener("click", () => document.getElementById("adminPinModal").classList.add("hidden"));
  document.getElementById("submitAdminPinBtn").addEventListener("click", async () => {
    const pin = document.getElementById("adminPinInput").value.trim();
    const err = document.getElementById("adminPinError");
    const api = (state.settings.apiUrl || "").replace(/\/+$/, "");
    if (api) {
      try {
        const res = await fetch(`${api}/api/admin/verify`, { method: "POST", headers: { "Content-Type": "application/json", "X-Admin-Pin": pin } });
        if (res.ok) {
          session.adminUnlocked = true;
          document.getElementById("adminPinModal").classList.add("hidden");
          switchTab("admin");
          return;
        }
        err.textContent = "Incorrect Admin PIN.";
        err.classList.remove("hidden");
        return;
      } catch (_) {}
    }
    if (pin === state.settings.adminPin) {
      session.adminUnlocked = true;
      document.getElementById("adminPinModal").classList.add("hidden");
      switchTab("admin");
    } else {
      err.textContent = `Incorrect PIN (demo: ${state.settings.adminPin})`;
      err.classList.remove("hidden");
    }
  });

  syncTheme();
  renderHeader();
  renderActivePanel();
})();
