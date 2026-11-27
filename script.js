const STORAGE_KEY = "somatrack_v3";
const THEME_KEY = "somatrack_theme";

function getTodayISO() {
    const d = new Date();
    const offset = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - offset).toISOString().split("T")[0];
}

function futureDate(daysFromToday) {
    const d = new Date();
    d.setDate(d.getDate() + daysFromToday);
    const offset = d.getTimezoneOffset() * 60000;
    return new Date(d.getTime() - offset).toISOString().split("T")[0];
}

function parseChecklist(reqString) {
    return reqString
        .split(",")
        .map(item => item.trim())
        .filter(Boolean)
        .map(text => ({ text, done: false }));
}

const seedOpportunities = [
    {
        id: 1,
        title: "Garissa County Bursary Fund 2026/2027",
        org: "Garissa County Education Board",
        category: "Bursary",
        region: "Garissa County",
        level: "University",
        deadline: futureDate(6),
        req: "Student ID / Admission Letter, National ID, Ward Administrator Verification",
        checklist: [
            { text: "Student ID / Admission Letter", done: true },
            { text: "National ID", done: true },
            { text: "Ward Administrator Verification", done: false }
        ],
        link: "Sub-County Education Office / eCitizen Portal",
        saved: true,
        stage: "Preparing Docs",
        notes: "Visit Township Ward Admin office before Thursday 10 AM for stamp.",
        custom: false
    },
    {
        id: 2,
        title: "PLP Software Development Scholarship",
        org: "Power Learn Project Africa",
        category: "Tech Bootcamp",
        region: "National / Online",
        level: "Youth / Out of School",
        deadline: futureDate(12),
        req: "Kenyan Youth (18–35 yrs), Smartphone/Laptop access, Basic Digital Literacy",
        checklist: [
            { text: "Kenyan Youth (18–35 yrs)", done: true },
            { text: "Smartphone/Laptop access", done: true },
            { text: "Basic Digital Literacy", done: true }
        ],
        link: "https://powerlearnprojectafrica.org",
        saved: false,
        stage: "Submitted",
        notes: "Submitted online application. Awaiting aptitude assessment link.",
        custom: false
    },
    {
        id: 3,
        title: "Equity Wings to Fly & Elimu Scholarship",
        org: "Equity Group Foundation",
        category: "Scholarship",
        region: "National / Online",
        level: "Secondary",
        deadline: futureDate(3),
        req: "KCPE/KJSEA Results Slip, Chief Recommendation, Financial Need Proof",
        checklist: [
            { text: "KCPE/KJSEA Results Slip", done: true },
            { text: "Chief Recommendation", done: false },
            { text: "Financial Need Proof", done: false }
        ],
        link: "Nearest Equity Bank Branch (Garissa)",
        saved: true,
        stage: "Preparing Docs",
        notes: "",
        custom: false
    },
    {
        id: 4,
        title: "County ICT & Public Service Attachment",
        org: "Garissa County Public Service Board",
        category: "Internship",
        region: "Garissa County",
        level: "University",
        deadline: futureDate(18),
        req: "Continuing Diploma/Degree Student, University Introduction Letter, CV",
        checklist: [
            { text: "Continuing Diploma/Degree Student", done: true },
            { text: "University Introduction Letter", done: false },
            { text: "CV", done: true }
        ],
        link: "County HQ Human Resource Registry",
        saved: false,
        stage: "Not Started",
        notes: "",
        custom: false
    },
    {
        id: 5,
        title: "HELB Undergraduate Loan & Scholarship",
        org: "Higher Education Loans Board",
        category: "Scholarship",
        region: "National / Online",
        level: "University",
        deadline: futureDate(24),
        req: "KCSE Certificate, National ID, Parent/Guardian ID & M-Pesa Number",
        checklist: [
            { text: "KCSE Certificate", done: true },
            { text: "National ID", done: true },
            { text: "Parent/Guardian ID & M-Pesa Number", done: false }
        ],
        link: "https://hef.co.ke",
        saved: false,
        stage: "Not Started",
        notes: "",
        custom: false
    },
    {
        id: 6,
        title: "NG-CDF Garissa Township Bursary",
        org: "Garissa Township NG-CDF Committee",
        category: "Bursary",
        region: "Garissa County",
        level: "TVET / Diploma",
        deadline: futureDate(4),
        req: "Voter Card / Parent ID, Fee Structure, School ID, Chief Stamp",
        checklist: [
            { text: "Voter Card / Parent ID", done: true },
            { text: "Fee Structure", done: false },
            { text: "School ID", done: true },
            { text: "Chief Stamp", done: false }
        ],
        link: "NG-CDF Constituency Office, Garissa Town",
        saved: true,
        stage: "Preparing Docs",
        notes: "",
        custom: false
    },
    {
        id: 7,
        title: "Presidential Digital Talent Programme (PDTP)",
        org: "ICT Authority Kenya",
        category: "Internship",
        region: "National / Online",
        level: "University",
        deadline: futureDate(15),
        req: "ICT/Engineering Degree (Last 2 Yrs), Academic Transcripts, National ID",
        checklist: [
            { text: "ICT/Engineering Degree (Last 2 Yrs)", done: false },
            { text: "Academic Transcripts", done: false },
            { text: "National ID", done: true }
        ],
        link: "https://digitalent.go.ke",
        saved: false,
        stage: "Not Started",
        notes: "",
        custom: false
    },
    {
        id: 8,
        title: "KCB Foundation 2Jiajiri Youth TVET Scholarship",
        org: "KCB Foundation",
        category: "Tech Bootcamp",
        region: "National / Online",
        level: "TVET / Diploma",
        deadline: futureDate(9),
        req: "Kenyan Youth (18–35 yrs), National ID, Passion for Agribusiness/Construction/Tech",
        checklist: [
            { text: "Kenyan Youth (18–35 yrs)", done: true },
            { text: "National ID", done: true },
            { text: "Passion for Agribusiness/Construction/Tech", done: false }
        ],
        link: "https://kcbgroup.com/foundation",
        saved: false,
        stage: "Not Started",
        notes: "",
        custom: false
    },
    {
        id: 9,
        title: "Safaricom Foundation TVET & Tech Scholarship",
        org: "Safaricom Foundation",
        category: "Scholarship",
        region: "National / Online",
        level: "TVET / Diploma",
        deadline: futureDate(20),
        req: "KCSE Certificate, TVET Admission Letter, Recommendation Letter",
        checklist: [
            { text: "KCSE Certificate", done: true },
            { text: "TVET Admission Letter", done: false },
            { text: "Recommendation Letter", done: false }
        ],
        link: "https://www.safaricomfoundation.org",
        saved: false,
        stage: "Not Started",
        notes: "",
        custom: false
    }
];

