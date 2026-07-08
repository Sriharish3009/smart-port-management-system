// NavisPort - Smart Port Management System Core Logic

// -------------------------------------------------------------
// 1. DATABASE & STATE ENGINE
// -------------------------------------------------------------

const DEFAULT_USERS = [
    {
        id: "USR-001",
        name: "Admin User",
        email: "admin@port.com",
        role: "Admin",
        // SHA-256 of "admin123"
        passwordHash: "2407891877f0934e622b8c9d4b4cbaf045b5976b05537553b3f2ffb58b417e2e",
        verified: true
    },
    {
        id: "USR-002",
        name: "Officer Sarah",
        email: "customs@port.com",
        role: "Customs Officer",
        // SHA-256 of "customs123"
        passwordHash: "305db37a8585698b63e9b11cfb6a3de63e52e50cf16e913a07817eb3ec341818",
        verified: true
    },
    {
        id: "USR-003",
        name: "Manager Marcus",
        email: "manager@port.com",
        role: "Port Manager",
        // SHA-256 of "manager123"
        passwordHash: "7b0b2e3e56a422071665a3ee3096bdf2d72112e4df8be9917bd9992d9d150247",
        verified: true
    }
];

const DEFAULT_VESSELS = [
    { id: "VES-101", name: "Oceanic Explorer", imo: "IMO9340291", company: "Pacific Shipping Lines", captain: "Jan de Boer", arrival: "2026-07-08T06:00", departure: "2026-07-09T18:00", cargoType: "Containers", berth: "Berth A1", status: "In Port" },
    { id: "VES-102", name: "CMA CGM Pegasus", imo: "IMO9410165", company: "CMA CGM Group", captain: "Marc Le Blanc", arrival: "2026-07-08T10:30", departure: "2026-07-10T22:00", cargoType: "Dry Bulk", berth: "Berth B2", status: "In Port" },
    { id: "VES-103", name: "Atlantic Monarch", imo: "IMO9720354", company: "Atlantic Carrier Corp", captain: "Robert Smith", arrival: "2026-07-09T14:00", departure: "2026-07-11T08:00", cargoType: "Liquid Cargo", berth: "Unassigned", status: "Arriving" },
    { id: "VES-104", name: "Pacific Titan", imo: "IMO9530485", company: "Evergreen Marine", captain: "Chen Wei", arrival: "2026-07-08T02:00", departure: "2026-07-08T16:00", cargoType: "Vehicles", berth: "Berth A3", status: "Departing" },
    { id: "VES-105", name: "Polaris G", imo: "IMO9280190", company: "Maersk Line", captain: "Lars Sorensen", arrival: "2026-07-11T20:00", departure: "2026-07-13T12:00", cargoType: "Containers", berth: "Unassigned", status: "Maintenance" }
];

const DEFAULT_BERTHS = [
    { id: "Berth A1", name: "Berth A1 (Deepwater)", maxDraft: 16.5, status: "Occupied", assignedVessel: "Oceanic Explorer", utilization: 85 },
    { id: "Berth A2", name: "Berth A2 (Containers)", maxDraft: 15.0, status: "Available", assignedVessel: "", utilization: 0 },
    { id: "Berth A3", name: "Berth A3 (General)", maxDraft: 14.2, status: "Occupied", assignedVessel: "Pacific Titan", utilization: 72 },
    { id: "Berth A4", name: "Berth A4 (Feeder)", maxDraft: 12.0, status: "Available", assignedVessel: "", utilization: 0 },
    { id: "Berth B1", name: "Berth B1 (Dry Bulk)", maxDraft: 13.5, status: "Reserved", assignedVessel: "", utilization: 10 },
    { id: "Berth B2", name: "Berth B2 (Dry Bulk)", maxDraft: 13.5, status: "Occupied", assignedVessel: "CMA CGM Pegasus", utilization: 90 },
    { id: "Berth B3", name: "Berth B3 (Liquid)", maxDraft: 15.5, status: "Available", assignedVessel: "", utilization: 0 },
    { id: "Berth B4", name: "Berth B4 (Maintenance)", maxDraft: 11.0, status: "Maintenance", assignedVessel: "Polaris G", utilization: 0 }
];

const DEFAULT_CARGO = [
    { id: "CRG-201", desc: "Electronics (40ft Dry Van)", weight: 22, owner: "BlueWater Shipping", destination: "Warehouse A", customsStatus: "Approved", handlingStatus: "Offloaded", warehouseSec: "Section A" },
    { id: "CRG-202", desc: "Soybeans (Bulk Grain)", weight: 1400, owner: "AgriCorp International", destination: "Silo Section F", customsStatus: "Pending", handlingStatus: "Unloading", warehouseSec: "Section F" },
    { id: "CRG-203", desc: "Automotive Parts (CR-V Components)", weight: 45, owner: "Honda logistics", destination: "Warehouse B", customsStatus: "Pending", handlingStatus: "On Vessel", warehouseSec: "Section B" },
    { id: "CRG-204", desc: "Petroleum Refinery Feedstock", weight: 3500, owner: "Chevron Trade", destination: "Liquid Terminal Section E", customsStatus: "Approved", handlingStatus: "Offloaded", warehouseSec: "Section E" },
    { id: "CRG-205", desc: "Industrial Steel Sheets", weight: 80, owner: "Apex Steel Ltd", destination: "Warehouse C", customsStatus: "Rejected", handlingStatus: "Detained", warehouseSec: "Section C" }
];

const DEFAULT_WAREHOUSES = [
    { id: "Section A", label: "Section A (General Cargo)", capacity: 2000, occupied: 1200, damagedItems: 0 },
    { id: "Section B", label: "Section B (Hazardous Chemicals)", capacity: 1000, occupied: 350, damagedItems: 1 },
    { id: "Section C", label: "Section C (Refrigerated Foods)", capacity: 1500, occupied: 1100, damagedItems: 2 },
    { id: "Section D", label: "Section D (Ro-Ro Vehicles)", capacity: 3000, occupied: 800, damagedItems: 0 },
    { id: "Section E", label: "Section E (Liquid Storage Tanks)", capacity: 5000, occupied: 4500, damagedItems: 0 },
    { id: "Section F", label: "Section F (Dry Bulk Silos)", capacity: 8000, occupied: 6200, damagedItems: 0 }
];

const DEFAULT_TRUCKS = [
    { id: "TRK-001", driver: "John Doe", plate: "TX-928A", slot: "09:00 - 10:00", cargoId: "CRG-201", gatePassId: "GP-9038291", gateStatus: "Unused" },
    { id: "TRK-002", driver: "Miguel Santos", plate: "CA-102F", slot: "11:00 - 12:00", cargoId: "CRG-204", gatePassId: "GP-1829038", gateStatus: "Unused" },
    { id: "TRK-003", driver: "Emma Watson", plate: "NY-502Z", slot: "14:00 - 15:00", cargoId: "CRG-205", gatePassId: "GP-7649202", gateStatus: "Verified" }
];

const DEFAULT_EMPLOYEES = [
    { id: "EMP-401", name: "David Kim", role: "Port Operator", department: "Berth Operations", shift: "Day Shift", attendance: "Present", phone: "+1 555-0198" },
    { id: "EMP-402", name: "Sarah Connor", role: "Customs Officer", department: "Customs Regulatory", shift: "Day Shift", attendance: "Present", phone: "+1 555-0144" },
    { id: "EMP-403", name: "Carlos Santana", role: "Warehouse Keeper", department: "Logistics Storage", shift: "Night Shift", attendance: "Absent", phone: "+1 555-0165" },
    { id: "EMP-404", name: "Li Na", role: "Crane Specialist", department: "Cargo Handling", shift: "Off Duty", attendance: "Absent", phone: "+1 555-0177" }
];

const DEFAULT_BILLING = [
    { id: "INV-801", owner: "BlueWater Shipping", vessel: "Oceanic Explorer", handling: 4200, total: 12500, due: "2026-07-15", status: "Paid" },
    { id: "INV-802", owner: "AgriCorp International", vessel: "CMA CGM Pegasus", handling: 8600, total: 24800, due: "2026-07-20", status: "Unpaid" },
    { id: "INV-803", owner: "Apex Steel Ltd", vessel: "Unassigned", handling: 1500, total: 3200, due: "2026-07-05", status: "Overdue" }
];

const DEFAULT_NOTIFICATIONS = [
    { id: "NTF-01", title: "Vessel Arrival Notification", desc: "Oceanic Explorer has docked at Berth A1.", time: "10 mins ago", read: false },
    { id: "NTF-02", title: "Customs Certificate Approved", desc: "Cargo CRG-201 has been officially cleared for transport.", time: "30 mins ago", read: false },
    { id: "NTF-03", title: "Gate Entry Registered", desc: "Truck NY-502Z entered the terminal gate at 14:02.", time: "1 hr ago", read: true }
];

const DEFAULT_AUDIT_LOGS = [
    { timestamp: "2026-07-08T18:00:00Z", user: "system", action: "System initialized with database configurations." },
    { timestamp: "2026-07-08T18:05:00Z", user: "admin@port.com", action: "User session authenticated." }
];

// Initialize Storage Databases
function initDatabase() {
    if (!localStorage.getItem("navisport_users")) {
        localStorage.setItem("navisport_users", JSON.stringify(DEFAULT_USERS));
        localStorage.setItem("navisport_vessels", JSON.stringify(DEFAULT_VESSELS));
        localStorage.setItem("navisport_berths", JSON.stringify(DEFAULT_BERTHS));
        localStorage.setItem("navisport_cargo", JSON.stringify(DEFAULT_CARGO));
        localStorage.setItem("navisport_warehouses", JSON.stringify(DEFAULT_WAREHOUSES));
        localStorage.setItem("navisport_trucks", JSON.stringify(DEFAULT_TRUCKS));
        localStorage.setItem("navisport_employees", JSON.stringify(DEFAULT_EMPLOYEES));
        localStorage.setItem("navisport_billing", JSON.stringify(DEFAULT_BILLING));
        localStorage.setItem("navisport_notifications", JSON.stringify(DEFAULT_NOTIFICATIONS));
        localStorage.setItem("navisport_audit", JSON.stringify(DEFAULT_AUDIT_LOGS));
    }
}

// DB Helpers
const DB = {
    get: (key) => JSON.parse(localStorage.getItem(`navisport_${key}`)),
    set: (key, data) => localStorage.setItem(`navisport_${key}`, JSON.stringify(data)),
    addAuditLog: (user, action) => {
        let logs = DB.get("audit") || [];
        logs.unshift({ timestamp: new Date().toISOString(), user, action });
        DB.set("audit", logs);
        if (activeModule === 'settings') renderSettings();
    }
};

// -------------------------------------------------------------
// 2. AUTHENTICATION & SECURITY UTILITIES
// -------------------------------------------------------------

// Web Crypto SHA-256 hashing helper
async function hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Generate secure mock JWT
function generateJWT(user) {
    const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payload = btoa(JSON.stringify({
        id: user.id,
        email: user.email,
        role: user.role,
        name: user.name,
        exp: Date.now() + (60 * 60 * 1000) // 1 Hour
    }));
    const signature = btoa(user.role + "_navisport_signature_key");
    return `${header}.${payload}.${signature}`;
}

// Decode and Verify JWT
function verifyJWT(token) {
    try {
        const parts = token.split('.');
        if (parts.length !== 3) return null;
        const payload = JSON.parse(atob(parts[1]));
        if (payload.exp < Date.now()) return null;
        return payload;
    } catch (e) {
        return null;
    }
}

// Session Management State
let currentUser = null;
let currentJWT = null;
let otpSimulationData = null; // Stores register details before OTP verification

async function checkSession() {
    const token = sessionStorage.getItem("jwt_token");
    if (token) {
        const verified = verifyJWT(token);
        if (verified) {
            currentUser = verified;
            currentJWT = token;
            showAppShell();
            return;
        }
    }
    showAuthShell();
}

function showAuthShell() {
    document.getElementById("auth-section").style.display = "flex";
    document.getElementById("app-section").style.display = "none";
    showAuthCard('login');
}

