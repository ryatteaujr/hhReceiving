import {
  getCriticalExceptions,
  getDockUtilization,
  getHelpStepAtIndex,
  getNextSnapshotIndex,
  getReceivingTotals,
  getSnapshotAtIndex,
  helpSteps,
  receivingSnapshots
} from "./src/dashboard-data.js";

const PLAYBACK_INTERVAL_MS = 3200;
let currentSnapshotIndex = 0;
let currentHelpIndex = 0;
let highlightedElement = null;

const els = {
  warehouseLabel: document.getElementById("warehouseLabel"),
  zoneLabel: document.getElementById("zoneLabel"),
  freshnessLabel: document.getElementById("freshnessLabel"),
  timeLabel: document.getElementById("timeLabel"),
  trucksScheduled: document.getElementById("trucksScheduled"),
  trucksArrived: document.getElementById("trucksArrived"),
  activeDoors: document.getElementById("activeDoors"),
  dockUtilization: document.getElementById("dockUtilization"),
  palletsReceived: document.getElementById("palletsReceived"),
  avgUnloadTime: document.getElementById("avgUnloadTime"),
  receivingAccuracy: document.getElementById("receivingAccuracy"),
  inboundQueue: document.getElementById("inboundQueue"),
  dockDoors: document.getElementById("dockDoors"),
  poProgress: document.getElementById("poProgress"),
  exceptionsList: document.getElementById("exceptionsList"),
  criticalCount: document.getElementById("criticalCount"),
  teamsList: document.getElementById("teamsList"),
  completedPoCount: document.getElementById("completedPoCount"),
  helpBtn: document.getElementById("helpBtn"),
  helpBackdrop: document.getElementById("helpBackdrop"),
  helpTour: document.getElementById("helpTour"),
  helpCloseBtn: document.getElementById("helpCloseBtn"),
  helpEyebrow: document.getElementById("helpEyebrow"),
  helpTitle: document.getElementById("helpTitle"),
  helpBody: document.getElementById("helpBody"),
  helpPrevBtn: document.getElementById("helpPrevBtn"),
  helpNextBtn: document.getElementById("helpNextBtn"),
  helpDots: document.getElementById("helpDots")
};

function statusClass(status) {
  return `status-${status.toLowerCase().replace(/\s+/g, "-")}`;
}

function renderInboundQueue(rows) {
  els.inboundQueue.innerHTML = rows.map(row => `
    <div class="queue-row">
      <span class="status-pill ${statusClass(row.status)}">${row.status}</span>
      <span>
        <span class="row-title">${row.carrier}</span>
        <span class="row-subtitle">${row.vendor} / PO ${row.po}</span>
      </span>
      <strong>${row.eta}</strong>
    </div>
  `).join("");
}

function renderDockDoors(rows) {
  els.dockDoors.innerHTML = rows.map(row => `
    <div class="dock-card ${row.status}">
      <h3>${row.door}</h3>
      <span class="status-pill ${statusClass(row.status)}">${row.status}</span>
      <p><strong>${row.carrier}</strong><br>${row.po}</p>
      <div class="progress-track" aria-label="${row.progress}% complete">
        <span class="progress-fill" style="width:${row.progress}%"></span>
      </div>
    </div>
  `).join("");
}

function renderPurchaseOrders(rows) {
  els.poProgress.innerHTML = rows.map(row => {
    const percent = row.palletsExpected === 0
      ? 0
      : Math.round((row.palletsReceived / row.palletsExpected) * 100);

    return `
      <div class="progress-row">
        <span class="status-pill ${statusClass(row.status)}">${row.status}</span>
        <span>
          <span class="row-title">PO ${row.po}</span>
          <span class="row-subtitle">${row.vendor} / ETA ${row.eta}</span>
          <span class="progress-track"><span class="progress-fill" style="width:${percent}%"></span></span>
        </span>
        <strong>${row.palletsReceived}/${row.palletsExpected}</strong>
      </div>
    `;
  }).join("");
}

function renderExceptions(rows) {
  const critical = getCriticalExceptions(rows);
  els.criticalCount.textContent = `${critical.length} urgent`;
  els.exceptionsList.innerHTML = rows.map(row => `
    <div class="exception-row">
      <span class="status-pill ${statusClass(row.severity)}">${row.severity}</span>
      <span>
        <span class="row-title">${row.label}</span>
        <span class="row-subtitle">${row.detail}</span>
      </span>
    </div>
  `).join("");
}

