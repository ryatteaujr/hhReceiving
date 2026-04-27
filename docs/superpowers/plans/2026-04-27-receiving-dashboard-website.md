# Receiving Dashboard Website Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a static receiving department wallboard website from the generated interface concept.

**Architecture:** The first version is a plain HTML/CSS/JavaScript dashboard that can open directly in a browser. Shared dashboard data and formatting logic live in a small tested JavaScript module so the UI can later be connected to a Laravel/AS400 API using the same data contract pattern as the picking dashboard.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, Node.js built-in test runner.

---

## File Structure

- `assets/receiving-interface-reference.png`: Generated visual reference for the proposed receiving dashboard.
- `index.html`: Dashboard page structure and semantic regions.
- `styles.css`: Wallboard visual system, responsive layout, and states.
- `app.js`: Browser rendering, refresh simulation, and event wiring.
- `src/dashboard-data.js`: Tested data contract helpers and sample receiving data.
- `tests/dashboard-data.test.js`: Node tests for data helper behavior.
- `README.md`: Project purpose, how to run, and production integration notes.
- `docs/superpowers/plans/2026-04-27-receiving-dashboard-website.md`: This implementation plan.

## Task 1: Project Baseline

**Files:**
- Create: `package.json`
- Create: `.gitignore`
- Create: `README.md`

- [ ] **Step 1: Create Node test script**

```json
{
  "name": "receiving-dashboard",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "test": "node --test"
  }
}
```

- [ ] **Step 2: Create project ignore rules**

```gitignore
node_modules/
*.log
.DS_Store
Thumbs.db
```

- [ ] **Step 3: Create README**

```markdown
# Receiving Department Dashboard

Static prototype for a production receiving department wallboard.

Open `index.html` in a browser, or run a local static server from this folder.

The visual direction comes from `assets/receiving-interface-reference.png`.
```

- [ ] **Step 4: Run tests**

Run: `npm test`

Expected: PASS with zero tests or the current test set once Task 2 begins.

## Task 2: Receiving Data Contract Helpers

**Files:**
- Create: `tests/dashboard-data.test.js`
- Create: `src/dashboard-data.js`

- [ ] **Step 1: Write failing tests**

```javascript
import test from "node:test";
import assert from "node:assert/strict";
import {
  getCriticalExceptions,
  getDockUtilization,
  getReceivingTotals
} from "../src/dashboard-data.js";

test("getReceivingTotals summarizes pallets, completed POs, and active doors", () => {
  const snapshot = {
    purchaseOrders: [
      { status: "complete", palletsReceived: 18 },
      { status: "receiving", palletsReceived: 12 },
      { status: "hold", palletsReceived: 4 }
    ],
    dockDoors: [
      { status: "active" },
      { status: "active" },
      { status: "open" }
    ]
  };

  assert.deepEqual(getReceivingTotals(snapshot), {
    palletsReceived: 34,
    completedPurchaseOrders: 1,
    activeDockDoors: 2
  });
});

test("getDockUtilization returns rounded active door percentage", () => {
  const doors = [
    { status: "active" },
    { status: "active" },
    { status: "open" },
    { status: "closed" }
  ];

  assert.equal(getDockUtilization(doors), 50);
});

test("getCriticalExceptions keeps urgent receiving holds first", () => {
  const exceptions = [
    { severity: "warning", label: "Overage on PO 22914" },
    { severity: "urgent", label: "Temperature hold" },
    { severity: "urgent", label: "Carrier paperwork missing" }
  ];

  assert.deepEqual(getCriticalExceptions(exceptions).map(item => item.label), [
    "Temperature hold",
    "Carrier paperwork missing"
  ]);
});
```

- [ ] **Step 2: Run tests and verify they fail**

Run: `npm test`

Expected: FAIL because `src/dashboard-data.js` does not export the helper functions yet.

- [ ] **Step 3: Implement helpers and sample snapshot**

