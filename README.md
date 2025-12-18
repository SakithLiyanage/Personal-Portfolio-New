# Sakith Liyanage - 3D Portfolio

An immersive, futuristic 3D portfolio website with full-stack capabilities including a blog, authentication, and admin dashboard.

![Portfolio Preview](preview.png)

## ✨ Features

### Frontend
- **Immersive 3D Developer Room**: Interactive Three.js scene with desk, laptop, monitor, and neon lights
- **Scroll-Controlled Camera**: GSAP-powered smooth camera movements
- **Futuristic Design**: Dark theme with cyan/purple neon accents
- **Responsive**: Fully responsive for desktop, tablet, and mobile
- **Blog System**: Medium-style blog with Markdown support
- **Authentication**: JWT-based login/register system
- **Admin Dashboard**: Manage blog posts, projects, and contact messages

### Backend
- **RESTful API**: Express.js server with full CRUD operations
- **MongoDB Database**: Mongoose models for users, blogs, projects, and contacts
- **JWT Authentication**: Secure token-based authentication
- **Image Upload**: Cloudinary integration support

## 🚀 Tech Stack

### Frontend
- React 18 + Vite
- React Router DOM
- Three.js + React Three Fiber
- @react-three/drei & @react-three/postprocessing
- GSAP + ScrollTrigger
- Framer Motion
- Tailwind CSS
- Zustand (state management)
- React Hook Form
- React Markdown + Syntax Highlighter

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT + Bcrypt (authentication)
- Express Validator
- Cloudinary (image uploads)

## 📁 Project Structure

```
Web/
├── src/                     # React frontend
│   ├── components/          # Reusable components
│   ├── pages/               # Page components
│   │   ├── admin/           # Admin dashboard pages
│   │   ├── HomePage.jsx
│   │   ├── BlogPage.jsx
│   │   ├── BlogPostPage.jsx
│   │   ├── LoginPage.jsx
│   │   └── RegisterPage.jsx
│   ├── three/               # Three.js components
│   │   ├── Scene.jsx
│   │   ├── DeveloperRoom.jsx
│   │   ├── CameraController.jsx
│   │   ├── FloatingGeometry.jsx
│   │   ├── SkillOrbs.jsx
│   │   ├── Particles.jsx
│   │   └── Lights.jsx
│   ├── store/               # Zustand stores
│   ├── hooks/               # Custom hooks
│   ├── utils/               # Utilities
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── server/                  # Express backend
│   ├── models/              # Mongoose models
│   │   ├── User.js
│   │   ├── Blog.js
│   │   ├── Project.js
│   │   └── Contact.js
│   ├── routes/              # API routes
│   │   ├── auth.js
│   │   ├── blog.js
│   │   ├── projects.js
│   │   └── contact.js
│   ├── middleware/          # Middleware
│   │   └── auth.js
│   ├── index.js             # Server entry
│   └── seed.js              # Database seeder
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🛠️ Installation

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- npm or yarn

### 1. Clone the Repository
```bash
git clone https://github.com/sakithliyanage/portfolio-3d.git
cd portfolio-3d
```

### 2. Install Frontend Dependencies
```bash
npm install
```

### 3. Install Backend Dependencies
```bash
cd server
npm install
cd ..
```

### 4. Environment Setup

Create `.env` file in the `server` folder:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your-super-secret-jwt-key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

Create `.env` file in root folder (optional):
```env
VITE_API_URL=http://localhost:5000/api
```

### 5. Seed the Database
```bash
cd server
node seed.js
```

This creates an admin user and sample data:
- **Email**: admin@example.com
- **Password**: admin123

### 6. Run Development Servers

**Option A: Run Both (Recommended)**
```bash
npm run dev:full
```

**Option B: Run Separately**
```bash
# Terminal 1 - Frontend
npm run dev

# Terminal 2 - Backend
cd server && npm run dev
```

### 7. Open in Browser
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 🌐 Deployment

### Frontend (Vercel)
1. Push to GitHub
2. Import project in Vercel
3. Set environment variables
4. Deploy

### Backend (Render/Railway)
1. Create new web service
2. Connect GitHub repo
3. Set build command: `cd server && npm install`
4. Set start command: `cd server && npm start`
5. Add environment variables

### MongoDB (Atlas)
1. Create free cluster at mongodb.com
2. Get connection string
3. Update MONGODB_URI in backend .env

## 📄 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Blog
- `GET /api/blog` - Get published posts
- `GET /api/blog/:slug` - Get single post
- `POST /api/blog` - Create post (admin)
- `PUT /api/blog/:id` - Update post (admin)
- `DELETE /api/blog/:id` - Delete post (admin)

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get messages (admin)
- `PUT /api/contact/:id/read` - Mark as read (admin)

## 🎨 Customization

### Changing Colors
Edit `tailwind.config.js`:
```js
colors: {
  primary: '#0ff',      // Cyan
  secondary: '#a855f7', // Purple
  accent: '#3b82f6',    // Blue
}
```

### Adding Skills
Edit `src/three/SkillOrbs.jsx`:
```js
const skills = [
  { name: 'React', color: '#61DAFB' },
  // Add more skills...
]
```

### Modifying 3D Scene
- `src/three/DeveloperRoom.jsx` - Main room setup
- `src/three/FloatingGeometry.jsx` - Hero geometry
- `src/three/Lights.jsx` - Lighting setup

## 📱 Sections

1. **Hero** - 3D Developer Room with animated elements
2. **About** - Journey timeline with education and experience
3. **Skills** - 3D floating skill orbs with hover effects
4. **Projects** - Project cards with tilt animations
5. **Services** - Services offered with icons
6. **Contact** - Contact form with validation
7. **Blog** - Blog listing with tag filtering
8. **Admin** - Dashboard for content management

## 👤 Author

**Sakith Liyanage**
- Portfolio: [sakithliyanage.com](https://sakithliyanage.github.io/sakithliyanage.com/)
- GitHub: [@sakithliyanage](https://github.com/sakithliyanage)
- LinkedIn: [sakithliyanage](https://linkedin.com/in/sakithliyanage)

## 📄 License

MIT License - Feel free to use for your own portfolio!

---

Built with ❤️ using React, Three.js, and Node.js