function renderTeams(rows) {
  els.teamsList.innerHTML = rows.map(row => `
    <div class="team-row">
      <span class="row-title">${row.name}</span>
      <strong>${row.pallets}</strong>
      <span>${row.accuracy}</span>
    </div>
  `).join("");
}

function renderDashboard(snapshot) {
  const totals = getReceivingTotals(snapshot);

  els.warehouseLabel.textContent = snapshot.warehouse;
  els.zoneLabel.textContent = snapshot.zone;
  els.freshnessLabel.textContent = `Data refreshed ${snapshot.refreshedAt} / Day sample ${currentSnapshotIndex + 1} of ${receivingSnapshots.length}`;
  els.timeLabel.textContent = snapshot.refreshedAt;
  els.trucksScheduled.textContent = snapshot.kpis.trucksScheduled;
  els.trucksArrived.textContent = snapshot.kpis.trucksArrived;
  els.activeDoors.textContent = totals.activeDockDoors;
  els.dockUtilization.textContent = `${getDockUtilization(snapshot.dockDoors)}% utilization`;
  els.palletsReceived.textContent = totals.palletsReceived;
  els.avgUnloadTime.textContent = snapshot.kpis.avgUnloadTime;
  els.receivingAccuracy.textContent = snapshot.kpis.receivingAccuracy;
  els.completedPoCount.textContent = `${totals.completedPurchaseOrders} POs complete`;

  renderInboundQueue(snapshot.inboundQueue);
  renderDockDoors(snapshot.dockDoors);
  renderPurchaseOrders(snapshot.purchaseOrders);
  renderExceptions(snapshot.exceptions);
  renderTeams(snapshot.teams);
}

function showSnapshot(index) {
  currentSnapshotIndex = index;
  renderDashboard(getSnapshotAtIndex(receivingSnapshots, currentSnapshotIndex));
}

function clearHighlight() {
  if (highlightedElement) {
    highlightedElement.classList.remove("help-highlight");
    highlightedElement = null;
  }
}

function renderHelpStep(index) {
  currentHelpIndex = index;
  const step = getHelpStepAtIndex(helpSteps, currentHelpIndex);

  clearHighlight();
  highlightedElement = document.querySelector(step.target);

  if (highlightedElement) {
    highlightedElement.classList.add("help-highlight");
  }

  els.helpEyebrow.textContent = `Step ${currentHelpIndex + 1} of ${helpSteps.length}`;
  els.helpTitle.textContent = step.title;
  els.helpBody.textContent = step.body;
  els.helpPrevBtn.disabled = currentHelpIndex === 0;
  els.helpNextBtn.textContent = currentHelpIndex === helpSteps.length - 1 ? "Done" : "Next";
  els.helpDots.innerHTML = helpSteps.map((_, dotIndex) => `
    <span class="${dotIndex === currentHelpIndex ? "active" : ""}"></span>
  `).join("");
}

function openHelp() {
  els.helpBackdrop.hidden = false;
  els.helpTour.hidden = false;
  els.helpBtn.setAttribute("aria-expanded", "true");
  renderHelpStep(0);
}

function closeHelp() {
  els.helpBackdrop.hidden = true;
  els.helpTour.hidden = true;
  els.helpBtn.setAttribute("aria-expanded", "false");
  clearHighlight();
}

showSnapshot(currentSnapshotIndex);

setInterval(() => {
  showSnapshot(getNextSnapshotIndex(currentSnapshotIndex, receivingSnapshots.length));
}, PLAYBACK_INTERVAL_MS);

els.helpBtn.addEventListener("click", openHelp);
els.helpCloseBtn.addEventListener("click", closeHelp);
els.helpBackdrop.addEventListener("click", closeHelp);
els.helpPrevBtn.addEventListener("click", () => renderHelpStep(currentHelpIndex - 1));
els.helpNextBtn.addEventListener("click", () => {
  if (currentHelpIndex === helpSteps.length - 1) {
    closeHelp();
    return;
  }

  renderHelpStep(currentHelpIndex + 1);
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape" && !els.helpTour.hidden) {
    closeHelp();
  }
});
