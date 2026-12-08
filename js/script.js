const sampleRooms = [
  {
    id: 1,
    title: "Bright Single Room",
    location: "Kirtipur, Kathmandu",
    type: "Single",
    rent: 8000,
    water: 500,
    internet: 500,
    electricity: 300,
    facilities: ["Wi-Fi", "Water", "Near College"],
    status: "Available",
    image:
      "./images/room1.png",
    description:
      "A bright and comfortable sample room suitable for students. Close to local shops and public transport.",
  },
  {
    id: 2,
    title: "Shared Student Room",
    location: "Pulchowk, Lalitpur",
    type: "Shared",
    rent: 6000,
    water: 0,
    internet: 500,
    electricity: 300,
    facilities: ["Wi-Fi", "Furnished", "Shared Kitchen"],
    status: "Available",
    image:
      "./images/room2.png",
    description:
      "A sample shared room with a friendly study environment and useful nearby facilities.",
  },
  {
    id: 3,
    title: "Modern Studio Room",
    location: "Baneshwor, Kathmandu",
    type: "Studio",
    rent: 12000,
    water: 500,
    internet: 0,
    electricity: 500,
    facilities: ["Private Bathroom", "Kitchen", "Water"],
    status: "Available",
    image:
      "./images/room3.png",
    description:
      "A compact studio-style sample accommodation with a private bathroom and kitchen area.",
  },
  {
    id: 4,
    title: "Family Flat",
    location: "Satdobato, Lalitpur",
    type: "Flat",
    rent: 18000,
    water: 700,
    internet: 500,
    electricity: 500,
    facilities: ["2 Bedrooms", "Parking", "Balcony"],
    status: "Reserved",
    image:
      "./images/room4.png",
    description:
      "A sample flat with two bedrooms, balcony and parking information for a small family.",
  },
  {
    id: 5,
    title: "Affordable Single Room",
    location: "Koteshwor, Kathmandu",
    type: "Single",
    rent: 7000,
    water: 400,
    internet: 500,
    electricity: 300,
    facilities: ["Wi-Fi", "Water", "Furnished"],
    status: "Available",
    image:
      "./images/room5.png",
    description:
      "A sample affordable room with basic furnishings and access to public transport.",
  },
  {
    id: 6,
    title: "Peaceful Shared Space",
    location: "Kupondole, Lalitpur",
    type: "Shared",
    rent: 6500,
    water: 500,
    internet: 500,
    electricity: 300,
    facilities: ["Wi-Fi", "Study Desk", "Water"],
    status: "Available",
    image:
    "./images/room6.png",
    description:
      "A sample shared accommodation option with a study-friendly setup.",
  },
];
const read = (key, fallback = []) => {
  try {
    return JSON.parse(localStorage.getItem(key)) || fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const allRooms = () => [...sampleRooms, ...read("rooms", [])];
const money = (n) => "Rs. " + Number(n).toLocaleString("en-IN");
function roomCard(r) {
  const saved = read("savedRooms", []).includes(r.id);
  return `<article class="room-card">
 <div class="room-photo" style="background-image:url('${r.image}')"><span class="tag">${r.status}</span></div>
 <div class="room-body"><h3>${r.title}</h3><div class="location">⌖ ${r.location}</div>
 <div class="price">${money(r.rent)} <small>/ month</small></div>
 <div class="features">${r.facilities
   .slice(0, 3)
   .map((x) => `<span class="feature">${x}</span>`)
   .join("")}</div>
 <div class="card-actions"><a class="btn btn-small" href="room-details.html?id=${r.id}">View details</a>
 <button class="btn btn-outline btn-small" onclick="toggleSave(${r.id})">${saved ? "Saved ✓" : "♡ Save"}</button></div></div></article>`;
}
function renderRooms(list, target = "roomGrid") {
  const el = document.getElementById(target);
  if (!el) return;
  el.innerHTML = list.length
    ? list.map(roomCard).join("")
    : `<div class="empty" style="grid-column:1/-1">No matching sample rooms found. Try changing your search.</div>`;
}
function toggleSave(id) {
  let saved = read("savedRooms", []);
  saved = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
  save("savedRooms", saved);
  const page = document.getElementById("roomGrid");
  if (page) renderRooms(filteredRooms);
  if (document.getElementById("savedList")) renderSaved();
}
let filteredRooms = allRooms();
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("roomGrid");
  if (grid) renderRooms(filteredRooms);
  const searchBtn = document.getElementById("searchBtn");
  if (searchBtn)
    searchBtn.addEventListener("click", () => {
      const loc = (
        document.getElementById("location")?.value || ""
      ).toLowerCase();
      const budget = Number(document.getElementById("budget")?.value || 0);
      const type = document.getElementById("roomType")?.value || "";
      filteredRooms = allRooms().filter(
        (r) =>
          (!loc || r.location.toLowerCase().includes(loc)) &&
          (!budget || r.rent <= budget) &&
          (!type || r.type === type),
      );
      renderRooms(filteredRooms);
      const msg = document.getElementById("searchMessage");
      if (msg)
        msg.textContent = `Found ${filteredRooms.length} matching sample room(s).`;
      document.getElementById("rooms")?.scrollIntoView({ behavior: "smooth" });
    });
  const findForm = document.getElementById("findForm");
  if (findForm)
    findForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const loc = document.getElementById("findLocation").value.toLowerCase(),
        max = Number(document.getElementById("maxRent").value || 0),
        type = document.getElementById("findType").value;
      const list = allRooms().filter(
        (r) =>
          (!loc || r.location.toLowerCase().includes(loc)) &&
          (!max || r.rent <= max) &&
          (!type || r.type === type),
      );
      renderRooms(list, "findResults");
      document.getElementById("findMessage").textContent =
        `${list.length} sample room(s) found.`;
    });
  const detail = document.getElementById("roomDetail");
  if (detail) {
    const id = Number(new URLSearchParams(location.search).get("id") || 1),
      r = allRooms().find((x) => x.id === id) || sampleRooms[0],
      total = r.rent + r.water + r.internet + r.electricity;
    detail.innerHTML = `<div class="detail-image" style="background-image:url('${r.image}')"></div><div class="detail-panel"><span class="feature">${r.status}</span><h2>${r.title}</h2><p>⌖ ${r.location} · ${r.type} room</p><p>${r.description}</p><h3>Monthly cost breakdown</h3><ul class="cost-list"><li><span>Base rent</span><b>${money(r.rent)}</b></li><li><span>Water</span><b>${money(r.water)}</b></li><li><span>Internet</span><b>${money(r.internet)}</b></li><li><span>Estimated electricity</span><b>${money(r.electricity)}</b></li><li class="total"><span>Estimated total</span><b>${money(total)}</b></li></ul><div class="features">${r.facilities.map((x) => `<span class="feature">${x}</span>`).join("")}</div><button class="btn" onclick="toggleSave(${r.id})">♡ Save this room</button></div>`;
  }
  const savedList = document.getElementById("savedList");
  if (savedList) renderSaved();
  const compareBtn = document.getElementById("compareBtn");
  if (compareBtn)
    compareBtn.addEventListener("click", () => {
      const ids = [...document.querySelectorAll(".compare-check:checked")]
        .map((x) => Number(x.value))
        .slice(0, 3);
      const chosen = allRooms().filter((r) => ids.includes(r.id));
      const area = document.getElementById("comparisonArea");
      if (chosen.length < 2) {
        area.innerHTML =
          '<p class="empty">Please select at least two rooms to compare.</p>';
        return;
      }
      area.innerHTML = `<div style="overflow:auto"><table class="compare-table"><tr><th>Details</th>${chosen.map((r) => `<th>${r.title}</th>`).join("")}</tr>
  <tr><td>Location</td>${chosen.map((r) => `<td>${r.location}</td>`).join("")}</tr>
  <tr><td>Rent</td>${chosen.map((r) => `<td>${money(r.rent)}</td>`).join("")}</tr>
  <tr><td>Extra monthly costs</td>${chosen.map((r) => `<td>${money(r.water + r.internet + r.electricity)}</td>`).join("")}</tr>
  <tr><td>Estimated total</td>${chosen.map((r) => `<td><b>${money(r.rent + r.water + r.internet + r.electricity)}</b></td>`).join("")}</tr></table></div>`;
    });
  const ownerForm = document.getElementById("ownerForm");
  if (ownerForm)
    ownerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const rooms = read("rooms", []);
      const item = {
        id: Date.now(),
        title: document.getElementById("ownerTitle").value,
        location: document.getElementById("ownerLocation").value,
        type: document.getElementById("ownerType").value,
        rent: Number(document.getElementById("ownerRent").value),
        water: Number(document.getElementById("ownerWater").value || 0),
        internet: Number(document.getElementById("ownerInternet").value || 0),
        electricity: 0,
        facilities: ["Owner listed"],
        status: "Available",
        image:
          "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=80",
        description:
          "A sample room added through the RoomSathi owner dashboard.",
      };
      rooms.push(item);
      save("rooms", rooms);
      ownerForm.reset();
      renderOwner();
      document.getElementById("ownerMessage").textContent =
        "Your sample listing has been added in this browser.";
    });
  if (document.getElementById("ownerTable")) renderOwner();
  const loginForm = document.getElementById("loginForm");
  if (loginForm)
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const user = {
        name: document.getElementById("loginEmail").value,
        role: document.getElementById("loginRole").value,
      };
      save("demoUser", user);
      document.getElementById("accountMessage").textContent =
        "Demo login successful in this browser. This is not secure real authentication.";
    });
  const registerForm = document.getElementById("registerForm");
  if (registerForm)
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      save("demoUser", {
        name: document.getElementById("regName").value,
        email: document.getElementById("regEmail").value,
        role: document.getElementById("regRole").value,
      });
      document.getElementById("accountMessage").textContent =
        "Demo account saved in this browser only.";
    });
});
function renderSaved() {
  const el = document.getElementById("savedList");
  if (!el) return;
  const ids = read("savedRooms", []);
  renderRooms(
    allRooms().filter((r) => ids.includes(r.id)),
    "savedList",
  );
}
function renderOwner() {
  const el = document.getElementById("ownerTable");
  if (!el) return;
  const rooms = read("rooms", []);
  el.innerHTML = rooms.length
    ? rooms
        .map(
          (r) =>
            `<tr><td>${r.title}</td><td>${r.location}</td><td>${money(r.rent)}</td><td>${r.status}</td><td><button class="btn btn-small btn-outline" onclick="deleteOwnerRoom(${r.id})">Delete</button></td></tr>`,
        )
        .join("")
    : '<tr><td colspan="5">No owner listings yet. Add your first sample room above.</td></tr>';
  const count = document.getElementById("ownerCount");
  if (count) count.textContent = rooms.length;
}
function deleteOwnerRoom(id) {
  save(
    "rooms",
    read("rooms", []).filter((r) => r.id !== id),
  );
  renderOwner();
}