function showAppShell() {
    document.getElementById("auth-section").style.display = "none";
    document.getElementById("app-section").style.display = "flex";
    
    // Set Sidebar Identity
    document.getElementById("sidebar-username").innerText = currentUser.name;
    document.getElementById("sidebar-role").innerText = currentUser.role;
    document.getElementById("sidebar-avatar").innerText = currentUser.name[0].toUpperCase();
    document.getElementById("header-role-switcher").value = currentUser.role;

    // Load Default Page
    lucide.createIcons();
    switchModule('dashboard');
}

function showAuthCard(cardType) {
    document.getElementById("auth-login-card").style.display = cardType === 'login' ? 'block' : 'none';
    document.getElementById("auth-register-card").style.display = cardType === 'register' ? 'block' : 'none';
    document.getElementById("auth-forgot-card").style.display = cardType === 'forgot' ? 'block' : 'none';
    document.getElementById("auth-verify-card").style.display = cardType === 'verify' ? 'block' : 'none';
    document.getElementById("auth-reset-card").style.display = cardType === 'reset' ? 'block' : 'none';
}

// --- Auth Submission Handlers ---
async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById("login-email").value;
    const pass = document.getElementById("login-password").value;
    
    const users = DB.get("users");
    const matchedUser = users.find(u => u.email === email);
    
    if (!matchedUser) {
        alert("Invalid credentials.");
        return;
    }
    
    const hashed = await hashPassword(pass);
    if (matchedUser.passwordHash !== hashed) {
        alert("Invalid credentials.");
        return;
    }
    
    if (!matchedUser.verified) {
        alert("Account email is not verified yet. Redirecting to verification.");
        otpSimulationData = { email: matchedUser.email };
        showAuthCard('verify');
        return;
    }

    currentJWT = generateJWT(matchedUser);
    sessionStorage.setItem("jwt_token", currentJWT);
    currentUser = { id: matchedUser.id, email: matchedUser.email, role: matchedUser.role, name: matchedUser.name };
    
    DB.addAuditLog(currentUser.email, "Logged in to the portal.");
    showAppShell();
}

async function handleRegister(e) {
    e.preventDefault();
    const name = document.getElementById("reg-name").value;
    const email = document.getElementById("reg-email").value;
    const role = document.getElementById("reg-role").value;
    const password = document.getElementById("reg-password").value;
    
    const users = DB.get("users");
    if (users.find(u => u.email === email)) {
        alert("Email already registered.");
        return;
    }
    
    const hashedPassword = await hashPassword(password);
    otpSimulationData = {
        id: `USR-${Math.floor(100 + Math.random() * 900)}`,
        name,
        email,
        role,
        passwordHash: hashedPassword,
        verified: false
    };

    alert("Simulation OTP has been sent. Use code '123456' to verify.");
    showAuthCard('verify');
}

function handleVerifyOTP(e) {
    e.preventDefault();
    const code = document.getElementById("verify-code").value;
    if (code !== "123456") {
        alert("Invalid OTP code.");
        return;
    }

    if (otpSimulationData) {
        let users = DB.get("users");
        // Check if user is being verified from a reset flow or registration flow
        const existingIndex = users.findIndex(u => u.email === otpSimulationData.email);
        if (existingIndex !== -1) {
            // Already exists, this was an OTP verification for reset flow, redirect to set password
            showAuthCard('reset');
        } else {
            // Registering new account
            otpSimulationData.verified = true;
            users.push(otpSimulationData);
            DB.set("users", users);
            DB.addAuditLog(otpSimulationData.email, "Registered a new account.");
            alert("Verification successful! You can now log in.");
            showAuthCard('login');
        }
    }
}

function handleForgot(e) {
    e.preventDefault();
    const email = document.getElementById("forgot-email").value;
    const users = DB.get("users");
    const user = users.find(u => u.email === email);
    if (!user) {
        alert("Email not found in system.");
        return;
    }
    otpSimulationData = { email: user.email };
    alert("Password reset OTP code sent! Use code '123456'.");
    showAuthCard('verify');
}

async function handleResetPassword(e) {
    e.preventDefault();
    const newPass = document.getElementById("reset-pass").value;
    if (otpSimulationData && otpSimulationData.email) {
        let users = DB.get("users");
        const userIdx = users.findIndex(u => u.email === otpSimulationData.email);
        if (userIdx !== -1) {
            users[userIdx].passwordHash = await hashPassword(newPass);
            DB.set("users", users);
            DB.addAuditLog(otpSimulationData.email, "Successfully reset password.");
            alert("Password updated successfully! Please log in.");
            showAuthCard('login');
        }
    }
}

function handleLogout() {
    if (currentUser) {
        DB.addAuditLog(currentUser.email, "Logged out of system.");
    }
    currentUser = null;
    currentJWT = null;
    sessionStorage.removeItem("jwt_token");
    showAuthShell();
}

// -------------------------------------------------------------
// 3. NAVIGATION & ROLE-BASED ACCESS CONTROL (RBAC)
// -------------------------------------------------------------

let activeModule = 'dashboard';

function switchModule(moduleId) {
    activeModule = moduleId;
    
    // Toggle active classes in UI Page Views
    document.querySelectorAll(".module-page").forEach(page => {
        page.classList.remove("active");
    });
    const activePage = document.getElementById(`page-${moduleId}`);
    if (activePage) activePage.classList.add("active");

    // Sidebar navigation focus indicator
    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.remove("active");
    });
    const activeNav = document.getElementById(`nav-${moduleId}`);
    if (activeNav) activeNav.classList.add("active");

    // Header Display title
    const readableTitles = {
        dashboard: "Operations Control Center",
        vessels: "Maritime Vessel Logistics",
        berths: "Berth Space Management",
        cargo: "Cargo Register & Manifests",
        containers: "Container RFID Telemetry",
        warehouses: "Warehouse Layout & Silos",
        customs: "Customs Inspections & Clearances",
        trucks: "Gate Slot Reservations",
        gates: "Port Access Controller",
        employees: "Rosters & Staff Attendance",
        billing: "Port Tariffs & Invoices",
        reports: "Operational Reports & KPI Summary",
        settings: "Global Preferences & Configurations",
        ai: "AI Predictive Analytics Dashboard"
    };
    document.getElementById("module-title-display").innerText = readableTitles[moduleId] || "NavisPort Terminal";

    // Call render hooks
    if (moduleId === 'dashboard') renderDashboard();
    else if (moduleId === 'vessels') renderVessels();
    else if (moduleId === 'berths') renderBerths();
    else if (moduleId === 'cargo') renderCargo();
    else if (moduleId === 'containers') renderContainers();
    else if (moduleId === 'warehouses') renderWarehouses();
    else if (moduleId === 'customs') renderCustoms();
    else if (moduleId === 'trucks') renderTrucks();
    else if (moduleId === 'gates') renderGates();
    else if (moduleId === 'employees') renderEmployees();
    else if (moduleId === 'billing') renderBilling();
    else if (moduleId === 'reports') renderReports();
    else if (moduleId === 'settings') renderSettings();
    else if (moduleId === 'ai') renderAI();

    // Close sidebars on mobile
    document.getElementById("app-sidebar").classList.remove("active");
}

function simulateRoleSwitch(role) {
    currentUser.role = role;
    document.getElementById("sidebar-role").innerText = role;
    alert(`Switched credentials role to: ${role}. Content permissions updated.`);
    switchModule(activeModule);
}

function toggleSidebar() {
    document.getElementById("app-sidebar").classList.toggle("active");
}

// -------------------------------------------------------------
// 4. CHART GENERATION UTILITIES
// -------------------------------------------------------------

let charts = {};

function initChart(chartId, type, data, options) {
    if (charts[chartId]) {
        charts[chartId].destroy();
    }
    const ctx = document.getElementById(chartId);
    if (ctx) {
        charts[chartId] = new Chart(ctx, { type, data, options });
    }
}

// -------------------------------------------------------------
// 5. DASHBOARD PAGE LOGIC & CHARTS
// -------------------------------------------------------------

function renderDashboard() {
    const vessels = DB.get("vessels") || [];
    const berths = DB.get("berths") || [];
    const cargo = DB.get("cargo") || [];
    const logs = DB.get("audit") || [];
    const warehouses = DB.get("warehouses") || [];

    // KPI Counters
    document.getElementById("kpi-ships-port").innerText = vessels.filter(v => v.status === "In Port").length;
    document.getElementById("kpi-ships-arriving").innerText = vessels.filter(v => v.status === "Arriving").length;
    document.getElementById("kpi-berth-avail").innerText = berths.filter(v => v.status === "Available").length + " / " + berths.length;
    
    let totalCap = warehouses.reduce((sum, w) => sum + w.capacity, 0);
    let totalOcc = warehouses.reduce((sum, w) => sum + w.occupied, 0);
    let pct = totalCap > 0 ? Math.round((totalOcc / totalCap) * 100) : 0;
    document.getElementById("kpi-warehouse-space").innerText = pct + "%";

    // Dynamic Chart setup
    initChart("dashboardChart", "line", {
        labels: ["00:00", "04:00", "08:00", "12:00", "16:00", "20:00"],
        datasets: [{
            label: "Cargo Throughput (Tons)",
            data: [1200, 1900, 3200, 2900, 4100, 3600],
            borderColor: "#00ebc7",
            backgroundColor: "rgba(0, 235, 199, 0.1)",
            fill: true,
            tension: 0.4
        }, {
            label: "Container Turnaround Index",
            data: [600, 850, 1400, 1100, 1850, 1500],
            borderColor: "#00b4d8",
            backgroundColor: "rgba(0, 180, 216, 0.1)",
            fill: true,
            tension: 0.4
        }]
    }, {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#cbd5e1' } } },
        scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#64748b' } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#64748b' } }
        }
    });

    // Populate audit logs
    const auditContainer = document.getElementById("dashboard-activities");
    auditContainer.innerHTML = "";
    logs.slice(0, 5).forEach(l => {
        const date = new Date(l.timestamp).toLocaleTimeString();
        auditContainer.innerHTML += `
            <div class="activity-item">
                <div class="activity-badge metric-blue"><i data-lucide="shield-alert" style="width:14px;"></i></div>
                <div class="activity-desc">
                    <div class="activity-text"><strong>${l.user}</strong>: ${l.action}</div>
                    <div class="activity-time">${date}</div>
                </div>
            </div>
        `;
    });
    lucide.createIcons();
}

// -------------------------------------------------------------
// 6. VESSEL MANAGEMENT CRUD
// -------------------------------------------------------------

function renderVessels() {
    const vessels = DB.get("vessels") || [];
    const tbody = document.querySelector("#vessels-table tbody");
    tbody.innerHTML = "";

    vessels.forEach(v => {
        const timeArr = new Date(v.arrival).toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' });
        const timeDep = new Date(v.departure).toLocaleString([], { hour: '2-digit', minute: '2-digit', month: 'short', day: 'numeric' });
        
        let badgeClass = "badge-green";
        if (v.status === "Arriving") badgeClass = "badge-orange";
        else if (v.status === "Departing") badgeClass = "badge-blue";
        else if (v.status === "Maintenance") badgeClass = "badge-red";

        tbody.innerHTML += `
            <tr>
                <td><strong>${v.name}</strong></td>
                <td>${v.imo}</td>
                <td>${v.company}</td>
                <td>${v.captain}</td>
                <td>${v.berth}</td>
                <td>${timeArr}</td>
                <td>${timeDep}</td>
                <td><span class="status-badge ${badgeClass}"><i data-lucide="circle"></i> ${v.status}</span></td>
                <td>
                    <button class="btn btn-outline btn-sm" onclick="openEditShipModal('${v.id}')"><i data-lucide="edit-2"></i></button>
                    <button class="btn btn-danger btn-sm" onclick="deleteVessel('${v.id}')"><i data-lucide="trash-2"></i></button>
                </td>
            </tr>
        `;
    });
    lucide.createIcons();
}