function migrateOpportunity(o) {
    const checklist = Array.isArray(o.checklist) && o.checklist.length > 0
        ? o.checklist
        : parseChecklist(o.req || "");
    const stage = o.stage || (o.applied ? "Submitted" : "Not Started");
    return {
        ...o,
        region: o.region || "National / Online",
        level: o.level || "University",
        checklist,
        stage,
        notes: o.notes || ""
    };
}

function loadOpportunities() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem("somatrack_v2");
        if (!raw) return seedOpportunities.map(migrateOpportunity);
        const parsed = JSON.parse(raw);
        return Array.isArray(parsed) && parsed.length > 0
            ? parsed.map(migrateOpportunity)
            : seedOpportunities.map(migrateOpportunity);
    } catch {
        return seedOpportunities.map(migrateOpportunity);
    }
}

let opportunities = loadOpportunities();
let activeModalId = null;

const save = () => localStorage.setItem(STORAGE_KEY, JSON.stringify(opportunities));

function showToast(msg) {
    const t = document.getElementById("toast");
    t.textContent = msg;
    t.classList.add("show");
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.remove("show"), 3000);
}

function escapeHTML(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
}

function formatApplyTarget(linkText) {
    const trimmed = linkText.trim();
    if (/^https?:\/\/\S+$/i.test(trimmed)) {
        const safeUrl = escapeHTML(trimmed);
        return `<a href="${safeUrl}" target="_blank" rel="noopener noreferrer">${safeUrl} ↗</a>`;
    }
    return escapeHTML(trimmed);
}

function getDaysRemaining(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(`${dateStr}T00:00:00`);
    return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
}

