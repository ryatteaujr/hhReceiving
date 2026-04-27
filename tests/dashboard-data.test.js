import test from "node:test";
import assert from "node:assert/strict";
import {
  getCriticalExceptions,
  getDockUtilization,
  getHelpStepAtIndex,
  getSnapshotAtIndex,
  getNextSnapshotIndex,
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

test("getSnapshotAtIndex wraps a whole-day timeline forward and backward", () => {
  const snapshots = [
    { refreshedAt: "6:30 AM" },
    { refreshedAt: "10:24 AM" },
    { refreshedAt: "3:45 PM" }
  ];

  assert.equal(getSnapshotAtIndex(snapshots, 4).refreshedAt, "10:24 AM");
  assert.equal(getSnapshotAtIndex(snapshots, -1).refreshedAt, "3:45 PM");
});

test("getNextSnapshotIndex advances through the day and loops to the start", () => {
  assert.equal(getNextSnapshotIndex(0, 6), 1);
  assert.equal(getNextSnapshotIndex(5, 6), 0);
});

test("getHelpStepAtIndex wraps guided help steps", () => {
  const steps = [
    { title: "Overview" },
    { title: "Dock Doors" },
    { title: "Exceptions" }
  ];

  assert.equal(getHelpStepAtIndex(steps, 3).title, "Overview");
  assert.equal(getHelpStepAtIndex(steps, -1).title, "Exceptions");
});
