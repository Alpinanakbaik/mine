const whatsappNumber = "6285696925838";

/*
  DATA GAMEMODE:
  - Survival Mix sudah diisi memakai daftar fitur website sebelumnya.
  - Gamemode 2 dan Gamemode 3 sengaja dikosongkan.
  - Untuk mengubah nama dua gamemode tersebut, edit properti "name".
  - Untuk menambahkan fitur, isi array "features" dan/atau "bonus".
*/
const gameModes = [
  { id: "survival", name: "Survival Mix" },
  { id: "mode2", name: "Skyblock Tycoon" },
  { id: "mode3", name: "Eco CPVP" }
];

const ranks = [
  {
    name: "SQUIRE", price: "Rp10.000", recommended: false,
    modes: {
      survival: { features: ["Kit Squire", "Set Home: 5", "Vault: 2", "Auction Limit: 10", "Double Daily Reward", "+2% EXP Skills Gain", "/hat", "/workbench"], bonus: [] },
      mode2: { features: [], bonus: [] }, mode3: { features: [], bonus: [] }
    }
  },
  {
    name: "KNIGHT", price: "Rp25.000", recommended: false,
    modes: {
      survival: { features: ["Kit Squire", "Set Home: 10", "Vault: 4", "Auction Limit: 15", "Double Daily Reward", "+4% EXP Skills Gain", "/hat", "/workbench", "/loom", "/stonecutter"], bonus: [] },
      mode2: { features: [], bonus: [] }, mode3: { features: [], bonus: [] }
    }
  },
  {
    name: "BARONET", price: "Rp50.000", recommended: false,
    modes: {
      survival: { features: ["Kit Squire", "Set Home: 15", "Vault: 6", "Auction Limit: 20", "Double Daily Reward", "+6% EXP Skills Gain", "/hat", "/workbench", "/loom", "/stonecutter", "/grindstone"], bonus: [] },
      mode2: { features: [], bonus: [] }, mode3: { features: [], bonus: [] }
    }
  },
  {
    name: "VISCOUNT", price: "Rp100.000", recommended: true,
    modes: {
      survival: { features: ["Kit Viscount", "Set Home: 20", "Vault: 8", "Auction Limit: 25", "Double Daily Reward", "+8% EXP Skills Gain", "/hat", "/workbench", "/loom", "/stonecutter", "/grindstone", "/feed"], bonus: [] },
      mode2: { features: [], bonus: [] }, mode3: { features: [], bonus: [] }
    }
  },
  {
    name: "MARQUIS", price: "Rp175.000", recommended: false,
    modes: {
      survival: { features: ["Kit Viscount", "Set Home: 25", "Vault: 10", "Auction Limit: 30", "Double Daily Reward", "Double Weekly Reward", "+10% EXP Skills Gain", "/hat", "/workbench", "/loom", "/stonecutter", "/grindstone", "/feed", "/heal"], bonus: [] },
      mode2: { features: [], bonus: [] }, mode3: { features: [], bonus: [] }
    }
  },
  {
    name: "WARLORD", price: "Rp275.000", recommended: false,
    modes: {
      survival: { features: ["Kit Viscount", "Set Home: 30", "Vault: 12", "Auction Limit: 35", "Double Daily Reward", "Double Weekly Reward", "+12% EXP Skills Gain", "/hat", "/workbench", "/loom", "/stonecutter", "/grindstone", "/feed", "/heal", "/repair"], bonus: [] },
      mode2: { features: [], bonus: [] }, mode3: { features: [], bonus: [] }
    }
  },
  {
    name: "EMPEROR", price: "Rp375.000", recommended: false,
    modes: {
      survival: { features: ["Kit Viscount", "Set Home: 35", "Vault: 14", "Auction Limit: 40", "Double Daily Reward", "Double Weekly Reward", "Double Monthly Reward", "+14% EXP Skills Gain", "/hat", "/workbench", "/loom", "/stonecutter", "/grindstone", "/feed", "/heal", "/repair"], bonus: [] },
      mode2: { features: [], bonus: [] }, mode3: { features: [], bonus: [] }
    }
  },
  {
    name: "OVERLORD", price: "Rp500.000", recommended: false,
    modes: {
      survival: { features: ["Kit Overlord", "Set Home: 50", "Vault: 20", "Auction Limit: 50", "Double Daily Reward", "Double Weekly Reward", "Double Monthly Reward", "+20% EXP Skills Gain", "/hat", "/workbench", "/loom", "/stonecutter", "/grindstone", "/feed", "/heal", "/repair", "/fly"], bonus: [] },
      mode2: { features: [], bonus: [] }, mode3: { features: [], bonus: [] }
    }
  }
];