function getDeadlineBadge(dateStr) {
    const diffDays = getDaysRemaining(dateStr);
    if (diffDays < 0) return { text: "Closed", cls: "d-bad", closed: true, pct: 100, color: "#ef4444" };
    if (diffDays === 0) return { text: "Closes Today!", cls: "d-bad", closed: false, pct: 95, color: "#ef4444" };
    if (diffDays === 1) return { text: "1 day left", cls: "d-warn", closed: false, pct: 88, color: "#f59e0b" };
    if (diffDays <= 5) return { text: `${diffDays} days left`, cls: "d-warn", closed: false, pct: 75, color: "#f59e0b" };
    const pct = Math.max(15, Math.min(65, Math.round((30 - Math.min(diffDays, 30)) / 30 * 100)));
    return { text: `${diffDays} days left`, cls: "d-ok", closed: false, pct, color: "#10b981" };
}

function getReadiness(opp) {
    if (!opp.checklist || opp.checklist.length === 0) return 100;
    const doneCount = opp.checklist.filter(i => i.done).length;
    return Math.round((doneCount / opp.checklist.length) * 100);
}

function formatReadableDate(dateStr) {
    const d = new Date(`${dateStr}T00:00:00`);
    if (Number.isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-KE", { day: "numeric", month: "short", year: "numeric" });
}

function updateKPIs() {
    const openOpps = opportunities.filter(o => getDaysRemaining(o.deadline) >= 0);
    const soonOpps = openOpps.filter(o => getDaysRemaining(o.deadline) <= 5);
    const savedOpps = opportunities.filter(o => o.saved);
    const submittedOpps = opportunities.filter(o => o.stage === "Submitted" || o.stage === "Shortlisted / Awarded");

    const trackedPool = savedOpps.length > 0 ? savedOpps : opportunities;
    const avgReadiness = trackedPool.length > 0
        ? Math.round(trackedPool.reduce((acc, o) => acc + getReadiness(o), 0) / trackedPool.length)
        : 0;

    document.getElementById("saved-count").textContent = savedOpps.length;
    document.getElementById("applied-count").textContent = submittedOpps.length;

    document.getElementById("kpi-open").textContent = openOpps.length;
    document.getElementById("kpi-soon").textContent = soonOpps.length;
    document.getElementById("kpi-saved").textContent = savedOpps.length;
    document.getElementById("kpi-submitted").textContent = submittedOpps.length;
    document.getElementById("kpi-readiness").textContent = `${avgReadiness}%`;
}

function render() {
    updateKPIs();

    const query = document.getElementById("search-input").value.trim().toLowerCase();
    const cat = document.getElementById("category-filter").value;
    const region = document.getElementById("region-filter").value;
    const level = document.getElementById("level-filter").value;
    const sortBy = document.getElementById("sort-filter").value;
    const savedOnly = document.getElementById("saved-only").checked;
    const appliedOnly = document.getElementById("applied-only").checked;
    const hideClosed = document.getElementById("hide-closed").checked;

    let filtered = opportunities.filter(o => {
        const matchesText =
            o.title.toLowerCase().includes(query) ||
            o.org.toLowerCase().includes(query) ||
            o.req.toLowerCase().includes(query) ||
            (o.notes && o.notes.toLowerCase().includes(query));
        const matchesCat = cat === "All" || o.category === cat;
        const matchesRegion = region === "All" || o.region === region;
        const matchesLevel = level === "All" || o.level === level;
        const matchesSaved = !savedOnly || o.saved;
        const isSubmitted = o.stage === "Submitted" || o.stage === "Shortlisted / Awarded";
        const matchesApplied = !appliedOnly || isSubmitted;
        const matchesOpen = !hideClosed || getDaysRemaining(o.deadline) >= 0;
        return matchesText && matchesCat && matchesRegion && matchesLevel && matchesSaved && matchesApplied && matchesOpen;
    });

    filtered = [...filtered].sort((a, b) => {
        if (sortBy === "alpha") return a.title.localeCompare(b.title);
        if (sortBy === "newest") return b.id - a.id;
        if (sortBy === "readiness") return getReadiness(b) - getReadiness(a);
        return getDaysRemaining(a.deadline) - getDaysRemaining(b.deadline);
    });

    document.getElementById("results-count").textContent =
        `Showing ${filtered.length} of ${opportunities.length}`;

    const grid = document.getElementById("opp-grid");
    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="empty-state">
                <p><strong>No opportunities match your current filters.</strong></p>
                <p style="font-size:0.85rem; margin-top:0.3rem;">Try clearing your search or unchecking filter toggles.</p>
            </div>
        `;
        return;
    }

    grid.innerHTML = filtered.map(o => {
        const badge = getDeadlineBadge(o.deadline);
        const readiness = getReadiness(o);
        const stages = ["Not Started", "Preparing Docs", "Submitted", "Shortlisted / Awarded"];

        return `
            <article class="opp-card ${badge.closed ? "is-closed" : ""}" data-cat="${escapeHTML(o.category)}">
                <div>
                    <div class="card-top">
                        <div class="tag-cluster">
                            <span class="cat-tag">${escapeHTML(o.category)}</span>
                            <span class="meta-tag">${escapeHTML(o.region)}</span>
                            <span class="meta-tag">${escapeHTML(o.level)}</span>
                        </div>
                        <span class="deadline-badge ${badge.cls}">${badge.text}</span>
                    </div>
                    <h3>${escapeHTML(o.title)}</h3>
                    <div class="org-name">${escapeHTML(o.org)} • Due: ${formatReadableDate(o.deadline)}</div>
                    <div class="urgency-bar" title="Deadline urgency">
                        <div class="urgency-fill" style="width:${badge.pct}%; background:${badge.color};"></div>
                    </div>
                </div>

                <div class="req-box">
                    <div class="req-header">
                        <strong>Document Checklist</strong>
                        <span>${readiness}% Ready</span>
                    </div>
                    <ul class="inline-checklist">
                        ${o.checklist.map((item, idx) => `
                            <li>
                                <label>
                                    <input type="checkbox" data-toggle-doc="${o.id}:${idx}" ${item.done ? "checked" : ""}>
                                    <span>${escapeHTML(item.text)}</span>
                                </label>
                            </li>
                        `).join("")}
                    </ul>
                </div>

                <div class="apply-ref"><strong>How to Apply:</strong> ${formatApplyTarget(o.link)}</div>

                <div class="pipeline-row">
                    <label for="stage-${o.id}"><strong>Status:</strong></label>
                    <select id="stage-${o.id}" class="stage-select" data-stage-id="${o.id}">
                        ${stages.map(st => `<option value="${st}" ${o.stage === st ? "selected" : ""}>${st}</option>`).join("")}
                    </select>
                </div>

                <div class="card-actions">
                    <button type="button" class="btn-chip ${o.saved ? "saved" : ""}" data-save="${o.id}">
                        ${o.saved ? "★ Saved" : "☆ Save"}
                    </button>
                    <button type="button" class="btn-chip" data-open-modal="${o.id}">
                        📝 Notes (${o.notes ? "1" : "0"})
                    </button>
                    <button type="button" class="btn-chip btn-icon" data-ics="${o.id}" title="Download Calendar Reminder (.ics)">📅</button>
                    <button type="button" class="btn-chip btn-icon" data-share="${o.id}" title="Copy WhatsApp Summary">📤</button>
                    <button type="button" class="btn-chip btn-icon" data-edit="${o.id}" title="Edit Listing">✎</button>
                    ${o.custom ? `<button type="button" class="btn-chip btn-icon btn-delete" data-delete="${o.id}" title="Delete opportunity">✕</button>` : ""}
                </div>
            </article>
        `;
    }).join("");
}

function downloadICS(opp) {
    const reminderDate = new Date(`${opp.deadline}T09:00:00`);
    reminderDate.setDate(reminderDate.getDate() - 2);
    const pad = n => String(n).padStart(2, "0");
    const fmt = d => `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}T090000`;
    const dtStart = fmt(reminderDate);
    const dtEnd = `${reminderDate.getFullYear()}${pad(reminderDate.getMonth() + 1)}${pad(reminderDate.getDate())}T100000`;

    const icsContent = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//SomaTrack//Youth Opportunity Hub//EN",
        "BEGIN:VEVENT",
        `UID:somatrack-${opp.id}@somatrack.ke`,
        `DTSTAMP:${fmt(new Date())}Z`,
        `DTSTART:${dtStart}`,
        `DTEND:${dtEnd}`,
        `SUMMARY:Deadline Reminder: ${opp.title} (${opp.org})`,
        `DESCRIPTION:Final deadline is ${opp.deadline}. Requirements: ${opp.req}. Apply via: ${opp.link}`,
        "END:VEVENT",
        "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${opp.title.toLowerCase().replace(/[^a-z0-9]+/g, "-")}-reminder.ics`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Calendar reminder (.ics) downloaded!");
}

