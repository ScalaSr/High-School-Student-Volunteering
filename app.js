// Summer Volunteer Opportunities Dataset
const opportunities = [
  {
    id: "red-cross-ambassador",
    title: "Red Cross Youth Ambassador",
    organization: "American Red Cross",
    category: "healthcare",
    format: "hybrid",
    minAge: 15,
    duration: "8 Weeks",
    hoursPerWeek: 5,
    totalHours: 40,
    pvsaEligible: true,
    location: "Multiple Chapters (USA)",
    shortDescription: "Help organize blood drives, learn emergency response, and educate peers about safety.",
    longDescription: "Join the Red Cross as a Summer Youth Ambassador. In this hybrid role, you will coordinate local blood drives, lead peer education sessions on disaster preparedness, and assist in chapter outreach. It's a great way to build leadership, project coordination, and public speaking skills while serving your local community.",
    prerequisites: [
      "Must attend virtual onboarding & orientation",
      "Parental consent form signed (if under 18)",
      "Commitment to volunteer at least 5 hours per week"
    ],
    impact: "Spreads critical lifesaving health awareness and helps stabilize the emergency blood supply.",
    skillsAcquired: ["Leadership", "Public Speaking", "Health Advocacy", "Project Management"],
    contactEmail: "youthservices@redcross.org"
  },
  {
    id: "tech-tutor-seniors",
    title: "Tech Tutor for Older Adults",
    organization: "SilverTech Connect",
    category: "technology",
    format: "virtual",
    minAge: 14,
    duration: "10 Weeks",
    hoursPerWeek: 4,
    totalHours: 40,
    pvsaEligible: true,
    location: "Remote (USA)",
    shortDescription: "Teach older adults how to use modern devices, zoom, and stay safe online.",
    longDescription: "Help bridge the digital divide by tutoring seniors. You will be paired 1-on-1 with an older adult to guide them through essential topics like email, video calling, navigating web browsers, and avoiding common internet scams. All coaching sessions are conducted via video conferencing.",
    prerequisites: [
      "Reliable internet connection and webcam-enabled device",
      "Patience and strong communication skills",
      "Completion of a 2-hour teaching training course"
    ],
    impact: "Reduces social isolation among senior citizens by empowering them with digital connectivity.",
    skillsAcquired: ["Interpersonal Communication", "Teaching/Mentorship", "Cybersecurity Basics"],
    contactEmail: "volunteers@silvertechconnect.org"
  },
  {
    id: "community-garden-leader",
    title: "Community Garden & Urban Farm Leader",
    organization: "Green Spaces Coalition",
    category: "environment",
    format: "in-person",
    minAge: 13,
    duration: "6 Weeks",
    hoursPerWeek: 12,
    totalHours: 72,
    pvsaEligible: true,
    location: "Atlanta, GA",
    shortDescription: "Help maintain community gardens that supply organic vegetables to local pantries.",
    longDescription: "Get hands-on experience in sustainable agriculture and urban farming. Volunteers assist in planting, weeding, watering, and harvesting organic crops. A substantial portion of all harvested produce is donated directly to local food shelves and families in food deserts.",
    prerequisites: [
      "Ability to lift up to 20 lbs",
      "Comfortable working outdoors in summer heat",
      "Must bring own water bottle and sunscreen"
    ],
    impact: "Enhances urban green spaces and supplies fresh, organic food to underserved families.",
    skillsAcquired: ["Agricultural Science", "Team Collaboration", "Environmental Conservation"],
    contactEmail: "grow@greenspacescoalition.org"
  },
  {
    id: "animal-shelter-socializer",
    title: "Animal Shelter Socializer & Assistant",
    organization: "Paws & Claws Rescue",
    category: "animals",
    format: "in-person",
    minAge: 16,
    duration: "8 Weeks",
    hoursPerWeek: 8,
    totalHours: 64,
    pvsaEligible: false,
    location: "Austin, TX",
    shortDescription: "Spend time walking dogs, socializing cats, and assisting shelter staff with cleaning.",
    longDescription: "Provide companion animals with the socialization and physical exercise they need to make them more adoptable. You will assist shelter staff in walking dogs, grooming cats, cleaning enclosures, and organizing donation supplies. Note: This rescue group does not participate in PVSA certification, but offers outstanding hands-on animal care experience.",
    prerequisites: [
      "Must be at least 16 years old",
      "Up-to-date Tetanus vaccination",
      "Completion of 3-hour shelter safety and animal handling training"
    ],
    impact: "Improves shelter animal well-being, decreases animal anxiety, and raises local adoption rates.",
    skillsAcquired: ["Animal Behavior", "Safety Protocols", "Shelter Operations"],
    contactEmail: "volunteer@pawsandclawsrescue.org"
  },
  {
    id: "food-bank-packer",
    title: "Food Bank Packager & Assorter",
    organization: "Feeding Families USA",
    category: "hunger",
    format: "in-person",
    minAge: 14,
    duration: "8 Weeks",
    hoursPerWeek: 6,
    totalHours: 48,
    pvsaEligible: true,
    location: "Chicago, IL",
    shortDescription: "Sort food donations, pack emergency meal boxes, and load distribution trucks.",
    longDescription: "Join our packaging warehouse to process food donations. You will work on an assembly line alongside other student volunteers to sort incoming goods, inspect food packages for damage or expiration dates, pack dry goods into emergency boxes, and prep supplies for delivery to local distribution pantries.",
    prerequisites: [
      "Closed-toe shoes required at the warehouse",
      "Ability to stand for 3-4 hours per shift",
      "Minor liability waiver signed by a parent or guardian"
    ],
    impact: "Directly combats nutritional insecurity by distributing thousands of food boxes weekly.",
    skillsAcquired: ["Organization", "Efficiency", "Supply Chain Awareness"],
    contactEmail: "warehousesupport@feedingfamiliesusa.org"
  },
  {
    id: "stem-camp-assistant",
    title: "Coding & STEM Camp Assistant",
    organization: "CodeForKids Foundation",
    category: "technology",
    format: "virtual",
    minAge: 15,
    duration: "4 Weeks",
    hoursPerWeek: 15,
    totalHours: 60,
    pvsaEligible: true,
    location: "Remote (USA)",
    shortDescription: "Help teach basic Scratch and Python to elementary school kids in summer camps.",
    longDescription: "Spark interest in technology! As a digital camp assistant, you will support primary instructors during live coding classes. You will help troubleshoot student code (primarily Scratch block coding and entry-level Python syntax), lead interactive zoom warm-up games, and encourage students during project-sharing sessions.",
    prerequisites: [
      "Basic familiarity with Scratch and Python coding concepts",
      "Webcam-enabled computer with a reliable microphone",
      "Recommendation letter from a computer science teacher or guidance counselor"
    ],
    impact: "Introduces coding to elementary school children, particularly from underrepresented communities.",
    skillsAcquired: ["Technical Debugging", "Youth Mentorship", "Online Communication"],
    contactEmail: "camps@codeforkidsfoundation.org"
  },
  {
    id: "summer-reading-club",
    title: "Summer Reading Club Youth Leader",
    organization: "Metro Library District",
    category: "education",
    format: "in-person",
    minAge: 14,
    duration: "9 Weeks",
    hoursPerWeek: 4,
    totalHours: 36,
    pvsaEligible: true,
    location: "Seattle, WA",
    shortDescription: "Run children's story times, hand out reading prizes, and organize library event booths.",
    longDescription: "Help make the library the place to be this summer! Youth leaders assist with the annual Summer Reading Club desk, checking children's reading sheets, handing out achievement badges and incentives, and helping host reading circles and craft activities.",
    prerequisites: [
      "Comfortable speaking to children and their parents",
      "Strong reading and literacy skills",
      "Available to work at least one weekend morning shift"
    ],
    impact: "Maintains kids' literacy rates and helps prevent the 'summer slide' in reading development.",
    skillsAcquired: ["Customer Service", "Event Coordination", "Early Education Support"],
    contactEmail: "kidsdesk@metrolibrarydistrict.org"
  },
  {
    id: "park-restoration-crew",
    title: "Eco-Warriors Park Restoration Crew",
    organization: "National Parks Conservators",
    category: "environment",
    format: "in-person",
    minAge: 16,
    duration: "5 Weeks",
    hoursPerWeek: 20,
    totalHours: 100,
    pvsaEligible: true,
    location: "Denver, CO",
    shortDescription: "Rebuild walking trails, remove invasive plant species, and plant native trees.",
    longDescription: "Work alongside park rangers in this hands-on, high-intensity outdoor conservation effort. Your youth team will clear blockages on popular hiking trails, replace decayed signs, remove invasive weeds, and plant native flora to stabilize soils near lakes and slopes.",
    prerequisites: [
      "Must be at least 16 years old",
      "Ability to hike up to 3 miles in uneven terrain",
      "Must possess sturdy hiking boots or work boots"
    ],
    impact: "Restores local ecosystems and keeps recreational trails safe for park visitors.",
    skillsAcquired: ["Eco-Conservation Techniques", "Trail Maintenance", "Physical Stamina", "Teambuilding"],
    contactEmail: "volunteer@parksconservators.org"
  },
  {
    id: "crisis-support-helper",
    title: "Crisis Support Center Content Creator",
    organization: "Safe Space Youth",
    category: "healthcare",
    format: "virtual",
    minAge: 16,
    duration: "10 Weeks",
    hoursPerWeek: 12,
    totalHours: 120,
    pvsaEligible: true,
    location: "Remote (USA)",
    shortDescription: "Write mental health blogs, compile crisis guides, and manage outreach social feeds.",
    longDescription: "Contribute to youth mental health awareness. While student volunteers under 18 do not handle direct crisis lines, you will help write mental health resource articles, design social media infographics on mindfulness, and prepare informational newsletters distributed to schools nationwide.",
    prerequisites: [
      "Must be 16 or older",
      "Completion of a 12-hour active-listening and crisis resource training program",
      "Signed strict confidentiality agreement"
    ],
    impact: "Increases youth accessibility to mental wellness resources and reduces mental health stigma.",
    skillsAcquired: ["Content Creation & Design", "Active Listening Concepts", "Resource Curation"],
    contactEmail: "outreach@safespaceyouth.org"
  }
];