const rankGrid = document.getElementById("rankGrid");
const modal = document.getElementById("featureModal");
const modeTabs = document.getElementById("modeTabs");
const detailContent = document.getElementById("detailContent");
let activeRankIndex = 0;
let activeModeId = "survival";

function renderRanks() {
  rankGrid.innerHTML = ranks.map((rank, index) => `
    <article class="rank-card ${rank.recommended ? "featured" : ""}">
      ${rank.recommended ? '<div class="recommended">RECOMMENDED</div>' : ""}
      <div class="rank-header">
        <span class="rank-number">${String(index + 1).padStart(2, "0")}</span>
        <h3>${rank.name}</h3>
        <div class="price"><strong>${rank.price}</strong><span>permanen</span></div>
      </div>
      <div class="rank-card-bottom">
        <p>Benefit eksklusif untuk petualanganmu.</p>
        <button class="detail-button" type="button" data-detail="${index}">LIHAT DETAIL FITUR <span>↗</span></button>
      </div>
      <button class="buy-button" type="button" data-buy="${index}">BUY ${rank.name}</button>
    </article>
  `).join("");
}

function openDetails(index) {
  activeRankIndex = index;
  activeModeId = "survival";
  const rank = ranks[index];

  document.getElementById("modalRankName").textContent = rank.name;
  document.getElementById("modalRankPrice").textContent = `${rank.price} / permanen`;
  document.getElementById("modalRankNumber").textContent = `${String(index + 1).padStart(2, "0")} / ${String(ranks.length).padStart(2, "0")}`;
  document.getElementById("modalBuyButton").textContent = `BUY ${rank.name}`;

  modeTabs.innerHTML = gameModes.map(mode => `
    <button class="mode-tab ${mode.id === activeModeId ? "active" : ""}"
      type="button" role="tab" aria-selected="${mode.id === activeModeId}"
      data-mode="${mode.id}">${mode.name}</button>
  `).join("");

  renderModeDetails();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
  document.querySelector(".modal-close").focus();
}

function renderModeDetails() {
  const rank = ranks[activeRankIndex];
  const mode = gameModes.find(item => item.id === activeModeId);
  const data = rank.modes[activeModeId] || { features: [], bonus: [] };

  modeTabs.querySelectorAll(".mode-tab").forEach(button => {
    const selected = button.dataset.mode === activeModeId;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-selected", String(selected));
  });

  const hasFeatures = data.features.length > 0;
  const hasBonus = data.bonus.length > 0;

  if (!hasFeatures && !hasBonus) {
    detailContent.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">✧</span>
        <h3>Belum ada fitur</h3>
        <p>Detail fitur untuk <strong>${mode.name}</strong> akan segera ditambahkan.</p>
      </div>`;
    return;
  }

  const list = (items) => `<ul class="features">${items.map(item => `<li>${item}</li>`).join("")}</ul>`;
  detailContent.innerHTML = `
    ${hasFeatures ? `<div class="feature-group"><h3>FEATURES <span>${data.features.length}</span></h3>${list(data.features)}</div>` : ""}
    ${hasBonus ? `<div class="feature-group bonus"><h3>BONUS <span>${data.bonus.length}</span></h3>${list(data.bonus)}</div>` : ""}
  `;
}

function closeDetails() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function buyRank(index) {
  const rank = ranks[index];
  const message = `Min, mau beli rank ${rank.name} harga ${rank.price} (permanen)`;
  window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
}

rankGrid.addEventListener("click", event => {
  const detailButton = event.target.closest("[data-detail]");
  const buyButton = event.target.closest("[data-buy]");
  if (detailButton) openDetails(Number(detailButton.dataset.detail));
  if (buyButton) buyRank(Number(buyButton.dataset.buy));
});

modeTabs.addEventListener("click", event => {
  const button = event.target.closest("[data-mode]");
  if (!button) return;
  activeModeId = button.dataset.mode;
  renderModeDetails();
});

modal.addEventListener("click", event => {
  if (event.target.matches("[data-close-modal]")) closeDetails();
});

document.getElementById("modalBuyButton").addEventListener("click", () => buyRank(activeRankIndex));

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeDetails();
});

renderRanks();