function copyWhatsAppSummary(opp) {
    const summary = `*${opp.title}* (${opp.category})\n` +
        `Sponsor: ${opp.org}\n` +
        `Region/Level: ${opp.region} • ${opp.level}\n` +
        `Deadline: ${formatReadableDate(opp.deadline)}\n` +
        `Requirements: ${opp.req}\n` +
        `How to Apply: ${opp.link}\n` +
        `— Shared via SomaTrack Youth Hub`;

    if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).then(() => {
            showToast("WhatsApp summary copied to clipboard!");
        }).catch(() => showToast("Could not copy automatically."));
    } else {
        showToast("Clipboard unavailable in this browser.");
    }
}

/* Modal Management */
function openDetailModal(id) {
    const opp = opportunities.find(o => o.id === id);
    if (!opp) return;
    activeModalId = id;

    document.getElementById("modal-cat").textContent = `${opp.category} • ${opp.region}`;
    document.getElementById("modal-title").textContent = opp.title;
    document.getElementById("modal-org").textContent = `${opp.org} • Due ${formatReadableDate(opp.deadline)}`;
    document.getElementById("modal-stage").value = opp.stage;
    document.getElementById("modal-notes").value = opp.notes || "";

    renderModalChecklist(opp);
    document.getElementById("detail-modal").classList.remove("hidden");
}