function filterVessels() {
    const q = document.getElementById("vessel-search-input").value.toLowerCase();
    const filter = document.getElementById("vessel-status-filter").value;
    const vessels = DB.get("vessels") || [];
    const tbody = document.querySelector("#vessels-table tbody");
    tbody.innerHTML = "";

    vessels.forEach(v => {
        const matchesQ = v.name.toLowerCase().includes(q) || v.imo.toLowerCase().includes(q) || v.company.toLowerCase().includes(q) || v.captain.toLowerCase().includes(q);
        const matchesStatus = filter === "All" || v.status === filter;
        
        if (matchesQ && matchesStatus) {
            let badgeClass = "badge-green";
            if (v.status === "Arriving") badgeClass = "badge-orange";
            else if (v.status === "Departing") badgeClass = "badge-blue";
            else if (v.status === "Maintenance") badgeClass = "badge-red";

            tbody.innerHTML += `
                <tr>
                    <td><strong>${v.name}</strong></td>
                    <td>${v.imo}</td>
                    <td>${v.company}</td>
                    <td>${v.captain}</td>
                    <td>${v.berth}</td>
                    <td>${new Date(v.arrival).toLocaleString()}</td>
                    <td>${new Date(v.departure).toLocaleString()}</td>
                    <td><span class="status-badge ${badgeClass}"><i data-lucide="circle"></i> ${v.status}</span></td>
                    <td>
                        <button class="btn btn-outline btn-sm" onclick="openEditShipModal('${v.id}')"><i data-lucide="edit-2"></i></button>
                        <button class="btn btn-danger btn-sm" onclick="deleteVessel('${v.id}')"><i data-lucide="trash-2"></i></button>
                    </td>
                </tr>
            `;
        }
    });
    lucide.createIcons();
}

function openAddShipModal() {
    showModal("Add New Vessel Registry", `
        <form id="modal-ship-form">
            <div class="form-group">
                <label class="form-label">Vessel Name</label>
                <input class="form-control" type="text" id="m-ship-name" required placeholder="Goliath Sea Cargo" style="padding-left:14px;">
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">IMO Number</label>
                    <input class="form-control" type="text" id="m-ship-imo" required placeholder="IMO9230491" style="padding-left:14px;">
                </div>
                <div class="form-group">
                    <label class="form-label">Shipping Company</label>
                    <input class="form-control" type="text" id="m-ship-company" required placeholder="Maersk" style="padding-left:14px;">
                </div>
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">Captain</label>
                    <input class="form-control" type="text" id="m-ship-captain" required placeholder="Captain Ross" style="padding-left:14px;">
                </div>
                <div class="form-group">
                    <label class="form-label">Cargo Type</label>
                    <select class="form-control form-control-select" id="m-ship-cargotype" required style="padding-left:14px;">
                        <option value="Containers">Containers</option>
                        <option value="Dry Bulk">Dry Bulk</option>
                        <option value="Liquid Cargo">Liquid Cargo</option>
                        <option value="Vehicles">Vehicles</option>
                    </select>
                </div>
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">ETA / Arrival</label>
                    <input class="form-control" type="datetime-local" id="m-ship-arrival" required style="padding-left:14px;">
                </div>
                <div class="form-group">
                    <label class="form-label">ETD / Departure</label>
                    <input class="form-control" type="datetime-local" id="m-ship-departure" required style="padding-left:14px;">
                </div>
            </div>
            <div class="form-group">
                <label class="form-label">Operational Status</label>
                <select class="form-control form-control-select" id="m-ship-status" required style="padding-left:14px;">
                    <option value="Arriving">Arriving</option>
                    <option value="In Port">In Port</option>
                    <option value="Departing">Departing</option>
                    <option value="Maintenance">Maintenance</option>
                </select>
            </div>
        </form>
    `, `
        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveNewVessel()">Add Vessel</button>
    `);
}

function saveNewVessel() {
    const name = document.getElementById("m-ship-name").value;
    const imo = document.getElementById("m-ship-imo").value;
    const company = document.getElementById("m-ship-company").value;
    const captain = document.getElementById("m-ship-captain").value;
    const cargoType = document.getElementById("m-ship-cargotype").value;
    const arrival = document.getElementById("m-ship-arrival").value;
    const departure = document.getElementById("m-ship-departure").value;
    const status = document.getElementById("m-ship-status").value;

    if (!name || !imo || !company || !captain || !arrival || !departure) {
        alert("Please complete all inputs.");
        return;
    }

    let vessels = DB.get("vessels") || [];
    const newV = {
        id: `VES-${Math.floor(100 + Math.random() * 900)}`,
        name, imo, company, captain, cargoType, arrival, departure, status,
        berth: "Unassigned"
    };

    vessels.push(newV);
    DB.set("vessels", vessels);
    DB.addAuditLog(currentUser.email, `Registered new vessel: ${name} (${imo})`);
    closeModal();
    renderVessels();
    triggerNotification("Vessel Registered", `Vessel ${name} has been added to schedules.`);
}

function openEditShipModal(id) {
    const vessels = DB.get("vessels") || [];
    const v = vessels.find(item => item.id === id);
    if (!v) return;

    showModal("Edit Vessel Properties", `
        <form id="modal-ship-form">
            <input type="hidden" id="m-edit-ship-id" value="${v.id}">
            <div class="form-group">
                <label class="form-label">Vessel Name</label>
                <input class="form-control" type="text" id="m-ship-name" required value="${v.name}" style="padding-left:14px;">
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">IMO Number</label>
                    <input class="form-control" type="text" id="m-ship-imo" required value="${v.imo}" style="padding-left:14px;">
                </div>
                <div class="form-group">
                    <label class="form-label">Shipping Company</label>
                    <input class="form-control" type="text" id="m-ship-company" required value="${v.company}" style="padding-left:14px;">
                </div>
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">Captain</label>
                    <input class="form-control" type="text" id="m-ship-captain" required value="${v.captain}" style="padding-left:14px;">
                </div>
                <div class="form-group">
                    <label class="form-label">Cargo Type</label>
                    <select class="form-control form-control-select" id="m-ship-cargotype" required style="padding-left:14px;">
                        <option value="Containers" ${v.cargoType === 'Containers' ? 'selected' : ''}>Containers</option>
                        <option value="Dry Bulk" ${v.cargoType === 'Dry Bulk' ? 'selected' : ''}>Dry Bulk</option>
                        <option value="Liquid Cargo" ${v.cargoType === 'Liquid Cargo' ? 'selected' : ''}>Liquid Cargo</option>
                        <option value="Vehicles" ${v.cargoType === 'Vehicles' ? 'selected' : ''}>Vehicles</option>
                    </select>
                </div>
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">ETA / Arrival</label>
                    <input class="form-control" type="datetime-local" id="m-ship-arrival" required value="${v.arrival}" style="padding-left:14px;">
                </div>
                <div class="form-group">
                    <label class="form-label">ETD / Departure</label>
                    <input class="form-control" type="datetime-local" id="m-ship-departure" required value="${v.departure}" style="padding-left:14px;">
                </div>
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">Berth Assignment</label>
                    <select class="form-control form-control-select" id="m-ship-berth" required style="padding-left:14px;">
                        <option value="Unassigned" ${v.berth === 'Unassigned' ? 'selected' : ''}>Unassigned</option>
                        <option value="Berth A1" ${v.berth === 'Berth A1' ? 'selected' : ''}>Berth A1</option>
                        <option value="Berth A2" ${v.berth === 'Berth A2' ? 'selected' : ''}>Berth A2</option>
                        <option value="Berth A3" ${v.berth === 'Berth A3' ? 'selected' : ''}>Berth A3</option>
                        <option value="Berth A4" ${v.berth === 'Berth A4' ? 'selected' : ''}>Berth A4</option>
                        <option value="Berth B1" ${v.berth === 'Berth B1' ? 'selected' : ''}>Berth B1</option>
                        <option value="Berth B2" ${v.berth === 'Berth B2' ? 'selected' : ''}>Berth B2</option>
                        <option value="Berth B3" ${v.berth === 'Berth B3' ? 'selected' : ''}>Berth B3</option>
                        <option value="Berth B4" ${v.berth === 'Berth B4' ? 'selected' : ''}>Berth B4</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Operational Status</label>
                    <select class="form-control form-control-select" id="m-ship-status" required style="padding-left:14px;">
                        <option value="Arriving" ${v.status === 'Arriving' ? 'selected' : ''}>Arriving</option>
                        <option value="In Port" ${v.status === 'In Port' ? 'selected' : ''}>In Port</option>
                        <option value="Departing" ${v.status === 'Departing' ? 'selected' : ''}>Departing</option>
                        <option value="Maintenance" ${v.status === 'Maintenance' ? 'selected' : ''}>Maintenance</option>
                    </select>
                </div>
            </div>
        </form>
    `, `
        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveEditedVessel()">Save Changes</button>
    `);
}

function saveEditedVessel() {
    const id = document.getElementById("m-edit-ship-id").value;
    let vessels = DB.get("vessels") || [];
    const idx = vessels.findIndex(v => v.id === id);
    if (idx === -1) return;

    const name = document.getElementById("m-ship-name").value;
    const imo = document.getElementById("m-ship-imo").value;
    const company = document.getElementById("m-ship-company").value;
    const captain = document.getElementById("m-ship-captain").value;
    const cargoType = document.getElementById("m-ship-cargotype").value;
    const arrival = document.getElementById("m-ship-arrival").value;
    const departure = document.getElementById("m-ship-departure").value;
    const status = document.getElementById("m-ship-status").value;
    const berth = document.getElementById("m-ship-berth").value;

    vessels[idx] = { id, name, imo, company, captain, cargoType, arrival, departure, status, berth };
    DB.set("vessels", vessels);
    
    // Auto-update Berth assignments DB
    let berths = DB.get("berths") || [];
    berths.forEach(b => {
        if (b.assignedVessel === name && b.id !== berth) {
            b.assignedVessel = "";
            b.status = "Available";
            b.utilization = 0;
        }
        if (b.id === berth) {
            b.assignedVessel = name;
            b.status = status === "In Port" ? "Occupied" : (status === "Arriving" ? "Reserved" : "Available");
            b.utilization = status === "In Port" ? 80 : 10;
        }
    });
    DB.set("berths", berths);

    DB.addAuditLog(currentUser.email, `Updated vessel info for: ${name}`);
    closeModal();
    renderVessels();
    triggerNotification("Vessel Updated", `Vessel ${name} specifications saved.`);
}

function deleteVessel(id) {
    if (!confirm("Are you sure you want to remove this vessel from schedules?")) return;
    let vessels = DB.get("vessels") || [];
    const v = vessels.find(item => item.id === id);
    if (!v) return;

    vessels = vessels.filter(item => item.id !== id);
    DB.set("vessels", vessels);
    DB.addAuditLog(currentUser.email, `Deleted vessel: ${v.name}`);
    renderVessels();
}

// -------------------------------------------------------------
// 7. BERTH LOGICS & MAPPING OVERLAY
// -------------------------------------------------------------

