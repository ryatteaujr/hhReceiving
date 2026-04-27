export const receivingSnapshots = [
  {
    refreshedAt: "6:15 AM",
    warehouse: "All",
    zone: "Receiving",
    kpis: { trucksScheduled: 18, trucksArrived: 2, avgUnloadTime: "38m", receivingAccuracy: "99.6%" },
    inboundQueue: [
      { carrier: "ABF", vendor: "Liberty Tools", po: "22914", eta: "6:30 AM", status: "at dock" },
      { carrier: "Holland", vendor: "Midwest Fastener", po: "22915", eta: "6:50 AM", status: "yard" },
      { carrier: "FedEx Freight", vendor: "Crescent Supply", po: "22918", eta: "7:10 AM", status: "scheduled" },
      { carrier: "Estes", vendor: "Summit Paint", po: "22920", eta: "7:35 AM", status: "scheduled" }
    ],
    dockDoors: [
      { door: "Door 1", status: "active", carrier: "ABF", po: "PO 22914", progress: 18 },
      { door: "Door 2", status: "open", carrier: "Ready", po: "Unassigned", progress: 0 },
      { door: "Door 3", status: "open", carrier: "Ready", po: "Unassigned", progress: 0 },
      { door: "Door 4", status: "closed", carrier: "Pre-shift check", po: "Unavailable", progress: 0 }
    ],
    purchaseOrders: [
      { po: "22914", vendor: "Liberty Tools", status: "receiving", palletsReceived: 5, palletsExpected: 25, eta: "6:30 AM" },
      { po: "22915", vendor: "Midwest Fastener", status: "yard", palletsReceived: 0, palletsExpected: 18, eta: "6:50 AM" },
      { po: "22918", vendor: "Crescent Supply", status: "scheduled", palletsReceived: 0, palletsExpected: 26, eta: "7:10 AM" },
      { po: "22920", vendor: "Summit Paint", status: "scheduled", palletsReceived: 0, palletsExpected: 14, eta: "7:35 AM" }
    ],
    exceptions: [
      { severity: "warning", label: "Door 4 pre-check", detail: "Maintenance release expected by 7:00 AM" }
    ],
    teams: [
      { name: "Team A", pallets: 5, accuracy: "100%" },
      { name: "Team B", pallets: 0, accuracy: "100%" },
      { name: "Team C", pallets: 0, accuracy: "100%" }
    ]
  },
  {
    refreshedAt: "8:00 AM",
    warehouse: "All",
    zone: "Receiving",
    kpis: { trucksScheduled: 18, trucksArrived: 6, avgUnloadTime: "41m", receivingAccuracy: "99.4%" },
    inboundQueue: [
      { carrier: "FedEx Freight", vendor: "Crescent Supply", po: "22918", eta: "8:05 AM", status: "unloading" },
      { carrier: "Estes", vendor: "Summit Paint", po: "22920", eta: "8:30 AM", status: "yard" },
      { carrier: "Old Dominion", vendor: "Keystone Hardware", po: "22923", eta: "9:00 AM", status: "scheduled" },
      { carrier: "R+L", vendor: "Garden Pro", po: "22926", eta: "9:20 AM", status: "scheduled" }
    ],
    dockDoors: [
      { door: "Door 1", status: "active", carrier: "ABF", po: "PO 22914", progress: 82 },
      { door: "Door 2", status: "active", carrier: "Holland", po: "PO 22915", progress: 55 },
      { door: "Door 3", status: "active", carrier: "FedEx Freight", po: "PO 22918", progress: 24 },
      { door: "Door 4", status: "open", carrier: "Ready", po: "Unassigned", progress: 0 }
    ],
    purchaseOrders: [
      { po: "22914", vendor: "Liberty Tools", status: "receiving", palletsReceived: 21, palletsExpected: 25, eta: "Arrived" },
      { po: "22915", vendor: "Midwest Fastener", status: "receiving", palletsReceived: 10, palletsExpected: 18, eta: "Arrived" },
      { po: "22918", vendor: "Crescent Supply", status: "receiving", palletsReceived: 6, palletsExpected: 26, eta: "Arrived" },
      { po: "22920", vendor: "Summit Paint", status: "yard", palletsReceived: 0, palletsExpected: 14, eta: "8:30 AM" }
    ],
    exceptions: [
      { severity: "warning", label: "Label printer low", detail: "Station 2 needs media before next trailer" }
    ],
    teams: [
      { name: "Team A", pallets: 31, accuracy: "99.6%" },
      { name: "Team C", pallets: 21, accuracy: "99.5%" },
      { name: "Team B", pallets: 12, accuracy: "99.1%" }
    ]
  },
  {
    refreshedAt: "10:24 AM",
    warehouse: "All",
    zone: "Receiving",
    kpis: { trucksScheduled: 18, trucksArrived: 12, avgUnloadTime: "42m", receivingAccuracy: "99.1%" },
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
  },
  {
    refreshedAt: "12:15 PM",
    warehouse: "All",
    zone: "Receiving",
    kpis: { trucksScheduled: 18, trucksArrived: 15, avgUnloadTime: "45m", receivingAccuracy: "98.9%" },
    inboundQueue: [
      { carrier: "Saia", vendor: "North Ridge", po: "22931", eta: "12:25 PM", status: "at dock" },
      { carrier: "XPO", vendor: "Allied Electric", po: "22933", eta: "12:50 PM", status: "yard" },
      { carrier: "Dayton Freight", vendor: "Bluegrass Supply", po: "22937", eta: "1:30 PM", status: "scheduled" },
      { carrier: "R+L", vendor: "Garden Pro", po: "22926", eta: "1:45 PM", status: "scheduled" }
    ],
    dockDoors: [
      { door: "Door 1", status: "active", carrier: "Saia", po: "PO 22931", progress: 31 },
      { door: "Door 2", status: "active", carrier: "Old Dominion", po: "PO 22923", progress: 88 },
      { door: "Door 3", status: "active", carrier: "Estes", po: "PO 22920", progress: 76 },
      { door: "Door 4", status: "active", carrier: "XPO", po: "PO 22933", progress: 18 }
    ],
    purchaseOrders: [
      { po: "22923", vendor: "Keystone Hardware", status: "receiving", palletsReceived: 18, palletsExpected: 20, eta: "Arrived" },
      { po: "22931", vendor: "North Ridge", status: "receiving", palletsReceived: 9, palletsExpected: 28, eta: "Arrived" },
      { po: "22920", vendor: "Summit Paint", status: "receiving", palletsReceived: 11, palletsExpected: 14, eta: "Arrived" },
      { po: "22933", vendor: "Allied Electric", status: "receiving", palletsReceived: 5, palletsExpected: 30, eta: "Arrived" }
    ],
    exceptions: [
      { severity: "warning", label: "Lunch coverage", detail: "Keep two unload lanes staffed" },
      { severity: "urgent", label: "Mis-pick on PO 22923", detail: "Hold closeout until recount is signed" }
    ],
    teams: [
      { name: "Team C", pallets: 87, accuracy: "99.0%" },
      { name: "Team A", pallets: 82, accuracy: "98.8%" },
      { name: "Team B", pallets: 73, accuracy: "98.7%" }
    ]
  },
  {
    refreshedAt: "2:30 PM",
    warehouse: "All",
    zone: "Receiving",
    kpis: { trucksScheduled: 18, trucksArrived: 17, avgUnloadTime: "43m", receivingAccuracy: "99.2%" },
    inboundQueue: [
      { carrier: "Dayton Freight", vendor: "Bluegrass Supply", po: "22937", eta: "2:35 PM", status: "unloading" },
      { carrier: "R+L", vendor: "Garden Pro", po: "22926", eta: "2:50 PM", status: "yard" },
      { carrier: "UPS Freight", vendor: "Metro Parts", po: "22941", eta: "3:20 PM", status: "scheduled" },
      { carrier: "Local Fleet", vendor: "Returns", po: "RET-18", eta: "3:45 PM", status: "scheduled" }
    ],
    dockDoors: [
      { door: "Door 1", status: "active", carrier: "Dayton Freight", po: "PO 22937", progress: 42 },
      { door: "Door 2", status: "active", carrier: "R+L", po: "PO 22926", progress: 26 },
      { door: "Door 3", status: "open", carrier: "Ready", po: "Unassigned", progress: 0 },
      { door: "Door 4", status: "active", carrier: "XPO", po: "PO 22933", progress: 94 }
    ],
    purchaseOrders: [
      { po: "22933", vendor: "Allied Electric", status: "receiving", palletsReceived: 28, palletsExpected: 30, eta: "Arrived" },
      { po: "22937", vendor: "Bluegrass Supply", status: "receiving", palletsReceived: 12, palletsExpected: 29, eta: "Arrived" },
      { po: "22926", vendor: "Garden Pro", status: "receiving", palletsReceived: 8, palletsExpected: 31, eta: "Arrived" },
      { po: "22931", vendor: "North Ridge", status: "complete", palletsReceived: 28, palletsExpected: 28, eta: "Closed" }
    ],
    exceptions: [
      { severity: "warning", label: "Staging lane full", detail: "Move Bluegrass freight to overflow B" }
    ],
    teams: [
      { name: "Team C", pallets: 126, accuracy: "99.3%" },
      { name: "Team A", pallets: 119, accuracy: "99.1%" },
      { name: "Team B", pallets: 111, accuracy: "99.0%" }
    ]
  },
  {
    refreshedAt: "4:15 PM",
    warehouse: "All",
    zone: "Receiving",
    kpis: { trucksScheduled: 18, trucksArrived: 18, avgUnloadTime: "41m", receivingAccuracy: "99.3%" },
    inboundQueue: [
      { carrier: "UPS Freight", vendor: "Metro Parts", po: "22941", eta: "4:20 PM", status: "at dock" },
      { carrier: "Local Fleet", vendor: "Returns", po: "RET-18", eta: "4:35 PM", status: "unloading" },
      { carrier: "Yard", vendor: "Empty Trailers", po: "CLEAR", eta: "4:50 PM", status: "scheduled" },
      { carrier: "Supervisor", vendor: "Closeout", po: "EOD", eta: "5:00 PM", status: "scheduled" }
    ],
    dockDoors: [
      { door: "Door 1", status: "active", carrier: "UPS Freight", po: "PO 22941", progress: 58 },
      { door: "Door 2", status: "active", carrier: "Local Fleet", po: "RET-18", progress: 37 },
      { door: "Door 3", status: "open", carrier: "Ready", po: "Unassigned", progress: 0 },
      { door: "Door 4", status: "open", carrier: "Ready", po: "Unassigned", progress: 0 }
    ],
    purchaseOrders: [
      { po: "22941", vendor: "Metro Parts", status: "receiving", palletsReceived: 19, palletsExpected: 33, eta: "Arrived" },
      { po: "RET-18", vendor: "Returns", status: "receiving", palletsReceived: 7, palletsExpected: 19, eta: "Arrived" },
      { po: "22937", vendor: "Bluegrass Supply", status: "complete", palletsReceived: 29, palletsExpected: 29, eta: "Closed" },
      { po: "22926", vendor: "Garden Pro", status: "complete", palletsReceived: 31, palletsExpected: 31, eta: "Closed" }
    ],
    exceptions: [
      { severity: "warning", label: "Closeout review", detail: "One return pallet needs photos before putaway" }
    ],
    teams: [
      { name: "Team C", pallets: 161, accuracy: "99.4%" },
      { name: "Team A", pallets: 152, accuracy: "99.3%" },
      { name: "Team B", pallets: 148, accuracy: "99.1%" }
    ]
  },
  {
    refreshedAt: "5:30 PM",
    warehouse: "All",
    zone: "Receiving",
    kpis: { trucksScheduled: 18, trucksArrived: 18, avgUnloadTime: "40m", receivingAccuracy: "99.5%" },
    inboundQueue: [
      { carrier: "Closeout", vendor: "Inbound Complete", po: "EOD", eta: "Done", status: "complete" },
      { carrier: "Yard", vendor: "Empty Trailers", po: "CLEAR", eta: "Done", status: "complete" },
      { carrier: "Supervisor", vendor: "Dock Audit", po: "AUDIT", eta: "5:45 PM", status: "scheduled" },
      { carrier: "Night Prep", vendor: "First Inbound", po: "NEXT", eta: "6:00 AM", status: "scheduled" }
    ],
    dockDoors: [
      { door: "Door 1", status: "open", carrier: "Ready", po: "Clean", progress: 0 },
      { door: "Door 2", status: "open", carrier: "Ready", po: "Clean", progress: 0 },
      { door: "Door 3", status: "open", carrier: "Ready", po: "Clean", progress: 0 },
      { door: "Door 4", status: "closed", carrier: "Secured", po: "End of day", progress: 0 }
    ],
    purchaseOrders: [
      { po: "22941", vendor: "Metro Parts", status: "complete", palletsReceived: 33, palletsExpected: 33, eta: "Closed" },
      { po: "RET-18", vendor: "Returns", status: "complete", palletsReceived: 19, palletsExpected: 19, eta: "Closed" },
      { po: "AUDIT", vendor: "Dock Audit", status: "scheduled", palletsReceived: 0, palletsExpected: 0, eta: "5:45 PM" },
      { po: "NEXT", vendor: "Night Prep", status: "scheduled", palletsReceived: 0, palletsExpected: 0, eta: "6:00 AM" }
    ],
    exceptions: [
      { severity: "warning", label: "End-of-day audit", detail: "One photo packet pending supervisor review" }
    ],
    teams: [
      { name: "Team C", pallets: 177, accuracy: "99.6%" },
      { name: "Team A", pallets: 168, accuracy: "99.5%" },
      { name: "Team B", pallets: 160, accuracy: "99.3%" }
    ]
  }
];

