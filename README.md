🍵 Steep & Soothe — Fullstack E-Commerce Platform
A modern, responsive e-commerce web application for specialty Coffee & Tea, built with React 18, Redux Toolkit, Firebase, Cloudinary, and Tailwind CSS. Features a polished customer shopping experience and a powerful admin management panel.
🚀 Live Demo
Table
Environment	Link
🌐 Customer Website	https://steepsoothe.netlify.app/
🔐 Admin Panel	https://steepsoothe.netlify.app/admin/dashboard

Table
Home Page	Product Catalog	Admin Dashboard
✨ Features
🛒 Customer Website
Table
Page	Route	Access	Description
Home	/	Public	Hero banner, featured teas, categories, testimonials
Products	/products	Public	Browse catalog with filter, sort, search
Product Detail	/products/:slug	Public	Image gallery, reviews, related products, add to cart
About	/about	Public	Brand story, values, team
Contact	/contact	Public	Contact form with validation
Login	/login	Public	Email/password + Google OAuth
Register	/register	Public	Account creation with validation
Cart	/cart	🔒 Protected	Quantity management, price calculation
Checkout	/checkout	🔒 Protected	Shipping, payment, order confirmation
My Orders	/my-orders	🔒 Protected	Order history, status tracking
Profile	/profile	🔒 Protected	Edit profile, change password
Wishlist	/wishlist	🔒 Protected	Save favorite products
Addresses	/addresses	🔒 Protected	Manage shipping addresses
🛠️ Admin Panel
Table
Page	Route	Description
Dashboard	/admin/dashboard	Sales overview, charts, KPIs
Products	/admin/products	CRUD products, image upload, stock
Orders	/admin/orders	View, filter, update order status
Users	/admin/users	Customer list, role management
Register Admin	/admin/register	Create new admin accounts
🏗️ Tech Stack
Table
Layer	Technology
Frontend	React 18, React Router DOM v6, Tailwind CSS
State Management	Redux Toolkit, React-Redux
Backend & Database	Firebase (Firestore, Auth, Storage)
Image Hosting	Cloudinary
Build Tool	Vite
Icons	Lucide React
Notifications	React Hot Toast
Deployment	Netlify
📁 Project Structure
plain
steep-soothe/
├── public/
│   └── assets/
├── src/
│   ├── firebase/
│   │   ├── config.js          # Firebase app initialization
│   │   ├── auth.js            # Auth helpers (login, register, logout)
│   │   ├── db.js              # Firestore CRUD helpers
│   │   └── storage.js         # Cloudinary/Firebase Storage upload
│   ├── components/
│   │   ├── common/            # Navbar, Footer, MainLayout, AdminLayout, Loader
│   │   ├── product/           # ProductCard, ProductGrid, ProductGallery
│   │   ├── cart/              # CartItem, CartSummary, CartDrawer
│   │   └── ui/                # Button, Input, Modal, Badge, Skeleton
│   ├── pages/
│   │   ├── customer/          # Home, Products, ProductDetail, Cart, Checkout,
│   │   │                      # Login, Register, Profile, MyOrders, Wishlist,
│   │   │                      # Addresses, About, Contact
│   │   └── admin/             # Dashboard, Products, Orders, Users, Register
│   ├── hooks/
│   │   ├── useAuth.js         # Auth state & actions
│   │   ├── useFirestore.js    # Firestore query hooks
│   │   └── useCart.js         # Cart operations hook
│   ├── redux/
│   │   ├── store.js           # Redux store configuration
│   │   └── slices/
│   │       ├── authSlice.js   # User auth state
│   │       ├── cartSlice.js   # Shopping cart state
│   │       ├── productSlice.js # Product catalog state
│   │       ├── orderSlice.js  # Order state
│   │       └── uiSlice.js     # UI state (toasts, loaders, modals)
│   ├── routes/
│   │   ├── AppRoutes.jsx      # All route definitions
│   │   ├── ProtectedRoute.jsx # Auth guard for customer routes
│   │   └── AdminRoute.jsx     # Role guard for admin routes
│   ├── utils/
│   │   ├── constants.js       # App constants, route paths
│   │   └── helpers.js         # Formatters, validators, utilities
│   ├── styles/
│   │   └── globals.css        # Tailwind directives + custom styles
│   ├── App.jsx
│   └── main.jsx
├── firestore.rules              # Firestore security rules
├── firestore.indexes.json       # Composite query indexes
├── storage.rules                # Firebase Storage rules
├── firebase.json                # Firebase project config
├── .env                         # Environment variables (NOT in repo)
├── .env.example                 # Env template for contributors
├── vite.config.js
├── tailwind.config.js
└── package.json
⚙️ Installation & Setup
Prerequisites
Node.js v18+
npm or yarn
Firebase project
Cloudinary account
1. Clone the Repository
bash
git clone https://github.com/yourusername/steep-soothe.git
cd steep-soothe
2. Install Dependencies
bash
npm install
3. Environment Variables
Create a .env file in the root directory:
env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# Cloudinary
VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
VITE_CLOUDINARY_UPLOAD_PRESET=your_upload_preset

# App
VITE_APP_NAME=Steep & Soothe
4. Run Locally
bash
npm run dev
App runs at http://localhost:5173
5. Build for Production
bash
npm run build
🔥 Firebase Setup
Go to Firebase Console
Create a new project
Enable Authentication → Email/Password + Google provider
Create Cloud Firestore database (start in test mode, then deploy rules)
Enable Storage for image backups
Register a web app, copy config to .env
Deploy security rules:
bash
firebase deploy --only firestore:rules
firebase deploy --only storage:rules
☁️ Cloudinary Setup
Sign up at Cloudinary
Go to Settings → Upload → Add upload preset (unsigned)
Note your Cloud Name and Upload Preset
Add to .env
🔐 Admin Access
Register a customer account via /register
In Firebase Console → Firestore → users collection → find your UID
Change the role field from "customer" to "admin"
Log out and log back in
Navigate to /admin/dashboard
🛡️ Security
Firestore Rules enforce data access control (see firestore.rules)
Storage Rules restrict uploads by role and file type
Route Guards prevent unauthorized UI access
Input Validation on all forms (client + server-side via rules)
Environment Variables keep API keys out of source code
🧪 Testing
bash
# Run dev server
npm run dev

# Build check
npm run build

# Lint
npm run lint
🚀 Deployment
Netlify (Recommended)
bash
# Install Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy --prod --dir=dist
Or connect your GitHub repo to Netlify for auto-deploys on every push.
👨‍💻 Author
Usman ALi — Fullstack Developer Intern
📧 usmnusmi@gmail.com
🔗 LinkedIn :https://www.linkedin.com/in/usman-ali-4b2bbb326/| Portfolio :https://usmanaliportfoliosite.netlify.app/
📄 License
Built for educational and internship demonstration purposes.
Brewed with ☕ and steeped with 🍵 for tea & coffee lovers everywhere.