function renderBerths() {
    const berths = DB.get("berths") || [];
    const container = document.getElementById("berths-grid-container");
    container.innerHTML = "";

    let occupiedCount = 0;
    let availCount = 0;
    let mntCount = 0;

    berths.forEach(b => {
        let displayClass = "status-available";
        let badgeClass = "badge-available";
        if (b.status === "Occupied") {
            displayClass = "status-occupied";
            badgeClass = "badge-occupied";
            occupiedCount++;
        } else if (b.status === "Reserved") {
            displayClass = "status-reserved";
            badgeClass = "badge-reserved";
            occupiedCount++;
        } else if (b.status === "Maintenance") {
            displayClass = "status-maintenance";
            badgeClass = "badge-maintenance";
            mntCount++;
        } else {
            availCount++;
        }

        container.innerHTML += `
            <div class="berth-card ${displayClass}" onclick="openBerthActionModal('${b.id}')">
                <div class="berth-header">
                    <span class="berth-name">${b.id}</span>
                    <span class="berth-badge ${badgeClass}">${b.status}</span>
                </div>
                <div class="berth-vessel-info">
                    <strong>Vessel:</strong> ${b.assignedVessel || "None"}
                </div>
                <div class="berth-cargo-info">
                    <strong>Max Draft:</strong> ${b.maxDraft}m
                </div>
                <div style="font-size:0.75rem; margin-top:8px;">Occupancy Level:</div>
                <div class="berth-utilization-bar">
                    <div class="berth-utilization-progress" style="width: ${b.utilization}%;"></div>
                </div>
            </div>
        `;
    });

    // Draw Berth Chart
    initChart("berthChart", "doughnut", {
        labels: ["Occupied/Reserved", "Available", "Under Maintenance"],
        datasets: [{
            data: [occupiedCount, availCount, mntCount],
            backgroundColor: ["#ef4444", "#10b981", "#6366f1"],
            borderColor: "rgba(255, 255, 255, 0.1)"
        }]
    }, {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom', labels: { color: '#cbd5e1' } } }
    });
}

function openBerthActionModal(berthId) {
    const berths = DB.get("berths") || [];
    const b = berths.find(item => item.id === berthId);
    if (!b) return;

    const vessels = DB.get("vessels") || [];
    const unassignedVessels = vessels.filter(v => v.berth === "Unassigned" || v.berth === "");

    let vesselOptions = `<option value="">-- Clear / Remove Vessel --</option>`;
    unassignedVessels.forEach(v => {
        vesselOptions += `<option value="${v.name}">${v.name} (${v.cargoType})</option>`;
    });

    showModal(`Manage Berth space: ${b.id}`, `
        <div style="font-size:0.9rem; margin-bottom:16px;">
            <p><strong>Current Status:</strong> <span style="text-transform:uppercase;">${b.status}</span></p>
            <p><strong>Assigned Vessel:</strong> ${b.assignedVessel || "None"}</p>
        </div>
        <form id="berth-allocation-form">
            <div class="form-group">
                <label class="form-label">Reassign Vessel</label>
                <select class="form-control form-control-select" id="b-alloc-vessel" style="padding-left:14px;">
                    ${vesselOptions}
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Set Berth Status</label>
                <select class="form-control form-control-select" id="b-alloc-status" style="padding-left:14px;">
                    <option value="Available" ${b.status === 'Available' ? 'selected' : ''}>Available</option>
                    <option value="Occupied" ${b.status === 'Occupied' ? 'selected' : ''}>Occupied</option>
                    <option value="Reserved" ${b.status === 'Reserved' ? 'selected' : ''}>Reserved</option>
                    <option value="Maintenance" ${b.status === 'Maintenance' ? 'selected' : ''}>Maintenance Mode</option>
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Utilization Level (%)</label>
                <input type="number" class="form-control" id="b-alloc-utilization" style="padding-left:14px;" value="${b.utilization}" max="100" min="0">
            </div>
        </form>
    `, `
        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveBerthAllocation('${b.id}')">Save Allocations</button>
    `);
}

function saveBerthAllocation(berthId) {
    const vesselName = document.getElementById("b-alloc-vessel").value;
    const status = document.getElementById("b-alloc-status").value;
    const util = parseInt(document.getElementById("b-alloc-utilization").value) || 0;

    let berths = DB.get("berths") || [];
    let vessels = DB.get("vessels") || [];
    const bIdx = berths.findIndex(item => item.id === berthId);
    if (bIdx === -1) return;

    const oldVessel = berths[bIdx].assignedVessel;

    // Reset old assigned vessel
    if (oldVessel) {
        const ovIdx = vessels.findIndex(v => v.name === oldVessel);
        if (ovIdx !== -1) {
            vessels[ovIdx].berth = "Unassigned";
        }
    }

    // Set new vessel assignment
    if (vesselName) {
        berths[bIdx].assignedVessel = vesselName;
        berths[bIdx].status = "Occupied";
        berths[bIdx].utilization = util || 80;

        const nvIdx = vessels.findIndex(v => v.name === vesselName);
        if (nvIdx !== -1) {
            vessels[nvIdx].berth = berthId;
            vessels[nvIdx].status = "In Port";
        }
    } else {
        berths[bIdx].assignedVessel = "";
        berths[bIdx].status = status;
        berths[bIdx].utilization = status === "Available" ? 0 : util;
    }

    DB.set("berths", berths);
    DB.set("vessels", vessels);
    DB.addAuditLog(currentUser.email, `Modified Berth Allocation details for ${berthId}`);
    closeModal();
    renderBerths();
    triggerNotification("Berth Layout Changed", `Berth ${berthId} configuration updated.`);
}

// -------------------------------------------------------------
// 8. CARGO LOGISTICS MANAGEMENT
// -------------------------------------------------------------

function renderCargo() {
    const cargo = DB.get("cargo") || [];
    const tbody = document.querySelector("#cargo-table tbody");
    tbody.innerHTML = "";

    cargo.forEach(c => {
        let customsBadge = "badge-orange";
        if (c.customsStatus === "Approved") customsBadge = "badge-green";
        else if (c.customsStatus === "Rejected") customsBadge = "badge-red";

        tbody.innerHTML += `
            <tr>
                <td><strong>${c.id}</strong></td>
                <td>${c.desc}</td>
                <td>${c.weight} Tons</td>
                <td>${c.owner}</td>
                <td>${c.destination}</td>
                <td>${c.warehouseSec}</td>
                <td><span class="status-badge ${customsBadge}"><i data-lucide="circle"></i> ${c.customsStatus}</span></td>
                <td>${c.handlingStatus}</td>
                <td>
                    <button class="btn btn-outline btn-sm" onclick="openEditCargoModal('${c.id}')"><i data-lucide="edit-2"></i> Update</button>
                </td>
            </tr>
        `;
    });
    lucide.createIcons();
}

function filterCargo() {
    const q = document.getElementById("cargo-search-input").value.toLowerCase();
    const filter = document.getElementById("cargo-status-filter").value;
    const cargo = DB.get("cargo") || [];
    const tbody = document.querySelector("#cargo-table tbody");
    tbody.innerHTML = "";

    cargo.forEach(c => {
        const matchesQ = c.desc.toLowerCase().includes(q) || c.owner.toLowerCase().includes(q) || c.destination.toLowerCase().includes(q) || c.id.toLowerCase().includes(q);
        const matchesStatus = filter === "All" || c.customsStatus === filter;

        if (matchesQ && matchesStatus) {
            let customsBadge = "badge-orange";
            if (c.customsStatus === "Approved") customsBadge = "badge-green";
            else if (c.customsStatus === "Rejected") customsBadge = "badge-red";

            tbody.innerHTML += `
                <tr>
                    <td><strong>${c.id}</strong></td>
                    <td>${c.desc}</td>
                    <td>${c.weight} Tons</td>
                    <td>${c.owner}</td>
                    <td>${c.destination}</td>
                    <td>${c.warehouseSec}</td>
                    <td><span class="status-badge ${customsBadge}"><i data-lucide="circle"></i> ${c.customsStatus}</span></td>
                    <td>${c.handlingStatus}</td>
                    <td>
                        <button class="btn btn-outline btn-sm" onclick="openEditCargoModal('${c.id}')"><i data-lucide="edit-2"></i> Update</button>
                    </td>
                </tr>
            `;
        }
    });
    lucide.createIcons();
}

function openAddCargoModal() {
    showModal("Register New Cargo Manifest", `
        <form id="cargo-add-form">
            <div class="form-group">
                <label class="form-label">Cargo Description</label>
                <input class="form-control" type="text" id="m-cargo-desc" placeholder="Liquid gas / Electronics pallets" required style="padding-left:14px;">
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">Weight (Tons)</label>
                    <input class="form-control" type="number" id="m-cargo-weight" placeholder="24" required style="padding-left:14px;">
                </div>
                <div class="form-group">
                    <label class="form-label">Owner Company</label>
                    <input class="form-control" type="text" id="m-cargo-owner" placeholder="DHL Global" required style="padding-left:14px;">
                </div>
            </div>
            <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">Destination</label>
                    <input class="form-control" type="text" id="m-cargo-dest" placeholder="Warehouse B" required style="padding-left:14px;">
                </div>
                <div class="form-group">
                    <label class="form-label">Warehouse Area</label>
                    <select class="form-control form-control-select" id="m-cargo-wh" required style="padding-left:14px;">
                        <option value="Section A">Section A (General)</option>
                        <option value="Section B">Section B (Chemicals)</option>
                        <option value="Section C">Section C (Cold Storage)</option>
                        <option value="Section D">Section D (Ro-Ro)</option>
                        <option value="Section E">Section E (Liquids)</option>
                        <option value="Section F">Section F (Dry Bulk)</option>
                    </select>
                </div>
            </div>
        </form>
    `, `
        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveNewCargo()">Register Cargo</button>
    `);
}

function saveNewCargo() {
    const desc = document.getElementById("m-cargo-desc").value;
    const weight = parseFloat(document.getElementById("m-cargo-weight").value);
    const owner = document.getElementById("m-cargo-owner").value;
    const destination = document.getElementById("m-cargo-dest").value;
    const warehouseSec = document.getElementById("m-cargo-wh").value;

    if (!desc || !weight || !owner || !destination) {
        alert("Please compile all fields.");
        return;
    }

    let cargo = DB.get("cargo") || [];
    const newC = {
        id: `CRG-${Math.floor(200 + Math.random() * 800)}`,
        desc, weight, owner, destination, warehouseSec,
        customsStatus: "Pending",
        handlingStatus: "On Vessel"
    };

    cargo.push(newC);
    DB.set("cargo", cargo);
    DB.addAuditLog(currentUser.email, `Created cargo manifest record: ${newC.id}`);
    closeModal();
    renderCargo();
    triggerNotification("Cargo Logged", `Manifest ${newC.id} initialized for customs check.`);
}

function openEditCargoModal(cargoId) {
    const cargo = DB.get("cargo") || [];
    const c = cargo.find(item => item.id === cargoId);
    if (!c) return;

    showModal(`Update Cargo Handling Status: ${c.id}`, `
        <form>
            <div class="form-group">
                <label class="form-label">Customs Authorization</label>
                <select class="form-control form-control-select" id="m-cargo-edit-customs" style="padding-left:14px;">
                    <option value="Pending" ${c.customsStatus === 'Pending' ? 'selected' : ''}>Pending</option>
                    <option value="Approved" ${c.customsStatus === 'Approved' ? 'selected' : ''}>Approved</option>
                    <option value="Rejected" ${c.customsStatus === 'Rejected' ? 'selected' : ''}>Rejected</option>
                </select>
            </div>
            <div class="form-group">
                <label class="form-label">Handling Status</label>
                <select class="form-control form-control-select" id="m-cargo-edit-handling" style="padding-left:14px;">
                    <option value="On Vessel" ${c.handlingStatus === 'On Vessel' ? 'selected' : ''}>On Vessel</option>
                    <option value="Unloading" ${c.handlingStatus === 'Unloading' ? 'selected' : ''}>Unloading</option>
                    <option value="Offloaded" ${c.handlingStatus === 'Offloaded' ? 'selected' : ''}>Offloaded</option>
                    <option value="In Warehouse" ${c.handlingStatus === 'In Warehouse' ? 'selected' : ''}>In Warehouse</option>
                    <option value="Outbound" ${c.handlingStatus === 'Outbound' ? 'selected' : ''}>Outbound</option>
                    <option value="Detained" ${c.handlingStatus === 'Detained' ? 'selected' : ''}>Detained</option>
                </select>
            </div>
        </form>
    `, `
        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveEditedCargo('${c.id}')">Save Changes</button>
    `);
}

