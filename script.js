(function () {
  if (window.__TNA_BOOTED_OK__) return;
  window.__TNA_BOOTED_OK__ = true;

  var STORE_KEY = "tna_site_data_v8";
  var FD_KEY = "__FOUNDER_DEVELOPER__";

  // Global Cloud Sync Config
  // By default, uses Netlify Function "/.netlify/functions/sync" automatically.
  // Optionally set cloudSyncUrl to an external JSON endpoint (e.g. JSONBin) if hosting statically without functions.
  var CLOUD_SYNC_CONFIG = {
    cloudSyncUrl: "",
    apiKey: "",
    apiKeyHeader: "X-Master-Key"
  };

  // Cloudinary Config (Used for direct browser unsigned upload fallback if Netlify Functions are unavailable)
  var CLOUDINARY_CONFIG = {
    cloudName: "ocrnctgk",
    uploadPreset: ""
  };

  var THEME_PACKS = [
    {
      id: "royal_velvet",
      name: "Royal Velvet Berry",
      occasion: "Signature Studio",
      ticker: "✨ Royal Bridal, Gel & Party Nail Art by Trisha Nail Art • Ranaghat to Krishnanagar Home Service & Studio Slots Open • Book Now ✨",
      colors: { bg1: "#180512", bg2: "#2b0920", cardBg: "#360b29", card2: "#4b0f39", velvet: "#74124a", berry: "#c2185b", rose: "#ff4081", gold: "#ffd166" }
    },
    {
      id: "puja_special",
      name: "Puja Special Gold",
      occasion: "Durga & Kali Puja",
      ticker: "🪔 Puja Special Shining Nail Art by Trisha Nail Art • Festive Red, Gold Foil & Gel Extensions Open • Book Your Slot Now 🪔",
      colors: { bg1: "#240508", bg2: "#420911", cardBg: "#590e19", card2: "#781322", velvet: "#9e192d", berry: "#d62839", rose: "#ff5964", gold: "#ffd166" }
    },
    {
      id: "winter_glow",
      name: "Winter Glow Frost",
      occasion: "Winter Season",
      ticker: "❄️ Winter Glow Collection by Trisha Nail Art • Cozy Velvet, Berry Wine & Glossy Gel Nails • Ranaghat to Krishnanagar Booking Open ❄️",
      colors: { bg1: "#091526", bg2: "#102542", cardBg: "#163259", card2: "#1f4578", velvet: "#275899", berry: "#3b82f6", rose: "#38bdf8", gold: "#fde68a" }
    },
    {
      id: "bridal_crimson",
      name: "Bridal Crimson Rose",
      occasion: "Wedding & Bride",
      ticker: "💍 Bridal Crimson & Rose Glam by Trisha Nail Art • Custom Bridal Nail Sets & Home Service Available • Reserve Today 💍",
      colors: { bg1: "#1f040e", bg2: "#380719", cardBg: "#4f0b24", card2: "#6e0f32", velvet: "#941443", berry: "#e11d48", rose: "#fb7185", gold: "#fcd34d" }
    },
    {
      id: "summer_coral",
      name: "Summer Neon Coral",
      occasion: "Summer Vibe",
      ticker: "☀️ Summer Shine & Bright Coral Nail Art by Trisha Nail Art • Fresh Glossy Shades for Trips & Outings • Book Now ☀️",
      colors: { bg1: "#210906", bg2: "#3d110b", cardBg: "#54170e", card2: "#732014", velvet: "#9c2a19", berry: "#f97316", rose: "#fb923c", gold: "#fef08a" }
    },
    {
      id: "peacock_royal",
      name: "Festive Peacock Royal",
      occasion: "Grand Celebration",
      ticker: "🦚 Peacock Royal & Jewel Tone Nail Art by Trisha Nail Art • Rich Sapphire, Teal & Gold Accents • Book via WhatsApp 🦚",
      colors: { bg1: "#05191c", bg2: "#0a2e33", cardBg: "#0f424a", card2: "#165c66", velvet: "#1b7885", berry: "#0d9488", rose: "#2dd4bf", gold: "#ffd166" }
    },
    {
      id: "spring_blossom",
      name: "Spring Blossom Pink",
      occasion: "Spring & Daytime",
      ticker: "🌸 Spring Blossom Pink & Pastel Nail Art by Trisha Nail Art • Soft, Shiny & Elegant Looks • Slots Open 🌸",
      colors: { bg1: "#210716", bg2: "#3b0c27", cardBg: "#521036", card2: "#70164a", velvet: "#961d63", berry: "#ec4899", rose: "#f472b6", gold: "#fde047" }
    },
    {
      id: "monsoon_berry",
      name: "Monsoon Midnight Berry",
      occasion: "Rainy & Evening",
      ticker: "🌧️ Monsoon Midnight Berry & Plum Gloss by Trisha Nail Art • Rich Shine That Stands Out • Book Your Appointment 🌧️",
      colors: { bg1: "#120624", bg2: "#210b40", cardBg: "#2e1059", card2: "#3f167a", velvet: "#541da1", berry: "#9333ea", rose: "#c084fc", gold: "#ffd166" }
    },
    {
      id: "party_champagne",
      name: "Party Champagne Gold",
      occasion: "Parties & Reception",
      ticker: "🥂 Party Champagne & Glitter Nail Art by Trisha Nail Art • High-Shine Glam for Celebrations • Book Now 🥂",
      colors: { bg1: "#1c1205", bg2: "#332109", cardBg: "#472e0d", card2: "#613f12", velvet: "#825418", berry: "#d97706", rose: "#fbbf24", gold: "#fef3c7" }
    },
    {
      id: "diwali_sparkle",
      name: "Diwali Sparkle Ruby",
      occasion: "Festival of Lights",
      ticker: "🪔 Diwali Sparkle Ruby & Gold Foil Nails by Trisha Nail Art • Bright Festive Glow for Home & Studio • Book Now 🪔",
      colors: { bg1: "#210409", bg2: "#3d0811", cardBg: "#570c18", card2: "#751020", velvet: "#99152a", berry: "#dc2626", rose: "#f43f5e", gold: "#ffd166" }
    },
    {
      id: "rose_quartz",
      name: "Wedding Rose Quartz",
      occasion: "Engagement & Mehendi",
      ticker: "✨ Rose Quartz & Bridal Glow Nails by Trisha Nail Art • Soft Luxe Finish for Bride & Family • Book Now ✨",
      colors: { bg1: "#210712", bg2: "#3b0d20", cardBg: "#54122e", card2: "#73183f", velvet: "#991f54", berry: "#e11d48", rose: "#ff6b9d", gold: "#fde68a" }
    },
    {
      id: "bold_plum",
      name: "Bold Velvet Plum",
      occasion: "Bold & Statement",
      ticker: "✦ Bold Velvet Plum & Royal Shine by Trisha Nail Art • Standout Nail Art by Trisha Nail Art • Book via WhatsApp ✦",
      colors: { bg1: "#19051a", bg2: "#2e0930", cardBg: "#420d45", card2: "#5c1261", velvet: "#7a1880", berry: "#c026d3", rose: "#e879f9", gold: "#ffd166" }
    }
  ];

  var DEFAULT_DB = {
    updatedAt: 0,
    lang: "en",
    splashEnabled: true,
    activeThemeId: "royal_velvet",
    cloudinaryCloudName: "ocrnctgk",
    cloudinaryPreset: "",
    cloudSyncUrl: "",
    brandLogo: "",
    tickerText: THEME_PACKS[0].ticker,
    admin: {
      id: "TRISHA008",
      pass: "TRISHA008THP",
      email: "krishanumahato929@gmail.com",
      whatsapp: "8509460640"
    },
    stations: [
      "Ranaghat",
      "Kalinarayanpur",
      "Birnagar",
      "Taherpur",
      "Badkulla",
      "Jalalkhali",
      "Krishnanagar",
      "Not in Ranaghat – Krishnanagar"
    ],
    categories: [
      "For Bride",
      "Puja & Festival",
      "Party & Function",
      "Trip & Outing",
      "Light & Pastel",
      "Deep & Bold",
      "Combos"
    ],
    colors: [
      "Red & Shining",
      "Pastel Pink",
      "Classic Nude",
      "Royal Blue",
      "Gold & Glitter",
      "Black & Bold",
      "Maroon & Wine"
    ],
    trending: ["Bridal Velvet", "Gold Glitter", "Pastel Pink", "Combo Set", "Party Gel"],
    blockedDates: [],
    pausedSlots: [],
    customer: { name: "", phone: "" },
    savedIds: [],
    pastBookings: [],
    feedbacks: [
      { name: "Ananya Roy", rating: "5.0", comment: "Loved the bridal gel finish and punctual home service with Trisha nail art near Ranaghat!" },
      { name: "Riya Das", rating: "4.9", comment: "Super vibrant shades and very neat Trisha nail art studio experience." }
    ],
    profiles: {
      owner: {
        name: "Trisha",
        role: "Founder & Lead Nail Artist — Trisha Nail Art",
        area: "Ranaghat – Krishnanagar Studio & Home Service",
        phone: "8509460640",
        social: "https://instagram.com",
        photo: ""
      },
      developer: {
        name: "Krishanu Mahato",
        role: "Developer",
        area: "Khardaha, North 24 Parganas, West Bengal",
        phone: "",
        social: "https://instagram.com",
        photo: ""
      }
    },
    designs: [
      {
        id: "d1",
        code: "TNA-D01",
        title: "Royal Velvet Bridal Ruby",
        price: 1499,
        duration: "90 mins",
        longevity: "3-4 weeks",
        rating: 4.9,
        category: "For Bride",
        color: "Red & Shining",
        occasion: "Bride & Wedding",
        aftercare: "Avoid harsh chemicals for 24h; apply cuticle oil nightly.",
        customLabel: "Finish",
        customValue: "High-Gloss Velvet Gel",
        image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "d2",
        code: "TNA-D02",
        title: "Golden Shimmer Festive Glam",
        price: 999,
        duration: "75 mins",
        longevity: "2-3 weeks",
        rating: 4.8,
        category: "Puja & Festival",
        color: "Gold & Glitter",
        occasion: "Puja & Festival",
        aftercare: "Use nail oil daily and wear gloves for dishwashing.",
        customLabel: "Accent",
        customValue: "24K Gold Foil Leaf",
        image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "d3",
        code: "TNA-D03",
        title: "Blush Pastel Dream",
        price: 799,
        duration: "60 mins",
        longevity: "2 weeks",
        rating: 4.7,
        category: "Light & Pastel",
        color: "Pastel Pink",
        occasion: "Trip & Outing",
        aftercare: "Keep nails trimmed evenly and moisturize cuticles.",
        customLabel: "Vibe",
        customValue: "Soft Everyday Pastel",
        image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "d4",
        code: "TNA-D04",
        title: "Midnight Berry Party Gloss",
        price: 899,
        duration: "65 mins",
        longevity: "2-3 weeks",
        rating: 4.8,
        category: "Party & Function",
        color: "Maroon & Wine",
        occasion: "Party & Function",
        aftercare: "Avoid prying cans or stickers with nail tips.",
        customLabel: "Style",
        customValue: "Mirror Berry Gloss",
        image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "d5",
        code: "TNA-D05",
        title: "Royal Blue Sapphire Chrome",
        price: 1199,
        duration: "80 mins",
        longevity: "3 weeks",
        rating: 4.9,
        category: "Deep & Bold",
        color: "Royal Blue",
        occasion: "Party & Function",
        aftercare: "Wipe gently with soft cloth; apply cuticle serum.",
        customLabel: "Effect",
        customValue: "Sapphire Chrome",
        image: "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?auto=format&fit=crop&w=600&q=80"
      },
      {
        id: "d6",
        code: "TNA-D06",
        title: "Hands + Toes Royal Combo",
        price: 1799,
        duration: "120 mins",
        longevity: "3-4 weeks",
        rating: 5.0,
        category: "Combos",
        color: "Classic Nude",
        occasion: "For Bride & Party",
        aftercare: "Hydrate hands and feet daily; avoid acetone polish removers.",
        customLabel: "Pack",
        customValue: "Full Hands + Toes Set",
        image: "https://images.unsplash.com/photo-1516975080664-ed2fc6a32937?auto=format&fit=crop&w=600&q=80"
      }
    ]
  };

  var I18N = {
    en: {
      brandSub: "Velvet • Berry • Rose • Gold",
      searchPlaceholder: "Search nail designs, colors, occasions...",
      resetBtn: "Reset / Show All",
      bestMatches: "Best Matches",
      allDesigns: "All Designs",
      catViewTitle: "Explore Categories",
      savedViewTitle: "Saved Designs",
      emptySaved: "No saved designs yet. Tap ♡ on any design card.",
      feedbackViewTitle: "Client Feedback & Ratings",
      fbSubmit: "Submit Review",
      accountTitle: "My Account & Booking",
      lblCustName: "Customer Name",
      custNamePh: "Enter your full name",
      lblCustPhone: "Customer Contact Number",
      custPhonePh: "Enter 10-digit mobile number",
      saveCustomer: "Save Profile Details",
      bookingHeading: "Book Home Service or Studio Appointment",
      modeHome: "Home Service",
      modeStudio: "Studio Appointment",
      lblStation: "Select Station (Ranaghat to Krishnanagar)",
      outsideAlert: "Home service is NOT available outside the Ranaghat – Krishnanagar route. Please choose Studio Appointment or contact us on WhatsApp.",
      lblAddress: "Proper Address",
      addressPh: "House/Flat no, Street, Locality",
      lblLandmark: "Landmark / Gate Note",
      landmarkPh: "Nearby landmark or gate instruction",
      lblMapsLink: "Google Maps Location Link",
      lblDate: "Select Date (Past & Blocked Dates Disabled)",
      lblSlot: "Select Time Slot (6:00 AM – 10:00 PM)",
      lblNote: "Optional Note",
      notePh: "Any special request...",
      sendWhatsapp: "Book via WhatsApp",
      pastBookings: "Past Bookings & Book Again",
      bookAgain: "Book Again",
      adminEntry: "Admin Portal",
      saveBtn: "Save",
      bookBtn: "Book",
      fdPillLabel: "Founder & Developer"
    },
    bn: {
      brandSub: "ভেলভেট • বেরি • রোজ • গোল্ড",
      searchPlaceholder: "নেল ডিজাইন, রঙ বা অনুষ্ঠান খুঁজুন...",
      resetBtn: "রিসেট / সব দেখুন",
      bestMatches: "সেরা ম্যাচ (Best Matches)",
      allDesigns: "সব ডিজাইন",
      catViewTitle: "ক্যাটাগরি দেখুন",
      savedViewTitle: "সেভ করা ডিজাইন",
      emptySaved: "এখনো কোনো ডিজাইন সেভ করা হয়নি। কার্ডে ♡ চাপুন।",
      feedbackViewTitle: "ক্লায়েন্ট রিভিউ ও রেটিং",
      fbSubmit: "রিভিউ জমা দিন",
      accountTitle: "আমার অ্যাকাউন্ট ও বুকিং",
      lblCustName: "কাস্টমারের নাম",
      custNamePh: "আপনার পুরো নাম লিখুন",
      lblCustPhone: "কাস্টমারের মোবাইল নম্বর",
      custPhonePh: "১০ সংখ্যার মোবাইল নম্বর লিখুন",
      saveCustomer: "প্রোফাইল সেভ করুন",
      bookingHeading: "হোম সার্ভিস বা স্টুডিও অ্যাপয়েন্টমেন্ট বুক করুন",
      modeHome: "হোম সার্ভিস",
      modeStudio: "স্টুডিও অ্যাপয়েন্টমেন্ট",
      lblStation: "স্টেশন বেছে নিন (রানাঘাট থেকে কৃষ্ণনগর)",
      outsideAlert: "রানাঘাট – কৃষ্ণনগর রুটের বাইরে হোম সার্ভিস দেওয়া হয় না। অনুগ্রহ করে স্টুডিও অ্যাপয়েন্টমেন্ট বেছে নিন বা WhatsApp-এ যোগাযোগ করুন।",
      lblAddress: "সম্পূর্ণ ঠিকানা",
      addressPh: "বাড়ি/ফ্ল্যাট নম্বর, রাস্তা, এলাকা",
      lblLandmark: "ল্যান্ডমার্ক / গেট নোট",
      landmarkPh: "কাছের পরিচিত জায়গা বা গেটের তথ্য",
      lblMapsLink: "Google Maps লোকেশন লিংক",
      lblDate: "তারিখ বেছে নিন (পুরনো ও ব্লক করা তারিখ বন্ধ)",
      lblSlot: "সময় বেছে নিন (সকাল ৬:০০ – রাত ১০:০০)",
      lblNote: "অতিরিক্ত নোট (ঐচ্ছিক)",
      notePh: "বিশেষ কোনো অনুরোধ থাকলে লিখুন...",
      sendWhatsapp: "WhatsApp-এ বুক করুন",
      pastBookings: "আগের বুকিং ও আবার বুক করুন",
      bookAgain: "আবার বুক করুন",
      adminEntry: "অ্যাডমিন পোর্টাল",
      saveBtn: "সেভ",
      bookBtn: "বুক",
      fdPillLabel: "Founder & Developer"
    }
  };

  function cloneData() {
    return JSON.parse(JSON.stringify(DEFAULT_DB));
  }

  function normalizeDbShape(parsed) {
    var base = cloneData();
    if (!parsed || typeof parsed !== "object") return base;
    return {
      updatedAt: Number(parsed.updatedAt) || 0,
      lang: parsed.lang || base.lang,
      splashEnabled: typeof parsed.splashEnabled === "boolean" ? parsed.splashEnabled : base.splashEnabled,
      activeThemeId: parsed.activeThemeId || base.activeThemeId,
      cloudinaryCloudName: parsed.cloudinaryCloudName || CLOUDINARY_CONFIG.cloudName || base.cloudinaryCloudName,
      cloudinaryPreset: typeof parsed.cloudinaryPreset === "string" ? parsed.cloudinaryPreset : CLOUDINARY_CONFIG.uploadPreset,
      cloudSyncUrl: typeof parsed.cloudSyncUrl === "string" ? parsed.cloudSyncUrl : CLOUD_SYNC_CONFIG.cloudSyncUrl,
      brandLogo: parsed.brandLogo || "",
      tickerText: parsed.tickerText || base.tickerText,
      admin: Object.assign({}, base.admin, parsed.admin || {}),
      stations: Array.isArray(parsed.stations) && parsed.stations.length ? parsed.stations : base.stations,
      categories: Array.isArray(parsed.categories) && parsed.categories.length ? parsed.categories : base.categories,
      colors: Array.isArray(parsed.colors) && parsed.colors.length ? parsed.colors : base.colors,
      trending: Array.isArray(parsed.trending) && parsed.trending.length ? parsed.trending : base.trending,
      blockedDates: Array.isArray(parsed.blockedDates) ? parsed.blockedDates : [],
      pausedSlots: Array.isArray(parsed.pausedSlots) ? parsed.pausedSlots : [],
      customer: Object.assign({}, base.customer, parsed.customer || {}),
      savedIds: Array.isArray(parsed.savedIds) ? parsed.savedIds : [],
      pastBookings: Array.isArray(parsed.pastBookings) ? parsed.pastBookings : [],
      feedbacks: Array.isArray(parsed.feedbacks) && parsed.feedbacks.length ? parsed.feedbacks : base.feedbacks,
      profiles: {
        owner: Object.assign({}, base.profiles.owner, (parsed.profiles && parsed.profiles.owner) || {}),
        developer: Object.assign({}, base.profiles.developer, (parsed.profiles && parsed.profiles.developer) || {})
      },
      designs: Array.isArray(parsed.designs) && parsed.designs.length ? parsed.designs : base.designs
    };
  }

  function loadDb() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return cloneData();
      return normalizeDbShape(JSON.parse(raw));
    } catch (e) {
      return cloneData();
    }
  }

  var db = loadDb();
  var activeFilter = "All";
  var fdViewMode = "choice";
  var selectedDesignId = db.designs[0] ? db.designs[0].id : null;
  var bookingMode = "home";
  var selectedDateStr = isoToday();
  var selectedSlot = "10:00 AM - 11:00 AM";
  var calYear = new Date().getFullYear();
  var calMonth = new Date().getMonth();
  var adminAuth = false;
  var adminTab = "upload";
  var syncStatus = { state: "checking", detail: "Checking Global Sync..." };

  function getSyncEndpoint() {
    var custom = (db.cloudSyncUrl || CLOUD_SYNC_CONFIG.cloudSyncUrl || "").trim();
    return custom || "/.netlify/functions/sync";
  }

  function isCustomSyncEndpoint() {
    return !!(db.cloudSyncUrl || CLOUD_SYNC_CONFIG.cloudSyncUrl || "").trim();
  }

  function buildGlobalPayload() {
    return {
      updatedAt: db.updatedAt || Date.now(),
      activeThemeId: db.activeThemeId,
      brandLogo: db.brandLogo,
      tickerText: db.tickerText,
      stations: db.stations,
      categories: db.categories,
      colors: db.colors,
      trending: db.trending,
      blockedDates: db.blockedDates,
      pausedSlots: db.pausedSlots,
      feedbacks: db.feedbacks,
      profiles: db.profiles,
      designs: db.designs
    };
  }

  function pushGlobalSync() {
    var endpoint = getSyncEndpoint();
    var headers = { "Content-Type": "application/json" };
    if (isCustomSyncEndpoint() && CLOUD_SYNC_CONFIG.apiKey) {
      headers[CLOUD_SYNC_CONFIG.apiKeyHeader || "X-Master-Key"] = CLOUD_SYNC_CONFIG.apiKey;
    }
    var payload = buildGlobalPayload();
    return fetch(endpoint, {
      method: "PUT",
      headers: headers,
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return res.json().catch(function () { return {}; }).then(function (body) {
          if (res.ok && body.ok !== false) {
            syncStatus = { state: "ok", detail: "Global Sync Active (All phones updated)" };
            return { ok: true, detail: syncStatus.detail };
          }
          var errMsg = (body && body.error) || ("HTTP " + res.status);
          syncStatus = { state: "warn", detail: "Sync failed: " + errMsg };
          return { ok: false, error: errMsg };
        });
      })
      .catch(function (err) {
        syncStatus = { state: "warn", detail: "Sync unavailable (Local only)" };
        return { ok: false, error: err && err.message ? err.message : "Network error" };
      });
  }

  function pullGlobalSync() {
    var endpoint = getSyncEndpoint();
    var headers = {};
    if (isCustomSyncEndpoint() && CLOUD_SYNC_CONFIG.apiKey) {
      headers[CLOUD_SYNC_CONFIG.apiKeyHeader || "X-Master-Key"] = CLOUD_SYNC_CONFIG.apiKey;
    }
    var sep = endpoint.indexOf("?") === -1 ? "?" : "&";
    return fetch(endpoint + sep + "_t=" + Date.now(), { headers: headers, cache: "no-store" })
      .then(function (res) {
        if (!res.ok) {
          return res.json().catch(function () { return null; }).then(function (errBody) {
            if (res.status === 404 && !isCustomSyncEndpoint()) {
              syncStatus = { state: "warn", detail: "Netlify sync not deployed (Local only)" };
            } else if (errBody && errBody.error) {
              syncStatus = { state: "warn", detail: errBody.error };
            } else {
              syncStatus = { state: "warn", detail: "Sync HTTP " + res.status };
            }
            return null;
          });
        }
        return res.json();
      })
      .then(function (data) {
        if (!data) return false;
        if (data.configured === false) {
          syncStatus = { state: "warn", detail: data.error || "Cloudinary env vars missing on Netlify" };
          return false;
        }
        syncStatus = { state: "ok", detail: "Global Sync Active" };
        var remote = data && data.record ? data.record : data;
        if (!remote || typeof remote !== "object" || !remote.updatedAt) return false;
        if ((Number(remote.updatedAt) || 0) > (Number(db.updatedAt) || 0)) {
          db = normalizeDbShape(Object.assign({}, db, remote, {
            admin: db.admin,
            customer: db.customer,
            savedIds: db.savedIds,
            pastBookings: db.pastBookings
          }));
          try {
            localStorage.setItem(STORE_KEY, JSON.stringify(db));
          } catch (e) {}
          return true;
        }
        return false;
      })
      .catch(function () {
        syncStatus = { state: "warn", detail: "Offline or sync endpoint unreachable" };
        return false;
      });
  }

  function saveDb(syncGlobal) {
    db.updatedAt = Date.now();
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(db));
    } catch (e) {}
    if (syncGlobal) {
      return pushGlobalSync();
    }
    return Promise.resolve({ ok: true });
  }

  function compressImageToDataUrl(file, maxDim, quality) {
    maxDim = maxDim || 1200;
    quality = quality || 0.85;
    return readFileData(file).then(function (rawDataUrl) {
      return new Promise(function (resolve) {
        var img = new Image();
        img.onload = function () {
          var w = img.width;
          var h = img.height;
          if (w <= maxDim && h <= maxDim && rawDataUrl.length < 450000) {
            resolve(rawDataUrl);
            return;
          }
          if (w > h && w > maxDim) {
            h = Math.round((h * maxDim) / w);
            w = maxDim;
          } else if (h >= w && h > maxDim) {
            w = Math.round((w * maxDim) / h);
            h = maxDim;
          }
          var canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          var ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL("image/jpeg", quality));
        };
        img.onerror = function () {
          resolve(rawDataUrl);
        };
        img.src = rawDataUrl;
      });
    });
  }

  function uploadViaNetlifyFunction(dataUrl) {
    return fetch("/.netlify/functions/upload-image", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fileData: dataUrl })
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (json) {
        if (res.ok && json && json.url) {
          return { ok: true, url: json.url };
        }
        return { ok: false, status: res.status, error: (json && json.error) || ("HTTP " + res.status) };
      });
    }).catch(function (err) {
      return { ok: false, status: 0, error: err && err.message ? err.message : "Network error" };
    });
  }

  function uploadViaUnsignedPreset(fileOrDataUrl) {
    var cloudName = (db.cloudinaryCloudName || CLOUDINARY_CONFIG.cloudName || "").trim();
    var preset = (db.cloudinaryPreset || CLOUDINARY_CONFIG.uploadPreset || "").trim();
    if (!cloudName || !preset) {
      return Promise.resolve({ ok: false, error: "Cloudinary Unsigned Upload Preset is not set." });
    }
    var fd = new FormData();
    fd.append("file", fileOrDataUrl);
    fd.append("upload_preset", preset);
    return fetch("https://api.cloudinary.com/v1_1/" + encodeURIComponent(cloudName) + "/image/upload", {
      method: "POST",
      body: fd
    })
      .then(function (r) { return r.json(); })
      .then(function (json) {
        if (json && json.secure_url) return { ok: true, url: json.secure_url };
        return { ok: false, error: (json && json.error && json.error.message) || "Cloudinary upload failed" };
      })
      .catch(function (err) {
        return { ok: false, error: err && err.message ? err.message : "Cloudinary network error" };
      });
  }

  function uploadToCloudinaryOrFallback(file, fallbackUrl) {
    if (!file) {
      return Promise.resolve(fallbackUrl || "");
    }
    return compressImageToDataUrl(file, 1200, 0.85).then(function (compressedDataUrl) {
      return uploadViaNetlifyFunction(compressedDataUrl).then(function (fnRes) {
        if (fnRes.ok) return fnRes.url;
        return uploadViaUnsignedPreset(compressedDataUrl).then(function (presetRes) {
          if (presetRes.ok) return presetRes.url;
          throw new Error(
            "Image cloud upload failed (" + fnRes.error + "). " +
            "Make sure Netlify Environment Variables (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET) are set, " +
            "OR enter an Unsigned Upload Preset in Admin Settings."
          );
        });
      });
    });
  }

  function normalizeInstaUrl(rawUrl) {
    var u = String(rawUrl || "").trim();
    if (!u) return "https://www.instagram.com/";
    if (u.indexOf("http://") === 0 || u.indexOf("https://") === 0) return u;
    if (u.indexOf("@") === 0) return "https://www.instagram.com/" + u.slice(1) + "/";
    if (u.indexOf("instagram.com") !== -1) return "https://" + u.replace(/^\/+/, "");
    return "https://www.instagram.com/" + u.replace(/^\/+/, "") + "/";
  }

  function applyThemePack(themeId, updateTicker) {
    var pack = THEME_PACKS.find(function (t) { return t.id === themeId; }) || THEME_PACKS[0];
    db.activeThemeId = pack.id;
    var root = document.documentElement;
    root.style.setProperty("--bg-1", pack.colors.bg1);
    root.style.setProperty("--bg-2", pack.colors.bg2);
    root.style.setProperty("--card-bg", pack.colors.cardBg);
    root.style.setProperty("--card-2", pack.colors.card2);
    root.style.setProperty("--velvet", pack.colors.velvet);
    root.style.setProperty("--berry", pack.colors.berry);
    root.style.setProperty("--rose", pack.colors.rose);
    root.style.setProperty("--gold", pack.colors.gold);

    if (updateTicker) {
      db.tickerText = pack.ticker;
      var tEl = document.getElementById("tickerContent");
      if (tEl) tEl.textContent = db.tickerText;
    }
  }

  function renderBrandLogoBox() {
    var badge = document.querySelector(".brand-badge");
    if (!badge) return;
    badge.style.width = "44px";
    badge.style.height = "44px";
    badge.style.borderRadius = "50%";
    badge.style.overflow = "hidden";
    if (db.brandLogo) {
      badge.innerHTML = '<img src="' + esc(db.brandLogo) + '" alt="Trisha Nail Art Logo" style="width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;" />';
    } else {
      badge.textContent = "T";
    }
  }

  function isoToday() {
    var d = new Date();
    var y = d.getFullYear();
    var m = String(d.getMonth() + 1).padStart(2, "0");
    var day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function cleanBlockedDates() {
    var today = isoToday();
    db.blockedDates = db.blockedDates.filter(function (dt) {
      return dt >= today;
    });
  }

  function hourLabel(h24) {
    var suf = h24 >= 12 ? "PM" : "AM";
    var h12 = h24 % 12 === 0 ? 12 : h24 % 12;
    return String(h12).padStart(2, "0") + ":00 " + suf;
  }

  var SLOTS = [];
  for (var hr = 6; hr < 22; hr++) {
    SLOTS.push(hourLabel(hr) + " - " + hourLabel(hr + 1));
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function ensureFdPage() {
    var home = document.getElementById("view-home");
    if (!home) return null;
    var oldProfiles = document.getElementById("homeProfiles");
    if (oldProfiles && oldProfiles.parentNode) oldProfiles.parentNode.removeChild(oldProfiles);
    var box = document.getElementById("founderDevPage");
    if (!box) {
      box = document.createElement("div");
      box.id = "founderDevPage";
      box.className = "fd-page-wrap hidden";
      home.appendChild(box);
    }
    return box;
  }

  function renderDetailProfileCard(profileObj, fallbackTitle, fallbackName, fallbackArea, fallbackPhone) {
    var pName = profileObj.name || fallbackName;
    var pRole = profileObj.role || fallbackTitle;
    var pArea = profileObj.area || fallbackArea;
    var pPhone = profileObj.phone || fallbackPhone || "";
    var instaHref = normalizeInstaUrl(profileObj.social);
    var avatarHtml = profileObj.photo
      ? '<img src="' + esc(profileObj.photo) + '" alt="' + esc(pName) + '" />'
      : '<span>' + esc(pName.charAt(0).toUpperCase() || "P") + '</span>';

    return (
      '<div class="fd-detail-card">' +
        '<div class="fd-profile-head">' +
          '<div class="fd-round-avatar">' + avatarHtml + '</div>' +
          '<div>' +
            '<div class="fd-choice-role">' + esc(pRole) + '</div>' +
            '<div class="fd-choice-name">' + esc(pName) + '</div>' +
          '</div>' +
        '</div>' +
        '<div class="fd-detail-row"><span class="fd-detail-label">Name</span><span class="fd-detail-val">' + esc(pName) + '</span></div>' +
        '<div class="fd-detail-row"><span class="fd-detail-label">Role</span><span class="fd-detail-val">' + esc(pRole) + '</span></div>' +
        '<div class="fd-detail-row"><span class="fd-detail-label">Area / Address</span><span class="fd-detail-val">' + esc(pArea) + '</span></div>' +
        (pPhone ? '<div class="fd-detail-row"><span class="fd-detail-label">Contact Number</span><span class="fd-detail-val">' + esc(pPhone) + '</span></div>' : '') +
        '<a href="' + esc(instaHref) + '" target="_blank" rel="noopener noreferrer" class="fd-insta-btn">Open Instagram (1-Click)</a>' +
      '</div>'
    );
  }

  function renderFdPage() {
    var box = ensureFdPage();
    if (!box) return;
    var owner = db.profiles.owner || {};
    var dev = db.profiles.developer || {};

    if (fdViewMode === "owner") {
      box.innerHTML =
        '<div class="fd-topbar"><h2 class="block-heading">Founder &amp; Lead Nail Artist — Trisha Nail Art</h2><button type="button" class="mini-btn" id="fdBackChoice">← Back</button></div>' +
        renderDetailProfileCard(owner, "Founder & Lead Nail Artist — Trisha Nail Art", "Trisha", "Ranaghat – Krishnanagar Studio & Home Service", db.admin.whatsapp || "8509460640");
      document.getElementById("fdBackChoice").onclick = function () {
        fdViewMode = "choice";
        renderFdPage();
      };
      return;
    }

    if (fdViewMode === "developer") {
      box.innerHTML =
        '<div class="fd-topbar"><h2 class="block-heading">Developer Details</h2><button type="button" class="mini-btn" id="fdBackChoice">← Back</button></div>' +
        renderDetailProfileCard(dev, "Developer", "Krishanu Mahato", "Khardaha, North 24 Parganas, West Bengal", "");
      document.getElementById("fdBackChoice").onclick = function () {
        fdViewMode = "choice";
        renderFdPage();
      };
      return;
    }

    box.innerHTML =
      '<div class="fd-topbar"><h2 class="block-heading">Founder &amp; Developer</h2><button type="button" class="mini-btn" id="fdBackAll">← Back to Designs</button></div>' +
      '<div class="fd-choice-list">' +
        '<button type="button" class="fd-choice-box" id="fdOpenOwner"><div><div class="fd-choice-role">Founder &amp; Lead Nail Artist — Trisha Nail Art</div><div class="fd-choice-name">' + esc(owner.name || "Trisha") + '</div></div><span class="fd-choice-arrow">→</span></button>' +
        '<button type="button" class="fd-choice-box" id="fdOpenDev"><div><div class="fd-choice-role">Developer</div><div class="fd-choice-name">' + esc(dev.name || "Krishanu Mahato") + '</div></div><span class="fd-choice-arrow">→</span></button>' +
      '</div>';

    document.getElementById("fdBackAll").onclick = function () {
      activeFilter = "All";
      fdViewMode = "choice";
      renderCatalog();
    };
    document.getElementById("fdOpenOwner").onclick = function () {
      fdViewMode = "owner";
      renderFdPage();
    };
    document.getElementById("fdOpenDev").onclick = function () {
      fdViewMode = "developer";
      renderFdPage();
    };
  }

  function applyLabels() {
    var t = I18N[db.lang] || I18N.en;
    var sub = document.getElementById("brandSub");
    if (sub) sub.textContent = t.brandSub;

    var sIn = document.getElementById("searchInput");
    if (sIn) sIn.placeholder = t.searchPlaceholder;

    var rBtn = document.getElementById("resetSearchBtn");
    if (rBtn) rBtn.textContent = t.resetBtn;

    var bmH = document.getElementById("bestMatchesHeading");
    if (bmH) bmH.textContent = t.bestMatches;

    var adH = document.getElementById("allDesignsHeading");
    if (adH) adH.textContent = t.allDesigns;

    var cTitle = document.getElementById("catViewTitle");
    if (cTitle) cTitle.textContent = t.catViewTitle;

    var svTitle = document.getElementById("savedViewTitle");
    if (svTitle) svTitle.textContent = t.savedViewTitle;

    var esMsg = document.getElementById("emptySavedMsg");
    if (esMsg) esMsg.textContent = t.emptySaved;

    var fbTitle = document.getElementById("feedbackViewTitle");
    if (fbTitle) fbTitle.textContent = t.feedbackViewTitle;

    var fbComment = document.getElementById("fbComment");
    if (fbComment) fbComment.placeholder = "Share your experience with Trisha nail art...";

    var fbSub = document.getElementById("fbSubmitBtn");
    if (fbSub) fbSub.textContent = t.fbSubmit;

    var accTitle = document.getElementById("accountTitle");
    if (accTitle) accTitle.textContent = t.accountTitle;

    var lblCn = document.getElementById("lblCustName");
    if (lblCn) lblCn.textContent = t.lblCustName;

    var cnIn = document.getElementById("custNameInput");
    if (cnIn) cnIn.placeholder = t.custNamePh;

    var lblCp = document.getElementById("lblCustPhone");
    if (lblCp) lblCp.textContent = t.lblCustPhone;

    var cpIn = document.getElementById("custPhoneInput");
    if (cpIn) cpIn.placeholder = t.custPhonePh;

    var saveCustBtn = document.getElementById("saveCustomerBtn");
    if (saveCustBtn) saveCustBtn.textContent = t.saveCustomer;

    var bHead = document.getElementById("bookingHeading");
    if (bHead) bHead.textContent = t.bookingHeading;

    var mHome = document.getElementById("modeHomeBtn");
    if (mHome) mHome.textContent = t.modeHome;

    var mStud = document.getElementById("modeStudioBtn");
    if (mStud) mStud.textContent = t.modeStudio;

    var lblSt = document.getElementById("lblStation");
    if (lblSt) lblSt.textContent = t.lblStation;

    var stAlert = document.getElementById("stationAlertBox");
    if (stAlert) stAlert.textContent = t.outsideAlert;

    var lblAd = document.getElementById("lblAddress");
    if (lblAd) lblAd.textContent = t.lblAddress;

    var adIn = document.getElementById("custAddressInput");
    if (adIn) adIn.placeholder = t.addressPh;

    var lblLm = document.getElementById("lblLandmark");
    if (lblLm) lblLm.textContent = t.lblLandmark;

    var lmIn = document.getElementById("custLandmarkInput");
    if (lmIn) lmIn.placeholder = t.landmarkPh;

    var lblMap = document.getElementById("lblMapsLink");
    if (lblMap) lblMap.textContent = t.lblMapsLink;

    var lblDt = document.getElementById("lblDate");
    if (lblDt) lblDt.textContent = t.lblDate;

    var lblSl = document.getElementById("lblSlot");
    if (lblSl) lblSl.textContent = t.lblSlot;

    var lblNt = document.getElementById("lblNote");
    if (lblNt) lblNt.textContent = t.lblNote;

    var ntIn = document.getElementById("bookingNoteInput");
    if (ntIn) ntIn.placeholder = t.notePh;

    var waBtn = document.getElementById("sendWhatsappBookingBtn");
    if (waBtn) waBtn.textContent = t.sendWhatsapp;

    var pbHead = document.getElementById("pastBookingsHeading");
    if (pbHead) pbHead.textContent = t.pastBookings;

    var aeHead = document.getElementById("adminEntryHeading");
    if (aeHead) aeHead.textContent = t.adminEntry;

    var tk = document.getElementById("tickerContent");
    if (tk) tk.textContent = db.tickerText;

    renderBrandLogoBox();
  }

  function renderTrending() {
    var wrap = document.getElementById("trendingChips");
    if (!wrap) return;
    wrap.innerHTML = "";
    db.trending.forEach(function (tag) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "trend-chip";
      btn.textContent = "✦ " + tag;
      btn.onclick = function () {
        var sIn = document.getElementById("searchInput");
        if (sIn) sIn.value = tag;
        renderCatalog();
      };
      wrap.appendChild(btn);
    });
  }

  function renderFilterPills() {
    var wrap = document.getElementById("filterPills");
    if (!wrap) return;
    var t = I18N[db.lang] || I18N.en;
    var list = ["All"].concat(db.categories).concat(db.colors).concat([FD_KEY]);
    wrap.innerHTML = "";
    list.forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "filter-pill" + (activeFilter === item ? " active" : "");
      btn.textContent = item === FD_KEY ? t.fdPillLabel : item;
      btn.onclick = function () {
        activeFilter = item;
        if (item === FD_KEY) fdViewMode = "choice";
        renderFilterPills();
        renderCatalog();
      };
      wrap.appendChild(btn);
    });
  }

  function createDesignCard(d) {
    var t = I18N[db.lang] || I18N.en;
    var isSaved = db.savedIds.indexOf(d.id) !== -1;

    var card = document.createElement("div");
    card.className = "design-card";

    var frame = document.createElement("div");
    frame.className = "img-frame loading";
    var img = document.createElement("img");
    img.src = d.image;
    img.alt = d.title;
    img.loading = "lazy";
    img.onload = function () {
      frame.classList.remove("loading");
    };
    img.onerror = function () {
      frame.classList.remove("loading");
      img.src = "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=600&q=80";
    };
    frame.onclick = function () {
      openDetailModal(d.id);
    };
    frame.appendChild(img);

    var body = document.createElement("div");
    body.className = "card-body";
    var title = document.createElement("div");
    title.className = "card-title";
    title.textContent = d.title;
    title.onclick = function () {
      openDetailModal(d.id);
    };

    var meta = document.createElement("div");
    meta.className = "card-meta";
    meta.innerHTML = '<span class="price-tag">₹' + esc(d.price) + '</span><span class="rating-tag">★ ' + esc(d.rating) + '</span>';

    body.appendChild(title);
    body.appendChild(meta);

    var actions = document.createElement("div");
    actions.className = "card-actions";

    var saveBtn = document.createElement("button");
    saveBtn.type = "button";
    saveBtn.className = "card-btn";
    saveBtn.textContent = (isSaved ? "♥ " : "♡ ") + t.saveBtn;
    saveBtn.onclick = function () {
      var idx = db.savedIds.indexOf(d.id);
      if (idx === -1) db.savedIds.push(d.id);
      else db.savedIds.splice(idx, 1);
      saveDb(false);
      renderCatalog();
      renderSaved();
    };

    var bookBtn = document.createElement("button");
    bookBtn.type = "button";
    bookBtn.className = "card-btn book-mini";
    bookBtn.textContent = t.bookBtn;
    bookBtn.onclick = function () {
      selectDesignForBooking(d.id, true);
    };

    actions.appendChild(saveBtn);
    actions.appendChild(bookBtn);

    card.appendChild(frame);
    card.appendChild(body);
    card.appendChild(actions);
    return card;
  }

  function renderCatalog() {
    var fdBox = ensureFdPage();
    var bmBlock = document.getElementById("bestMatchesBlock");
    var bmGrid = document.getElementById("bestMatchesGrid");
    var allGrid = document.getElementById("allDesignsGrid");
    var allHeading = document.getElementById("allDesignsHeading");
    var searchCard = document.querySelector(".search-card");

    if (activeFilter === FD_KEY) {
      if (searchCard) searchCard.classList.add("hidden");
      if (bmBlock) bmBlock.classList.add("hidden");
      if (allHeading) allHeading.classList.add("hidden");
      if (allGrid) {
        allGrid.innerHTML = "";
        allGrid.classList.add("hidden");
      }
      if (fdBox) fdBox.classList.remove("hidden");
      renderFdPage();
      return;
    }

    if (searchCard) searchCard.classList.remove("hidden");
    if (allHeading) allHeading.classList.remove("hidden");
    if (allGrid) allGrid.classList.remove("hidden");
    if (fdBox) fdBox.classList.add("hidden");

    var sIn = document.getElementById("searchInput");
    var q = (sIn ? sIn.value : "").trim().toLowerCase();
    var tokens = q ? q.split(/\s+/).filter(Boolean) : [];

    var scoredList = db.designs.map(function (d, idx) {
      var score = 0;

      if (activeFilter !== "All") {
        if (d.category === activeFilter || d.color === activeFilter) {
          score += 200;
        }
      }

      if (q) {
        var titleL = String(d.title || "").toLowerCase();
        var catL = String(d.category || "").toLowerCase();
        var colL = String(d.color || "").toLowerCase();
        var occL = String(d.occasion || "").toLowerCase();
        var extraL = [d.code, d.customValue].join(" ").toLowerCase();

        if (titleL.indexOf(q) === 0) score += 140;
        else if (titleL.indexOf(q) !== -1) score += 110;
        if (catL.indexOf(q) !== -1 || colL.indexOf(q) !== -1 || occL.indexOf(q) !== -1) score += 90;
        if (extraL.indexOf(q) !== -1) score += 50;

        tokens.forEach(function (tok) {
          var stem = tok.length >= 5 ? tok.slice(0, 4) : tok;
          if (titleL.indexOf(tok) !== -1 || (stem !== tok && titleL.indexOf(stem) !== -1)) score += 35;
          if (catL.indexOf(tok) !== -1 || colL.indexOf(tok) !== -1 || occL.indexOf(tok) !== -1 ||
              (stem !== tok && (catL.indexOf(stem) !== -1 || colL.indexOf(stem) !== -1 || occL.indexOf(stem) !== -1))) {
            score += 25;
          }
          if (extraL.indexOf(tok) !== -1) score += 15;
        });
      }

      return { item: d, score: score, idx: idx };
    });

    if (activeFilter !== "All" || q) {
      scoredList.sort(function (a, b) {
        if (b.score !== a.score) return b.score - a.score;
        return a.idx - b.idx;
      });
    }

    if (q) {
      var topMatches = scoredList.filter(function (x) { return x.score > 0; }).slice(0, 4).map(function (x) { return x.item; });
      if (bmBlock && bmGrid) {
        if (topMatches.length) {
          bmBlock.classList.remove("hidden");
          bmGrid.innerHTML = "";
          topMatches.forEach(function (d) { bmGrid.appendChild(createDesignCard(d)); });
        } else {
          bmBlock.classList.add("hidden");
        }
      }
    } else if (bmBlock) {
      bmBlock.classList.add("hidden");
    }

    if (allGrid) {
      allGrid.innerHTML = "";
      if (!scoredList.length) {
        allGrid.innerHTML = '<p class="empty-msg">No matching designs found.</p>';
      } else {
        scoredList.forEach(function (x) { allGrid.appendChild(createDesignCard(x.item)); });
      }
    }
  }

  function renderCategoriesView() {
    var grid = document.getElementById("categoryOverviewGrid");
    if (!grid) return;
    grid.innerHTML = "";
    db.categories.forEach(function (cat) {
      var count = db.designs.filter(function (d) { return d.category === cat; }).length;
      var card = document.createElement("div");
      card.className = "glass-card";
      card.innerHTML = '<div class="sub-heading">' + esc(cat) + '</div><div class="rating-tag">' + count + ' designs</div>';
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-btn";
      btn.textContent = "Browse";
      btn.onclick = function () {
        activeFilter = cat;
        switchView("home");
        renderFilterPills();
        renderCatalog();
      };
      card.appendChild(btn);
      grid.appendChild(card);
    });
  }

  function renderSaved() {
    var grid = document.getElementById("savedDesignsGrid");
    var empty = document.getElementById("emptySavedMsg");
    if (!grid) return;
    grid.innerHTML = "";
    var list = db.designs.filter(function (d) { return db.savedIds.indexOf(d.id) !== -1; });
    if (empty) empty.classList.toggle("hidden", list.length > 0);
    list.forEach(function (d) { grid.appendChild(createDesignCard(d)); });
  }

  function renderFeedbacks() {
    var listEl = document.getElementById("feedbackList");
    if (!listEl) return;
    listEl.innerHTML = "";
    db.feedbacks.forEach(function (fb) {
      var row = document.createElement("div");
      row.className = "list-item";
      row.innerHTML =
        '<div><strong>' + esc(fb.name) + '</strong> <span class="price-tag">★ ' + esc(fb.rating) + '</span><div class="rating-tag">' + esc(fb.comment) + '</div></div>';
      listEl.appendChild(row);
    });
  }

  function openDetailModal(designId) {
    var d = db.designs.find(function (x) { return x.id === designId; });
    if (!d) return;
    var modal = document.getElementById("detailModal");
    var content = document.getElementById("detailModalContent");
    if (!modal || !content) return;

    content.innerHTML =
      '<img src="' + esc(d.image) + '" alt="' + esc(d.title) + '" class="modal-img" />' +
      '<h3 class="sub-heading">' + esc(d.title) + '</h3>' +
      '<div class="price-tag">₹' + esc(d.price) + ' • ★ ' + esc(d.rating) + '</div>' +
      '<div class="rating-tag">Code: ' + esc(d.code) + ' | Category: ' + esc(d.category) + ' | Shade: ' + esc(d.color) + '</div>' +
      '<div class="rating-tag">Duration: ' + esc(d.duration) + ' | Longevity: ' + esc(d.longevity) + '</div>' +
      '<div class="rating-tag">' + esc(d.customLabel) + ': ' + esc(d.customValue) + '</div>' +
      '<div class="info-box"><strong>Aftercare:</strong> ' + esc(d.aftercare) + '</div>' +
      '<button type="button" id="modalBookNowBtn" class="action-btn book-mini">Book This Design</button>';

    document.getElementById("modalBookNowBtn").onclick = function () {
      modal.classList.add("hidden");
      selectDesignForBooking(d.id, true);
    };
    modal.classList.remove("hidden");
  }

  function selectDesignForBooking(designId, goAccount) {
    selectedDesignId = designId;
    var d = db.designs.find(function (x) { return x.id === designId; }) || db.designs[0];
    var banner = document.getElementById("selectedDesignBanner");
    if (banner && d) {
      selectedDesignId = d.id;
      banner.textContent = "Selected: " + d.title + " (" + d.code + ") — ₹" + d.price;
    }
    if (goAccount) switchView("account");
  }

  function populateStations() {
    var sel = document.getElementById("stationSelect");
    if (!sel) return;
    sel.innerHTML = "";
    db.stations.forEach(function (st) {
      var opt = document.createElement("option");
      opt.value = st;
      opt.textContent = st;
      sel.appendChild(opt);
    });
    checkStationAlert();
  }

  function checkStationAlert() {
    var sel = document.getElementById("stationSelect");
    var box = document.getElementById("stationAlertBox");
    if (!sel || !box) return;
    var isOutside = bookingMode === "home" && sel.value === "Not in Ranaghat – Krishnanagar";
    box.classList.toggle("hidden", !isOutside);
  }

  function setBookingMode(mode) {
    bookingMode = mode;
    var homeBtn = document.getElementById("modeHomeBtn");
    var studBtn = document.getElementById("modeStudioBtn");
    var homeFields = document.getElementById("homeServiceFields");
    if (homeBtn) homeBtn.classList.toggle("active", mode === "home");
    if (studBtn) studBtn.classList.toggle("active", mode === "studio");
    if (homeFields) homeFields.classList.toggle("hidden", mode !== "home");
    checkStationAlert();
  }

  function renderCalendar() {
    cleanBlockedDates();
    var label = document.getElementById("calMonthLabel");
    var wk = document.getElementById("calWeekdays");
    var grid = document.getElementById("calDaysGrid");
    if (!label || !wk || !grid) return;

    var months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    label.textContent = months[calMonth] + " " + calYear;

    wk.innerHTML = "";
    ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].forEach(function (w) {
      var cell = document.createElement("div");
      cell.className = "weekday-cell";
      cell.textContent = w;
      wk.appendChild(cell);
    });

    grid.innerHTML = "";
    var firstDay = new Date(calYear, calMonth, 1).getDay();
    var daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    var todayStr = isoToday();

    for (var b = 0; b < firstDay; b++) {
      grid.appendChild(document.createElement("div"));
    }

    for (var day = 1; day <= daysInMonth; day++) {
      var mStr = String(calMonth + 1).padStart(2, "0");
      var dStr = String(day).padStart(2, "0");
      var fullStr = calYear + "-" + mStr + "-" + dStr;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "day-btn";
      btn.textContent = String(day);
      if (fullStr === todayStr) btn.classList.add("today");
      if (fullStr === selectedDateStr) btn.classList.add("selected");

      var isPast = fullStr < todayStr;
      var isBlocked = db.blockedDates.indexOf(fullStr) !== -1;
      if (isPast || isBlocked) {
        btn.disabled = true;
      } else {
        (function (chosen) {
          btn.onclick = function () {
            selectedDateStr = chosen;
            renderCalendar();
            renderSlots();
          };
        })(fullStr);
      }
      grid.appendChild(btn);
    }
  }

  function renderSlots() {
    var grid = document.getElementById("timeSlotsGrid");
    if (!grid) return;
    grid.innerHTML = "";
    SLOTS.forEach(function (sl) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slot-btn" + (selectedSlot === sl ? " active" : "");
      btn.textContent = sl;
      var paused = db.pausedSlots.indexOf(sl) !== -1;
      if (paused) {
        btn.disabled = true;
        btn.textContent = sl + " (Paused)";
      } else {
        btn.onclick = function () {
          selectedSlot = sl;
          renderSlots();
        };
      }
      grid.appendChild(btn);
    });
  }

  function renderPastBookings() {
    var list = document.getElementById("pastBookingsList");
    if (!list) return;
    var t = I18N[db.lang] || I18N.en;
    list.innerHTML = "";
    if (!db.pastBookings.length) {
      list.innerHTML = '<p class="empty-msg">No past bookings yet.</p>';
      return;
    }
    db.pastBookings.slice(0, 8).forEach(function (bk) {
      var item = document.createElement("div");
      item.className = "list-item";
      item.innerHTML = '<div><strong>' + esc(bk.designTitle) + '</strong><div class="rating-tag">' + esc(bk.date) + ' • ' + esc(bk.slot) + ' • ₹' + esc(bk.price) + '</div></div>';
      var reBtn = document.createElement("button");
      reBtn.type = "button";
      reBtn.className = "mini-btn";
      reBtn.textContent = t.bookAgain;
      reBtn.onclick = function () {
        if (bk.designId) selectDesignForBooking(bk.designId, false);
        if (bk.mode) setBookingMode(bk.mode);
        if (bk.date && bk.date >= isoToday()) selectedDateStr = bk.date;
        if (bk.slot) selectedSlot = bk.slot;
        renderCalendar();
        renderSlots();
      };
      item.appendChild(reBtn);
      list.appendChild(item);
    });
  }

  function sendWhatsappBooking() {
    var d = db.designs.find(function (x) { return x.id === selectedDesignId; }) || db.designs[0];
    var custName = (document.getElementById("custNameInput").value || db.customer.name || "").trim();
    var custPhone = (document.getElementById("custPhoneInput").value || db.customer.phone || "").trim();
    var station = document.getElementById("stationSelect").value;
    var address = (document.getElementById("custAddressInput").value || "").trim();
    var landmark = (document.getElementById("custLandmarkInput").value || "").trim();
    var maps = (document.getElementById("mapsLinkInput").value || "").trim();
    var note = (document.getElementById("bookingNoteInput").value || "").trim();

    if (!custName || !custPhone) {
      alert("Please enter your Name and Contact Number first.");
      return;
    }
    if (!selectedDateStr || !selectedSlot) {
      alert("Please select a valid Date and Time Slot.");
      return;
    }
    if (bookingMode === "home" && (!station || !address)) {
      alert("Please select a Station and enter Proper Address for Home Service.");
      return;
    }

    db.customer = { name: custName, phone: custPhone };
    var bookingRec = {
      designId: d ? d.id : "",
      designTitle: d ? d.title : "Nail Art Service",
      price: d ? d.price : 0,
      mode: bookingMode,
      date: selectedDateStr,
      slot: selectedSlot
    };
    db.pastBookings.unshift(bookingRec);
    saveDb(false);
    renderPastBookings();

    var bookingId = "#TNA-" + String(Math.floor(100000 + Math.random() * 900000));
    var lines = [
      "*Trisha Nail Art Booking*",
      "Booking ID: " + bookingId,
      "Customer Name: " + custName,
      "Contact Number: " + custPhone,
      "Design Code: " + (d ? d.code : "Custom"),
      "Design Name: " + (d ? d.title : "Nail Art Service"),
      "Category & Color: " + (d ? d.category + " / " + d.color : "Custom"),
      "Price: ₹" + (d ? d.price : 0),
      "Service Mode: " + (bookingMode === "home" ? "Home Service" : "Studio Appointment"),
      "Date: " + selectedDateStr,
      "Time Slot: " + selectedSlot
    ];
    if (bookingMode === "home") {
      lines.push("Station: " + station);
      lines.push("Address: " + address);
      if (landmark) lines.push("Landmark: " + landmark);
      if (maps) lines.push("Maps: " + maps);
    }
    if (note) lines.push("Note: " + note);
    if (d && d.image) lines.push("Design Photo Link: " + d.image);

    var waNum = (db.admin.whatsapp || "8509460640").replace(/\D/g, "");
    if (waNum.length === 10) waNum = "91" + waNum;
    var url = "https://wa.me/" + waNum + "?text=" + encodeURIComponent(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
  }

  function readFileData(file) {
    return new Promise(function (resolve, reject) {
      var reader = new FileReader();
      reader.onload = function () { resolve(String(reader.result || "")); };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function ensureAdminPage() {
    var page = document.getElementById("fullAdminPage");
    if (page) return page;

    var oldLogin = document.getElementById("adminLoginBox");
    var oldDash = document.getElementById("adminDashboard");
    if (oldLogin && oldLogin.parentNode) oldLogin.parentNode.removeChild(oldLogin);
    if (oldDash && oldDash.parentNode) oldDash.parentNode.removeChild(oldDash);

    page = document.createElement("div");
    page.id = "fullAdminPage";
    page.className = "full-admin-page hidden";
    page.innerHTML =
      '<div class="full-admin-topbar">' +
        '<span class="full-admin-brand">Trisha Nail Art — Admin Studio</span>' +
        '<button type="button" id="closeFullAdminBtn" class="mini-btn">✕ Close Admin</button>' +
      '</div>' +
      '<div id="fullAdminLoginWrap" class="admin-login-center">' +
        '<form id="fullAdminLoginForm" class="admin-login-card">' +
          '<h3 class="admin-login-title">Admin Sign In</h3>' +
          '<p class="admin-login-sub">Authorized studio access only</p>' +
          '<input type="text" id="admIdInput" placeholder="Admin ID" required />' +
          '<input type="password" id="admPassInput" placeholder="Password" required />' +
          '<button type="submit" class="action-btn gold-btn">Sign In to Admin</button>' +
        '</form>' +
      '</div>' +
      '<div id="fullAdminDashWrap" class="admin-workspace hidden"></div>';

    document.body.appendChild(page);

    document.getElementById("closeFullAdminBtn").onclick = function () {
      page.classList.add("hidden");
    };

    document.getElementById("fullAdminLoginForm").onsubmit = function (e) {
      e.preventDefault();
      var uid = (document.getElementById("admIdInput").value || "").trim();
      var upass = (document.getElementById("admPassInput").value || "").trim();
      if (uid === db.admin.id && upass === db.admin.pass) {
        adminAuth = true;
        document.getElementById("fullAdminLoginWrap").classList.add("hidden");
        document.getElementById("fullAdminDashWrap").classList.remove("hidden");
        renderAdminDashboard();
      } else {
        alert("Invalid Admin ID or Password.");
      }
    };

    return page;
  }

  function openAdminPortal() {
    var page = ensureAdminPage();
    page.classList.remove("hidden");
    if (adminAuth) {
      document.getElementById("fullAdminLoginWrap").classList.add("hidden");
      document.getElementById("fullAdminDashWrap").classList.remove("hidden");
      renderAdminDashboard();
    } else {
      document.getElementById("fullAdminLoginWrap").classList.remove("hidden");
      document.getElementById("fullAdminDashWrap").classList.add("hidden");
    }
  }

  function refreshAllViews() {
    applyThemePack(db.activeThemeId, false);
    applyLabels();
    renderTrending();
    renderFilterPills();
    selectDesignForBooking(selectedDesignId, false);
    populateStations();
    renderCatalog();
    renderCategoriesView();
    renderSaved();
    renderFeedbacks();
    renderCalendar();
    renderSlots();
    renderFdPage();
  }

  function renderAdminDashboard() {
    var wrap = document.getElementById("fullAdminDashWrap");
    if (!wrap) return;

    var catOpts = db.categories.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + '</option>'; }).join("");
    var colOpts = db.colors.map(function (c) { return '<option value="' + esc(c) + '">' + esc(c) + '</option>'; }).join("");
    var syncCls = syncStatus.state === "ok" ? "ok" : "warn";

    wrap.innerHTML =
      '<div class="admin-top-bar"><span class="admin-badge">ADMIN LIVE</span><button type="button" id="admLogoutBtn" class="mini-btn">Logout</button></div>' +
      '<div class="sync-status-bar ' + syncCls + '">' +
        '<span>' + (syncStatus.state === "ok" ? "☁️ " : "⚠️ ") + esc(syncStatus.detail) + '</span>' +
        '<button type="button" id="admForceSyncBtn" class="mini-btn">Sync Now</button>' +
      '</div>' +
      '<div class="stats-grid">' +
        '<div class="stat-card"><div class="stat-val">' + db.designs.length + '</div><div class="stat-lbl">Designs</div></div>' +
        '<div class="stat-card"><div class="stat-val">' + db.categories.length + '</div><div class="stat-lbl">Categories</div></div>' +
        '<div class="stat-card"><div class="stat-val">' + db.feedbacks.length + '</div><div class="stat-lbl">Reviews</div></div>' +
      '</div>' +
      '<div class="admin-tabs">' +
        '<button type="button" class="admin-tab' + (adminTab === "upload" ? " active" : "") + '" data-atab="upload">Upload &amp; Designs</button>' +
        '<button type="button" class="admin-tab' + (adminTab === "bulk" ? " active" : "") + '" data-atab="bulk">Bulk Upload</button>' +
        '<button type="button" class="admin-tab' + (adminTab === "types" ? " active" : "") + '" data-atab="types">Categories &amp; Shades</button>' +
        '<button type="button" class="admin-tab' + (adminTab === "slots" ? " active" : "") + '" data-atab="slots">Dates &amp; Slots</button>' +
        '<button type="button" class="admin-tab' + (adminTab === "theme" ? " active" : "") + '" data-atab="theme">Themes &amp; Ticker</button>' +
        '<button type="button" class="admin-tab' + (adminTab === "settings" ? " active" : "") + '" data-atab="settings">Settings &amp; Profiles</button>' +
      '</div>' +
      '<div id="atab-upload" class="admin-pane' + (adminTab === "upload" ? " active" : "") + '">' +
        '<form id="addDesignForm" class="glass-card form-grid">' +
          '<div class="sub-heading">Single Design Upload</div>' +
          '<input type="text" id="ndTitle" required placeholder="Design Title" />' +
          '<div class="two-col">' +
            '<input type="number" id="ndPrice" required placeholder="Price (INR)" />' +
            '<input type="text" id="ndCode" placeholder="Code (e.g. TNA-D07)" />' +
          '</div>' +
          '<div class="two-col">' +
            '<select id="ndCat">' + catOpts + '</select>' +
            '<select id="ndColor">' + colOpts + '</select>' +
          '</div>' +
          '<div class="two-col">' +
            '<input type="text" id="ndDuration" placeholder="Duration (e.g. 75 mins)" />' +
            '<input type="text" id="ndLongevity" placeholder="Longevity (e.g. 3 weeks)" />' +
          '</div>' +
          '<input type="text" id="ndOccasion" placeholder="Occasion (e.g. Bridal & Party)" />' +
          '<input type="text" id="ndAftercare" placeholder="Aftercare note" />' +
          '<input type="file" id="ndFile" accept="image/*" />' +
          '<input type="url" id="ndUrl" placeholder="Or paste Image URL" />' +
          '<button type="submit" id="ndSubmitBtn" class="action-btn gold-btn">Publish Design</button>' +
        '</form>' +
        '<div class="glass-card"><div class="sub-heading">Manage Existing Designs</div><div id="adminDesignList" class="stack-list"></div></div>' +
      '</div>' +
      '<div id="atab-bulk" class="admin-pane' + (adminTab === "bulk" ? " active" : "") + '">' +
        '<div class="glass-card form-grid">' +
          '<div class="sub-heading">Bulk Design Upload</div>' +
          '<div class="two-col">' +
            '<select id="bulkCat">' + catOpts + '</select>' +
            '<select id="bulkColor">' + colOpts + '</select>' +
          '</div>' +
          '<div class="two-col">' +
            '<input type="number" id="bulkPrice" value="999" placeholder="Default Price" />' +
            '<input type="text" id="bulkPrefix" value="Trisha Nail Art Design" placeholder="Title Prefix" />' +
          '</div>' +
          '<input type="file" id="bulkFiles" accept="image/*" multiple />' +
          '<button type="button" id="bulkUploadBtn" class="action-btn gold-btn">Upload All Selected</button>' +
          '<div id="bulkStatus" class="rating-tag"></div>' +
        '</div>' +
      '</div>' +
      '<div id="atab-types" class="admin-pane' + (adminTab === "types" ? " active" : "") + '">' +
        '<div class="glass-card">' +
          '<div class="sub-heading">Categories</div>' +
          '<div id="adminCatList" class="stack-list"></div>' +
          '<div class="add-type-box"><input type="text" id="newCatInput" placeholder="New category name" /><button type="button" id="addCatBtn" class="mini-btn">Add</button></div>' +
          '<hr class="divider" />' +
          '<div class="sub-heading">Shades / Colors</div>' +
          '<div id="adminColorList" class="stack-list"></div>' +
          '<div class="add-type-box"><input type="text" id="newColorInput" placeholder="New shade name" /><button type="button" id="addColorBtn" class="mini-btn">Add</button></div>' +
        '</div>' +
      '</div>' +
      '<div id="atab-slots" class="admin-pane' + (adminTab === "slots" ? " active" : "") + '">' +
        '<div class="glass-card form-grid">' +
          '<div class="sub-heading">Block Unavailable Date</div>' +
          '<div class="search-row"><input type="date" id="blockDateInput" min="' + isoToday() + '" /><button type="button" id="addBlockDateBtn" class="mini-btn">Block Date</button></div>' +
          '<div id="blockedDatesList" class="stack-list"></div>' +
          '<hr class="divider" />' +
          '<div class="sub-heading">Pause / Resume Time Slots</div>' +
          '<div id="adminSlotsToggleList" class="stack-list"></div>' +
        '</div>' +
      '</div>' +
      '<div id="atab-theme" class="admin-pane' + (adminTab === "theme" ? " active" : "") + '">' +
        '<div class="glass-card form-grid">' +
          '<div class="sub-heading">Live Ticker Banner</div>' +
          '<input type="text" id="admTickerInput" value="' + esc(db.tickerText) + '" />' +
          '<button type="button" id="saveTickerBtn" class="action-btn gold-btn">Update Live Ticker</button>' +
        '</div>' +
        '<div class="glass-card">' +
          '<div class="sub-heading">12 Festive &amp; Season Theme Packs</div>' +
          '<div id="themePackGrid" class="theme-pack-grid"></div>' +
        '</div>' +
      '</div>' +
      '<div id="atab-settings" class="admin-pane' + (adminTab === "settings" ? " active" : "") + '">' +
        '<div class="glass-card form-grid">' +
          '<div class="sub-heading">Top "T" Badge Photo Upload</div>' +
          '<input type="file" id="brandLogoFile" accept="image/*" />' +
          '<input type="url" id="brandLogoUrl" value="' + esc(db.brandLogo || "") + '" placeholder="Or paste Image URL for T badge" />' +
          '<div class="two-col">' +
            '<button type="button" id="saveBrandLogoBtn" class="action-btn gold-btn">Save "T" Badge Photo</button>' +
            '<button type="button" id="resetBrandLogoBtn" class="mini-btn">Reset to "T"</button>' +
          '</div>' +
          '<hr class="divider" />' +
          '<div class="sub-heading">Cloudinary &amp; Global Cloud Sync</div>' +
          '<input type="text" id="admCloudName" value="' + esc(db.cloudinaryCloudName || "ocrnctgk") + '" placeholder="Cloudinary Cloud Name" />' +
          '<input type="text" id="admCloudPreset" value="' + esc(db.cloudinaryPreset || "") + '" placeholder="Cloudinary Unsigned Upload Preset (fallback)" />' +
          '<input type="url" id="admCloudSyncUrl" value="' + esc(db.cloudSyncUrl || "") + '" placeholder="Custom JSON Sync URL (leave empty for Netlify Sync)" />' +
          '<hr class="divider" />' +
          '<div class="sub-heading">Admin Credentials &amp; Contact</div>' +
          '<input type="text" id="admIdSet" value="' + esc(db.admin.id) + '" placeholder="Admin ID" />' +
          '<input type="text" id="admPassSet" value="' + esc(db.admin.pass) + '" placeholder="Admin Password" />' +
          '<input type="email" id="admEmailSet" value="' + esc(db.admin.email || "") + '" placeholder="Recovery Gmail" />' +
          '<input type="text" id="admWaSet" value="' + esc(db.admin.whatsapp || "") + '" placeholder="WhatsApp Number" />' +
          '<label class="check-row"><input type="checkbox" id="admSplashChk"' + (db.splashEnabled ? " checked" : "") + ' /> Show Splash Screen on Load</label>' +
          '<hr class="divider" />' +
          '<div class="sub-heading">Owner Profile (Trisha)</div>' +
          '<input type="text" id="ownName" value="' + esc(db.profiles.owner.name || "") + '" placeholder="Owner Name" />' +
          '<input type="text" id="ownRole" value="' + esc(db.profiles.owner.role || "") + '" placeholder="Owner Role" />' +
          '<input type="text" id="ownArea" value="' + esc(db.profiles.owner.area || "") + '" placeholder="Owner Area" />' +
          '<input type="text" id="ownPhone" value="' + esc(db.profiles.owner.phone || "") + '" placeholder="Owner Phone" />' +
          '<input type="text" id="ownSocial" value="' + esc(db.profiles.owner.social || "") + '" placeholder="Owner Instagram URL" />' +
          '<input type="file" id="ownPhotoFile" accept="image/*" />' +
          '<hr class="divider" />' +
          '<div class="sub-heading">Developer Profile (Krishanu Mahato)</div>' +
          '<input type="text" id="devName" value="' + esc(db.profiles.developer.name || "") + '" placeholder="Developer Name" />' +
          '<input type="text" id="devRole" value="' + esc(db.profiles.developer.role || "") + '" placeholder="Developer Role" />' +
          '<input type="text" id="devArea" value="' + esc(db.profiles.developer.area || "") + '" placeholder="Developer Area" />' +
          '<input type="text" id="devPhone" value="' + esc(db.profiles.developer.phone || "") + '" placeholder="Developer Phone (optional)" />' +
          '<input type="text" id="devSocial" value="' + esc(db.profiles.developer.social || "") + '" placeholder="Developer Instagram URL" />' +
          '<input type="file" id="devPhotoFile" accept="image/*" />' +
          '<button type="button" id="saveAllSettingsBtn" class="action-btn gold-btn">Save All Settings</button>' +
        '</div>' +
      '</div>';

    document.getElementById("admLogoutBtn").onclick = function () {
      adminAuth = false;
      openAdminPortal();
    };

    document.getElementById("admForceSyncBtn").onclick = function () {
      var btn = document.getElementById("admForceSyncBtn");
      btn.disabled = true;
      btn.textContent = "Syncing...";
      saveDb(true).then(function (res) {
        renderAdminDashboard();
        if (res && res.ok) {
          alert("Synced! All phones will now see the latest designs and settings.");
        } else {
          alert("Sync failed: " + ((res && res.error) || "Check Netlify Environment Variables."));
        }
      });
    };

    wrap.querySelectorAll(".admin-tab").forEach(function (tabBtn) {
      tabBtn.onclick = function () {
        adminTab = tabBtn.getAttribute("data-atab");
        renderAdminDashboard();
      };
    });

    document.getElementById("addDesignForm").onsubmit = function (e) {
      e.preventDefault();
      var submitBtn = document.getElementById("ndSubmitBtn");
      var title = (document.getElementById("ndTitle").value || "").trim();
      var price = Number(document.getElementById("ndPrice").value || 799);
      var code = (document.getElementById("ndCode").value || ("TNA-D" + (db.designs.length + 1))).trim();
      var cat = document.getElementById("ndCat").value;
      var col = document.getElementById("ndColor").value;
      var dur = (document.getElementById("ndDuration").value || "75 mins").trim();
      var lon = (document.getElementById("ndLongevity").value || "2-3 weeks").trim();
      var occ = (document.getElementById("ndOccasion").value || cat).trim();
      var aft = (document.getElementById("ndAftercare").value || "Apply cuticle oil daily and avoid harsh chemicals.").trim();
      var file = document.getElementById("ndFile").files[0];
      var urlVal = (document.getElementById("ndUrl").value || "").trim();

      if (!file && !urlVal) {
        alert("Please select an image file or paste an image URL.");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Uploading & Publishing...";

      uploadToCloudinaryOrFallback(file, urlVal)
        .then(function (imgSrc) {
          db.designs.unshift({
            id: "d_" + Date.now(),
            code: code,
            title: title,
            price: price,
            duration: dur,
            longevity: lon,
            rating: 5.0,
            category: cat,
            color: col,
            occasion: occ,
            aftercare: aft,
            customLabel: "Finish",
            customValue: "Salon Gloss",
            image: imgSrc
          });
          return saveDb(true);
        })
        .then(function (syncRes) {
          refreshAllViews();
          renderAdminDashboard();
          if (syncRes && syncRes.ok) {
            alert("Design published & synced to all phones!");
          } else {
            alert("Design saved locally, but Global Sync failed: " + ((syncRes && syncRes.error) || "Unknown error"));
          }
        })
        .catch(function (err) {
          submitBtn.disabled = false;
          submitBtn.textContent = "Publish Design";
          alert(err && err.message ? err.message : "Upload failed.");
        });
    };

    var dList = document.getElementById("adminDesignList");
    db.designs.forEach(function (d) {
      var row = document.createElement("div");
      row.className = "list-item";
      row.innerHTML = '<div><strong>' + esc(d.title) + '</strong> <span class="price-tag">₹' + esc(d.price) + '</span><div class="rating-tag">' + esc(d.category) + ' • ' + esc(d.color) + '</div></div>';
      var del = document.createElement("button");
      del.type = "button";
      del.className = "mini-btn danger-btn";
      del.textContent = "Delete";
      del.onclick = function () {
        db.designs = db.designs.filter(function (x) { return x.id !== d.id; });
        saveDb(true).then(function () {
          refreshAllViews();
          renderAdminDashboard();
        });
      };
      row.appendChild(del);
      dList.appendChild(row);
    });

    document.getElementById("bulkUploadBtn").onclick = function () {
      var files = Array.prototype.slice.call(document.getElementById("bulkFiles").files || []);
      if (!files.length) {
        alert("Select one or more images first.");
        return;
      }
      var bCat = document.getElementById("bulkCat").value;
      var bCol = document.getElementById("bulkColor").value;
      var bPrice = Number(document.getElementById("bulkPrice").value || 999);
      var bPrefix = (document.getElementById("bulkPrefix").value || "Trisha Nail Art Design").trim();
      var stEl = document.getElementById("bulkStatus");
      var bulkBtn = document.getElementById("bulkUploadBtn");
      bulkBtn.disabled = true;
      stEl.textContent = "Uploading " + files.length + " designs to Cloudinary...";

      Promise.all(files.map(function (f, idx) {
        return uploadToCloudinaryOrFallback(f, "").then(function (imgSrc) {
          return {
            id: "d_" + Date.now() + "_" + idx,
            code: "TNA-B" + (db.designs.length + idx + 1),
            title: bPrefix + " #" + (db.designs.length + idx + 1),
            price: bPrice,
            duration: "75 mins",
            longevity: "2-3 weeks",
            rating: 4.9,
            category: bCat,
            color: bCol,
            occasion: bCat,
            aftercare: "Apply cuticle oil daily and avoid harsh chemicals.",
            customLabel: "Finish",
            customValue: "Studio Shine",
            image: imgSrc
          };
        });
      }))
        .then(function (newItems) {
          db.designs = newItems.concat(db.designs);
          return saveDb(true).then(function (syncRes) {
            refreshAllViews();
            renderAdminDashboard();
            if (syncRes && syncRes.ok) {
              alert("Uploaded & synced " + newItems.length + " designs to all phones!");
            } else {
              alert("Uploaded images, but Global Sync failed: " + ((syncRes && syncRes.error) || "Unknown error"));
            }
          });
        })
        .catch(function (err) {
          bulkBtn.disabled = false;
          stEl.textContent = "Upload failed.";
          alert(err && err.message ? err.message : "Bulk upload failed.");
        });
    };

    var cList = document.getElementById("adminCatList");
    db.categories.forEach(function (c) {
      var row = document.createElement("div");
      row.className = "list-item";
      row.innerHTML = '<span>' + esc(c) + '</span>';
      var rm = document.createElement("button");
      rm.type = "button";
      rm.className = "mini-btn danger-btn";
      rm.textContent = "Remove";
      rm.onclick = function () {
        db.categories = db.categories.filter(function (x) { return x !== c; });
        saveDb(true).then(function () {
          renderFilterPills();
          renderCategoriesView();
          renderAdminDashboard();
        });
      };
      row.appendChild(rm);
      cList.appendChild(row);
    });

    document.getElementById("addCatBtn").onclick = function () {
      var val = (document.getElementById("newCatInput").value || "").trim();
      if (val && db.categories.indexOf(val) === -1) {
        db.categories.push(val);
        saveDb(true).then(function () {
          renderFilterPills();
          renderCategoriesView();
          renderAdminDashboard();
        });
      }
    };

    var colList = document.getElementById("adminColorList");
    db.colors.forEach(function (col) {
      var row = document.createElement("div");
      row.className = "list-item";
      row.innerHTML = '<span>' + esc(col) + '</span>';
      var rm = document.createElement("button");
      rm.type = "button";
      rm.className = "mini-btn danger-btn";
      rm.textContent = "Remove";
      rm.onclick = function () {
        db.colors = db.colors.filter(function (x) { return x !== col; });
        saveDb(true).then(function () {
          renderFilterPills();
          renderAdminDashboard();
        });
      };
      row.appendChild(rm);
      colList.appendChild(row);
    });

    document.getElementById("addColorBtn").onclick = function () {
      var val = (document.getElementById("newColorInput").value || "").trim();
      if (val && db.colors.indexOf(val) === -1) {
        db.colors.push(val);
        saveDb(true).then(function () {
          renderFilterPills();
          renderAdminDashboard();
        });
      }
    };

    document.getElementById("addBlockDateBtn").onclick = function () {
      var dt = document.getElementById("blockDateInput").value;
      if (dt && dt >= isoToday() && db.blockedDates.indexOf(dt) === -1) {
        db.blockedDates.push(dt);
        saveDb(true).then(function () {
          renderCalendar();
          renderAdminDashboard();
        });
      }
    };

    var bdList = document.getElementById("blockedDatesList");
    db.blockedDates.forEach(function (dt) {
      var row = document.createElement("div");
      row.className = "list-item";
      row.innerHTML = '<span>' + esc(dt) + '</span>';
      var un = document.createElement("button");
      un.type = "button";
      un.className = "mini-btn";
      un.textContent = "Unblock";
      un.onclick = function () {
        db.blockedDates = db.blockedDates.filter(function (x) { return x !== dt; });
        saveDb(true).then(function () {
          renderCalendar();
          renderAdminDashboard();
        });
      };
      row.appendChild(un);
      bdList.appendChild(row);
    });

    var slList = document.getElementById("adminSlotsToggleList");
    SLOTS.forEach(function (sl) {
      var isPaused = db.pausedSlots.indexOf(sl) !== -1;
      var row = document.createElement("div");
      row.className = "list-item";
      row.innerHTML = '<span>' + esc(sl) + '</span>';
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-btn" + (isPaused ? " danger-btn" : "");
      btn.textContent = isPaused ? "Resume" : "Pause";
      btn.onclick = function () {
        if (isPaused) {
          db.pausedSlots = db.pausedSlots.filter(function (x) { return x !== sl; });
        } else {
          db.pausedSlots.push(sl);
        }
        saveDb(true).then(function () {
          renderSlots();
          renderAdminDashboard();
        });
      };
      row.appendChild(btn);
      slList.appendChild(row);
    });

    document.getElementById("saveTickerBtn").onclick = function () {
      db.tickerText = (document.getElementById("admTickerInput").value || "").trim() || THEME_PACKS[0].ticker;
      saveDb(true).then(function () {
        applyLabels();
        alert("Live ticker updated!");
      });
    };

    var tGrid = document.getElementById("themePackGrid");
    THEME_PACKS.forEach(function (pk) {
      var card = document.createElement("div");
      card.className = "theme-pack-card";
      card.innerHTML =
        '<div class="theme-swatches">' +
          '<span class="swatch-dot" style="background:' + pk.colors.velvet + '"></span>' +
          '<span class="swatch-dot" style="background:' + pk.colors.berry + '"></span>' +
          '<span class="swatch-dot" style="background:' + pk.colors.rose + '"></span>' +
          '<span class="swatch-dot" style="background:' + pk.colors.gold + '"></span>' +
        '</div>' +
        '<div class="theme-pack-name">' + esc(pk.name) + '</div>' +
        '<div class="theme-pack-sub">' + esc(pk.occasion) + '</div>';
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "mini-btn" + (db.activeThemeId === pk.id ? " book-mini" : "");
      btn.textContent = db.activeThemeId === pk.id ? "Active Theme" : "Apply Theme";
      btn.onclick = function () {
        applyThemePack(pk.id, true);
        saveDb(true).then(function () {
          renderAdminDashboard();
        });
      };
      card.appendChild(btn);
      tGrid.appendChild(card);
    });

    document.getElementById("saveBrandLogoBtn").onclick = function () {
      var f = document.getElementById("brandLogoFile").files[0];
      var u = (document.getElementById("brandLogoUrl").value || "").trim();
      uploadToCloudinaryOrFallback(f, u)
        .then(function (logoSrc) {
          if (!logoSrc) {
            alert("Please choose a photo or paste an image URL first.");
            return;
          }
          db.brandLogo = logoSrc;
          return saveDb(true).then(function () {
            renderBrandLogoBox();
            renderAdminDashboard();
            alert('"T" badge photo updated & synced!');
          });
        })
        .catch(function (err) {
          alert(err && err.message ? err.message : "Logo upload failed.");
        });
    };

    document.getElementById("resetBrandLogoBtn").onclick = function () {
      db.brandLogo = "";
      saveDb(true).then(function () {
        renderBrandLogoBox();
        renderAdminDashboard();
      });
    };

    document.getElementById("saveAllSettingsBtn").onclick = function () {
      db.cloudinaryCloudName = (document.getElementById("admCloudName").value || "ocrnctgk").trim();
      db.cloudinaryPreset = (document.getElementById("admCloudPreset").value || "").trim();
      db.cloudSyncUrl = (document.getElementById("admCloudSyncUrl").value || "").trim();

      db.admin.id = (document.getElementById("admIdSet").value || db.admin.id).trim();
      db.admin.pass = (document.getElementById("admPassSet").value || db.admin.pass).trim();
      db.admin.email = (document.getElementById("admEmailSet").value || db.admin.email).trim();
      db.admin.whatsapp = (document.getElementById("admWaSet").value || db.admin.whatsapp).trim();
      db.splashEnabled = !!document.getElementById("admSplashChk").checked;

      db.profiles.owner.name = (document.getElementById("ownName").value || "").trim();
      db.profiles.owner.role = (document.getElementById("ownRole").value || "").trim();
      db.profiles.owner.area = (document.getElementById("ownArea").value || "").trim();
      db.profiles.owner.phone = (document.getElementById("ownPhone").value || "").trim();
      db.profiles.owner.social = (document.getElementById("ownSocial").value || "").trim();

      db.profiles.developer.name = (document.getElementById("devName").value || "").trim();
      db.profiles.developer.role = (document.getElementById("devRole").value || "").trim();
      db.profiles.developer.area = (document.getElementById("devArea").value || "").trim();
      db.profiles.developer.phone = (document.getElementById("devPhone").value || "").trim();
      db.profiles.developer.social = (document.getElementById("devSocial").value || "").trim();

      var ownFile = document.getElementById("ownPhotoFile").files[0];
      var devFile = document.getElementById("devPhotoFile").files[0];

      Promise.all([
        ownFile ? uploadToCloudinaryOrFallback(ownFile, db.profiles.owner.photo) : Promise.resolve(db.profiles.owner.photo),
        devFile ? uploadToCloudinaryOrFallback(devFile, db.profiles.developer.photo) : Promise.resolve(db.profiles.developer.photo)
      ])
        .then(function (photos) {
          db.profiles.owner.photo = photos[0] || "";
          db.profiles.developer.photo = photos[1] || "";
          return saveDb(true);
        })
        .then(function (syncRes) {
          refreshAllViews();
          renderAdminDashboard();
          if (syncRes && syncRes.ok) {
            alert("All settings saved & synced to all phones!");
          } else {
            alert("Settings saved locally, but Global Sync failed: " + ((syncRes && syncRes.error) || "Unknown error"));
          }
        })
        .catch(function (err) {
          alert(err && err.message ? err.message : "Settings upload failed.");
        });
    };
  }

  function switchView(viewName) {
    document.querySelectorAll(".view-section").forEach(function (sec) {
      sec.classList.toggle("active", sec.id === "view-" + viewName);
    });
    document.querySelectorAll(".bnav-btn").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
    });
    if (viewName === "categories") renderCategoriesView();
    if (viewName === "saved") renderSaved();
    if (viewName === "feedback") renderFeedbacks();
    if (viewName === "account") {
      renderCalendar();
      renderSlots();
      renderPastBookings();
    }
    var bar = document.querySelector(".bottom-bar");
    if (bar) bar.classList.remove("nav-hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindEvents() {
    document.querySelectorAll(".bnav-btn").forEach(function (btn) {
      btn.onclick = function () {
        switchView(btn.getAttribute("data-view"));
      };
    });

    var langBtn = document.getElementById("langSwitchBtn");
    if (langBtn) {
      langBtn.onclick = function () {
        db.lang = db.lang === "en" ? "bn" : "en";
        saveDb(false);
        applyLabels();
        renderFilterPills();
        renderCatalog();
        renderPastBookings();
      };
    }

    var admQuick = document.getElementById("openAdminQuickBtn");
    if (admQuick) admQuick.onclick = openAdminPortal;

    var sIn = document.getElementById("searchInput");
    if (sIn) sIn.oninput = renderCatalog;

    var rBtn = document.getElementById("resetSearchBtn");
    if (rBtn) {
      rBtn.onclick = function () {
        if (sIn) sIn.value = "";
        activeFilter = "All";
        renderFilterPills();
        renderCatalog();
      };
    }

    var closeMod = document.getElementById("closeDetailModal");
    var modBg = document.getElementById("detailModal");
    if (closeMod && modBg) {
      closeMod.onclick = function () { modBg.classList.add("hidden"); };
      modBg.onclick = function (e) {
        if (e.target === modBg) modBg.classList.add("hidden");
      };
    }

    var fbForm = document.getElementById("feedbackForm");
    if (fbForm) {
      fbForm.onsubmit = function (e) {
        e.preventDefault();
        var nm = (document.getElementById("fbName").value || "").trim();
        var rt = document.getElementById("fbRating").value;
        var cm = (document.getElementById("fbComment").value || "").trim();
        if (!nm || !cm) return;
        db.feedbacks.unshift({ name: nm, rating: rt, comment: cm });
        saveDb(true);
        fbForm.reset();
        renderFeedbacks();
        alert("Thank you for your feedback!");
      };
    }

    var saveCustBtn = document.getElementById("saveCustomerBtn");
    if (saveCustBtn) {
      saveCustBtn.onclick = function () {
        db.customer.name = (document.getElementById("custNameInput").value || "").trim();
        db.customer.phone = (document.getElementById("custPhoneInput").value || "").trim();
        saveDb(false);
        alert("Profile details saved!");
      };
    }

    var mHome = document.getElementById("modeHomeBtn");
    var mStud = document.getElementById("modeStudioBtn");
    if (mHome) mHome.onclick = function () { setBookingMode("home"); };
    if (mStud) mStud.onclick = function () { setBookingMode("studio"); };

    var stSel = document.getElementById("stationSelect");
    if (stSel) stSel.onchange = checkStationAlert;

    var gpsBtn = document.getElementById("detectGpsBtn");
    if (gpsBtn) {
      gpsBtn.onclick = function () {
        if (!navigator.geolocation) {
          alert("Geolocation is not supported on this device.");
          return;
        }
        gpsBtn.textContent = "...";
        navigator.geolocation.getCurrentPosition(
          function (pos) {
            gpsBtn.textContent = "GPS";
            var lat = pos.coords.latitude;
            var lon = pos.coords.longitude;
            var mapIn = document.getElementById("mapsLinkInput");
            if (mapIn) mapIn.value = "https://maps.google.com/?q=" + lat + "," + lon;
          },
          function () {
            gpsBtn.textContent = "GPS";
            alert("Could not fetch GPS location. Please paste your Google Maps link manually.");
          }
        );
      };
    }

    var prevM = document.getElementById("prevMonthBtn");
    var nextM = document.getElementById("nextMonthBtn");
    if (prevM) {
      prevM.onclick = function () {
        calMonth--;
        if (calMonth < 0) { calMonth = 11; calYear--; }
        renderCalendar();
      };
    }
    if (nextM) {
      nextM.onclick = function () {
        calMonth++;
        if (calMonth > 11) { calMonth = 0; calYear++; }
        renderCalendar();
      };
    }

    var waBtn = document.getElementById("sendWhatsappBookingBtn");
    if (waBtn) waBtn.onclick = sendWhatsappBooking;

    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) {
        pullGlobalSync().then(function (updated) {
          if (updated) refreshAllViews();
        });
      }
    });

    var lastScrollY = window.scrollY || window.pageYOffset || 0;
    window.addEventListener("scroll", function () {
      var currY = window.scrollY || window.pageYOffset || 0;
      var bar = document.querySelector(".bottom-bar");
      if (!bar) return;
      if (currY <= 15) {
        bar.classList.remove("nav-hidden");
      } else if (currY > lastScrollY + 6) {
        bar.classList.add("nav-hidden");
      } else if (currY < lastScrollY - 6) {
        bar.classList.remove("nav-hidden");
      }
      lastScrollY = currY < 0 ? 0 : currY;
    }, { passive: true });
  }

  function initSplash() {
    var splash = document.getElementById("splashOverlay");
    if (!splash) return;
    if (!db.splashEnabled) {
      splash.classList.add("hidden");
      return;
    }
    setTimeout(function () {
      splash.classList.add("fade-out");
      setTimeout(function () {
        splash.classList.add("hidden");
      }, 420);
    }, 900);
  }

  function hydrateCustomerInputs() {
    var nIn = document.getElementById("custNameInput");
    var pIn = document.getElementById("custPhoneInput");
    if (nIn && db.customer.name) nIn.value = db.customer.name;
    if (pIn && db.customer.phone) pIn.value = db.customer.phone;
  }

  function removeNetlifyOverlay() {
    var ownIds = { splashOverlay: 1, detailModal: 1, fullAdminPage: 1 };
    var children = Array.prototype.slice.call(document.body.children || []);
    children.forEach(function (el) {
      if (!el || ownIds[el.id] || el.classList.contains("app-shell")) return;
      var tag = (el.tagName || "").toLowerCase();
      if (tag === "script" || tag === "style" || tag === "link") return;
      var idCls = ((el.id || "") + " " + (el.className || "") + " " + tag + " " + (el.getAttribute("src") || "")).toLowerCase();
      var txt = (el.textContent || "").toLowerCase();
      if (idCls.indexOf("netlify") !== -1 || txt.indexOf("powered by netlify") !== -1) {
        try {
          el.style.setProperty("display", "none", "important");
          el.style.setProperty("pointer-events", "none", "important");
          el.style.setProperty("visibility", "hidden", "important");
          if (el.parentNode) el.parentNode.removeChild(el);
        } catch (e) {}
      }
    });
  }

  function startApp() {
    removeNetlifyOverlay();
    if (window.MutationObserver && document.body) {
      try {
        var netlifyObs = new MutationObserver(removeNetlifyOverlay);
        netlifyObs.observe(document.body, { childList: true });
      } catch (e) {}
    }
    setTimeout(removeNetlifyOverlay, 1000);
    setTimeout(removeNetlifyOverlay, 3000);

    applyThemePack(db.activeThemeId, false);
    applyLabels();
    hydrateCustomerInputs();
    renderTrending();
    renderFilterPills();
    selectDesignForBooking(selectedDesignId, false);
    populateStations();
    setBookingMode("home");
    renderCalendar();
    renderSlots();
    renderPastBookings();
    renderCatalog();
    bindEvents();
    initSplash();

    pullGlobalSync().then(function (updated) {
      if (updated) {
        refreshAllViews();
      }
      if (adminAuth) {
        renderAdminDashboard();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startApp);
  } else {
    startApp();
  }
})();
