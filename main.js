// =====================================
// PROFILES (tambah nama ikut keperluan)
// URL: /siti-fatimah, /hisham, etc.
// =====================================
const PROFILES = {
    "business-development": {
      name: "Business Development",
      phoneDisplay: "011-5505 5047",
      waMessage:
        "Salam Perkenalan Tuan/Puan. Saya nak tanya pasal Free HR Audit & Advisory.",
    },
    "siti-fatimah": {
      name: "Siti Fatimah",
      phoneDisplay: "011-1063 5712",
      waMessage:
        "Salam Perkenalan Tuan/Puan. Saya nak tanya pasal Free HR Audit & Advisory.",
    },
    "hisham": {
      name: "Hisham",
      phoneDisplay: "011-5505 5047",
      waMessage:
        "Salam Perkenalan Tuan/Puan. Saya nak tanya pasal Free HR Audit & Advisory.",
    },
    "norrazin": {
      name: "Norrazin",
      phoneDisplay: "011-5585 5047",
      waMessage:
        "Salam Perkenalan Tuan/Puan. Saya nak tanya pasal Free HR Audit & Advisory.",
    },
  };
  
  // fallback kalau root domain.com/
  const DEFAULT_KEY = "business-development";
  
  // ===============================
  // Helpers
  // ===============================
  function toE164MY(phoneDisplay) {
    // Accept: "011-1063 5712", "01110635712", "+601110635712"
    let p = String(phoneDisplay || "").trim();
    p = p.replace(/[^\d+]/g, ""); // keep digits and +
  
    if (p.startsWith("+")) p = p.slice(1);
  
    // if starts with 0 => Malaysia local mobile/landline
    if (p.startsWith("0")) return "60" + p.slice(1);
  
    // if already starts with 60 => ok
    if (p.startsWith("60")) return p;
  
    // if user already put E164 without + (eg 6011...)
    if (/^\d+$/.test(p)) return p;
  
    return p;
  }
  
  function getProfileKeyFromPath() {
    const path = (window.location.pathname || "/")
      .replace(/^\/+|\/+$/g, "") // trim leading/trailing /
      .split("/")[0]; // first segment only
  
    return path || DEFAULT_KEY;
  }
  
  // ===============================
  // Apply to UI
  // ===============================
  (function applyProfile() {
    const key = getProfileKeyFromPath();
    const profile = PROFILES[key] || PROFILES[DEFAULT_KEY];
  
    const sigName = document.getElementById("sigName");
    const sigPhone = document.getElementById("sigPhone");
    const phoneText = document.getElementById("phoneText");
    const waLink = document.getElementById("waLink");
  
    if (sigName) sigName.textContent = profile.name;
    if (sigPhone) sigPhone.textContent = profile.phoneDisplay;
    if (phoneText) phoneText.textContent = profile.phoneDisplay;
  
    if (waLink) {
      const phoneE164 = toE164MY(profile.phoneDisplay);
      const encoded = encodeURIComponent(profile.waMessage || "");
      waLink.href = `https://wa.me/${phoneE164}${encoded ? `?text=${encoded}` : ""}`;
    }
  })();
  