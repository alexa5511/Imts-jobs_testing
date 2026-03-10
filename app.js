// Init Lucide
lucide.createIcons();

// SPA Navigation
function showView(viewName) {
    // Update Active Link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.innerText.toLowerCase().includes(viewName)) {
            link.classList.add('active');
        }
    });

    // Update Views
    document.querySelectorAll('.view').forEach(view => {
        view.classList.remove('active');
    });
    const targetView = document.getElementById(`view-${viewName}`);
    if (targetView) targetView.classList.add('active');

    // Re-render Icons
    lucide.createIcons();
    window.scrollTo(0, 0);
}

// Render Functions
function renderJobs() {
    const container = document.getElementById('job-list');
    if (!container) return;
    container.innerHTML = jobs.map(job => `
        <div class="card">
            <div style="display: flex; justify-content: space-between; align-items: flex-start;">
                <div>
                    <h3 style="margin:0">${job.title}</h3>
                    <p style="color: var(--text-dim); margin-bottom: 0.25rem">${job.company} • ${job.location}</p>
                    <span style="font-size: 0.75rem; color: var(--accent); opacity: 0.8">${job.posted}</span>
                </div>
            </div>
            <div style="margin-top: 1rem; display: flex; gap: 0.5rem; flex-wrap: wrap">
                ${job.tags.map(tag => `<span class="job-tag">${tag}</span>`).join('')}
            </div>
            <div style="margin-top: 1.5rem; font-weight: 800; font-size: 1.1rem; color: #fff">${job.salary}</div>
            <button class="cta-btn" style="width: 100%; margin-top: 1rem; font-size: 0.9rem">Apply Now</button>
        </div>
    `).join('');
}

function renderCompanies() {
    const container = document.getElementById('company-list');
    if (!container) return;
    container.innerHTML = companies.map(c => `
        <div class="card">
            <div style="display: flex; align-items: center; gap: 1rem; margin-bottom: 1rem">
                <div style="width: 40px; height: 40px; background: rgba(255,255,255,0.05); border-radius: 8px; display: flex; align-items: center; justify-content: center; border: 1px solid var(--border)">
                    <i data-lucide="building"></i>
                </div>
                <h3 style="margin:0">${c.name}</h3>
            </div>
            <div style="margin-bottom: 1rem">
                <p style="margin-bottom: 0.5rem; font-size: 0.9rem"><strong>Process:</strong> <span style="color: var(--text-dim)">${c.process}</span></p>
                <p style="margin-bottom: 0.5rem; font-size: 0.9rem"><strong>Eligibility:</strong> <span style="color: var(--text-dim)">${c.eligibility}</span></p>
                <p style="font-size: 0.9rem"><strong>Notes:</strong> <span style="color: var(--text-dim)">${c.pattern}</span></p>
            </div>
            <div style="border-top: 1px solid var(--border); padding-top: 1rem;">
                <p style="font-size: 0.8rem; font-weight: 700; color: var(--accent); margin-bottom: 0.5rem">SYLLABUS FOCUS</p>
                <div style="display: flex; flex-wrap: wrap; gap: 0.4rem">
                    ${c.syllabus.map(s => `<span style="font-size: 0.7rem; color: #fff; background: rgba(255,255,255,0.05); padding: 0.2rem 0.5rem; border-radius: 4px">${s}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

function renderPrep() {
    const container = document.querySelector('#view-prep .grid');
    if (!container) return;
    container.innerHTML = prepNotes.map(n => `
        <div class="card">
            <i data-lucide="${n.icon}" size="32" style="color: var(--secondary)"></i>
            <h3>${n.category} Prep</h3>
            <p style="margin-bottom: 1rem">Master all foundations for ${n.category.toLowerCase()} rounds.</p>
            <div style="display: flex; flex-direction: column; gap: 0.5rem">
                ${n.topics.map(t => `<div style="display: flex; align-items: center; gap: 0.5rem; font-size: 0.9rem; color: var(--text-dim)">
                    <i data-lucide="chevron-right" size="14"></i> ${t}
                </div>`).join('')}
            </div>
            <button class="cta-btn" style="background: var(--glass); border: 1px solid var(--border); width: 100%; margin-top: 1.5rem">View Notes</button>
        </div>
    `).join('');
    lucide.createIcons();
}

function renderDSASheet() {
    const container = document.getElementById('dsa-sheet-container');
    if (!container) return;
    container.innerHTML = dsaTopics.map(topic => `
        <div class="card" style="margin-bottom: 1.5rem; cursor: default">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem">
                <div style="display: flex; align-items: center; gap: 1rem">
                    <i data-lucide="${topic.status === 'Solved' ? 'check-circle' : topic.status === 'In Progress' ? 'clock' : 'circle'}" 
                       style="color: ${topic.status === 'Solved' ? '#22c55e' : topic.status === 'In Progress' ? '#eab308' : 'var(--text-dim)'}"></i>
                    <h3 style="margin:0">${topic.name}</h3>
                </div>
                <span class="status-badge" style="background: ${topic.status === 'Solved' ? '#22c55e' : topic.status === 'In Progress' ? '#eab308' : '#64748b'}">
                    ${topic.status} (${topic.problems.length}/${topic.count})
                </span>
            </div>
            <div class="grid" style="grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); margin-top: 0; gap: 0.75rem">
                ${topic.problems.map(p => `
                    <div style="background: var(--glass); padding: 0.75rem; border-radius: 8px; border: 1px solid var(--border); font-size: 0.85rem; display: flex; justify-content: space-between; align-items: center">
                        ${p}
                        <i data-lucide="external-link" size="12" style="cursor: pointer"></i>
                    </div>
                `).join('')}
                <div style="background: var(--glass); padding: 0.75rem; border-radius: 8px; border: 1px dashed var(--border); font-size: 0.85rem; text-align: center; color: var(--text-dim)">
                    + ${topic.count - topic.problems.length} more problems
                </div>
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}

// Init Page
document.addEventListener('DOMContentLoaded', () => {
    renderJobs();
    renderCompanies();
    renderPrep();
    renderDSASheet();
});
