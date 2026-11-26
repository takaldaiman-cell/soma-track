function futureDate(daysFromToday) {
    const d = new Date();
    d.setDate(d.getDate() + daysFromToday);
    return d.toISOString().split("T")[0];
}

const seedOpportunities = [
    { id: 1, title: "Garissa County Bursary Fund 2026/2027", org: "Garissa County Education Board", category: "Bursary", deadline: futureDate(6), req: "Student ID / Admission Letter, National ID, Ward Administrator Verification", link: "Sub-County Education Office / eCitizen Portal", saved: true, applied: false },
    { id: 2, title: "PLP Software Development Scholarship", org: "Power Learn Project Africa", category: "Tech Bootcamp", deadline: futureDate(12), req: "Kenyan Youth (18–35 yrs), Smartphone/Laptop access, Basic Digital Literacy", link: "https://powerlearnprojectafrica.org", saved: false, applied: true },
    { id: 3, title: "Equity Wings to Fly & Elimu Scholarship", org: "Equity Group Foundation", category: "Scholarship", deadline: futureDate(3), req: "KCPE/KJSEA Results Slip, Chief Recommendation, Financial Need Proof", link: "Nearest Equity Bank Branch (Garissa)", saved: false, applied: false },
    { id: 4, title: "County ICT & Public Service Attachment", org: "Garissa County Public Service Board", category: "Internship", deadline: futureDate(18), req: "Continuing Diploma/Degree Student, University Introduction Letter, CV", link: "County HQ Human Resource Registry", saved: false, applied: false },
    { id: 5, title: "HELB Undergraduate Loan & Scholarship", org: "Higher Education Loans Board", category: "Scholarship", deadline: futureDate(24), req: "KCSE Certificate, National ID, Parent/Guardian ID & M-Pesa Number", link: "https://hef.co.ke", saved: false, applied: false }
];

let opportunities = JSON.parse(localStorage.getItem("somatrack_v1")) || [...seedOpportunities];
const save = () => localStorage.setItem("somatrack_v1", JSON.stringify(opportunities));

function getDeadlineBadge(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + "T00:00:00");
    const diffDays = Math.ceil((target - today) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { text: "Closed", cls: "d-bad" };
    if (diffDays === 0) return { text: "Closes Today!", cls: "d-bad" };
    if (diffDays <= 5) return { text: `${diffDays} days left`, cls: "d-warn" };
    return { text: `${diffDays} days left`, cls: "d-ok" };
}

function render() {
    const query = document.getElementById("search-input").value.trim().toLowerCase();
    const cat = document.getElementById("category-filter").value;
    const savedOnly = document.getElementById("saved-only").checked;

    document.getElementById("saved-count").textContent = opportunities.filter(o => o.saved).length;
    document.getElementById("applied-count").textContent = opportunities.filter(o => o.applied).length;

    const filtered = opportunities.filter(o => {
        const matchesText = o.title.toLowerCase().includes(query) || o.org.toLowerCase().includes(query) || o.req.toLowerCase().includes(query);
        const matchesCat = cat === "All" || o.category === cat;
        const matchesSaved = !savedOnly || o.saved;
        return matchesText && matchesCat && matchesSaved;
    });

    const grid = document.getElementById("opp-grid");
    if (filtered.length === 0) {
        grid.innerHTML = `<p class="muted">No opportunities match your current filter.</p>`;
        return;
    }

    grid.innerHTML = filtered.map(o => {
        const badge = getDeadlineBadge(o.deadline);
        return `
            <article class="opp-card">
                <div>
                    <div class="card-top">
                        <span class="cat-tag">${o.category}</span>
                        <span class="deadline-badge ${badge.cls}">${badge.text}</span>
                    </div>
                    <h3>${o.title}</h3>
                    <div class="org-name">${o.org} • Due: ${o.deadline}</div>
                </div>
                <div class="req-box"><strong>Requirements:</strong> ${o.req}</div>
                <div class="apply-ref"><strong>How to Apply:</strong> ${o.link}</div>
                <div class="card-actions">
                    <button type="button" class="btn-chip ${o.saved ? "saved" : ""}" data-save="${o.id}">
                        ${o.saved ? "★ Bookmarked" : "☆ Bookmark"}
                    </button>
                    <button type="button" class="btn-chip ${o.applied ? "applied" : ""}" data-apply="${o.id}">
                        ${o.applied ? "✓ Applied" : "Mark Applied"}
                    </button>
                </div>
            </article>
        `;
    }).join("");
}

document.getElementById("search-input").addEventListener("input", render);
document.getElementById("category-filter").addEventListener("change", render);
document.getElementById("saved-only").addEventListener("change", render);

document.getElementById("opp-grid").addEventListener("click", e => {
    if (e.target.dataset.save) {
        const id = Number(e.target.dataset.save);
        opportunities = opportunities.map(o => o.id === id ? { ...o, saved: !o.saved } : o);
        save();
        render();
    }
    if (e.target.dataset.apply) {
        const id = Number(e.target.dataset.apply);
        opportunities = opportunities.map(o => o.id === id ? { ...o, applied: !o.applied } : o);
        save();
        render();
    }
});

document.getElementById("opp-form").addEventListener("submit", e => {
    e.preventDefault();
    opportunities.unshift({
        id: Date.now(),
        title: document.getElementById("f-title").value.trim(),
        org: document.getElementById("f-org").value.trim(),
        category: document.getElementById("f-cat").value,
        deadline: document.getElementById("f-date").value,
        req: document.getElementById("f-req").value.trim(),
        link: document.getElementById("f-link").value.trim(),
        saved: true,
        applied: false
    });
    save();
    e.target.reset();
    document.getElementById("form-msg").textContent = "Opportunity published and bookmarked!";
    render();
});

render();