function saveEditedCargo(cargoId) {
    const customs = document.getElementById("m-cargo-edit-customs").value;
    const handling = document.getElementById("m-cargo-edit-handling").value;

    let cargo = DB.get("cargo") || [];
    const idx = cargo.findIndex(item => item.id === cargoId);
    if (idx === -1) return;

    cargo[idx].customsStatus = customs;
    cargo[idx].handlingStatus = handling;

    // If handling is In Warehouse, add occupancy in corresponding Warehouse
    if (handling === "In Warehouse") {
        let whs = DB.get("warehouses") || [];
        const whIdx = whs.findIndex(w => w.id === cargo[idx].warehouseSec);
        if (whIdx !== -1) {
            whs[whIdx].occupied = Math.min(whs[whIdx].capacity, whs[whIdx].occupied + cargo[idx].weight);
            DB.set("warehouses", whs);
        }
    }

    DB.set("cargo", cargo);
    DB.addAuditLog(currentUser.email, `Updated customs/handling status for cargo ${cargoId}`);
    closeModal();
    renderCargo();
}

// -------------------------------------------------------------
// 9. CONTAINER TELEMETRY & RFID SCANNING
// -------------------------------------------------------------

function renderContainers() {
    // Fill search dropdown or elements if needed
}

function searchContainer() {
    const rfid = document.getElementById("container-search-input").value.trim().toUpperCase();
    if (!rfid) {
        alert("Please provide a valid Container ID.");
        return;
    }

    // Dynamic Mock Container generator depending on ID
    const hashVal = rfid.split("").reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const weight = (hashVal % 25) + 5;
    const sections = ["Section A", "Section B", "Section C", "Section D"];
    const section = sections[hashVal % sections.length];
    const trucks = ["TRK-001", "TRK-002", "TRK-003", "None"];
    const truck = trucks[hashVal % trucks.length];

    document.getElementById("no-container-searched").style.display = "none";
    document.getElementById("container-tracking-result").style.display = "block";

    document.getElementById("container-display-id").innerText = rfid;
    document.getElementById("container-display-owner").innerText = "Maritime Alliance Shipping";
    document.getElementById("container-display-weight").innerText = weight + " Tons";
    document.getElementById("container-display-truck").innerText = truck;
    document.getElementById("container-display-warehouse").innerText = section;

    // QR Code generation
    const canvas = document.getElementById("container-qr-canvas");
    QRCode.toCanvas(canvas, rfid, { width: 140, margin: 1 }, function (error) {
        if (error) console.error(error);
    });

    // Populate timeline events
    const timeline = document.getElementById("container-timeline");
    timeline.innerHTML = `
        <div class="timeline-event active">
            <div class="timeline-title">Container Stacked in Warehouse (${section})</div>
            <div class="timeline-time">Today, 14:24 PM</div>
        </div>
        <div class="timeline-event">
            <div class="timeline-title">Customs Clearance Completed</div>
            <div class="timeline-time">Yesterday, 10:15 AM</div>
        </div>
        <div class="timeline-event">
            <div class="timeline-title">Offloaded from Vessel (Atlantic Cruiser)</div>
            <div class="timeline-time">Yesterday, 04:30 AM</div>
        </div>
        <div class="timeline-event">
            <div class="timeline-title">Vessel Arrived & Port Entry Logs Checked</div>
            <div class="timeline-time">Yesterday, 02:00 AM</div>
        </div>
    `;
}

// -------------------------------------------------------------
// 10. WAREHOUSE MANAGEMENT GRID
// -------------------------------------------------------------

function renderWarehouses() {
    const whs = DB.get("warehouses") || [];
    const container = document.getElementById("warehouses-map-container");
    container.innerHTML = "";

    const damageSelect = document.getElementById("damage-cargo-select");
    const cargo = DB.get("cargo") || [];
    
    // Clear & fill select options
    damageSelect.innerHTML = `<option value="">-- Choose Cargo Item --</option>`;
    cargo.forEach(c => {
        damageSelect.innerHTML += `<option value="${c.id}">${c.id} - ${c.desc} (${c.owner})</option>`;
    });

    whs.forEach(w => {
        const occupancyPct = Math.round((w.occupied / w.capacity) * 100);
        let statusText = "Normal operations";
        let statusColor = "var(--text-muted)";
        if (w.damagedItems > 0) {
            statusText = `${w.damagedItems} Damaged Goods flagged`;
            statusColor = "var(--color-occupied)";
        }

        container.innerHTML += `
            <div class="warehouse-section-card" onclick="inspectWarehouse('${w.id}')">
                <div class="section-map-header">
                    <span class="section-label">${w.id}</span>
                    <span class="section-capacity">${w.occupied} / ${w.capacity} Tons</span>
                </div>
                <div class="capacity-slider-outer">
                    <div class="capacity-slider-inner" style="width: ${occupancyPct}%;"></div>
                    <div class="capacity-slider-text">${occupancyPct}% Filled</div>
                </div>
                <div class="damaged-goods-indicator" style="color: ${statusColor};">
                    <i data-lucide="alert-octagon" style="width:14px;"></i>
                    <span>${statusText}</span>
                </div>
            </div>
        `;
    });
    lucide.createIcons();
}

function inspectWarehouse(whId) {
    const whs = DB.get("warehouses") || [];
    const w = whs.find(item => item.id === whId);
    if (!w) return;

    showModal(`Warehouse Audit Log - ${w.id}`, `
        <div style="font-size:0.9rem;">
            <p style="margin-bottom:8px;"><strong>Location Category:</strong> ${w.label}</p>
            <p style="margin-bottom:8px;"><strong>Total Capacity Limit:</strong> ${w.capacity} Tons</p>
            <p style="margin-bottom:8px;"><strong>Current Allocated Goods Weight:</strong> ${w.occupied} Tons</p>
            <p style="margin-bottom:14px;"><strong>Active Damaged Items Audit:</strong> ${w.damagedItems} flagged cases</p>
            
            <div class="berth-utilization-bar" style="height:12px; margin-bottom:20px;">
                <div class="berth-utilization-progress" style="width: ${(w.occupied/w.capacity)*100}%;"></div>
            </div>

            <button class="btn btn-outline btn-sm" onclick="triggerCleanDamaged('${w.id}')"><i data-lucide="check-check"></i> Clear Damage Flag Records</button>
        </div>
    `, `
        <button class="btn btn-primary" onclick="closeModal()">Close Audit</button>
    `);
}

function reportDamagedGoods(e) {
    e.preventDefault();
    const cargoId = document.getElementById("damage-cargo-select").value;
    const severity = document.getElementById("damage-severity").value;
    const notes = document.getElementById("damage-notes").value;

    if (!cargoId) {
        alert("Please pick a Cargo item.");
        return;
    }

    const cargo = DB.get("cargo") || [];
    const cItem = cargo.find(c => c.id === cargoId);
    if (!cItem) return;

    let warehouses = DB.get("warehouses") || [];
    const whIdx = warehouses.findIndex(w => w.id === cItem.warehouseSec);
    if (whIdx !== -1) {
        warehouses[whIdx].damagedItems += 1;
        DB.set("warehouses", warehouses);
    }

    DB.addAuditLog(currentUser.email, `Logged Damaged Goods in ${cItem.warehouseSec} (Severity: ${severity}). Details: ${notes}`);
    alert("Damage logged to warehouse inventory audit file.");
    document.getElementById("damage-report-form").reset();
    renderWarehouses();
    triggerNotification("Damage Logged", `Goods damaged report created for ${cargoId}`);
}

function triggerCleanDamaged(whId) {
    let whs = DB.get("warehouses") || [];
    const idx = whs.findIndex(w => w.id === whId);
    if (idx !== -1) {
        whs[idx].damagedItems = 0;
        DB.set("warehouses", whs);
    }
    DB.addAuditLog(currentUser.email, `Cleared damaged items count for warehouse ${whId}`);
    closeModal();
    renderWarehouses();
}

// -------------------------------------------------------------
// 11. CUSTOMS CLEARANCE QUEUE & REVIEW
// -------------------------------------------------------------

let selectedCustomsCargoId = null;

function renderCustoms() {
    const cargo = DB.get("cargo") || [];
    const tbody = document.getElementById("customs-queue-table-body");
    tbody.innerHTML = "";

    const pendingCargo = cargo.filter(c => c.customsStatus === "Pending");

    if (pendingCargo.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">Customs queues are empty.</td></tr>`;
        return;
    }

    pendingCargo.forEach(c => {
        tbody.innerHTML += `
            <tr>
                <td><strong>${c.id}</strong></td>
                <td>${c.owner}</td>
                <td>$${c.weight * 120} USD</td>
                <td><span class="status-badge badge-orange"><i data-lucide="clock"></i> Pending review</span></td>
                <td>
                    <button class="btn btn-primary btn-sm" onclick="reviewCustomsManifest('${c.id}')"><i data-lucide="eye"></i> Review</button>
                </td>
            </tr>
        `;
    });
    lucide.createIcons();
}

function reviewCustomsManifest(cargoId) {
    selectedCustomsCargoId = cargoId;
    const cargo = DB.get("cargo") || [];
    const c = cargo.find(item => item.id === cargoId);
    if (!c) return;

    document.getElementById("customs-preview-empty").style.display = "none";
    document.getElementById("customs-preview-content").style.display = "block";

    const docText = `
==================================================
        PORT CUSTOMS REGULATORY AUTHORITY
              SHIPPING DECLARATION
==================================================
REFERENCE NO:     ${c.id}
MANIFEST DATE:    ${new Date().toLocaleDateString()}
DECLARANT AGENT:  ${c.owner}
PORT OF ORIGIN:   Rotterdam Terminal, NL
PORT OF DEST:     NavisPort Terminals, US

CARGO SPECIFICATION:
--------------------
DESCRIPTION:      ${c.desc}
GROSS WEIGHT:     ${c.weight} Metric Tons
DECLARED VALUE:   $${c.weight * 120} USD
WAREHOUSE TARGET: ${c.warehouseSec}

REGULATORY STATUS: [PENDING INSPECTION APPROVAL]
--------------------------------------------------
THE CARGO LISTED ABOVE IS CERTIFIED FOR SECURITY SCREENING
IN COMPLIANCE WITH MARITIME CUSTOMS LOGISTICS ACT SECTION 4A.
    `;
    document.getElementById("customs-manifest-text").innerText = docText;
}

function approveCustoms() {
    if (!selectedCustomsCargoId) return;
    let cargo = DB.get("cargo") || [];
    const idx = cargo.findIndex(c => c.id === selectedCustomsCargoId);
    if (idx !== -1) {
        cargo[idx].customsStatus = "Approved";
        DB.set("cargo", cargo);
        DB.addAuditLog(currentUser.email, `Customs Approved & Cleared Cargo ${selectedCustomsCargoId}`);
        alert(`Cargo ${selectedCustomsCargoId} officially cleared for distribution.`);
        
        // Reset Customs view
        document.getElementById("customs-preview-empty").style.display = "block";
        document.getElementById("customs-preview-content").style.display = "none";
        selectedCustomsCargoId = null;

        renderCustoms();
        triggerNotification("Customs Cleared", `Cargo has been approved by Customs Officer.`);
    }
}

function rejectCustoms() {
    if (!selectedCustomsCargoId) return;
    let cargo = DB.get("cargo") || [];
    const idx = cargo.findIndex(c => c.id === selectedCustomsCargoId);
    if (idx !== -1) {
        cargo[idx].customsStatus = "Rejected";
        cargo[idx].handlingStatus = "Detained";
        DB.set("cargo", cargo);
        DB.addAuditLog(currentUser.email, `Customs Rejected & Detained Cargo ${selectedCustomsCargoId}`);
        alert(`Cargo ${selectedCustomsCargoId} rejected and moved to Detention block.`);
        
        // Reset Customs view
        document.getElementById("customs-preview-empty").style.display = "block";
        document.getElementById("customs-preview-content").style.display = "none";
        selectedCustomsCargoId = null;

        renderCustoms();
        triggerNotification("Customs REJECTED", `Cargo ${selectedCustomsCargoId} has been rejected.`, true);
    }
}

function requestCustomsDetails() {
    if (!selectedCustomsCargoId) return;
    alert("Request for additional documentations has been transmitted to consignee.");
    DB.addAuditLog(currentUser.email, `Request additional document info for Cargo ${selectedCustomsCargoId}`);
}