function renderModalChecklist(opp) {
    const readiness = getReadiness(opp);
    document.getElementById("modal-readiness-label").textContent = `${readiness}% Ready`;
    document.getElementById("modal-progress-bar").style.width = `${readiness}%`;

    const listEl = document.getElementById("modal-checklist");
    listEl.innerHTML = opp.checklist.map((item, idx) => `
        <li>
            <label>
                <input type="checkbox" data-modal-check="${idx}" ${item.done ? "checked" : ""}>
                <span>${escapeHTML(item.text)}</span>
            </label>
            <button type="button" class="btn-ghost" data-modal-remove-doc="${idx}" title="Remove document">✕</button>
        </li>
    `).join("");
}

function closeDetailModal() {
    if (activeModalId !== null) {
        const opp = opportunities.find(o => o.id === activeModalId);
        if (opp) {
            opp.stage = document.getElementById("modal-stage").value;
            opp.notes = document.getElementById("modal-notes").value.trim();
            save();
            render();
        }
    }
    activeModalId = null;
    document.getElementById("detail-modal").classList.add("hidden");
}

/* Edit Form Helper */
function startEditOpportunity(id) {
    const opp = opportunities.find(o => o.id === id);
    if (!opp) return;

    document.getElementById("f-edit-id").value = opp.id;
    document.getElementById("f-title").value = opp.title;
    document.getElementById("f-org").value = opp.org;
    document.getElementById("f-cat").value = opp.category;
    document.getElementById("f-date").value = opp.deadline;
    document.getElementById("f-region").value = opp.region;
    document.getElementById("f-level").value = opp.level;
    document.getElementById("f-req").value = opp.checklist.map(c => c.text).join(", ");
    document.getElementById("f-link").value = opp.link;

    document.getElementById("form-heading").textContent = "Edit Opportunity";
    document.getElementById("form-sub").textContent = "Update details or deadline for this listing.";
    document.getElementById("f-submit-btn").textContent = "Save Changes";
    document.getElementById("f-cancel-edit").classList.remove("hidden");
    document.getElementById("f-title").focus();
}

function resetSidebarForm() {
    document.getElementById("opp-form").reset();
    document.getElementById("f-edit-id").value = "";
    document.getElementById("f-date").min = getTodayISO();
    document.getElementById("form-heading").textContent = "Share an Opportunity";
    document.getElementById("form-sub").textContent = "Know an open bursary or youth training? Post it for students.";
    document.getElementById("f-submit-btn").textContent = "Publish Opportunity";
    document.getElementById("f-cancel-edit").classList.add("hidden");
}