// App State
let state = {
  searchQuery: "",
  category: "all",
  format: "all",
  minAge: "all",
  pvsaOnly: false,
  ageBracket: "teen", // 'teen' (11-15) or 'adult' (16-25)
  savedOpportunities: [] // list of opportunity IDs
};

// PVSA Threshold Configurations
const pvsaBrackets = {
  teen: {
    bronze: 50,
    silver: 75,
    gold: 100
  },
  adult: {
    bronze: 100,
    silver: 175,
    gold: 250
  }
};

// DOM References
const searchInput = document.getElementById("search-input");
const categorySelect = document.getElementById("filter-category");
const formatSelect = document.getElementById("filter-format");
const ageSelect = document.getElementById("filter-age");
const pvsaCheckbox = document.getElementById("filter-pvsa");
const opportunitiesGrid = document.getElementById("opportunities-grid");

const bracketTeenBtn = document.getElementById("bracket-teen");
const bracketAdultBtn = document.getElementById("bracket-adult");
const totalHoursVal = document.getElementById("tracker-total-hours");
const scheduleCount = document.getElementById("schedule-count");
const scheduleItemsContainer = document.getElementById("schedule-items-container");

const bronzeThresholdLabel = document.getElementById("bronze-threshold-label");
const silverThresholdLabel = document.getElementById("silver-threshold-label");
const goldThresholdLabel = document.getElementById("gold-threshold-label");

