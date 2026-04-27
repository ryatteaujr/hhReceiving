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
  inboundQueue: [
    { carrier: "ABF", vendor: "Liberty Tools", po: "22914", eta: "10:35 AM", status: "at dock" },
    { carrier: "FedEx Freight", vendor: "Crescent Supply", po: "22918", eta: "10:50 AM", status: "unloading" },
    { carrier: "Old Dominion", vendor: "Keystone Hardware", po: "22923", eta: "11:20 AM", status: "yard" },
    { carrier: "Saia", vendor: "North Ridge", po: "22931", eta: "12:05 PM", status: "scheduled" }
  ],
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