function showFeedback(message, isError = false) {
    const el = document.getElementById("form-msg");
    el.textContent = message;
    el.className = `feedback ${isError ? "err" : "ok"}`;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => {
        el.textContent = "";
    }, 4000);
}

/* Event Listeners */
["search-input", "category-filter", "region-filter", "level-filter", "sort-filter", "saved-only", "applied-only", "hide-closed"].forEach(id => {
    const eventType = id === "search-input" ? "input" : "change";
    document.getElementById(id).addEventListener(eventType, render);
});

document.getElementById("opp-grid").addEventListener("click", e => {
    const target = e.target;
    if (target.dataset.save) {
        const id = Number(target.dataset.save);
        opportunities = opportunities.map(o => (o.id === id ? { ...o, saved: !o.saved } : o));
        save();
        render();
    } else if (target.dataset.openModal) {
        openDetailModal(Number(target.dataset.openModal));
    } else if (target.dataset.ics) {
        const opp = opportunities.find(o => o.id === Number(target.dataset.ics));
        if (opp) downloadICS(opp);
    } else if (target.dataset.share) {
        const opp = opportunities.find(o => o.id === Number(target.dataset.share));
        if (opp) copyWhatsAppSummary(opp);
    } else if (target.dataset.edit) {
        startEditOpportunity(Number(target.dataset.edit));
    } else if (target.dataset.delete) {
        const id = Number(target.dataset.delete);
        opportunities = opportunities.filter(o => o.id !== id);
        save();
        render();
        showToast("Opportunity deleted.");
    }
});

document.getElementById("opp-grid").addEventListener("change", e => {
    const target = e.target;
    if (target.dataset.toggleDoc) {
        const [oppIdStr, idxStr] = target.dataset.toggleDoc.split(":");
        const oppId = Number(oppIdStr);
        const idx = Number(idxStr);
        opportunities = opportunities.map(o => {
            if (o.id !== oppId) return o;
            const updatedChecklist = o.checklist.map((item, i) => i === idx ? { ...item, done: target.checked } : item);
            return { ...o, checklist: updatedChecklist };
        });
        save();
        render();
    } else if (target.dataset.stageId) {
        const oppId = Number(target.dataset.stageId);
        opportunities = opportunities.map(o => (o.id === oppId ? { ...o, stage: target.value } : o));
        save();
        render();
        showToast(`Status updated to "${target.value}"`);
    }
});

/* Detail Modal Events */
document.getElementById("modal-checklist").addEventListener("change", e => {
    if (e.target.dataset.modalCheck !== undefined && activeModalId !== null) {
        const idx = Number(e.target.dataset.modalCheck);
        const opp = opportunities.find(o => o.id === activeModalId);
        if (opp) {
            opp.checklist[idx].done = e.target.checked;
            save();
            renderModalChecklist(opp);
            render();
        }
    }
});

document.getElementById("modal-checklist").addEventListener("click", e => {
    if (e.target.dataset.modalRemoveDoc !== undefined && activeModalId !== null) {
        const idx = Number(e.target.dataset.modalRemoveDoc);
        const opp = opportunities.find(o => o.id === activeModalId);
        if (opp) {
            opp.checklist.splice(idx, 1);
            opp.req = opp.checklist.map(c => c.text).join(", ");
            save();
            renderModalChecklist(opp);
            render();
        }
    }
});

document.getElementById("add-doc-btn").addEventListener("click", () => {
    if (activeModalId === null) return;
    const input = document.getElementById("new-doc-input");
    const val = input.value.trim();
    if (!val) return;
    const opp = opportunities.find(o => o.id === activeModalId);
    if (opp) {
        opp.checklist.push({ text: val, done: false });
        opp.req = opp.checklist.map(c => c.text).join(", ");
        input.value = "";
        save();
        renderModalChecklist(opp);
        render();
    }
});

document.getElementById("modal-ics-btn").addEventListener("click", () => {
    const opp = opportunities.find(o => o.id === activeModalId);
    if (opp) downloadICS(opp);
});

document.getElementById("modal-share-btn").addEventListener("click", () => {
    const opp = opportunities.find(o => o.id === activeModalId);
    if (opp) copyWhatsAppSummary(opp);
});