// -------------------------------------------------------------
// 12. TRUCK SCHEDULING
// -------------------------------------------------------------

function renderTrucks() {
    const trucks = DB.get("trucks") || [];
    const tbody = document.querySelector("#truck-table tbody");
    tbody.innerHTML = "";

    trucks.forEach(t => {
        let gateBadge = "badge-orange";
        if (t.gateStatus === "Verified") gateBadge = "badge-green";

        tbody.innerHTML += `
            <tr>
                <td><strong>${t.driver}</strong></td>
                <td>${t.plate}</td>
                <td>${t.slot}</td>
                <td>${t.cargoId}</td>
                <td><span class="status-badge ${gateBadge}"><i data-lucide="circle"></i> ${t.gateStatus}</span></td>
                <td>
                    <button class="btn btn-outline btn-sm" onclick="printGatePass('${t.gatePassId}')"><i data-lucide="printer"></i> Pass Details</button>
                </td>
            </tr>
        `;
    });
    lucide.createIcons();
}

function openAddTruckModal() {
    const cargo = DB.get("cargo") || [];
    let cargoOptions = "";
    cargo.forEach(c => {
        cargoOptions += `<option value="${c.id}">${c.id} - ${c.desc}</option>`;
    });

    showModal("Register Driver Access Slot", `
        <form id="truck-slot-form">
            <div class="form-group">
                <label class="form-label">Driver Name</label>
                <input class="form-control" type="text" id="m-truck-driver" placeholder="Marcus Aurelius" required style="padding-left:14px;">
            </div>
            <div class="form-group">
                <label class="form-label">License Plate Number</label>
                <input class="form-control" type="text" id="m-truck-plate" placeholder="CA-209B" required style="padding-left:14px;">
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">Assigned Cargo</label>
                    <select class="form-control form-control-select" id="m-truck-cargo" required style="padding-left:14px;">
                        ${cargoOptions}
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Gate Access Hour Slot</label>
                    <select class="form-control form-control-select" id="m-truck-slot" required style="padding-left:14px;">
                        <option value="08:00 - 09:00">08:00 - 09:00</option>
                        <option value="10:00 - 11:00">10:00 - 11:00</option>
                        <option value="12:00 - 13:00">12:00 - 13:00</option>
                        <option value="14:00 - 15:00">14:00 - 15:00</option>
                        <option value="16:00 - 17:00">16:00 - 17:00</option>
                    </select>
                </div>
            </div>
        </form>
    `, `
        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveTruckSlot()">Register Slot</button>
    `);
}

function saveTruckSlot() {
    const driver = document.getElementById("m-truck-driver").value;
    const plate = document.getElementById("m-truck-plate").value;
    const cargoId = document.getElementById("m-truck-cargo").value;
    const slot = document.getElementById("m-truck-slot").value;

    if (!driver || !plate || !cargoId || !slot) {
        alert("All fields are mandatory.");
        return;
    }

    let trucks = DB.get("trucks") || [];
    const newT = {
        id: `TRK-${Math.floor(100 + Math.random() * 900)}`,
        driver, plate, slot, cargoId,
        gatePassId: `GP-${Math.floor(1000000 + Math.random() * 9000000)}`,
        gateStatus: "Unused"
    };

    trucks.push(newT);
    DB.set("trucks", trucks);
    DB.addAuditLog(currentUser.email, `Booked truck delivery slot for Driver ${driver} on ${plate}`);
    closeModal();
    renderTrucks();
}

function printGatePass(gatePassId) {
    const trucks = DB.get("trucks") || [];
    const t = trucks.find(item => item.gatePassId === gatePassId);
    if (!t) return;

    showModal("Gate Terminal Pass Printout", `
        <div style="text-align:center; padding:16px; background-color: white; color: black; border-radius:8px;">
            <h3 style="font-family:'Outfit',sans-serif; margin-bottom:8px;">PORT ENTRY GATE PASS</h3>
            <div style="display:flex; justify-content:center; margin-bottom:12px;">
                <canvas id="m-gate-pass-qr"></canvas>
            </div>
            <div style="font-family:monospace; text-align:left; font-size:0.85rem; border-top:1px dashed #ccc; padding-top:12px;">
                <div><strong>PASS ID:</strong> ${t.gatePassId}</div>
                <div><strong>DRIVER:</strong>  ${t.driver}</div>
                <div><strong>VEHICLE:</strong> ${t.plate}</div>
                <div><strong>SLOT:</strong>    ${t.slot}</div>
                <div><strong>CARGO REF:</strong> ${t.cargoId}</div>
            </div>
        </div>
    `, `
        <button class="btn btn-secondary" onclick="closeModal()">Close</button>
        <button class="btn btn-primary" onclick="alert('Sent to Terminal Gate Printer queue.')">Print Pass</button>
    `);

    // Render pass QR code
    setTimeout(() => {
        const canvas = document.getElementById("m-gate-pass-qr");
        if (canvas) {
            QRCode.toCanvas(canvas, t.gatePassId, { width: 130, margin: 1 });
        }
    }, 100);
}

// -------------------------------------------------------------
// 13. GATE CONTROLLER & SCANNER SIMULATION
// -------------------------------------------------------------

function renderGates() {
    const logs = DB.get("gateLogs") || [];
    const tbody = document.getElementById("gate-logs-body");
    tbody.innerHTML = "";

    if (logs.length === 0) {
        tbody.innerHTML = `<tr><td colspan="5" style="text-align:center; color:var(--text-muted);">No logs registered today.</td></tr>`;
        return;
    }

    logs.forEach(l => {
        let valBadge = l.status === "Approved" ? "badge-green" : "badge-red";
        tbody.innerHTML += `
            <tr>
                <td>${new Date(l.timestamp).toLocaleTimeString()}</td>
                <td><strong>${l.plate}</strong></td>
                <td>${l.driver}</td>
                <td>${l.direction}</td>
                <td><span class="status-badge ${valBadge}"><i data-lucide="circle"></i> ${l.status}</span></td>
            </tr>
        `;
    });
    lucide.createIcons();
}

function triggerGateScan() {
    const code = document.getElementById("scanner-pass-code").value.trim();
    if (!code) {
        alert("Please input a barcode or gate pass ID code to scan.");
        return;
    }

    // Play scanner laser animation
    const laser = document.getElementById("scanner-laser");
    laser.style.display = "block";
    document.getElementById("scanner-feed-text").innerText = "SCANNING BARCODE...";

    setTimeout(() => {
        laser.style.display = "none";
        verifyGatePassCode(code);
    }, 1500);
}

function verifyGatePassCode(code) {
    let trucks = DB.get("trucks") || [];
    const tIdx = trucks.findIndex(item => item.gatePassId === code);

    const logList = DB.get("gateLogs") || [];
    
    if (tIdx === -1) {
        document.getElementById("scanner-feed-text").innerHTML = `<span style="color:red;">ACCESS REJECTED: INVALID PASS CODE</span>`;
        // Log rejection
        logList.unshift({
            timestamp: new Date().toISOString(),
            plate: "UNKNOWN",
            driver: "Unknown Driver",
            direction: "Entry Attempt",
            status: "Rejected"
        });
        DB.set("gateLogs", logList);
        DB.addAuditLog("Gate Terminal", `Access Rejected for Pass ID: ${code}`);
        renderGates();
        triggerNotification("GATE ACCESS INTRUDER", `Access attempt rejected with invalid pass ID ${code}`, true);
        return;
    }

    const truck = trucks[tIdx];
    
    // Check if slot cargo has customs clearance!
    const cargo = DB.get("cargo") || [];
    const cargoItem = cargo.find(c => c.id === truck.cargoId);
    
    if (cargoItem && cargoItem.customsStatus !== "Approved") {
        document.getElementById("scanner-feed-text").innerHTML = `<span style="color:orange;">ACCESS BLOCK: CARGO CUSTOMS PENDING</span>`;
        logList.unshift({
            timestamp: new Date().toISOString(),
            plate: truck.plate,
            driver: truck.driver,
            direction: "Entry Blocked",
            status: "Customs Hold"
        });
        DB.set("gateLogs", logList);
        DB.addAuditLog("Gate Terminal", `Access Blocked for ${truck.plate}. Customs cargo ${truck.cargoId} is not approved.`);
        renderGates();
        triggerNotification("Gate Entry Blocked", `Truck ${truck.plate} blocked due to customs hold.`, true);
        return;
    }

    // Pass valid!
    trucks[tIdx].gateStatus = "Verified";
    DB.set("trucks", trucks);

    document.getElementById("scanner-feed-text").innerHTML = `<span style="color:lightgreen;">ACCESS GRANTED: GATE OPEN</span>`;
    
    logList.unshift({
        timestamp: new Date().toISOString(),
        plate: truck.plate,
        driver: truck.driver,
        direction: "Entry",
        status: "Approved"
    });
    DB.set("gateLogs", logList);
    DB.addAuditLog("Gate Terminal", `Granted entry access to driver: ${truck.driver} (${truck.plate})`);
    
    // Clear Input
    document.getElementById("scanner-pass-code").value = "";
    
    renderGates();
    triggerNotification("Gate Entry Approved", `Truck driver ${truck.driver} entered gate.`);
}

// -------------------------------------------------------------
// 14. EMPLOYEE MANAGEMENT LOGIC
// -------------------------------------------------------------

function renderEmployees() {
    const employees = DB.get("employees") || [];
    const tbody = document.querySelector("#employees-table tbody");
    tbody.innerHTML = "";

    employees.forEach(e => {
        let badge = e.attendance === "Present" ? "badge-green" : "badge-orange";
        tbody.innerHTML += `
            <tr>
                <td><strong>${e.id}</strong></td>
                <td>${e.name}</td>
                <td>${e.role}</td>
                <td>${e.department}</td>
                <td>${e.shift}</td>
                <td><span class="status-badge ${badge}"><i data-lucide="circle"></i> ${e.attendance}</span></td>
                <td>${e.phone}</td>
                <td>
                    <button class="btn btn-outline btn-sm" onclick="toggleAttendance('${e.id}')"><i data-lucide="clock"></i> Clock</button>
                    <button class="btn btn-danger btn-sm" onclick="removeEmployee('${e.id}')"><i data-lucide="trash"></i></button>
                </td>
            </tr>
        `;
    });
    lucide.createIcons();
}

function filterEmployees() {
    const q = document.getElementById("employee-search-input").value.toLowerCase();
    const employees = DB.get("employees") || [];
    const tbody = document.querySelector("#employees-table tbody");
    tbody.innerHTML = "";

    employees.forEach(e => {
        if (e.name.toLowerCase().includes(q) || e.role.toLowerCase().includes(q) || e.department.toLowerCase().includes(q) || e.id.toLowerCase().includes(q)) {
            let badge = e.attendance === "Present" ? "badge-green" : "badge-orange";
            tbody.innerHTML += `
                <tr>
                    <td><strong>${e.id}</strong></td>
                    <td>${e.name}</td>
                    <td>${e.role}</td>
                    <td>${e.department}</td>
                    <td>${e.shift}</td>
                    <td><span class="status-badge ${badge}"><i data-lucide="circle"></i> ${e.attendance}</span></td>
                    <td>${e.phone}</td>
                    <td>
                        <button class="btn btn-outline btn-sm" onclick="toggleAttendance('${e.id}')"><i data-lucide="clock"></i> Clock</button>
                        <button class="btn btn-danger btn-sm" onclick="removeEmployee('${e.id}')"><i data-lucide="trash"></i></button>
                    </td>
                </tr>
            `;
        }
    });
    lucide.createIcons();
}

