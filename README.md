# LeadDesk - Premium Lead-Capture Frontend Portal

LeadDesk is a modern, responsive, and high-performance lead capture portal built in React. It offers a sleek public landing page with field validation for collecting client info, and a JWT-authenticated admin dashboard to search and update lead statuses.

## 🚀 Live Links
* **Live Public Landing Page:** *(Paste your newly generated custom Render URL here, e.g., https://leaddesk-shreyash.onrender.com)*
* **Live Admin URL:** *(e.g., https://leaddesk-shreyash.onrender.com/admin)*

### 🔑 Test Credentials (Admin Portal)
* **Email:** `admin@leaddesk.com`
* **Password:** `Admin@123`

---

## 🛠️ Technology Stack & Architecture
This client application follows a structured, modular architecture:

* **Framework:** React.js (Vite compiler)
* **Styling:** Custom CSS (Glassmorphism design, custom grids, status indicators)
* **Icons:** Lucide React
* **State Management:** Custom hooks for routing (`useNavigation`) and forms
* **API Service:** Axios instance with custom interceptors for JWT injection

### Directory Tour
* `/src/services/api.js`: Handles API client definition, base path config, and automated JWT token attachment via request interceptors.
* `/src/hooks/useNavigation.js`: Lightweight, custom HTML5 history routing hook providing fast navigations without external bundle overhead.
* `/src/components/`: Modular presentation components (`Header`, `Footer`, `LeadForm`, `StatsPanel`, `LeadTable`).
* `/src/pages/`: Page orchestrators (`LandingPage`, `AdminPage` with auth check).

---

## 🤖 AI Usage Statement
AI was utilized during this project to speed up project scaffolding, assist in creating the multi-stage Docker deployment configurations, and structure the React application architecture (services, hooks, pages, components). Following the initial AI generation, I manually verified the Spring Security CORS origin patterns to allow wildcard subdomains, refined the client-side validation thresholds to match the database entities, and updated the CSS layout to implement the required credit links.

---

## ⚙️ Running Locally

### Prerequisites
* Node.js (v18+)
* npm

### Steps
1. Clone the repository.
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build the application for production:
   ```bash
   npm run build
   ```