document.getElementById("close-detail-modal").addEventListener("click", closeDetailModal);
document.getElementById("save-modal-btn").addEventListener("click", closeDetailModal);

/* Form Submit (Create or Edit) */
document.getElementById("opp-form").addEventListener("submit", e => {
    e.preventDefault();

    const editId = document.getElementById("f-edit-id").value;
    const title = document.getElementById("f-title").value.trim();
    const org = document.getElementById("f-org").value.trim();
    const category = document.getElementById("f-cat").value;
    const deadline = document.getElementById("f-date").value;
    const region = document.getElementById("f-region").value;
    const level = document.getElementById("f-level").value;
    const req = document.getElementById("f-req").value.trim();
    const link = document.getElementById("f-link").value.trim();

    if (!title || !org || !deadline || !req || !link) {
        showFeedback("Please fill in all required fields.", true);
        return;
    }

    if (!editId && getDaysRemaining(deadline) < 0) {
        showFeedback("Deadline date cannot be in the past.", true);
        return;
    }

    if (editId) {
        const numId = Number(editId);
        opportunities = opportunities.map(o => {
            if (o.id !== numId) return o;
            const prevDoneMap = new Map(o.checklist.map(c => [c.text.toLowerCase(), c.done]));
            const updatedChecklist = parseChecklist(req).map(item => ({
                text: item.text,
                done: prevDoneMap.get(item.text.toLowerCase()) || false
            }));
            return { ...o, title, org, category, deadline, region, level, req, checklist: updatedChecklist, link };
        });
        save();
        resetSidebarForm();
        showFeedback("Opportunity updated!");
        render();
        return;
    }

    opportunities.unshift({
        id: Date.now(),
        title,
        org,
        category,
        region,
        level,
        deadline,
        req,
        checklist: parseChecklist(req),
        link,
        saved: true,
        stage: "Not Started",
        notes: "",
        custom: true
    });

    save();
    resetSidebarForm();
    showFeedback("Opportunity published and bookmarked!");
    render();
});

document.getElementById("f-cancel-edit").addEventListener("click", resetSidebarForm);

/* Theme Toggle */
function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    document.getElementById("theme-toggle").textContent = theme === "dark" ? "☀️ Light" : "🌙 Dark";
}

document.getElementById("theme-toggle").addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme") || "light";
    applyTheme(current === "dark" ? "light" : "dark");
});

/* Backup & Export Modal */
document.getElementById("backup-btn").addEventListener("click", () => {
    document.getElementById("backup-modal").classList.remove("hidden");
});

document.getElementById("close-backup-modal").addEventListener("click", () => {
    document.getElementById("backup-modal").classList.add("hidden");
});

document.getElementById("export-json-btn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(opportunities, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `somatrack-backup-${getTodayISO()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("JSON backup downloaded!");
});

document.getElementById("export-csv-btn").addEventListener("click", () => {
    const headers = ["Title", "Organization", "Category", "Region", "Level", "Deadline", "Status", "Readiness %", "How to Apply", "Notes"];
    const rows = opportunities.map(o => [
        o.title, o.org, o.category, o.region, o.level, o.deadline, o.stage, `${getReadiness(o)}%`, o.link, o.notes || ""
    ].map(v => `"${String(v).replace(/"/g, '""')}"`).join(","));

    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `somatrack-tracker-${getTodayISO()}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("CSV spreadsheet exported!");
});

document.getElementById("import-json-file").addEventListener("change", e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
        try {
            const parsed = JSON.parse(ev.target.result);
            if (!Array.isArray(parsed) || parsed.length === 0) throw new Error("Invalid format");
            opportunities = parsed.map(migrateOpportunity);
            save();
            render();
            document.getElementById("backup-modal").classList.add("hidden");
            showToast("Backup restored successfully!");
        } catch {
            showToast("Invalid backup JSON file.");
        }
    };
    reader.readAsText(file);
});

document.getElementById("reset-demo").addEventListener("click", () => {
    opportunities = seedOpportunities.map(migrateOpportunity);
    save();
    render();
    showToast("Demo opportunities restored.");
});

/* Initialize */
applyTheme(localStorage.getItem(THEME_KEY) || "light");
document.getElementById("f-date").min = getTodayISO();
render();