const bronzeProgress = document.getElementById("bronze-progress");
const silverProgress = document.getElementById("silver-progress");
const goldProgress = document.getElementById("gold-progress");

const modalOverlay = document.getElementById("opportunity-modal");
const modalContentPanel = document.getElementById("modal-content-panel");
const toastContainer = document.getElementById("toast-container");

// Initialize Application
function init() {
  loadStateFromLocalStorage();
  renderOpportunities();
  updateTrackerUI();
  setupEventListeners();
}

// Local Storage Handlers
function loadStateFromLocalStorage() {
  const savedState = localStorage.getItem("impact_summer_tracker_state");
  if (savedState) {
    try {
      const parsed = JSON.parse(savedState);
      state.savedOpportunities = parsed.savedOpportunities || [];
      state.ageBracket = parsed.ageBracket || "teen";
    } catch (e) {
      console.error("Error parsing localStorage state:", e);
    }
  }
}

function saveStateToLocalStorage() {
  localStorage.setItem("impact_summer_tracker_state", JSON.stringify({
    savedOpportunities: state.savedOpportunities,
    ageBracket: state.ageBracket
  }));
}

// Setup Event Listeners
function setupEventListeners() {
  // Real-time Search
  searchInput.addEventListener("input", (e) => {
    state.searchQuery = e.target.value.toLowerCase().trim();
    renderOpportunities();
  });

  // Filter Dropdowns
  categorySelect.addEventListener("change", (e) => {
    state.category = e.target.value;
    renderOpportunities();
  });

  formatSelect.addEventListener("change", (e) => {
    state.format = e.target.value;
    renderOpportunities();
  });

  ageSelect.addEventListener("change", (e) => {
    state.minAge = e.target.value;
    renderOpportunities();
  });

  pvsaCheckbox.addEventListener("change", (e) => {
    state.pvsaOnly = e.target.checked;
    renderOpportunities();
  });

  // Bracket Buttons
  bracketTeenBtn.addEventListener("click", () => {
    setAgeBracket("teen");
  });

  bracketAdultBtn.addEventListener("click", () => {
    setAgeBracket("adult");
  });

  // Close modal when clicking on the overlay backdrop
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // Handle ESC key for modal exit
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });
}