function openAddEmployeeModal() {
    showModal("Register New Port Employee", `
        <form id="employee-add-form">
            <div class="form-group">
                <label class="form-label">Employee Name</label>
                <input class="form-control" type="text" id="m-emp-name" placeholder="John Miller" required style="padding-left:14px;">
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">Operational Role</label>
                    <input class="form-control" type="text" id="m-emp-role" placeholder="Crane Operator" required style="padding-left:14px;">
                </div>
                <div class="form-group">
                    <label class="form-label">Department</label>
                    <select class="form-control form-control-select" id="m-emp-dept" required style="padding-left:14px;">
                        <option value="Berth Operations">Berth Operations</option>
                        <option value="Customs Regulatory">Customs Regulatory</option>
                        <option value="Logistics Storage">Logistics Storage</option>
                        <option value="Cargo Handling">Cargo Handling</option>
                    </select>
                </div>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">Shift Schedule</label>
                    <select class="form-control form-control-select" id="m-emp-shift" required style="padding-left:14px;">
                        <option value="Day Shift">Day Shift</option>
                        <option value="Night Shift">Night Shift</option>
                        <option value="Off Duty">Off Duty</option>
                    </select>
                </div>
                <div class="form-group">
                    <label class="form-label">Contact Number</label>
                    <input class="form-control" type="text" id="m-emp-phone" placeholder="+1 555-9081" required style="padding-left:14px;">
                </div>
            </div>
        </form>
    `, `
        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveEmployee()">Register Staff</button>
    `);
}

function saveEmployee() {
    const name = document.getElementById("m-emp-name").value;
    const role = document.getElementById("m-emp-role").value;
    const department = document.getElementById("m-emp-dept").value;
    const shift = document.getElementById("m-emp-shift").value;
    const phone = document.getElementById("m-emp-phone").value;

    if (!name || !role || !phone) {
        alert("Please complete required properties.");
        return;
    }

    let employees = DB.get("employees") || [];
    const newE = {
        id: `EMP-${Math.floor(400 + Math.random() * 90)}`,
        name, role, department, shift, phone,
        attendance: "Absent"
    };

    employees.push(newE);
    DB.set("employees", employees);
    DB.addAuditLog(currentUser.email, `Created employee files for: ${name}`);
    closeModal();
    renderEmployees();
}

function toggleAttendance(empId) {
    let employees = DB.get("employees") || [];
    const idx = employees.findIndex(e => e.id === empId);
    if (idx === -1) return;

    const currentAtt = employees[idx].attendance;
    employees[idx].attendance = currentAtt === "Present" ? "Absent" : "Present";
    DB.set("employees", employees);
    DB.addAuditLog(currentUser.email, `Clocked attendance for employee ${employees[idx].name} to: ${employees[idx].attendance}`);
    renderEmployees();
}

function removeEmployee(empId) {
    if (!confirm("Remove employee credentials files from database?")) return;
    let employees = DB.get("employees") || [];
    const empName = employees.find(e => e.id === empId)?.name;
    employees = employees.filter(e => e.id !== empId);
    DB.set("employees", employees);
    DB.addAuditLog(currentUser.email, `Deleted employee data file: ${empName}`);
    renderEmployees();
}

// -------------------------------------------------------------
// 15. BILLING & INVOICING MODULE
// -------------------------------------------------------------

function renderBilling() {
    const invoices = DB.get("billing") || [];
    const tbody = document.querySelector("#billing-table tbody");
    tbody.innerHTML = "";

    invoices.forEach(i => {
        let statusBadge = "badge-orange";
        if (i.status === "Paid") statusBadge = "badge-green";
        else if (i.status === "Overdue") statusBadge = "badge-red";

        tbody.innerHTML += `
            <tr>
                <td><strong>${i.id}</strong></td>
                <td>${i.owner}</td>
                <td>${i.vessel}</td>
                <td>$${i.handling} USD</td>
                <td>$${i.total} USD</td>
                <td>${i.due}</td>
                <td><span class="status-badge ${statusBadge}"><i data-lucide="circle"></i> ${i.status}</span></td>
                <td>
                    <button class="btn btn-outline btn-sm" onclick="viewInvoicePDF('${i.id}')"><i data-lucide="file-text"></i> Invoice</button>
                    ${i.status !== 'Paid' ? `<button class="btn btn-primary btn-sm" onclick="openPaymentGateway('${i.id}')"><i data-lucide="credit-card"></i> Pay</button>` : ''}
                </td>
            </tr>
        `;
    });
    lucide.createIcons();
}

function openGenerateInvoiceModal() {
    const vessels = DB.get("vessels") || [];
    let vesselOptions = `<option value="Unassigned">Unassigned / General Cargo</option>`;
    vessels.forEach(v => {
        vesselOptions += `<option value="${v.name}">${v.name}</option>`;
    });

    showModal("Generate Custom Port invoice", `
        <form id="invoice-gen-form">
            <div class="form-group">
                <label class="form-label">Client / Consignee Owner</label>
                <input class="form-control" type="text" id="m-inv-owner" placeholder="Shell Trading Co." required style="padding-left:14px;">
            </div>
            <div class="form-group">
                <label class="form-label">Associated Vessel Reference</label>
                <select class="form-control form-control-select" id="m-inv-vessel" required style="padding-left:14px;">
                    ${vesselOptions}
                </select>
            </div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
                <div class="form-group">
                    <label class="form-label">Berth handling Tariffs ($)</label>
                    <input class="form-control" type="number" id="m-inv-handling" placeholder="1500" required style="padding-left:14px;">
                </div>
                <div class="form-group">
                    <label class="form-label">Storage & Demurrage Charges ($)</label>
                    <input class="form-control" type="number" id="m-inv-total" placeholder="3200" required style="padding-left:14px;">
                </div>
            </div>
            <div class="form-group">
                <label class="form-label">Payment Due Date</label>
                <input class="form-control" type="date" id="m-inv-due" required style="padding-left:14px;">
            </div>
        </form>
    `, `
        <button class="btn btn-secondary" onclick="closeModal()">Cancel</button>
        <button class="btn btn-primary" onclick="saveGeneratedInvoice()">Generate Invoice</button>
    `);
}

function saveGeneratedInvoice() {
    const owner = document.getElementById("m-inv-owner").value;
    const vessel = document.getElementById("m-inv-vessel").value;
    const handling = parseFloat(document.getElementById("m-inv-handling").value) || 0;
    const storage = parseFloat(document.getElementById("m-inv-total").value) || 0;
    const due = document.getElementById("m-inv-due").value;

    if (!owner || !due) {
        alert("Consignee Owner and Due Date are required.");
        return;
    }

    let invoices = DB.get("billing") || [];
    const newI = {
        id: `INV-${Math.floor(800 + Math.random() * 90)}`,
        owner, vessel, handling,
        total: handling + storage,
        due,
        status: "Unpaid"
    };

    invoices.push(newI);
    DB.set("billing", invoices);
    DB.addAuditLog(currentUser.email, `Created billing invoice: ${newI.id} total $${newI.total}`);
    closeModal();
    renderBilling();
}

function viewInvoicePDF(invId) {
    const invoices = DB.get("billing") || [];
    const inv = invoices.find(item => item.id === invId);
    if (!inv) return;

    showModal(`Port Service Bill Receipt: ${inv.id}`, `
        <div style="background-color: white; color: black; padding: 30px; border-radius: 8px; font-family:'Courier New', monospace;">
            <div style="text-align:center; margin-bottom: 20px;">
                <h2 style="font-family:'Outfit',sans-serif; margin-bottom: 4px;">NAVISPORT LOGISTICS</h2>
                <div style="font-size:0.75rem;">100 Terminals Gate Way, Marine Harbor</div>
            </div>
            
            <div style="display:flex; justify-content:space-between; margin-bottom:20px; font-size:0.8rem; border-bottom:1px solid #eee; padding-bottom:12px;">
                <div>
                    <div><strong>BILL TO:</strong></div>
                    <div>${inv.owner}</div>
                </div>
                <div style="text-align:right;">
                    <div><strong>INVOICE NO:</strong> ${inv.id}</div>
                    <div><strong>DUE DATE:</strong> ${inv.due}</div>
                </div>
            </div>

            <table style="width:100%; border-collapse:collapse; font-size:0.8rem; margin-bottom:20px;">
                <thead>
                    <tr style="border-bottom:2px solid #333; text-align:left;">
                        <th style="padding:6px 0;">Description</th>
                        <th style="text-align:right; padding:6px 0;">Total</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td style="padding:8px 0;">Vessel Docking & Berth Handlings Ref (${inv.vessel})</td>
                        <td style="text-align:right; padding:8px 0;">$${inv.handling}.00 USD</td>
                    </tr>
                    <tr style="border-bottom:1px solid #eee;">
                        <td style="padding:8px 0;">Silo Storage & Demurrage Fees</td>
                        <td style="text-align:right; padding:8px 0;">$${inv.total - inv.handling}.00 USD</td>
                    </tr>
                    <tr style="font-weight:bold; font-size:0.95rem;">
                        <td style="padding:12px 0;">GRAND TOTAL DUE:</td>
                        <td style="text-align:right; padding:12px 0;">$${inv.total}.00 USD</td>
                    </tr>
                </tbody>
            </table>

            <div style="font-size:0.7rem; color:#666; text-align:center; border-top:1px dashed #ccc; padding-top:12px;">
                Thank you for utilizing NavisPort Terminals Services. Bill status is officially marked as <strong>${inv.status.toUpperCase()}</strong>.
            </div>
        </div>
    `, `
        <button class="btn btn-secondary" onclick="closeModal()">Close Window</button>
        <button class="btn btn-primary" onclick="alert('Print signal dispatched.')">Print / Save PDF</button>
    `);
}

function openPaymentGateway(invId) {
    const invoices = DB.get("billing") || [];
    const inv = invoices.find(item => item.id === invId);
    if (!inv) return;

    showModal("Port Gateway secure Payment Checkout", `
        <div style="font-size:0.9rem;">
            <p style="margin-bottom:14px;">Paying total amount due: <strong>$${inv.total} USD</strong> for Invoice: <strong>${inv.id}</strong></p>
            
            <form id="checkout-form" style="text-align:left;">
                <div class="form-group">
                    <label class="form-label">Name on Credit Card</label>
                    <input class="form-control" type="text" required placeholder="Captain Miller" style="padding-left:14px;">
                </div>
                <div class="form-group">
                    <label class="form-label">Credit Card Number</label>
                    <input class="form-control" type="text" required placeholder="4111 2222 3333 4444" style="padding-left:14px;" maxlength="19">
                </div>
                <div style="display:grid; grid-template-columns: 1fr 1fr; gap:12px;">
                    <div class="form-group">
                        <label class="form-label">Expiration (MM/YY)</label>
                        <input class="form-control" type="text" required placeholder="12/29" style="padding-left:14px;" maxlength="5">
                    </div>
                    <div class="form-group">
                        <label class="form-label">CVV Secure Code</label>
                        <input class="form-control" type="password" required placeholder="•••" style="padding-left:14px;" maxlength="3">
                    </div>
                </div>
            </form>
        </div>
    `, `
        <button class="btn btn-secondary" onclick="closeModal()">Cancel Checkout</button>
        <button class="btn btn-primary" onclick="processPayment('${inv.id}')">Submit Secure Payment</button>
    `);
}

function processPayment(invId) {
    let invoices = DB.get("billing") || [];
    const idx = invoices.findIndex(item => item.id === invId);
    if (idx === -1) return;

    invoices[idx].status = "Paid";
    DB.set("billing", invoices);
    DB.addAuditLog(currentUser.email, `Cleared payment checkout for Invoice ${invId}`);
    alert("Payment authorized and receipt printed.");
    closeModal();
    renderBilling();
    triggerNotification("Payment Verified", `Invoice ${invId} marked as fully paid.`);
}

// -------------------------------------------------------------
// 16. REPORTS & ANALYTICS VIEWS
// -------------------------------------------------------------