export const receivingSnapshot = receivingSnapshots[2];

export const helpSteps = [
  {
    target: ".kpi-grid",
    title: "Receiving Summary",
    body: "Top cards show today's inbound volume, active dock usage, received pallets, unload pace, and receiving accuracy."
  },
  {
    target: ".queue-panel",
    title: "Inbound Queue",
    body: "This panel shows the next trailers and POs by carrier, vendor, status, and expected arrival time."
  },
  {
    target: ".dock-panel",
    title: "Dock Door Status",
    body: "Each door shows whether it is active, open, or closed, plus the carrier, PO, and unload progress."
  },
  {
    target: ".progress-panel",
    title: "Receiving Progress",
    body: "Open POs show received pallets versus expected pallets, making delayed or nearly complete receipts easy to spot."
  },
  {
    target: ".exception-panel",
    title: "Exceptions & Holds",
    body: "Urgent and warning items call out paperwork, count, temperature, or staging problems that need supervisor attention."
  },
  {
    target: ".teams-panel",
    title: "Top Receiving Teams",
    body: "Team rows compare receiving throughput and accuracy so leaders can balance speed with quality."
  },
  {
    target: ".safety-panel",
    title: "Safety / Quality",
    body: "Guardrails keep operational safety, dock discipline, and closeout checks visible beside productivity."
  }
];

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

export function getSnapshotAtIndex(snapshots, index) {
  const normalizedIndex = ((index % snapshots.length) + snapshots.length) % snapshots.length;
  return snapshots[normalizedIndex];
}

export function getNextSnapshotIndex(currentIndex, snapshotCount) {
  return (currentIndex + 1) % snapshotCount;
}

export function getHelpStepAtIndex(steps, index) {
  const normalizedIndex = ((index % steps.length) + steps.length) % steps.length;
  return steps[normalizedIndex];
}