// Set Age Bracket (Teen vs Adult)
function setAgeBracket(bracket) {
  state.ageBracket = bracket;
  
  if (bracket === "teen") {
    bracketTeenBtn.classList.add("active");
    bracketAdultBtn.classList.remove("active");
  } else {
    bracketAdultBtn.classList.add("active");
    bracketTeenBtn.classList.remove("active");
  }

  saveStateToLocalStorage();
  updateTrackerUI();
  showToast(`Switched tracker to ${bracket === 'teen' ? 'Teen (11-15)' : 'Young Adult (16-25)'} bracket.`);
}

// Toast Notifications System
function showToast(message, type = "success") {
  const toast = document.createElement("div");
  toast.className = `toast glass-panel ${type === 'remove' ? 'remove' : ''}`;
  
  // Custom Icon inside toast
  const iconMarkup = type === 'remove' 
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#ef4444" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="15" y1="9" x2="9" y2="15"></line><line x1="9" y1="9" x2="15" y2="15"></line></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#14b8a6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
    
  toast.innerHTML = `${iconMarkup}<span>${message}</span>`;
  toastContainer.appendChild(toast);
  
  // Slide out and remove toast after 3s
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateY(20px)";
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 2700);
}

// Render Volunteer Opportunity Cards
function renderOpportunities() {
  const filtered = opportunities.filter(opp => {
    // 1. Search Query Match
    const matchesSearch = 
      opp.title.toLowerCase().includes(state.searchQuery) ||
      opp.organization.toLowerCase().includes(state.searchQuery) ||
      opp.shortDescription.toLowerCase().includes(state.searchQuery) ||
      opp.skillsAcquired.some(skill => skill.toLowerCase().includes(state.searchQuery));

    // 2. Category Match
    const matchesCategory = state.category === "all" || opp.category === state.category;

    // 3. Format Match
    const matchesFormat = state.format === "all" || opp.format === state.format;

    // 4. Age Match
    const matchesAge = state.minAge === "all" || opp.minAge <= parseInt(state.minAge);

    // 5. PVSA Match
    const matchesPVSA = !state.pvsaOnly || opp.pvsaEligible;

    return matchesSearch && matchesCategory && matchesFormat && matchesAge && matchesPVSA;
  });

  if (filtered.length === 0) {
    opportunitiesGrid.innerHTML = `
      <div class="glass-panel" style="grid-column: 1 / -1; padding: 3rem; text-align: center; color: var(--text-secondary);">
        <p style="font-size: 1.1rem; font-weight: 600; margin-bottom: 0.5rem;">No opportunities match your search filters.</p>
        <p style="font-size: 0.9rem; color: var(--text-muted);">Try adjusting your filters or search keywords above.</p>
      </div>
    `;
    return;
  }

  opportunitiesGrid.innerHTML = filtered.map(opp => {
    const isAdded = state.savedOpportunities.includes(opp.id);
    
    // Format label for better readability
    const formatLabel = opp.format === 'virtual' ? 'Virtual' : (opp.format === 'hybrid' ? 'Hybrid' : 'In-Person');
    
    return `
      <article class="card glass-panel">
        <div class="card-body">
          <div class="card-header">
            <span class="org-tag">${opp.organization}</span>
          </div>
          
          <h3 class="card-title">${opp.title}</h3>
          
          <div class="badge-list">
            <span class="badge">${opp.minAge}+ Years Old</span>
            <span class="badge">${formatLabel}</span>
            ${opp.pvsaEligible ? `
              <span class="badge pvsa-badge">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                </svg>
                PVSA Eligible
              </span>
            ` : ''}
          </div>
          
          <p class="card-desc">${opp.shortDescription}</p>
          
          <div class="card-meta">
            <div class="meta-item">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="16" y1="2" x2="16" y2="6"></line>
                <line x1="8" y1="2" x2="8" y2="6"></line>
                <line x1="3" y1="10" x2="21" y2="10"></line>
              </svg>
              <span>${opp.duration}</span>
            </div>
            
            <div class="meta-item">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <polyline points="12 6 12 12 16 14"></polyline>
              </svg>
              <span>${opp.totalHours} hrs total</span>
            </div>
          </div>
          
          <div style="display: flex; gap: 0.5rem; margin-top: 1.25rem;">
            <button class="btn-secondary" style="padding: 0.5rem 0.85rem; font-size: 0.85rem; flex: 1;" onclick="openDetails('${opp.id}')">View Details</button>
            <button 
              class="card-action-btn" 
              style="flex: 1.2;" 
              id="btn-add-${opp.id}" 
              onclick="toggleScheduleItem('${opp.id}')"
            >
              ${isAdded ? 'Added to Tracker' : 'Add to Tracker'}
            </button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

// Toggle Volunteer Opportunity in PVSA Tracker
function toggleScheduleItem(id) {
  const index = state.savedOpportunities.indexOf(id);
  const opp = opportunities.find(o => o.id === id);
  
  if (index === -1) {
    // Add to Tracker
    state.savedOpportunities.push(id);
    showToast(`Added "${opp.title}" to schedule.`);
  } else {
    // Remove from Tracker
    state.savedOpportunities.splice(index, 1);
    showToast(`Removed "${opp.title}" from schedule.`, "remove");
  }

  saveStateToLocalStorage();
  renderOpportunities();
  updateTrackerUI();
  
  // If modal is open, re-render the modal content to update button states
  if (modalOverlay.classList.contains("active")) {
    renderModalContent(id);
  }
}

// Update the PVSA Hours Calculator Dashboard
function updateTrackerUI() {
  const currentBracket = pvsaBrackets[state.ageBracket];
  
  // Calculate total hours based on saved PVSA-eligible opportunities
  const savedOppsData = state.savedOpportunities.map(id => opportunities.find(o => o.id === id));
  
  // We sum ALL saved hours, but highlight which ones contribute to PVSA (technically, only PVSA-eligible organizations verify hours. We sum all hours, but we can highlight that PVSA certifications require qualifying orgs. Let's sum PVSA hours for the PVSA calculation, and show total volunteer hours overall. Wait, let's count ONLY PVSA hours towards the progress bar calculation, but display total planned hours. This is an excellent, precise educational detail! Or let's count all hours, but make sure the user knows. Let's count ONLY PVSA-eligible opportunities toward the official PVSA award levels, and show a small note if they have non-eligible items in their schedule).
  
  const pvsaEligibleHours = savedOppsData
    .filter(opp => opp.pvsaEligible)
    .reduce((sum, opp) => sum + opp.totalHours, 0);

  const totalPlannedHours = savedOppsData
    .reduce((sum, opp) => sum + opp.totalHours, 0);

  // Update big hours display
  totalHoursVal.textContent = totalPlannedHours;
  scheduleCount.textContent = state.savedOpportunities.length;

  // Set Milestone Labels based on selected bracket
  bronzeThresholdLabel.textContent = `${currentBracket.bronze} hrs`;
  silverThresholdLabel.textContent = `${currentBracket.silver} hrs`;
  goldThresholdLabel.textContent = `${currentBracket.gold} hrs`;

  // Calculate percentages for milestone bars
  // Percentage = (currentHours / threshold) * 100
  const bronzePct = Math.min((pvsaEligibleHours / currentBracket.bronze) * 100, 100);
  const silverPct = Math.min((pvsaEligibleHours / currentBracket.silver) * 100, 100);
  const goldPct = Math.min((pvsaEligibleHours / currentBracket.gold) * 100, 100);

  // Update Progress Bar Fills
  bronzeProgress.style.width = `${bronzePct}%`;
  silverProgress.style.width = `${silverPct}%`;
  goldProgress.style.width = `${goldPct}%`;

  // Render Schedule Items List
  if (state.savedOpportunities.length === 0) {
    scheduleItemsContainer.innerHTML = `
      <div class="schedule-empty">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
          <line x1="16" y1="2" x2="16" y2="6"></line>
          <line x1="8" y1="2" x2="8" y2="6"></line>
          <line x1="3" y1="10" x2="21" y2="10"></line>
        </svg>
        <p>No activities saved yet. Browse opportunities and click "Add to Tracker" to plan your hours!</p>
      </div>
    `;
  } else {
    scheduleItemsContainer.innerHTML = savedOppsData.map(opp => `
      <div class="schedule-item">
        <div class="sched-item-details">
          <span class="sched-item-title">${opp.title}</span>
          <span class="sched-item-hours">
            ${opp.totalHours} hours total 
            ${opp.pvsaEligible ? '<span style="color: #fbbf24; font-size:0.75rem;">★ PVSA</span>' : '<span style="color: var(--text-muted); font-size:0.75rem;">(Not PVSA)</span>'}
          </span>
        </div>
        <button class="remove-sched-btn" onclick="toggleScheduleItem('${opp.id}')" title="Remove from schedule">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="3 6 5 6 21 6"></polyline>
            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
          </svg>
        </button>
      </div>
    `).join('');
  }
}

// Open Details Modal Dialog
function openDetails(id) {
  renderModalContent(id);
  modalOverlay.classList.add("active");
  document.body.style.overflow = "hidden"; // Disable scroll behind modal
}

// Render Content Inside Details Modal
function renderModalContent(id) {
  const opp = opportunities.find(o => o.id === id);
  if (!opp) return;

  const isAdded = state.savedOpportunities.includes(opp.id);
  const formatLabel = opp.format === 'virtual' ? 'Virtual' : (opp.format === 'hybrid' ? 'Hybrid' : 'In-Person');

  modalContentPanel.innerHTML = `
    <!-- Close Button -->
    <button class="modal-close-btn" onclick="closeModal()" aria-label="Close details dialog">
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="6" x2="6" y2="18"></line>
        <line x1="6" y1="6" x2="18" y2="18"></line>
      </svg>
    </button>

    <div class="modal-header">
      <span class="org-tag" style="font-size: 0.9rem;">${opp.organization}</span>
      <h2 class="modal-title">${opp.title}</h2>
    </div>

    <div class="modal-body">
      
      <!-- Key Statistics Dashboard Grid -->
      <div class="modal-stats-grid">
        
        <div class="stat-card">
          <span class="stat-label">Min Age</span>
          <span class="stat-value">${opp.minAge}+</span>
        </div>

        <div class="stat-card">
          <span class="stat-label">Format</span>
          <span class="stat-value">${formatLabel}</span>
        </div>

        <div class="stat-card">
          <span class="stat-label">Commitment</span>
          <span class="stat-value">${opp.hoursPerWeek} hrs/wk</span>
        </div>

        <div class="stat-card">
          <span class="stat-label">Total Hours</span>
          <span class="stat-value">${opp.totalHours} hrs</span>
        </div>

      </div>

      <!-- Description -->
      <div>
        <h4 class="modal-section-title">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
          About this Program
        </h4>
        <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.6;">${opp.longDescription}</p>
      </div>

      <!-- Prerequisites -->
      <div>
        <h4 class="modal-section-title">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
            <line x1="12" y1="9" x2="12" y2="13"></line>
            <line x1="12" y1="17" x2="12.01" y2="17"></line>
          </svg>
          Pre-requisites & Requirements
        </h4>
        <ul class="modal-list">
          ${opp.prerequisites.map(prereq => `
            <li class="modal-list-item">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <line x1="12" y1="16" x2="12" y2="12"></line>
                <line x1="12" y1="8" x2="12.01" y2="8"></line>
              </svg>
              <span>${prereq}</span>
            </li>
          `).join('')}
        </ul>
      </div>

      <!-- PVSA Cert Info -->
      <div style="background: rgba(251, 191, 36, 0.05); border: 1px solid rgba(251, 191, 36, 0.15); border-radius: 12px; padding: 1.25rem;">
        <h4 class="modal-section-title" style="color: #fbbf24; margin-bottom: 0.35rem;">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" style="stroke:none;">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
          Presidential Volunteer Service Award
        </h4>
        <p style="color: #e2e8f0; font-size: 0.9rem;">
          ${opp.pvsaEligible 
            ? `This program <strong>qualifies</strong> for the PVSA certification. Hours logged here can be certified by ${opp.organization} to count toward your official Presidential Service Award milestones.`
            : `Please note that ${opp.organization} is <strong>not currently</strong> a PVSA Certifying Organization. Hours accumulated here will support the community, but cannot count toward the federal PVSA metal awards.`}
        </p>
      </div>

      <!-- Skills Acquired -->
      <div>
        <h4 class="modal-section-title">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"></polyline>
          </svg>
          Skills You'll Learn
        </h4>
        <div style="display:flex; flex-wrap:wrap; gap:0.5rem; margin-top:0.5rem;">
          ${opp.skillsAcquired.map(skill => `<span class="badge" style="background:rgba(99, 102, 241, 0.1); border-color:rgba(99, 102, 241, 0.2); color:#a5b4fc;">${skill}</span>`).join('')}
        </div>
      </div>

      <!-- Contact Info -->
      <div style="border-top:1px solid rgba(255, 255, 255, 0.05); padding-top:1.25rem; font-size:0.9rem; color:var(--text-secondary); display:flex; justify-content:space-between; align-items:center;">
        <span>Questions? Email: <a href="mailto:${opp.contactEmail}" style="color:var(--accent-teal); font-weight:600; text-decoration:none;">${opp.contactEmail}</a></span>
      </div>

    </div>

    <div class="modal-footer">
      <button class="btn-secondary" onclick="closeModal()">Close Window</button>
      <button class="btn-primary" onclick="toggleScheduleItem('${opp.id}')">
        ${isAdded ? 'Remove from Tracker' : 'Add to Tracker'}
      </button>
    </div>
  `;
}

// Close Details Modal Dialog
function closeModal() {
  modalOverlay.classList.remove("active");
  document.body.style.overflow = ""; // Re-enable scroll behind modal
}

// Run Initialization
init();
