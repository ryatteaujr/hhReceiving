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
