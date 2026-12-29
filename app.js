/* Family Trip Studio — Complete Frontend App (Local Mode + Google Apps Script Sync) */
(function () {
  "use strict";

  const STORAGE_KEY = "family_trip_studio_state_v1";
  const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  const DAYS_IN_MONTH_2027 = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  const START_DOW_2027 = [5, 1, 1, 4, 6, 2, 4, 0, 3, 5, 1, 3]; // Jan 1, 2027 = Friday (5)
  const DOW_LABELS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  const AVATARS = [
    "😎", "🧑", "👩", "👨", "👵", "👴", "👧", "👦", "🧒", "👶",
    "🌴", "🐚", "🦩", "🐬", "🐢", "🦊", "🐻", "🦁", "🐶", "🐱",
    "🦄", "🦋", "🚀", "⛵", "🏕️", "🏔️", "🌻", "🍓", "🍦", "🍕",
    "🎨", "⚽", "🤸", "🎸"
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
    "🌳 Yard / outdoor hang space",
    "🎮 Game room / bunk room",
    "🚶 Walkable to beach or town",
    "♿ Elevator / ramp access",
    "🧺 Washer / dryer"
  ];

  const KID_VIBES = [
    "🏖️ Beach", "🎢 Theme Park", "🦓 Animals", "🏊 Waterpark",
    "🥾 Hiking", "🚂 Trains", "🍦 Ice Cream", "🏕️ Campfire", "🎨 Museums"
  ];

  const THEME_LABELS = {
    coastal: "🌊 Warm Coastal Postcard",
    editorial: "📰 Modern Editorial",
    camp: "🌲 Cozy National Park",
    scrapbook: "📎 Playful Scrapbook"
  };

  function createSeedState() {
    return {
      settings: {
        appTitle: (window.FAMILY_TRIP_CONFIG && window.FAMILY_TRIP_CONFIG.APP_TITLE) || "A BuLawSen Kinda Vacay Planner",
        appsScriptUrl: (window.FAMILY_TRIP_CONFIG && window.FAMILY_TRIP_CONFIG.APPS_SCRIPT_URL) || "",
        familyPasscode: (window.FAMILY_TRIP_CONFIG && window.FAMILY_TRIP_CONFIG.DEFAULT_FAMILY_PASSCODE) || "family2027",
        adminPin: (window.FAMILY_TRIP_CONFIG && window.FAMILY_TRIP_CONFIG.DEFAULT_ADMIN_PIN) || "2027",
        globalTheme: "coastal",
        autoRoundTheme: false,
        roundThemes: { r1: "coastal", r2: "editorial", r3: "scrapbook", r4: "camp" }
      },
      households: [
        { id: "h1", name: "Household 1 (Couple + 6 kids)", isCouple: true },
        { id: "h2", name: "Household 2 (Couple + 2 kids)", isCouple: true },
        { id: "gp", name: "Grandparents", isCouple: true },
        { id: "bro", name: "Brother", isCouple: false }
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
              vibe: "Somewhere sunny with calm water, room for everyone to hang out together, and easy downtime for little kids.",
              tripLength: 7,
              housingStyles: ["🏡 One big shared house"],
              lodgingFeatures: ["🍳 Full kitchen", "🏊 Pool / hot tub", "🛏️ Main-floor bedroom", "🌳 Yard / outdoor hang space"],
              lodgingNotes: "Would love a fenced pool gate or shallow ledge for the younger kids, plus at least one quiet room away from the living area.",
              travelStyle: "drive_8",
              accessibility: "Minimal stairs for grandparents; stroller-friendly paths.",
              submitted: true
            }
          },
          r1KidIdeas: {
            p_h1_k1: { vibes: ["🏊 Waterpark", "🏖️ Beach"], notes: ["Lazy river & kayaking"] },
            p_h1_k3: { vibes: ["🦓 Animals"], notes: ["Aquarium or dolphin boat"] },
            p_h2_k1: { vibes: ["🏖️ Beach", "🍦 Ice Cream"], notes: ["Boogie boarding lessons"] }
          },
          r1Availability: {
            h1: {
              "2027-06-12": { status: "green", note: "School is out!" },
              "2027-06-13": { status: "green", note: "School is out!" },
              "2027-06-14": { status: "green", note: "School is out!" },
              "2027-06-15": { status: "green", note: "School is out!" },
              "2027-06-16": { status: "green", note: "School is out!" },
              "2027-06-17": { status: "green", note: "School is out!" },
              "2027-06-18": { status: "green", note: "School is out!" },
              "2027-03-13": { status: "red", note: "Kid 3 gymnastics meet" },
              "2027-03-14": { status: "red", note: "Kid 3 gymnastics meet" }
            },
            gp: {
              "2027-06-12": { status: "green", note: "Wide open" },
              "2027-06-13": { status: "green", note: "Wide open" },
              "2027-06-14": { status: "green", note: "Wide open" },
              "2027-06-15": { status: "green", note: "Wide open" },
              "2027-07-04": { status: "red", note: "Family reunion in Ohio" }
            }
          },
          r2DateWindows: [
            { id: "w1", label: "June 12 – 19, 2027 (7 nights)", meta: "Best overlap across households" },
            { id: "w2", label: "July 10 – 17, 2027 (7 nights)", meta: "Check work travel notes" },
            { id: "w3", label: "August 7 – 14, 2027 (7 nights)", meta: "Last week before school" }
          ],
          r2Options: [
            { id: "obx", name: "Outer Banks, NC", tag: "Beach · Driveable", emoji: "🏖️", desc: "Big shared oceanfront house with pool, dune walks, lighthouse & calm sound water." },
            { id: "acadia", name: "Acadia / Bar Harbor, ME", tag: "Coast + Park · Scenic", emoji: "🦞", desc: "Cool summer temps, lobster shacks, easy carriage roads, boat tours & tide pools." },
            { id: "smokies", name: "Lake Lure / Blue Ridge, NC", tag: "Lake + Mountains", emoji: "⛰️", desc: "Boating, tubing, waterfalls, porch views & cozy mountain town strolls." },
            { id: "sd", name: "San Diego, CA", tag: "City + Zoo + Beach", emoji: "🦒", desc: "World-famous zoo, gentle beaches, Balboa Park & direct flights." }
          ],
          r2Votes: {
            p_gp_1: { allocations: { obx: 1 }, windows: ["w1"], note: "Love an easy flat beach house." }
          },
          r3Options: [
            {
              id: "obx", name: "Outer Banks, NC", emoji: "🏖️",
              experiences: ["Dolphin boat tour & calm sound kayaking", "Wild horses 4×4 beach safari", "Aquarium, mini golf & pizza night"]
            },
            {
              id: "acadia", name: "Acadia, ME", emoji: "🦞",
              experiences: ["Tide pool exploring & sand beach", "Scenic lobster boat cruise", "E-bike / carriage road picnic"]
            },
            {
              id: "sd", name: "San Diego, CA", emoji: "🦒",
              experiences: ["San Diego Zoo full day", "Gentle cove beach & sea lions", "Harbor boat + ice cream boardwalk"]
            }
          ],
          r3Votes: {},
          r4Options: [
            {
              id: "obx", name: "Outer Banks Oceanfront Week", sub: "June 12–19, 2027 · Shared 7BR House w/ Pool", emoji: "🏖️",
              days: [
                ["Day 1", "Arrive, pool swim, backyard welcome taco bar"],
                ["Day 2", "Calm sound beach morning + wild horse 4×4 safari"],
                ["Day 3", "Grandparent-friendly lighthouse stroll & aquarium"],
                ["Day 4", "Rest/pool day + family cookout & game night"],
                ["Day 5", "Dolphin boat cruise + ice cream boardwalk"],
                ["Day 6", "Mini golf tournament + sunset beach bonfire"]
              ],
              fits: "Stroller-friendly ramp, elevator to all floors, shallow pool ledge for 3–7s."
            },
            {
              id: "sd", name: "San Diego Coastal Explorer", sub: "June 12–19, 2027 · Two Adjacent Villas", emoji: "🦒",
              days: [
                ["Day 1", "Arrive, boardwalk sunset walk & casual dinner"],
                ["Day 2", "San Diego Zoo (guided shuttle for grandparents)"],
                ["Day 3", "Gentle cove beach + see the sea lions"],
                ["Day 4", "Balboa Park museums or pool downtime"],
                ["Day 5", "Harbor boat tour + Coronado ice cream"],
                ["Day 6", "Beach picnic, souvenir stroll & farewell dinner"]
              ],
              fits: "Separate quiet villas for nap/bedtimes, direct flights, paved waterfront paths."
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
              id: "br", name: "Blue Ridge Fall Leaf Weekend", sub: "Oct 16–19, 2026 · Completed Trip", emoji: "🍂",
              days: [
                ["Day 1", "Cabin arrival, chili night & porch board games"],
                ["Day 2", "Apple orchard + scenic train ride"],
                ["Day 3", "Easy waterfall trail + s'mores campfire"]
              ],
              fits: "Winner of our 2026 family vote!"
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
    activeUserId: state.roster[0].id,
    calMonth: 5, // June 2027 default view (0-indexed)
    calBrush: "green",
    adminCalMonth: 5,
    selectedKidId: null,
    profileAvatarChoice: "😎"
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
    // If connected to Google Apps Script backend, push state asynchronously
    if (state.settings.appsScriptUrl && session.unlocked) {
      fetch(state.settings.appsScriptUrl, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          action: "saveState",
          passcode: state.settings.familyPasscode,
          state
        })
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
    const h = getHousehold(person.householdId);
    if (person.role !== "adult") return 0;
    return h && h.isCouple ? 1 : 2;
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    el.textContent = msg;
    el.classList.remove("hidden");
    clearTimeout(toast._t);
    toast._t = setTimeout(() => el.classList.add("hidden"), 2400);
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function applyTheme(theme) {
    document.body.setAttribute("data-theme", theme || "coastal");
  }

  function syncThemeForCurrentTab() {
    if (state.settings.autoRoundTheme && state.settings.roundThemes[session.activeTab]) {
      applyTheme(state.settings.roundThemes[session.activeTab]);
    } else {
      applyTheme(state.settings.globalTheme || "coastal");
    }
  }

  function renderHeader() {
    document.getElementById("headerTitle").textContent = state.settings.appTitle;
    document.getElementById("gateTitle").textContent = state.settings.appTitle;
    const adultCount = state.roster.filter(p => p.role === "adult").length;
    const kid8Count = state.roster.filter(p => p.role === "kid_8plus").length;
    document.getElementById("headerSubtitle").textContent =
      `${state.households.length} households · ${adultCount} adults · ${kid8Count} kids (8+)`;

    const badge = document.getElementById("backendStatusBadge");
    if (state.settings.appsScriptUrl) {
      badge.textContent = "Google Sheet Live";
      badge.style.background = "var(--good-soft)";
      badge.style.color = "var(--good)";
    } else {
      badge.textContent = "Local Mode";
      badge.style.background = "var(--accent-soft)";
      badge.style.color = "var(--accent)";
    }

    // Trip selector
    const tripSel = document.getElementById("tripSelector");
    tripSel.innerHTML = state.trips.map(t =>
      `<option value="${t.id}" ${t.id === session.activeTripId ? "selected" : ""}>${escapeHtml(t.title)}${t.status === "archived" ? " (Archived)" : ""}</option>`
    ).join("");

    // Active user selector
    const userSel = document.getElementById("activeUserSelector");
    userSel.innerHTML = state.roster.map(p => {
      const roleTag = p.role === "adult" ? "Adult" : p.role === "kid_8plus" ? "8+" : p.role === "kid_3to7" ? "3–7" : "<3";
      return `<option value="${p.id}" ${p.id === session.activeUserId ? "selected" : ""}>${escapeHtml(p.nickname || p.name)} (${roleTag})</option>`;
    }).join("");

    const u = getUser();
    document.getElementById("headerAvatar").textContent = u ? (u.avatar || "🧑") : "🧑";

    // Archived banner
    document.getElementById("archivedBanner").classList.toggle("hidden", getTrip().status !== "archived");

    // Tabs styling
    document.querySelectorAll(".nav-tab").forEach(btn => {
      const active = btn.dataset.tab === session.activeTab;
      btn.style.background = active ? "var(--primary)" : "rgba(255,255,255,0.65)";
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
    syncThemeForCurrentTab();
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

  // ===================== ROUND 1 =====================
  function getLengthDescriptor(days) {
    if (days <= 4) return "Quick Getaway";
    if (days <= 6) return "Long Weekend+";
    if (days <= 8) return "Classic Week";
    if (days <= 11) return "Extended Escape";
    return "Big Family Adventure";
  }

  function renderR1() {
    const trip = getTrip();
    const user = getUser();
    const h = getHousehold(user.householdId);
    const survey = trip.r1Surveys[h.id] || {
      vibe: "",
      tripLength: 7,
      housingStyles: [],
      lodgingFeatures: [],
      lodgingNotes: "",
      travelStyle: "drive_8",
      accessibility: "",
      submitted: false
    };
    const submittedCount = state.households.filter(hh => trip.r1Surveys[hh.id] && trip.r1Surveys[hh.id].submitted).length;
    const kids = state.roster.filter(p => p.householdId === h.id && p.role !== "adult");
    if (kids.length && !kids.some(k => k.id === session.selectedKidId)) {
      session.selectedKidId = kids[0].id;
    }
    const activeKid = kids.find(k => k.id === session.selectedKidId);
    const kidData = activeKid ? (trip.r1KidIdeas[activeKid.id] || { vibes: [], notes: [] }) : null;

    const calData = trip.r1Availability[h.id] || {};
    const m = session.calMonth;
    const blanks = Array.from({ length: START_DOW_2027[m] }, () => `<div class="min-h-[60px] sm:min-h-[68px]"></div>`).join("");
    const daysHtml = Array.from({ length: DAYS_IN_MONTH_2027[m] }, (_, i) => {
      const d = i + 1;
      const key = `2027-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      const info = calData[key];
      const cls = info ? (info.status === "green" ? "good" : "bad") : "";
      const badge = info ? (info.status === "green" ? "🟢" : "🔴") : "";
      return `
        <button type="button" data-cal-day="${key}" class="cal-cell ${cls}">
          <div class="w-full flex items-center justify-between text-xs font-bold">
            <span>${d}</span>
            <span class="text-[11px]">${badge}</span>
          </div>
          ${info && info.note ? `<span class="text-[10px] leading-tight line-clamp-2 w-full opacity-90">${escapeHtml(info.note)}</span>` : `<span class="text-[10px] opacity-30">&nbsp;</span>`}
        </button>`;
    }).join("");

    // Group marked dates for summary list
    const markedEntries = Object.entries(calData).sort(([a], [b]) => a.localeCompare(b));
    const groupedNotes = {};
    markedEntries.forEach(([date, info]) => {
      const k = `${info.status}||${info.note || "(no note)"}`;
      if (!groupedNotes[k]) groupedNotes[k] = { status: info.status, note: info.note || "(no note)", dates: [] };
      groupedNotes[k].dates.push(date);
    });

    document.getElementById("panel-r1").innerHTML = `
      <div class="glass-panel p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full" style="background: var(--accent-soft); color: var(--accent);">Round 1 of 4 · ${trip.rounds.r1.open ? "Open" : "Closed"}</span>
            <span class="text-xs" style="color: var(--muted);">Household: <strong>${escapeHtml(h.name)}</strong></span>
          </div>
          <h2 class="font-head text-2xl sm:text-3xl font-bold">Brainstorm &amp; 2027 Availability</h2>
          <p class="text-sm max-w-2xl" style="color: var(--muted);">Share vacation ideas, lodging preferences, desires for kids aged 3+, and mark your 2027 green/red dates. <em>(No budget questions.)</em></p>
        </div>
        <div class="glass-sub px-4 py-3 text-xs shrink-0 space-y-1">
          <div class="font-bold">Progress</div>
          <div style="color: var(--good); font-weight: 700;">${submittedCount} / ${state.households.length} households saved</div>
          <div style="color: var(--muted);">Visible to Admin only</div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Vibe, Length Slider & Lodging (3 clean sections) -->
        <div class="glass-panel p-5 sm:p-6 space-y-5">
          <h3 class="font-head text-xl font-bold">1. Vibe, Length &amp; Lodging</h3>

          <div>
            <label class="block text-xs font-bold uppercase tracking-wide mb-1.5" style="color: var(--muted);">Dream Vacation Vibe</label>
            <textarea id="r1Vibe" rows="3" class="field-input" placeholder="What would make this trip unforgettable for your household?">${escapeHtml(survey.vibe)}</textarea>
          </div>

          <!-- Ideal Trip Length Slider (3–15 days) -->
          <div class="glass-sub p-4 space-y-2">
            <div class="flex items-center justify-between gap-2">
              <label for="r1TripLength" class="text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Ideal Trip Length</label>
              <span class="text-sm font-bold" style="color: var(--primary);" id="r1TripLengthReadout">${survey.tripLength || 7} days · ${getLengthDescriptor(survey.tripLength || 7)}</span>
            </div>
            <input id="r1TripLength" type="range" min="3" max="15" step="1" value="${survey.tripLength || 7}" class="trip-slider" />
            <div class="flex justify-between text-[11px] font-medium" style="color: var(--muted);">
              <span>3 days</span>
              <span>7 days</span>
              <span>11 days</span>
              <span>15 days</span>
            </div>
          </div>

          <!-- Lodging Section A: Housing Styles -->
          <div class="space-y-2">
            <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Housing Styles (multi-select)</div>
            <div class="flex flex-wrap gap-2">
              ${HOUSING_STYLES.map(opt => {
                const on = (survey.housingStyles || []).includes(opt);
                return `<button type="button" data-housing-style="${escapeHtml(opt)}" class="chip ${on ? "active" : ""}">${escapeHtml(opt)}</button>`;
              }).join("")}
            </div>
          </div>

          <!-- Lodging Section B: Preferred Features -->
          <div class="space-y-2">
            <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Preferred Features (multi-select)</div>
            <div class="flex flex-wrap gap-2">
              ${LODGING_FEATURES.map(opt => {
                const on = (survey.lodgingFeatures || []).includes(opt);
                return `<button type="button" data-lodging-feature="${escapeHtml(opt)}" class="chip ${on ? "active" : ""}">${escapeHtml(opt)}</button>`;
              }).join("")}
            </div>
          </div>

          <!-- Lodging Section C: Optional Write-in Paragraph -->
          <div>
            <label class="block text-xs font-bold uppercase tracking-wide mb-1.5" style="color: var(--muted);">Lodging Write-In Comments (optional)</label>
            <textarea id="r1LodgingNotes" rows="2" class="field-input" placeholder="e.g., quiet bedrooms for nap time, bunk room for older kids, shaded porch for grandparents...">${escapeHtml(survey.lodgingNotes)}</textarea>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold uppercase tracking-wide mb-1.5" style="color: var(--muted);">Travel Style</label>
              <select id="r1TravelStyle" class="field-input">
                <option value="drive_4" ${survey.travelStyle === "drive_4" ? "selected" : ""}>Drive (up to 4 hrs)</option>
                <option value="drive_8" ${survey.travelStyle === "drive_8" ? "selected" : ""}>Drive (up to 8 hrs)</option>
                <option value="fly_open" ${survey.travelStyle === "fly_open" ? "selected" : ""}>Open to flying</option>
                <option value="fly_direct" ${survey.travelStyle === "fly_direct" ? "selected" : ""}>Prefer direct flights</option>
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold uppercase tracking-wide mb-1.5" style="color: var(--muted);">Accessibility / Dietary / Notes</label>
              <input id="r1Accessibility" type="text" class="field-input" value="${escapeHtml(survey.accessibility)}" placeholder="Stairs, allergies, stroller needs" />
            </div>
          </div>

          <button type="button" id="saveR1SurveyBtn" class="btn-primary w-full py-3 text-sm" ${trip.status === "archived" ? "disabled" : ""}>
            Save ${escapeHtml(h.name)} Round 1 Survey
          </button>
        </div>

        <!-- Kid Idea Board (Ages 3+) -->
        <div class="glass-panel p-5 sm:p-6 space-y-4">
          <div class="flex items-start justify-between gap-2">
            <div>
              <h3 class="font-head text-xl font-bold">2. Kid Idea Board (Ages 3+)</h3>
              <p class="text-xs" style="color: var(--muted);">Tagged to <strong>${escapeHtml(h.name)}</strong>. Kids aged 8+ also get an equal vote in Round 3!</p>
            </div>
          </div>

          ${kids.length === 0 ? `
            <div class="glass-sub p-6 text-center text-sm" style="color: var(--muted);">
              No kids are assigned to <strong>${escapeHtml(h.name)}</strong>.<br/>
              <span class="text-xs">Admins can add or edit families anytime in the Admin tab.</span>
            </div>
          ` : `
            <div class="flex flex-wrap gap-2">
              ${kids.map(k => `
                <button type="button" data-select-kid="${k.id}" class="chip ${k.id === activeKid.id ? "active" : ""}">
                  <span>${escapeHtml(k.avatar || "🧒")}</span>
                  <span>${escapeHtml(k.nickname || k.name)}</span>
                </button>`).join("")}
            </div>

            <div class="glass-sub p-4 space-y-4">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2 font-bold text-sm">
                  <span class="text-2xl">${escapeHtml(activeKid.avatar || "🧒")}</span>
                  <span>${escapeHtml(activeKid.nickname || activeKid.name)}</span>
                </div>
                <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full" style="background: ${activeKid.role === "kid_8plus" ? "var(--good-soft)" : "rgba(255,255,255,0.7)"}; color: ${activeKid.role === "kid_8plus" ? "var(--good)" : "var(--muted)"};">
                  ${activeKid.role === "kid_8plus" ? "R3 Equal Voter (8+)" : activeKid.role === "kid_3to7" ? "R1 Ideas (3–7)" : "Parent Notes (<3)"}
                </span>
              </div>

              <div class="space-y-2">
                <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Tap Favorite Vibes</div>
                <div class="flex flex-wrap gap-1.5">
                  ${KID_VIBES.map(v => {
                    const on = kidData.vibes.includes(v);
                    return `<button type="button" data-kid-vibe="${escapeHtml(v)}" class="chip ${on ? "active" : ""}">${escapeHtml(v)}</button>`;
                  }).join("")}
                </div>
              </div>

              <div class="flex gap-2">
                <input id="r1KidNoteInput" type="text" class="field-input flex-1" placeholder="Add an idea or desire for ${escapeHtml(activeKid.nickname || activeKid.name)}..." />
                <button type="button" id="r1AddKidNoteBtn" class="btn-primary px-4 py-2 text-xs shrink-0">Add</button>
              </div>

              <ul class="space-y-1.5 text-xs">
                ${kidData.notes.length === 0 ? `<li class="italic" style="color: var(--muted);">No ideas added yet for this kid.</li>` : kidData.notes.map((n, idx) => `
                  <li class="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/80 border" style="border-color: var(--border);">
                    <span>✨ ${escapeHtml(n)}</span>
                    <button type="button" data-del-kid-note="${idx}" class="text-[11px] font-bold opacity-60 hover:opacity-100">✕</button>
                  </li>`).join("")}
              </ul>
            </div>
          `}
        </div>
      </div>

      <!-- Traditional Single-Month 2027 Availability Calendar -->
      <div class="glass-panel p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 class="font-head text-xl font-bold">3. 2027 Availability Calendar</h3>
            <p class="text-xs" style="color: var(--muted);">Use the arrows to move month-by-month. Pick a brush below and click any day to mark <strong style="color: var(--good);">Good</strong> or <strong style="color: var(--bad);">Conflict</strong> with an optional explanation.</p>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            <button type="button" data-brush="green" class="chip ${session.calBrush === "green" ? "active" : ""}">🟢 Good</button>
            <button type="button" data-brush="red" class="chip ${session.calBrush === "red" ? "active" : ""}">🔴 Conflict</button>
            <button type="button" data-brush="clear" class="chip ${session.calBrush === "clear" ? "active" : ""}">🧽 Clear</button>
          </div>
        </div>

        <div class="glass-sub p-3 flex flex-wrap items-center gap-3 text-xs">
          <label class="font-bold shrink-0" style="color: var(--muted);">Note to attach on click:</label>
          <input id="r1CalNoteInput" type="text" class="field-input flex-1 min-w-[200px] py-1.5" placeholder="e.g., Gymnastics meet, Dad work travel, Spring break" value="${escapeHtml(session.lastCalNote || "")}" />
        </div>

        <!-- Month Navigation Bar -->
        <div class="flex items-center justify-between gap-2 pt-1">
          <button type="button" id="calPrevBtn" class="btn-soft px-3.5 py-2 text-sm" ${m === 0 ? "disabled style='opacity:0.4'" : ""}>← Prev</button>
          <div class="flex items-center gap-2">
            <select id="calMonthSelect" class="field-input py-1.5 px-3 text-sm font-bold font-head w-auto">
              ${MONTHS.map((name, idx) => `<option value="${idx}" ${idx === m ? "selected" : ""}>${name} 2027</option>`).join("")}
            </select>
          </div>
          <button type="button" id="calNextBtn" class="btn-soft px-3.5 py-2 text-sm" ${m === 11 ? "disabled style='opacity:0.4'" : ""}>Next →</button>
        </div>

        <!-- Traditional Weekday Header + 7-col Month Grid -->
        <div class="grid grid-cols-7 gap-1.5 sm:gap-2">
          ${DOW_LABELS.map(d => `<div class="text-center text-[11px] font-bold uppercase tracking-wide py-1" style="color: var(--muted);">${d}</div>`).join("")}
          ${blanks}
          ${daysHtml}
        </div>

        <!-- Marked Dates Summary -->
        <div class="glass-sub p-4 space-y-2">
          <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Saved 2027 Dates for ${escapeHtml(h.name)}</div>
          <div class="flex flex-wrap gap-2 text-xs">
            ${Object.values(groupedNotes).length === 0 ? `<span style="color: var(--muted);">No dates marked yet — tap any day above!</span>` :
              Object.values(groupedNotes).map(g => `
                <span class="px-3 py-1 rounded-full font-semibold" style="background:${g.status === "green" ? "var(--good-soft)" : "var(--bad-soft)"}; color:${g.status === "green" ? "var(--good)" : "var(--bad)"};">
                  ${g.status === "green" ? "🟢" : "🔴"} ${escapeHtml(g.note)} (${g.dates.length} day${g.dates.length > 1 ? "s" : ""})
                </span>`).join("")}
          </div>
        </div>
      </div>
    `;

    // Bind events
    const ensureSurvey = () => {
      if (!trip.r1Surveys[h.id]) trip.r1Surveys[h.id] = { vibe: "", tripLength: 7, housingStyles: [], lodgingFeatures: [], lodgingNotes: "", travelStyle: "drive_8", accessibility: "", submitted: false };
      return trip.r1Surveys[h.id];
    };

    const slider = document.getElementById("r1TripLength");
    slider.addEventListener("input", () => {
      const val = Number(slider.value);
      document.getElementById("r1TripLengthReadout").textContent = `${val} days · ${getLengthDescriptor(val)}`;
      ensureSurvey().tripLength = val;
    });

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

    document.getElementById("saveR1SurveyBtn").addEventListener("click", () => {
      const s = ensureSurvey();
      s.vibe = document.getElementById("r1Vibe").value.trim();
      s.tripLength = Number(document.getElementById("r1TripLength").value);
      s.lodgingNotes = document.getElementById("r1LodgingNotes").value.trim();
      s.travelStyle = document.getElementById("r1TravelStyle").value;
      s.accessibility = document.getElementById("r1Accessibility").value.trim();
      s.submitted = true;
      saveState();
      toast("Round 1 survey saved!");
      renderR1();
    });

    document.querySelectorAll("[data-select-kid]").forEach(btn => {
      btn.addEventListener("click", () => { session.selectedKidId = btn.dataset.selectKid; renderR1(); });
    });

    document.querySelectorAll("[data-kid-vibe]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!activeKid) return;
        if (!trip.r1KidIdeas[activeKid.id]) trip.r1KidIdeas[activeKid.id] = { vibes: [], notes: [] };
        const arr = trip.r1KidIdeas[activeKid.id].vibes;
        const v = btn.dataset.kidVibe;
        if (arr.includes(v)) trip.r1KidIdeas[activeKid.id].vibes = arr.filter(x => x !== v);
        else arr.push(v);
        saveState();
        renderR1();
      });
    });

    const addKidBtn = document.getElementById("r1AddKidNoteBtn");
    if (addKidBtn && activeKid) {
      addKidBtn.addEventListener("click", () => {
        const inp = document.getElementById("r1KidNoteInput");
        const val = inp.value.trim();
        if (!val) return;
        if (!trip.r1KidIdeas[activeKid.id]) trip.r1KidIdeas[activeKid.id] = { vibes: [], notes: [] };
        trip.r1KidIdeas[activeKid.id].notes.push(val);
        saveState();
        renderR1();
      });
    }

    document.querySelectorAll("[data-del-kid-note]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.delKidNote);
        trip.r1KidIdeas[activeKid.id].notes.splice(idx, 1);
        saveState();
        renderR1();
      });
    });

    document.querySelectorAll("[data-brush]").forEach(btn => {
      btn.addEventListener("click", () => { session.calBrush = btn.dataset.brush; renderR1(); });
    });

    document.getElementById("calPrevBtn").addEventListener("click", () => { if (session.calMonth > 0) { session.calMonth--; renderR1(); } });
    document.getElementById("calNextBtn").addEventListener("click", () => { if (session.calMonth < 11) { session.calMonth++; renderR1(); } });
    document.getElementById("calMonthSelect").addEventListener("change", (e) => { session.calMonth = Number(e.target.value); renderR1(); });

    const noteInp = document.getElementById("r1CalNoteInput");
    noteInp.addEventListener("input", () => { session.lastCalNote = noteInp.value; });

    document.querySelectorAll("[data-cal-day]").forEach(btn => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.calDay;
        if (!trip.r1Availability[h.id]) trip.r1Availability[h.id] = {};
        if (session.calBrush === "clear") {
          delete trip.r1Availability[h.id][key];
        } else {
          const note = document.getElementById("r1CalNoteInput").value.trim();
          session.lastCalNote = note;
          trip.r1Availability[h.id][key] = { status: session.calBrush, note };
        }
        saveState();
        renderR1();
      });
    });
  }

  // ===================== ROUND 2 =====================
  function renderR2() {
    const trip = getTrip();
    const user = getUser();
    const budget = getR2VoteBudget(user);
    const myVote = trip.r2Votes[user.id] || { allocations: {}, windows: [], note: "" };
    const used = Object.values(myVote.allocations).reduce((s, v) => s + Math.abs(v), 0);
    const remaining = Math.max(0, budget - used);
    const adults = state.roster.filter(p => p.role === "adult");

    // Aggregate results if revealed
    const aggScores = {};
    trip.r2Options.forEach(o => aggScores[o.id] = 0);
    if (trip.rounds.r2.revealed) {
      Object.values(trip.r2Votes).forEach(v => {
        Object.entries(v.allocations || {}).forEach(([id, val]) => {
          aggScores[id] = (aggScores[id] || 0) + val;
        });
      });
    }

    document.getElementById("panel-r2").innerHTML = `
      <div class="glass-panel p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full" style="background: var(--accent-soft); color: var(--accent);">Round 2 of 4 · Household Voting</span>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full" style="background: var(--good-soft); color: var(--good);">Season: ${escapeHtml(trip.lockedSeason)}</span>
          </div>
          <h2 class="font-head text-2xl sm:text-3xl font-bold">Narrow Locations &amp; Dates</h2>
          <p class="text-sm max-w-2xl" style="color: var(--muted);">Each household gets <strong>2 votes</strong> (adults in couples get <strong>1 private vote</strong> each; solo adult gets <strong>2 votes</strong>). Support (+1/+2) or soft-veto (−1/−2).</p>
        </div>
        <div class="glass-sub px-4 py-3 text-xs shrink-0 space-y-1">
          <div class="font-bold">${escapeHtml(user.avatar)} ${escapeHtml(user.nickname || user.name)}</div>
          ${budget > 0 ? `<div style="color: var(--primary); font-weight: 700;">Votes left: ${remaining} / ${budget}</div>` : `<div style="color: var(--muted);">Adults-only voting round</div>`}
        </div>
      </div>

      <!-- Blind voting status -->
      <div class="glass-panel p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <span class="font-semibold">${trip.rounds.r2.revealed ? "🔓 Aggregate Results Revealed (Anonymous Totals)" : "🔒 Blind Voting: choices stay hidden until Admin closes Round 2"}</span>
        <div class="flex flex-wrap gap-1.5">
          ${adults.map(a => {
            const done = !!trip.r2Votes[a.id];
            return `<span class="px-2 py-0.5 rounded-full font-medium" style="background:${done ? "var(--good-soft)" : "var(--surface-soft)"}; color:${done ? "var(--good)" : "var(--muted)"};">${done ? "✓" : "…"} ${escapeHtml(a.avatar)} ${escapeHtml(a.nickname || a.name)}</span>`;
          }).join("")}
        </div>
      </div>

      <!-- Date Windows -->
      ${trip.r2DateWindows.length ? `
      <div class="glass-panel p-5 space-y-3">
        <h3 class="font-head text-lg font-bold">Preferred ${escapeHtml(trip.lockedSeason)} Dates</h3>
        <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          ${trip.r2DateWindows.map(w => {
            const checked = (myVote.windows || []).includes(w.id);
            return `
              <label class="glass-sub p-3 flex items-start gap-2.5 cursor-pointer">
                <input type="checkbox" data-r2-win="${w.id}" ${checked ? "checked" : ""} ${budget === 0 ? "disabled" : ""} />
                <div>
                  <div class="font-bold">${escapeHtml(w.label)}</div>
                  <div style="color: var(--muted);">${escapeHtml(w.meta)}</div>
                </div>
              </label>`;
          }).join("")}
        </div>
      </div>` : ""}

      <!-- Destinations Grid -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${trip.r2Options.map(opt => {
          const val = (myVote.allocations && myVote.allocations[opt.id]) || 0;
          return `
            <div class="glass-panel p-5 space-y-3">
              <div class="flex items-start justify-between gap-2">
                <div class="flex items-center gap-3">
                  <div class="w-11 h-11 rounded-xl flex items-center justify-center text-2xl glass-sub">${opt.emoji}</div>
                  <div>
                    <h4 class="font-head text-lg font-bold leading-tight">${escapeHtml(opt.name)}</h4>
                    <div class="text-xs font-medium" style="color: var(--muted);">${escapeHtml(opt.tag)}</div>
                  </div>
                </div>
                ${trip.rounds.r2.revealed ? `<span class="text-xs font-bold px-2.5 py-1 rounded-full" style="background: var(--surface-soft); color: var(--primary);">Score: ${aggScores[opt.id] >= 0 ? "+" : ""}${aggScores[opt.id]}</span>` : ""}
              </div>
              <p class="text-xs leading-relaxed" style="color: var(--muted);">${escapeHtml(opt.desc)}</p>
              ${budget > 0 ? `
                <div class="flex flex-wrap gap-1.5 pt-1">
                  <button type="button" data-r2-vote="${opt.id}" data-val="1" class="btn-soft px-2.5 py-1.5 text-xs" style="${val === 1 ? "background:var(--good);color:#fff;border-color:var(--good);" : "color:var(--good);"}">+1 For</button>
                  ${budget === 2 ? `<button type="button" data-r2-vote="${opt.id}" data-val="2" class="btn-soft px-2.5 py-1.5 text-xs" style="${val === 2 ? "background:var(--good);color:#fff;border-color:var(--good);" : "color:var(--good);"}">+2 Double</button>` : ""}
                  <button type="button" data-r2-vote="${opt.id}" data-val="-1" class="btn-soft px-2.5 py-1.5 text-xs" style="${val === -1 ? "background:var(--bad);color:#fff;border-color:var(--bad);" : "color:var(--bad);"}">−1 Veto</button>
                  ${budget === 2 ? `<button type="button" data-r2-vote="${opt.id}" data-val="-2" class="btn-soft px-2.5 py-1.5 text-xs" style="${val === -2 ? "background:var(--bad);color:#fff;border-color:var(--bad);" : "color:var(--bad);"}">−2 Double Veto</button>` : ""}
                </div>
              ` : `<div class="text-xs italic" style="color: var(--muted);">Switch to an adult in the top bar to cast Round 2 votes.</div>`}
            </div>`;
        }).join("")}
      </div>

      ${budget > 0 ? `
        <div class="glass-panel p-5 space-y-3">
          <label class="block text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Experiences &amp; Activities Wishlist (feeds Round 3)</label>
          <textarea id="r2NoteInput" rows="2" class="field-input" placeholder="What experiences would you want to do at your favorite places?">${escapeHtml(myVote.note || "")}</textarea>
          <button type="button" id="saveR2Btn" class="btn-primary px-5 py-2.5 text-xs">Save My Private Round 2 Vote</button>
        </div>` : ""}
    `;

    document.querySelectorAll("[data-r2-vote]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.r2Vote;
        const delta = Number(btn.dataset.val);
        if (!trip.r2Votes[user.id]) trip.r2Votes[user.id] = { allocations: {}, windows: [], note: "" };
        const alloc = trip.r2Votes[user.id].allocations;
        if (alloc[id] === delta) {
          delete alloc[id];
        } else {
          const curAbs = Math.abs(alloc[id] || 0);
          const totalUsed = Object.values(alloc).reduce((s, v) => s + Math.abs(v), 0);
          if (totalUsed - curAbs + Math.abs(delta) > budget) {
            toast(`You only have ${budget} vote${budget > 1 ? "s" : ""} to spend.`);
            return;
          }
          alloc[id] = delta;
        }
        saveState();
        renderR2();
      });
    });

    document.querySelectorAll("[data-r2-win]").forEach(cb => {
      cb.addEventListener("change", () => {
        if (!trip.r2Votes[user.id]) trip.r2Votes[user.id] = { allocations: {}, windows: [], note: "" };
        const wins = trip.r2Votes[user.id].windows || [];
        if (cb.checked && !wins.includes(cb.dataset.r2Win)) wins.push(cb.dataset.r2Win);
        if (!cb.checked) trip.r2Votes[user.id].windows = wins.filter(x => x !== cb.dataset.r2Win);
        else trip.r2Votes[user.id].windows = wins;
        saveState();
      });
    });

    const saveR2 = document.getElementById("saveR2Btn");
    if (saveR2) {
      saveR2.addEventListener("click", () => {
        if (!trip.r2Votes[user.id]) trip.r2Votes[user.id] = { allocations: {}, windows: [], note: "" };
        trip.r2Votes[user.id].note = document.getElementById("r2NoteInput").value.trim();
        saveState();
        toast("Round 2 vote saved privately!");
      });
    }
  }

  // ===================== ROUND 3 =====================
  function renderR3() {
    const trip = getTrip();
    const user = getUser();
    const canVote = user.role === "adult" || user.role === "kid_8plus";
    const myVote = trip.r3Votes[user.id] || { locationId: null, experiences: [] };
    const voters = state.roster.filter(p => p.role === "adult" || p.role === "kid_8plus");

    const locCounts = {};
    const expCounts = {};
    if (trip.rounds.r3.revealed) {
      Object.values(trip.r3Votes).forEach(v => {
        if (v.locationId) locCounts[v.locationId] = (locCounts[v.locationId] || 0) + 1;
        (v.experiences || []).forEach(ek => expCounts[ek] = (expCounts[ek] || 0) + 1);
      });
    }

    document.getElementById("panel-r3").innerHTML = `
      <div class="glass-panel p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full" style="background: var(--accent-soft); color: var(--accent);">Round 3 of 4 · Individual Voting</span>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full" style="background: var(--good-soft); color: var(--good);">Kids 8+ = Equal 1:1 Vote</span>
          </div>
          <h2 class="font-head text-2xl sm:text-3xl font-bold">Top 3 Locations × 3 Experiences</h2>
          <p class="text-sm max-w-2xl" style="color: var(--muted);">All <strong>${voters.length} voters</strong> (adults + kids 8+) pick one favorite location and check <strong>any experiences</strong> they'd enjoy at each place.</p>
        </div>
        <div class="glass-sub px-4 py-3 text-xs shrink-0 space-y-1">
          <div class="font-bold">${escapeHtml(user.avatar)} ${escapeHtml(user.nickname || user.name)}</div>
          <div style="color: ${canVote ? "var(--good)" : "var(--muted)"}; font-weight: 700;">${canVote ? "Eligible R3 Voter" : "Preview Only (<8)"}</div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-5">
        ${trip.r3Options.map(loc => {
          const picked = myVote.locationId === loc.id;
          return `
            <div class="glass-panel p-5 flex flex-col justify-between gap-4" style="${picked ? "border:2px solid var(--primary);" : ""}">
              <div class="space-y-3">
                <div class="flex items-center justify-between">
                  <span class="text-3xl">${loc.emoji}</span>
                  ${trip.rounds.r3.revealed ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full glass-sub">${locCounts[loc.id] || 0} votes</span>` : picked ? `<span class="text-xs font-bold px-2.5 py-0.5 rounded-full" style="background:var(--good-soft);color:var(--good);">★ My Pick</span>` : ""}
                </div>
                <h3 class="font-head text-xl font-bold">${escapeHtml(loc.name)}</h3>
                <div class="text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Check any you'd enjoy:</div>
                <div class="space-y-2">
                  ${loc.experiences.map((ex, i) => {
                    const key = `${loc.id}_${i}`;
                    const on = (myVote.experiences || []).includes(key);
                    return `
                      <label class="glass-sub p-2.5 flex items-center justify-between gap-2 text-xs font-medium cursor-pointer">
                        <span class="flex items-center gap-2">
                          <input type="checkbox" data-r3-exp="${key}" ${on ? "checked" : ""} ${!canVote ? "disabled" : ""} />
                          <span>${escapeHtml(ex)}</span>
                        </span>
                        ${trip.rounds.r3.revealed ? `<span class="font-bold opacity-70">${expCounts[key] || 0}</span>` : ""}
                      </label>`;
                  }).join("")}
                </div>
              </div>
              ${canVote ? `<button type="button" data-r3-loc="${loc.id}" class="${picked ? "btn-primary" : "btn-soft"} w-full py-2.5 text-xs">${picked ? "✓ Selected Location" : "Vote for This Location"}</button>` : `<div class="text-center text-xs py-2 glass-sub" style="color: var(--muted);">Voting opens at age 8+</div>`}
            </div>`;
        }).join("")}
      </div>
    `;

    document.querySelectorAll("[data-r3-loc]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!trip.r3Votes[user.id]) trip.r3Votes[user.id] = { locationId: null, experiences: [] };
        trip.r3Votes[user.id].locationId = btn.dataset.r3Loc;
        saveState();
        toast("Location vote saved!");
        renderR3();
      });
    });

    document.querySelectorAll("[data-r3-exp]").forEach(cb => {
      cb.addEventListener("change", () => {
        if (!trip.r3Votes[user.id]) trip.r3Votes[user.id] = { locationId: null, experiences: [] };
        const ex = trip.r3Votes[user.id].experiences || [];
        const key = cb.dataset.r3Exp;
        if (cb.checked && !ex.includes(key)) ex.push(key);
        if (!cb.checked) trip.r3Votes[user.id].experiences = ex.filter(x => x !== key);
        else trip.r3Votes[user.id].experiences = ex;
        saveState();
      });
    });
  }

  // ===================== ROUND 4 =====================
  function renderR4() {
    const trip = getTrip();
    const user = getUser();
    const isAdult = user.role === "adult";
    const myVote = trip.r4Votes[user.id] || { optionId: null, note: "" };

    const counts = {};
    if (trip.rounds.r4.revealed) {
      Object.values(trip.r4Votes).forEach(v => {
        if (v.optionId) counts[v.optionId] = (counts[v.optionId] || 0) + 1;
      });
    }

    document.getElementById("panel-r4").innerHTML = `
      <div class="glass-panel p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div class="space-y-1">
          <div class="flex items-center gap-2 flex-wrap">
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full" style="background: var(--accent-soft); color: var(--accent);">Round 4 of 4 · Adults-Only Final Vote</span>
            <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full glass-sub">Kids 8+ Read-Only Preview</span>
          </div>
          <h2 class="font-head text-2xl sm:text-3xl font-bold">Final 2 Itineraries</h2>
          <p class="text-sm max-w-2xl" style="color: var(--muted);">Built out from Rounds 1–3. Adults cast the final private vote below.</p>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        ${trip.r4Options.map(it => {
          const picked = myVote.optionId === it.id;
          return `
            <div class="glass-panel p-5 sm:p-6 space-y-4" style="${picked && isAdult ? "border:2px solid var(--primary);" : ""}">
              <div class="flex items-start justify-between gap-2">
                <div>
                  <div class="text-3xl mb-1">${it.emoji}</div>
                  <h3 class="font-head text-2xl font-bold">${escapeHtml(it.name)}</h3>
                  <p class="text-xs font-medium" style="color: var(--muted);">${escapeHtml(it.sub)}</p>
                </div>
                ${trip.rounds.r4.revealed ? `<span class="text-xs font-bold px-3 py-1 rounded-full glass-sub">${counts[it.id] || 0} votes</span>` : ""}
              </div>
              <div class="space-y-1.5 text-xs">
                ${(it.days || []).map(([d, t]) => `
                  <div class="glass-sub px-3 py-2 flex gap-3">
                    <span class="font-bold w-12 shrink-0" style="color: var(--primary);">${escapeHtml(d)}</span>
                    <span>${escapeHtml(t)}</span>
                  </div>`).join("")}
              </div>
              <div class="text-xs px-3 py-2 rounded-xl" style="background: var(--good-soft); color: var(--good);">
                <strong>Whole-family fit:</strong> ${escapeHtml(it.fits)}
              </div>
              ${isAdult && trip.status !== "archived" ? `
                <button type="button" data-r4-pick="${it.id}" class="${picked ? "btn-primary" : "btn-soft"} w-full py-2.5 text-xs">
                  ${picked ? "✓ My Final Adult Vote" : "Vote for This Itinerary"}
                </button>` : `<div class="text-center text-xs py-2.5 glass-sub" style="color: var(--muted);">🔒 Adults-only final vote</div>`}
            </div>`;
        }).join("")}
      </div>

      ${isAdult && trip.status !== "archived" ? `
        <div class="glass-panel p-5 space-y-2">
          <label class="block text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Optional Private Note / Concern for Admin</label>
          <div class="flex gap-2">
            <input id="r4NoteInput" type="text" class="field-input flex-1" value="${escapeHtml(myVote.note || "")}" placeholder="Anything the organizer should know?" />
            <button type="button" id="saveR4NoteBtn" class="btn-primary px-4 py-2 text-xs">Save Note</button>
          </div>
        </div>` : ""}
    `;

    document.querySelectorAll("[data-r4-pick]").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!trip.r4Votes[user.id]) trip.r4Votes[user.id] = { optionId: null, note: "" };
        trip.r4Votes[user.id].optionId = btn.dataset.r4Pick;
        saveState();
        toast("Final adult vote saved!");
        renderR4();
      });
    });

    const saveNoteBtn = document.getElementById("saveR4NoteBtn");
    if (saveNoteBtn) {
      saveNoteBtn.addEventListener("click", () => {
        if (!trip.r4Votes[user.id]) trip.r4Votes[user.id] = { optionId: null, note: "" };
        trip.r4Votes[user.id].note = document.getElementById("r4NoteInput").value.trim();
        saveState();
        toast("Private note saved!");
      });
    }
  }

  // ===================== ADMIN =====================
  function renderAdmin() {
    const trip = getTrip();
    const m = session.adminCalMonth;
    const blanks = Array.from({ length: START_DOW_2027[m] }, () => `<div class="min-h-[54px]"></div>`).join("");
    const heatDays = Array.from({ length: DAYS_IN_MONTH_2027[m] }, (_, i) => {
      const d = i + 1;
      const key = `2027-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
      let g = 0, r = 0, notes = [];
      state.households.forEach(hh => {
        const info = (trip.r1Availability[hh.id] || {})[key];
        if (info) {
          if (info.status === "green") g++;
          if (info.status === "red") r++;
          if (info.note) notes.push(`${hh.name.split(" ")[0]}: ${info.note}`);
        }
      });
      const cls = r > 0 && g === 0 ? "heat-bad" : r > 0 ? "heat-mixed" : g > 0 ? "heat-good" : "";
      return `
        <div class="cal-cell ${cls}" style="cursor:default;min-height:58px;" title="${escapeHtml(notes.join(" | "))}">
          <div class="w-full flex justify-between text-xs font-bold">
            <span>${d}</span>
            <span class="text-[10px]">${g ? `🟢${g}` : ""}${r ? `🔴${r}` : ""}</span>
          </div>
          ${notes.length ? `<span class="text-[9px] leading-tight line-clamp-2 opacity-90">${escapeHtml(notes[0])}</span>` : ""}
        </div>`;
    }).join("");

    document.getElementById("panel-admin").innerHTML = `
      <div class="glass-panel p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span class="text-xs font-semibold px-2.5 py-0.5 rounded-full" style="background: var(--accent-soft); color: var(--accent);">Organizer Unlocked</span>
          <h2 class="font-head text-2xl sm:text-3xl font-bold mt-1">Admin Control Center</h2>
          <p class="text-sm" style="color: var(--muted);">Configure families, avatars, nicknames, themes, rounds, heatmap, and Google Sheet sync.</p>
        </div>
        <button type="button" id="adminNewTripBtn" class="btn-primary px-4 py-2.5 text-xs">+ New Trip</button>
      </div>

      <!-- Theme Studio -->
      <div class="glass-panel p-5 sm:p-6 space-y-4">
        <h3 class="font-head text-xl font-bold">Theme Studio (Full-Bleed Backgrounds)</h3>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="space-y-2">
            <label class="block text-xs font-bold uppercase tracking-wide" style="color: var(--muted);">Global Default Theme</label>
            <select id="adminGlobalTheme" class="field-input">
              ${Object.entries(THEME_LABELS).map(([k, lbl]) => `<option value="${k}" ${state.settings.globalTheme === k ? "selected" : ""}>${lbl}</option>`).join("")}
            </select>
            <label class="flex items-center gap-2 text-xs pt-2 cursor-pointer">
              <input id="adminAutoRoundTheme" type="checkbox" ${state.settings.autoRoundTheme ? "checked" : ""} />
              <span>Use a different theme automatically for each round</span>
            </label>
          </div>
          <div class="grid grid-cols-2 gap-2 text-xs">
            ${["r1", "r2", "r3", "r4"].map(rk => `
              <div class="glass-sub p-2.5 space-y-1">
                <div class="font-bold uppercase">Round ${rk[1]}</div>
                <select data-admin-rtheme="${rk}" class="field-input py-1 px-2 text-xs">
                  ${Object.entries(THEME_LABELS).map(([k, lbl]) => `<option value="${k}" ${state.settings.roundThemes[rk] === k ? "selected" : ""}>${lbl}</option>`).join("")}
                </select>
              </div>`).join("")}
          </div>
        </div>
      </div>

      <!-- Families & Roster CRUD -->
      <div class="glass-panel p-5 sm:p-6 space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="font-head text-xl font-bold">Families, Adults &amp; Kids (Avatars &amp; Nicknames)</h3>
            <p class="text-xs" style="color: var(--muted);">Configure every household and person below. Individuals can also edit their own avatar &amp; nickname via the top bar.</p>
          </div>
        </div>

        <!-- Add Household -->
        <div class="glass-sub p-4 flex flex-wrap items-end gap-2">
          <div class="flex-1 min-w-[180px]">
            <label class="block text-[11px] font-bold mb-1" style="color: var(--muted);">New Household Name</label>
            <input id="newHouseholdName" type="text" class="field-input py-2 text-xs" placeholder="e.g., Aunt Sara & Family" />
          </div>
          <label class="flex items-center gap-1.5 text-xs px-2 py-2">
            <input id="newHouseholdCouple" type="checkbox" checked />
            <span>Couple (2 adults)</span>
          </label>
          <button type="button" id="addHouseholdBtn" class="btn-primary px-4 py-2 text-xs">+ Add Household</button>
        </div>

        <!-- Add Person -->
        <div class="glass-sub p-4 grid grid-cols-1 sm:grid-cols-6 gap-2 items-end">
          <div>
            <label class="block text-[11px] font-bold mb-1" style="color: var(--muted);">Avatar</label>
            <select id="newPersonAvatar" class="field-input py-2 text-xs">
              ${AVATARS.map(a => `<option value="${a}">${a}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold mb-1" style="color: var(--muted);">Name</label>
            <input id="newPersonName" type="text" class="field-input py-2 text-xs" placeholder="Full name" />
          </div>
          <div>
            <label class="block text-[11px] font-bold mb-1" style="color: var(--muted);">Nickname</label>
            <input id="newPersonNickname" type="text" class="field-input py-2 text-xs" placeholder="Display nickname" />
          </div>
          <div>
            <label class="block text-[11px] font-bold mb-1" style="color: var(--muted);">Household</label>
            <select id="newPersonHousehold" class="field-input py-2 text-xs">
              ${state.households.map(h => `<option value="${h.id}">${escapeHtml(h.name)}</option>`).join("")}
            </select>
          </div>
          <div>
            <label class="block text-[11px] font-bold mb-1" style="color: var(--muted);">Role</label>
            <select id="newPersonRole" class="field-input py-2 text-xs">
              <option value="adult">Adult</option>
              <option value="kid_8plus">Kid 8+ (R3 voter)</option>
              <option value="kid_3to7">Kid 3–7 (R1 ideas)</option>
              <option value="kid_under3">Under 3</option>
            </select>
          </div>
          <button type="button" id="addPersonBtn" class="btn-primary py-2 text-xs">+ Add Person</button>
        </div>

        <!-- Existing Roster Table -->
        <div class="overflow-x-auto">
          <table class="w-full text-xs text-left">
            <thead>
              <tr class="border-b" style="border-color: var(--border); color: var(--muted);">
                <th class="py-2 pr-2">Avatar</th>
                <th class="py-2 pr-2">Nickname</th>
                <th class="py-2 pr-2">Household</th>
                <th class="py-2 pr-2">Role</th>
                <th class="py-2">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y" style="border-color: var(--border);">
              ${state.roster.map(p => `
                <tr>
                  <td class="py-2 pr-2">
                    <select data-edit-avatar="${p.id}" class="field-input py-1 px-1.5 w-16 text-sm">
                      ${AVATARS.map(a => `<option value="${a}" ${p.avatar === a ? "selected" : ""}>${a}</option>`).join("")}
                    </select>
                  </td>
                  <td class="py-2 pr-2">
                    <input data-edit-nick="${p.id}" type="text" class="field-input py-1 px-2 text-xs min-w-[110px]" value="${escapeHtml(p.nickname || p.name)}" />
                  </td>
                  <td class="py-2 pr-2">
                    <select data-edit-hh="${p.id}" class="field-input py-1 px-2 text-xs">
                      ${state.households.map(h => `<option value="${h.id}" ${p.householdId === h.id ? "selected" : ""}>${escapeHtml(h.name)}</option>`).join("")}
                    </select>
                  </td>
                  <td class="py-2 pr-2">
                    <select data-edit-role="${p.id}" class="field-input py-1 px-2 text-xs">
                      <option value="adult" ${p.role === "adult" ? "selected" : ""}>Adult</option>
                      <option value="kid_8plus" ${p.role === "kid_8plus" ? "selected" : ""}>Kid 8+</option>
                      <option value="kid_3to7" ${p.role === "kid_3to7" ? "selected" : ""}>Kid 3–7</option>
                      <option value="kid_under3" ${p.role === "kid_under3" ? "selected" : ""}>Under 3</option>
                    </select>
                  </td>
                  <td class="py-2">
                    <button type="button" data-del-person="${p.id}" class="btn-soft px-2 py-1 text-[11px]" style="color: var(--bad);">Remove</button>
                  </td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <!-- Round Reveal Controls & Backend Connection -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div class="glass-panel p-5 space-y-3">
          <h3 class="font-head text-lg font-bold">Round Status &amp; Aggregate Reveal</h3>
          ${["r1", "r2", "r3", "r4"].map(rk => `
            <div class="glass-sub px-3 py-2.5 flex items-center justify-between text-xs">
              <span class="font-bold">Round ${rk[1]}</span>
              <div class="flex items-center gap-3">
                <label class="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" data-round-open="${rk}" ${trip.rounds[rk].open ? "checked" : ""} /> Open
                </label>
                <label class="flex items-center gap-1.5 cursor-pointer">
                  <input type="checkbox" data-round-reveal="${rk}" ${trip.rounds[rk].revealed ? "checked" : ""} /> Reveal Totals
                </label>
              </div>
            </div>`).join("")}
          <div class="pt-1">
            <label class="block text-[11px] font-bold mb-1" style="color: var(--muted);">Round 2 Locked Season</label>
            <input id="adminSeasonInput" type="text" class="field-input py-1.5 text-xs" value="${escapeHtml(trip.lockedSeason)}" />
          </div>
        </div>

        <div class="glass-panel p-5 space-y-3">
          <h3 class="font-head text-lg font-bold">Google Apps Script Backend</h3>
          <p class="text-xs" style="color: var(--muted);">Paste your deployed Web App URL from <code>apps-script/Code.gs</code> to sync all family votes &amp; calendars to Google Sheets.</p>
          <input id="adminScriptUrl" type="url" class="field-input text-xs" value="${escapeHtml(state.settings.appsScriptUrl)}" placeholder="https://script.google.com/macros/s/.../exec" />
          <div class="flex gap-2">
            <button type="button" id="saveBackendBtn" class="btn-primary px-4 py-2 text-xs">Save URL</button>
            <button type="button" id="resetDemoBtn" class="btn-soft px-4 py-2 text-xs" style="color: var(--bad);">Reset Demo Data</button>
          </div>
        </div>
      </div>

      <!-- Admin Single-Month Availability Heatmap -->
      <div class="glass-panel p-5 sm:p-6 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 class="font-head text-xl font-bold">Admin 2027 Overlap Heatmap</h3>
            <p class="text-xs" style="color: var(--muted);">Green = everyone marked good · Yellow = mixed · Red = conflicts only (hover any day for notes).</p>
          </div>
          <div class="flex items-center gap-2">
            <button type="button" id="adminCalPrev" class="btn-soft px-3 py-1.5 text-xs" ${m === 0 ? "disabled" : ""}>← Prev</button>
            <span class="text-sm font-bold font-head min-w-[115px] text-center">${MONTHS[m]} 2027</span>
            <button type="button" id="adminCalNext" class="btn-soft px-3 py-1.5 text-xs" ${m === 11 ? "disabled" : ""}>Next →</button>
          </div>
        </div>
        <div class="grid grid-cols-7 gap-1.5">
          ${DOW_LABELS.map(d => `<div class="text-center text-[10px] font-bold uppercase" style="color: var(--muted);">${d}</div>`).join("")}
          ${blanks}
          ${heatDays}
        </div>
      </div>
    `;

    // Bind Admin events
    document.getElementById("adminGlobalTheme").addEventListener("change", (e) => {
      state.settings.globalTheme = e.target.value;
      saveState();
      syncThemeForCurrentTab();
    });
    document.getElementById("adminAutoRoundTheme").addEventListener("change", (e) => {
      state.settings.autoRoundTheme = e.target.checked;
      saveState();
      syncThemeForCurrentTab();
    });
    document.querySelectorAll("[data-admin-rtheme]").forEach(sel => {
      sel.addEventListener("change", () => {
        state.settings.roundThemes[sel.dataset.adminRtheme] = sel.value;
        saveState();
      });
    });

    document.getElementById("addHouseholdBtn").addEventListener("click", () => {
      const name = document.getElementById("newHouseholdName").value.trim();
      if (!name) return;
      state.households.push({
        id: "hh_" + Date.now(),
        name,
        isCouple: document.getElementById("newHouseholdCouple").checked
      });
      saveState();
      toast("Household added!");
      renderHeader();
      renderAdmin();
    });

    document.getElementById("addPersonBtn").addEventListener("click", () => {
      const name = document.getElementById("newPersonName").value.trim();
      if (!name) return;
      state.roster.push({
        id: "p_" + Date.now(),
        avatar: document.getElementById("newPersonAvatar").value,
        name,
        nickname: document.getElementById("newPersonNickname").value.trim() || name,
        householdId: document.getElementById("newPersonHousehold").value,
        role: document.getElementById("newPersonRole").value
      });
      saveState();
      toast("Person added!");
      renderHeader();
      renderAdmin();
    });

    document.querySelectorAll("[data-edit-avatar]").forEach(el => {
      el.addEventListener("change", () => {
        const p = state.roster.find(x => x.id === el.dataset.editAvatar);
        if (p) { p.avatar = el.value; saveState(); renderHeader(); }
      });
    });
    document.querySelectorAll("[data-edit-nick]").forEach(el => {
      el.addEventListener("change", () => {
        const p = state.roster.find(x => x.id === el.dataset.editNick);
        if (p) { p.nickname = el.value.trim() || p.name; saveState(); renderHeader(); }
      });
    });
    document.querySelectorAll("[data-edit-hh]").forEach(el => {
      el.addEventListener("change", () => {
        const p = state.roster.find(x => x.id === el.dataset.editHh);
        if (p) { p.householdId = el.value; saveState(); }
      });
    });
    document.querySelectorAll("[data-edit-role]").forEach(el => {
      el.addEventListener("change", () => {
        const p = state.roster.find(x => x.id === el.dataset.editRole);
        if (p) { p.role = el.value; saveState(); renderHeader(); }
      });
    });
    document.querySelectorAll("[data-del-person]").forEach(el => {
      el.addEventListener("click", () => {
        if (state.roster.length <= 1) return;
        state.roster = state.roster.filter(x => x.id !== el.dataset.delPerson);
        if (!state.roster.some(x => x.id === session.activeUserId)) session.activeUserId = state.roster[0].id;
        saveState();
        renderHeader();
        renderAdmin();
      });
    });

    document.querySelectorAll("[data-round-open]").forEach(cb => {
      cb.addEventListener("change", () => { trip.rounds[cb.dataset.roundOpen].open = cb.checked; saveState(); });
    });
    document.querySelectorAll("[data-round-reveal]").forEach(cb => {
      cb.addEventListener("change", () => { trip.rounds[cb.dataset.roundReveal].revealed = cb.checked; saveState(); toast("Reveal setting updated!"); });
    });
    document.getElementById("adminSeasonInput").addEventListener("change", (e) => {
      trip.lockedSeason = e.target.value.trim() || "Summer 2027";
      saveState();
    });
    document.getElementById("adminNewTripBtn").addEventListener("click", () => {
      const title = prompt("Name for the new trip (e.g., 2028 Family Trip):");
      if (!title) return;
      const newTrip = {
        id: "trip_" + Date.now(),
        title: title.trim(),
        status: "active",
        year: 2028,
        lockedSeason: "TBD",
        rounds: { r1: { open: true, revealed: false }, r2: { open: false, revealed: false }, r3: { open: false, revealed: false }, r4: { open: false, revealed: false } },
        r1Surveys: {}, r1KidIdeas: {}, r1Availability: {},
        r2DateWindows: [], r2Options: trip.r2Options, r2Votes: {},
        r3Options: trip.r3Options, r3Votes: {},
        r4Options: [], r4Votes: {}
      };
      state.trips.unshift(newTrip);
      session.activeTripId = newTrip.id;
      saveState();
      renderHeader();
      renderAdmin();
      toast("New trip created!");
    });

    document.getElementById("saveBackendBtn").addEventListener("click", () => {
      state.settings.appsScriptUrl = document.getElementById("adminScriptUrl").value.trim();
      saveState();
      renderHeader();
      toast("Backend URL saved!");
    });
    document.getElementById("resetDemoBtn").addEventListener("click", () => {
      if (!confirm("Reset all local demo data to defaults?")) return;
      localStorage.removeItem(STORAGE_KEY);
      state = createSeedState();
      session.activeTripId = state.trips[0].id;
      session.activeUserId = state.roster[0].id;
      syncThemeForCurrentTab();
      renderHeader();
      renderAdmin();
      toast("Demo data reset.");
    });

    document.getElementById("adminCalPrev").addEventListener("click", () => { if (session.adminCalMonth > 0) { session.adminCalMonth--; renderAdmin(); } });
    document.getElementById("adminCalNext").addEventListener("click", () => { if (session.adminCalMonth < 11) { session.adminCalMonth++; renderAdmin(); } });
  }

  // ===================== GLOBAL BINDINGS =====================
  document.getElementById("gateForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const entered = document.getElementById("gatePasscodeInput").value.trim();
    const err = document.getElementById("gateError");
    if (state.settings.appsScriptUrl) {
      try {
        const res = await fetch(`${state.settings.appsScriptUrl}?action=loadState&passcode=${encodeURIComponent(entered)}`);
        const data = await res.json();
        if (data && data.ok && data.state) {
          state = data.state;
          state.settings.familyPasscode = entered;
          session.unlocked = true;
          document.getElementById("gateOverlay").classList.add("hidden");
          syncThemeForCurrentTab();
          renderHeader();
          renderActivePanel();
          return;
        }
        err.textContent = (data && data.error) || "Incorrect passcode.";
        err.classList.remove("hidden");
        return;
      } catch (_) {
        err.textContent = "Could not reach Google Apps Script URL.";
        err.classList.remove("hidden");
        return;
      }
    }
    if (entered === state.settings.familyPasscode) {
      session.unlocked = true;
      document.getElementById("gateOverlay").classList.add("hidden");
      syncThemeForCurrentTab();
      renderHeader();
      renderActivePanel();
    } else {
      err.textContent = `Incorrect passcode. (Demo passcode: ${state.settings.familyPasscode})`;
      err.classList.remove("hidden");
    }
  });

  document.querySelectorAll(".nav-tab").forEach(btn => {
    btn.addEventListener("click", () => switchTab(btn.dataset.tab));
  });

  document.getElementById("tripSelector").addEventListener("change", (e) => {
    session.activeTripId = e.target.value;
    renderHeader();
    renderActivePanel();
  });

  document.getElementById("backToActiveTripBtn").addEventListener("click", () => {
    const active = state.trips.find(t => t.status === "active") || state.trips[0];
    session.activeTripId = active.id;
    renderHeader();
    renderActivePanel();
  });

  document.getElementById("activeUserSelector").addEventListener("change", (e) => {
    session.activeUserId = e.target.value;
    session.selectedKidId = null;
    renderHeader();
    renderActivePanel();
  });

  // Profile modal (everyone can change avatar & nickname)
  function openProfileModal() {
    const u = getUser();
    session.profileAvatarChoice = u.avatar || "😎";
    document.getElementById("profilePreviewAvatar").textContent = session.profileAvatarChoice;
    document.getElementById("profilePreviewName").textContent = u.nickname || u.name;
    document.getElementById("profilePreviewRole").textContent = getHousehold(u.householdId).name;
    document.getElementById("profileNicknameInput").value = u.nickname || u.name;
    const grid = document.getElementById("profileAvatarGrid");
    grid.innerHTML = AVATARS.map(a => `
      <button type="button" data-pick-avatar="${a}" class="h-10 rounded-xl text-xl flex items-center justify-center border transition"
        style="background:${a === session.profileAvatarChoice ? "var(--primary)" : "rgba(255,255,255,0.75)"}; border-color: var(--border);">${a}</button>`).join("");
    grid.querySelectorAll("[data-pick-avatar]").forEach(btn => {
      btn.addEventListener("click", () => {
        session.profileAvatarChoice = btn.dataset.pickAvatar;
        document.getElementById("profilePreviewAvatar").textContent = session.profileAvatarChoice;
        grid.querySelectorAll("[data-pick-avatar]").forEach(b => {
          b.style.background = b.dataset.pickAvatar === session.profileAvatarChoice ? "var(--primary)" : "rgba(255,255,255,0.75)";
        });
      });
    });
    document.getElementById("profileModal").classList.remove("hidden");
  }

  document.getElementById("openProfileBtn").addEventListener("click", openProfileModal);
  document.getElementById("closeProfileModal").addEventListener("click", () => document.getElementById("profileModal").classList.add("hidden"));
  document.getElementById("cancelProfileBtn").addEventListener("click", () => document.getElementById("profileModal").classList.add("hidden"));
  document.getElementById("saveProfileBtn").addEventListener("click", () => {
    const u = getUser();
    u.nickname = document.getElementById("profileNicknameInput").value.trim() || u.name;
    u.avatar = session.profileAvatarChoice;
    saveState();
    document.getElementById("profileModal").classList.add("hidden");
    renderHeader();
    renderActivePanel();
    toast("Avatar & nickname updated!");
  });

  // Admin PIN modal
  document.getElementById("cancelAdminPinBtn").addEventListener("click", () => document.getElementById("adminPinModal").classList.add("hidden"));
  document.getElementById("submitAdminPinBtn").addEventListener("click", () => {
    const pin = document.getElementById("adminPinInput").value.trim();
    if (pin === state.settings.adminPin) {
      session.adminUnlocked = true;
      document.getElementById("adminPinModal").classList.add("hidden");
      switchTab("admin");
    } else {
      const err = document.getElementById("adminPinError");
      err.textContent = "Incorrect Admin PIN.";
      err.classList.remove("hidden");
    }
  });

  // Initial render behind passcode gate
  syncThemeForCurrentTab();
  renderHeader();
  renderActivePanel();
})();
