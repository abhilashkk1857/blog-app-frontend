# 🎨 Blog App Frontend

### 🚀 React Client for the Headless Publishing Engine

A modern, responsive Single Page Application (SPA) built with **React**, **Vite**, and **Material UI**. This frontend consumes the secure REST API to provide a seamless blogging experience with authentication, content management, and interactivity.

This front-end is built for blog-app backend :- [click here to get the back-end code](https://github.com/abhilashkk1857/blog-app)

---

## 🌟 Key Features

* **🔐 Secure Authentication:**
    * User **Sign Up** & **Sign In** forms.
    * **JWT Handling:** Automatic token storage and attachment via Axios interceptors.
    * **Protected Routes:** Guards sensitive pages (like Create Post) from guest users.

* **📰 Content Discovery:**
    * **Home Feed:** Displays paginated posts with sorting.
    * **Category Filtering:** Visual indicators for post categories (Technology, Travel, etc.).
    * **Rich Previews:** Snippets of content displayed on cards.

* **✍️ Content Creation & Management:**
    * **Create Post:** A dedicated interface to author new content and assign categories.
    * **Delete Post:** Context-aware delete button (visible only to the post owner or Admin).

* **💬 Engagement:**
    * **Comments System:** Read and write comments on specific posts.
    * **Optimistic UI:** Immediate visual updates when adding comments.

---

## 🛠️ Tech Stack

* **Core:** React 18, Vite
* **Styling & UI:** Material UI (MUI) v5
* **Routing:** React Router DOM v6
* **State Management:** React Context API (AuthContext)
* **HTTP Client:** Axios
* **Utilities:** jwt-decode

---

## 🚀 Getting Started

### Prerequisites

* **Node.js** (v18 or higher)
* **npm** (Node Package Manager)
* **Running Backend:** Ensure your [Spring Boot Backend](https://github.com/abhilashkk1857/blog-app) is running locally or deployed.

### 1. Installation

Clone the repository and install dependencies:

```bash
git clone [https://github.com/YOUR_USERNAME/blog-frontend.git](https://github.com/YOUR_USERNAME/blog-frontend.git)
cd blog-frontend
npm install
```

### 2. Configuration
The application uses an environment variable to connect to the backend. Create a .env file in the root directory (optional for local dev, as it defaults to localhost):

Code snippet

```javascript
VITE_API_URL=http://localhost:8080/api/v1
Local Development: Defaults to http://localhost:8080/api/v1 if not set.
```

Production (Render): Set this to your deployed backend URL (e.g., https://blog-app-o4e8.onrender.com/api/v1).

3. Run the Application
Start the development server:

Bash
```bash 
npm run dev
Open your browser to http://localhost:5173.
```

📂 Project Structure
Plaintext

```plaintext 
src/
├── components/      # Reusable UI components (Navbar, etc.)
├── context/         # Global State (AuthContext)
├── pages/           # Page Views (Home, Login, PostDetails, CreatePost)
├── services/        # API Configuration (Axios Interceptors)
├── App.jsx          # Routing Logic
└── main.jsx         # Entry Point
```
### 🌐 Deployment
This project is optimized for deployment on Render as a Static Site.

**Build Command**: npm install && npm run build

**Publish Directory**: dist

**Rewrite Rule**: Add a Rewrite Rule in Render settings to support SPA routing:

**Source**: /*

**Destination**: /index.html

**Action**: Rewrite

**Author**:
Abhilash K K

LinkedIn: [Abhilash K K](https://linkedin.com/in/abhilash-k-k-22a880258)

GitHub: [abhilashkk1857](https://github.com/abhilashkk1857)