# ImpactSummer: Summer Volunteer Finder & PVSA Tracker

![ImpactSummer Banner](assets/images/banner.png)

**ImpactSummer** is a modern, responsive web application designed for high school and college students in the USA to discover curated summer volunteering opportunities, filter them based on their preferences, and track their service hours toward earning the prestigious **President's Volunteer Service Award (PVSA)**.

---

## 🌟 Features

- **Curated Volunteer Database:** Includes diverse opportunities across categories like Education, Environment, Food Security, Animal Welfare, Technology, and Healthcare.
- **Advanced Filtering:** Filter programs by keyword search, category, location format (In-Person vs. Virtual), minimum age (13+ to 16+), and PVSA certification status.
- **Interactive PVSA Tracker Dashboard:**
  - Toggle between **Teen (Ages 11-15)** and **Young Adult (Ages 16-25)** age brackets.
  - Automatically calculates Bronze, Silver, and Gold milestones as you add hours.
  - Dynamically updates your "My Summer Schedule" plan.
- **Details Modal Dialogs:** Click any card to see detailed program summaries, pre-requisites/requirements, skills acquired, and contact information.
- **Elegant Dark Theme:** Built with modern CSS custom properties, glassmorphic card panels, and smooth micro-animations.

---

## 🛠️ Technology Stack

- **Frontend:** Pure semantic HTML5 and Vanilla CSS3.
- **Logic:** Vanilla ES6+ JavaScript.
- **Theme/Design:** Modern typography (Plus Jakarta Sans), custom gradients, and flexbox/grid layout systems.
- **CI/CD:** GitHub Actions for automated deployment to GitHub Pages.

---

## 📋 App Workflows

### 1. User Application Flow
This diagram illustrates how a student interacts with the application to plan their volunteering schedule:

```mermaid
graph TD
    A["Start: Visit Site"] --> B["Browse Volunteer Cards"]
    B --> C{"Apply Filters?"}
    C -->|Yes| D["Filter by Category, Format, Age, or PVSA status"]
    C -->|No| E["Search by Keyword / Skills"]
    D --> F["Review Filtered Cards"]
    E --> F
    F --> G["Click 'View Details'"]
    G --> H["Read Prerequisites, Contact Details & PVSA Eligibility"]
    H --> I{"Add to Tracker?"}
    I -->|Yes| J["Add to My Summer Schedule"]
    I -->|No| B
    J --> K["Select Age Bracket: Teen vs. Young Adult"]
    K --> L["Calculate Milestones: Bronze / Silver / Gold progress"]
```

### 2. CI/CD Deployment Flow
When updates are pushed to GitHub, a GitHub Actions workflow automatically deploys the website to **GitHub Pages**:

```mermaid
graph LR
    Push["Push to main"] --> Checkout["Checkout Repo"]
    Checkout --> Configure["Configure GitHub Pages"]
    Configure --> Upload["Upload Static Web Artifacts"]
    Upload --> Deploy["Deploy to GitHub Pages Live Site"]
```

---

## 🚀 Getting Started

### Local Setup
Since the app is built entirely with vanilla web technologies, there is no build or compilation step required. You can host it locally using a simple HTTP server:

1. Clone this repository:
   ```bash
   git clone https://github.com/YOUR_USERNAME/high-school-student-volunteering.git
   cd high-school-student-volunteering
   ```
2. Run a local server. If you have Python installed:
   ```bash
   python -m http.server 8000
   ```
3. Open your browser and go to:
   ```
   http://localhost:8000
   ```

---

## 📚 Volunteering & PVSA Reference Guide
For a deep dive into how high school students can obtain volunteer hours, types of volunteering by location, and requirements for the President's Volunteer Service Award, see our reference document:
📖 **[volunteer_guide.md](volunteer_guide.md)**