```javascript
export const receivingSnapshot = {
  refreshedAt: "10:24 AM",
  warehouse: "All",
  zone: "Receiving",
  kpis: {
    trucksScheduled: 18,
    trucksArrived: 12,
    avgUnloadTime: "42m",
    receivingAccuracy: "99.1%"
  },
  dockDoors: [
    { door: "Door 1", status: "active", carrier: "ABF", po: "PO 22914", progress: 72 },
    { door: "Door 2", status: "active", carrier: "FedEx Freight", po: "PO 22918", progress: 46 },
    { door: "Door 3", status: "open", carrier: "Ready", po: "Unassigned", progress: 0 },
    { door: "Door 4", status: "closed", carrier: "Maintenance", po: "Unavailable", progress: 0 }
  ],
  purchaseOrders: [
    { po: "22914", vendor: "Liberty Tools", status: "receiving", palletsReceived: 18, palletsExpected: 25, eta: "10:35 AM" },
    { po: "22918", vendor: "Crescent Supply", status: "receiving", palletsReceived: 12, palletsExpected: 26, eta: "10:50 AM" },
    { po: "22902", vendor: "North Ridge", status: "complete", palletsReceived: 31, palletsExpected: 31, eta: "Arrived" },
    { po: "22923", vendor: "Keystone Hardware", status: "hold", palletsReceived: 4, palletsExpected: 20, eta: "11:20 AM" }
  ],
  exceptions: [
    { severity: "urgent", label: "Temperature hold", detail: "Door 4 requires supervisor review" },
    { severity: "warning", label: "Overage on PO 22914", detail: "3 extra cartons staged for count" },
    { severity: "urgent", label: "Carrier paperwork missing", detail: "PO 22923 cannot close" }
  ],
  teams: [
    { name: "Team A", pallets: 54, accuracy: "99.4%" },
    { name: "Team C", pallets: 47, accuracy: "99.2%" },
    { name: "Team B", pallets: 39, accuracy: "98.9%" }
  ]
};

export function getReceivingTotals(snapshot) {
  return {
    palletsReceived: snapshot.purchaseOrders.reduce((sum, po) => sum + po.palletsReceived, 0),
    completedPurchaseOrders: snapshot.purchaseOrders.filter(po => po.status === "complete").length,
    activeDockDoors: snapshot.dockDoors.filter(door => door.status === "active").length
  };
}

export function getDockUtilization(dockDoors) {
  if (dockDoors.length === 0) {
    return 0;
  }

  const activeDoors = dockDoors.filter(door => door.status === "active").length;
  return Math.round((activeDoors / dockDoors.length) * 100);
}

export function getCriticalExceptions(exceptions) {
  return exceptions.filter(item => item.severity === "urgent");
}
```

- [ ] **Step 4: Run tests and verify they pass**

Run: `npm test`

Expected: PASS.

## Task 3: Static Dashboard Markup

**Files:**
- Create: `index.html`

- [ ] **Step 1: Create semantic dashboard shell**

Create a header, KPI grid, inbound queue panel, dock door panel, receiving progress panel, exceptions panel, teams panel, and reference image details section.

- [ ] **Step 2: Open page manually**

Run: `python -m http.server 8080`

Expected: Browser loads the dashboard shell without JavaScript errors.

## Task 4: Visual System

**Files:**
- Create: `styles.css`

- [ ] **Step 1: Implement wallboard styling**

Create the dark operational layout, compact cards, progress bars, status pills, and responsive behavior inspired by the generated reference.

- [ ] **Step 2: Check desktop and mobile widths**

Expected: Text remains legible, cards do not overlap, and key operational panels remain scannable.

## Task 5: Browser Rendering

**Files:**
- Create: `app.js`
- Modify: `index.html`

- [ ] **Step 1: Render sample receiving data from `src/dashboard-data.js`**

Import the sample snapshot and helpers, populate KPI values, dock doors, PO progress, exceptions, and teams.

- [ ] **Step 2: Verify data appears**

Expected: Dashboard displays real sample rows instead of placeholders.

## Task 6: Production Notes

**Files:**
- Modify: `README.md`

- [ ] **Step 1: Add future production integration notes**

Document that the static data contract should later be replaced by a Laravel endpoint using the same AS/400 discovery process as the picker dashboard.

- [ ] **Step 2: Run final verification**

Run: `npm test`

Expected: PASS.