function renderReports() {
    const invoices = DB.get("billing") || [];
    const paidSum = invoices.filter(i => i.status === 'Paid').reduce((sum, i) => sum + i.total, 0);
    document.getElementById("reports-total-rev").innerText = `$${paidSum.toLocaleString()}`;

    // Load reports chart
    initChart("reportsChart", "bar", {
        labels: ["Berth Handlings", "Silo Storages", "Customs Inspection Taxes", "Gate Toll Fees"],
        datasets: [{
            label: "Allocated Monthly Revenues ($)",
            data: [paidSum * 0.45, paidSum * 0.35, paidSum * 0.15, paidSum * 0.05],
            backgroundColor: ["#00ebc7", "#00b4d8", "#6366f1", "#f59e0b"]
        }]
    }, {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#cbd5e1' } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#cbd5e1' } }
        }
    });
}

function exportDataCSV() {
    const cargo = DB.get("cargo") || [];
    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "CargoID,Description,Weight(Tons),Owner,Destination,Warehouse,CustomsStatus,HandlingStatus\r\n";
    
    cargo.forEach(c => {
        let row = `"${c.id}","${c.desc}",${c.weight},"${c.owner}","${c.destination}","${c.warehouseSec}","${c.customsStatus}","${c.handlingStatus}"`;
        csvContent += row + "\r\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `navisport_cargo_report_${new Date().toISOString().slice(0,10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    DB.addAuditLog(currentUser.email, "Exported cargo log dataset to CSV.");
}

function simulatePDFPrint() {
    alert("Compiling report components to document view...");
    window.print();
}

// -------------------------------------------------------------
// 17. SYSTEM SETTINGS
// -------------------------------------------------------------

function renderSettings() {
    const users = DB.get("users") || [];
    const tbody = document.getElementById("settings-users-body");
    tbody.innerHTML = "";

    users.forEach(u => {
        tbody.innerHTML += `
            <tr>
                <td><strong>${u.email}</strong></td>
                <td>${u.name}</td>
                <td>${u.role}</td>
            </tr>
        `;
    });
}

function exportDatabaseJSON() {
    const keys = ["users", "vessels", "berths", "cargo", "warehouses", "trucks", "employees", "billing", "notifications", "audit"];
    let backup = {};
    keys.forEach(k => {
        backup[k] = DB.get(k);
    });

    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(backup, null, 2));
    const link = document.createElement("a");
    link.setAttribute("href", dataStr);
    link.setAttribute("download", "navisport_db_backup.json");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    DB.addAuditLog(currentUser.email, "Downloaded complete database backup.");
}

function triggerDatabaseRestore() {
    document.getElementById("db-restore-input").click();
}

function handleRestoreDatabase(e) {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function(evt) {
        try {
            const data = JSON.parse(evt.target.result);
            const keys = ["users", "vessels", "berths", "cargo", "warehouses", "trucks", "employees", "billing", "notifications", "audit"];
            keys.forEach(k => {
                if (data[k]) {
                    DB.set(k, data[k]);
                }
            });
            alert("Database successfully restored! Reloading system components.");
            DB.addAuditLog(currentUser.email, "Restored database from file backup.");
            window.location.reload();
        } catch (err) {
            alert("Error parsing JSON backup file.");
        }
    };
    reader.readAsText(file);
}

// -------------------------------------------------------------
// 18. AI OPERATIONS ENGINES (SMART FEATURES)
// -------------------------------------------------------------

function renderAI() {
    // Populate predictions chart
    initChart("aiPredictionChart", "line", {
        labels: ["Wk 1", "Wk 2", "Wk 3", "Wk 4"],
        datasets: [{
            label: "Predicted Cargo Vol (Tons)",
            data: [4200, 4800, 5100, 5600],
            borderColor: "#6366f1",
            backgroundColor: "rgba(99, 102, 241, 0.1)",
            fill: true
        }]
    }, {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { display: false } },
        scales: {
            x: { grid: { display: false }, ticks: { color: '#64748b' } },
            y: { grid: { color: 'rgba(255, 255, 255, 0.05)' }, ticks: { color: '#64748b' } }
        }
    });

    // Populate AI anomalies logs
    const container = document.getElementById("ai-anomaly-logs");
    container.innerHTML = `
        <div class="prediction-card anomaly-alert">
            <div class="prediction-header">
                <span class="anomaly-alert-title"><i data-lucide="alert-triangle"></i> Cargo Weight Anomaly</span>
                <span style="font-size:0.75rem; color:var(--text-muted);">2 hrs ago</span>
            </div>
            <p style="font-size:0.8rem; color:var(--text-secondary);">
                Vessel Oceanic Explorer offloaded cargo block CRG-201 with measured weight variation of +4.2 Tons against declared shipping line manifests.
            </p>
        </div>
        <div class="prediction-card anomaly-alert">
            <div class="prediction-header">
                <span class="anomaly-alert-title"><i data-lucide="alert-triangle"></i> Out of Shift Gate Access</span>
                <span style="font-size:0.75rem; color:var(--text-muted);">4 hrs ago</span>
            </div>
            <p style="font-size:0.8rem; color:var(--text-secondary);">
                Truck TX-928A attempted entry checkpoint scan with slot schedule outside active shift parameters. Access automatically halted.
            </p>
        </div>
    `;
    lucide.createIcons();
}

function optimizeBerthsAI() {
    alert("Running optimization algorithms...\nAnalysing vessel draught, cargo crane speeds, and berth layouts.");
    
    let berths = DB.get("berths") || [];
    let vessels = DB.get("vessels") || [];
    let unassigned = vessels.filter(v => v.berth === "Unassigned" || v.berth === "");

    if (unassigned.length === 0) {
        alert("AI Optimizer: No unassigned vessels waiting in roads.");
        return;
    }

    // Auto assign first unassigned ship to first available berth
    const firstShip = unassigned[0];
    const availBerth = berths.find(b => b.status === "Available" && b.maxDraft >= 14);

    if (availBerth) {
        // Reallocate
        const bIdx = berths.findIndex(b => b.id === availBerth.id);
        const vIdx = vessels.findIndex(v => v.id === firstShip.id);

        berths[bIdx].assignedVessel = firstShip.name;
        berths[bIdx].status = "Reserved";
        berths[bIdx].utilization = 80;
        
        vessels[vIdx].berth = availBerth.id;
        vessels[vIdx].status = "Arriving";

        DB.set("berths", berths);
        DB.set("vessels", vessels);
        DB.addAuditLog("AI Engine", `Berth Optimizer AI allocated ${firstShip.name} to ${availBerth.id} to minimize queue wait by 25%.`);
        
        alert(`AI Optimization Completed!\nAssigned vessel ${firstShip.name} to ${availBerth.id}.`);
        triggerNotification("AI Optimizer Event", `Vessel ${firstShip.name} optimized to ${availBerth.id}.`);
    } else {
        alert("AI Optimizer: No available deepwater berths suitable for arrival size.");
    }
}

function runWeatherSchedulerAI() {
    alert("Fetching live meteorological telemetry...\nFlags: High Winds (22kn), Storm Front approaching from South-West.");
    DB.addAuditLog("AI Engine", "Recalculated vessel queue schedules based on sea states and winds.");
    alert("AI Weather Adjuster:\nDelayed vessel 'Atlantic Monarch' arrival slot by 2.5 hours to avoid high wind gusts.");
    triggerNotification("AI Schedule Alert", "Atlantic Monarch arrival shifted +2.5hrs due to sea waves forecasts.", true);
}

// -------------------------------------------------------------
// 19. TERMINAL NOTIFICATIONS HUB & SOUND ENGINE
// -------------------------------------------------------------

// Web Audio API synth Sound Generator for alert notification
function playNotificationSound(isWarning = false) {
    const chk = document.getElementById("settings-audio-alerts");
    if (chk && !chk.checked) return;

    try {
        const AudioContext = window.AudioContext || window.webkitAudioContext;
        const ctx = new AudioContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        
        osc.connect(gain);
        gain.connect(ctx.destination);
        
        if (isWarning) {
            // Alarm sound
            osc.frequency.setValueAtTime(440, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.3);
            gain.gain.setValueAtTime(0.2, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.4);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.4);
        } else {
            // Success chirp
            osc.frequency.setValueAtTime(600, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);
            osc.start(ctx.currentTime);
            osc.stop(ctx.currentTime + 0.2);
        }
    } catch (e) {
        console.warn("AudioContext block by user interaction constraints.");
    }
}

function triggerNotification(title, desc, isWarning = false) {
    let notifs = DB.get("notifications") || [];
    const newN = {
        id: `NTF-${Math.floor(10 + Math.random() * 90)}`,
        title, desc,
        time: "Just now",
        read: false
    };

    notifs.unshift(newN);
    DB.set("notifications", notifs);
    
    // Play alert sound
    playNotificationSound(isWarning);
    
    // Update visual count badge
    updateNotificationBadge();
    
    if (document.getElementById("notif-drawer").classList.contains("active")) {
        renderNotificationDrawerList();
    }
}

function updateNotificationBadge() {
    const notifs = DB.get("notifications") || [];
    const unread = notifs.filter(n => !n.read).length;
    
    const badge = document.getElementById("notif-badge-count");
    if (unread > 0) {
        badge.innerText = unread;
        badge.style.display = "flex";
    } else {
        badge.style.display = "none";
    }
}

function toggleNotifDrawer() {
    const drawer = document.getElementById("notif-drawer");
    drawer.classList.toggle("active");
    if (drawer.classList.contains("active")) {
        renderNotificationDrawerList();
    }
}

function renderNotificationDrawerList() {
    const notifs = DB.get("notifications") || [];
    const container = document.getElementById("notif-drawer-list");
    container.innerHTML = "";

    if (notifs.length === 0) {
        container.innerHTML = `<div style="text-align:center; padding:30px; color:var(--text-muted);">No alerts.</div>`;
        return;
    }

    notifs.forEach(n => {
        container.innerHTML += `
            <div class="notif-item ${n.read ? '' : 'unread'}" onclick="markNotificationAsRead('${n.id}')">
                <div class="notif-item-title">${n.title}</div>
                <div class="notif-item-desc">${n.desc}</div>
                <div class="notif-item-time">${n.time}</div>
            </div>
        `;
    });
}

function markNotificationAsRead(id) {
    let notifs = DB.get("notifications") || [];
    const idx = notifs.findIndex(n => n.id === id);
    if (idx !== -1) {
        notifs[idx].read = true;
        DB.set("notifications", notifs);
        updateNotificationBadge();
        renderNotificationDrawerList();
    }
}

function markAllNotificationsAsRead() {
    let notifs = DB.get("notifications") || [];
    notifs.forEach(n => n.read = true);
    DB.set("notifications", notifs);
    updateNotificationBadge();
    renderNotificationDrawerList();
}

// -------------------------------------------------------------
// 20. GENERAL MODAL CONTROLLER
// -------------------------------------------------------------

function showModal(title, bodyHTML, footerHTML) {
    document.getElementById("port-modal-title").innerText = title;
    document.getElementById("port-modal-body").innerHTML = bodyHTML;
    document.getElementById("port-modal-footer").innerHTML = footerHTML;
    
    document.getElementById("port-modal-overlay").classList.add("active");
    lucide.createIcons();
}

function closeModal() {
    document.getElementById("port-modal-overlay").classList.remove("active");
}

// -------------------------------------------------------------
// 21. CUSTOM LIGHT/DARK THEME SWITCHER
// -------------------------------------------------------------

function toggleTheme() {
    const body = document.body;
    body.classList.toggle("light-theme");
    const isLight = body.classList.contains("light-theme");
    localStorage.setItem("light_theme_enabled", isLight);
    
    // Rerender active chart to fit theme backgrounds
    if (activeModule === 'dashboard') renderDashboard();
    else if (activeModule === 'berths') renderBerths();
    else if (activeModule === 'reports') renderReports();
    else if (activeModule === 'ai') renderAI();
}

function loadThemePreference() {
    const isLight = localStorage.getItem("light_theme_enabled") === "true";
    if (isLight) {
        document.body.classList.add("light-theme");
    } else {
        document.body.classList.remove("light-theme");
    }
}

// -------------------------------------------------------------
// 22. WINDOW ONLOAD INITIALIZER
// -------------------------------------------------------------

window.onload = function() {
    initDatabase();
    loadThemePreference();
    checkSession();
    updateNotificationBadge();
};
