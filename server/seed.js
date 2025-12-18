import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';

dotenv.config();

// Import models
import User from './models/User.js';
import Blog from './models/Blog.js';
import Project from './models/Project.js';
import Contact from './models/Contact.js';

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb+srv://sakith:1234@cluster0.c21zr64.mongodb.net/?appName=Cluster0');
    console.log('Connected to MongoDB');

    // Clear existing data
    await User.deleteMany({});
    await Blog.deleteMany({});
    await Project.deleteMany({});
    await Contact.deleteMany({});
    console.log('Cleared existing data');

    // Create admin user
    const admin = await User.create({
      name: 'Sakith Liyanage',
      email: 'admin@example.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log('Created admin user');

    // Create blog posts
    const blogs = await Blog.create([
      {
        title: 'Getting Started with React Three Fiber',
        slug: 'getting-started-with-react-three-fiber',
        excerpt: 'Learn how to create stunning 3D experiences in React using React Three Fiber and Three.js.',
        content: `
# Getting Started with React Three Fiber

React Three Fiber is a React renderer for Three.js, allowing you to build 3D scenes declaratively using React components.

## Why React Three Fiber?

- **Declarative**: Build 3D scenes using familiar React patterns
- **Performant**: Automatic disposal, re-render batching, and more
- **Ecosystem**: Works with the entire React ecosystem

## Installation

\`\`\`bash
npm install three @react-three/fiber @react-three/drei
\`\`\`

## Basic Example

\`\`\`jsx
import { Canvas } from '@react-three/fiber'

function Box() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="hotpink" />
    </mesh>
  )
}

function App() {
  return (
    <Canvas>
      <ambientLight />
      <pointLight position={[10, 10, 10]} />
      <Box />
    </Canvas>
  )
}
\`\`\`

Happy coding! 🚀
        `,
        coverImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&h=600&fit=crop',
        tags: ['React', 'Three.js', 'Tutorial', '3D'],
        author: admin._id,
        isPublished: true,
        publishedAt: new Date(),
        views: 1234
      },
      {
        title: 'Building Modern Web Apps with MERN Stack',
        slug: 'building-modern-web-apps-with-mern-stack',
        excerpt: 'A comprehensive guide to building full-stack applications using MongoDB, Express, React, and Node.js.',
        content: `
# Building Modern Web Apps with MERN Stack

The MERN stack is a popular choice for building modern web applications.

## What is MERN?

- **M**ongoDB - NoSQL database
- **E**xpress.js - Backend framework
- **R**eact - Frontend library
- **N**ode.js - Runtime environment

## Project Structure

\`\`\`
project/
├── client/          # React frontend
├── server/          # Express backend
├── package.json
└── README.md
\`\`\`

## Getting Started

Create your backend with Express...

## Conclusion

The MERN stack provides everything you need to build modern web applications!
        `,
        coverImage: 'https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=1200&h=600&fit=crop',
        tags: ['MERN', 'Full Stack', 'Tutorial', 'MongoDB'],
        author: admin._id,
        isPublished: true,
        publishedAt: new Date(),
        views: 856
      },
      {
        title: 'Mastering Tailwind CSS',
        slug: 'mastering-tailwind-css',
        excerpt: 'Discover tips and tricks for using Tailwind CSS to build beautiful, responsive interfaces quickly.',
        content: `
# Mastering Tailwind CSS

Tailwind CSS is a utility-first CSS framework that makes building UIs fast and fun.

## Why Tailwind?

- Utility-first approach
- Highly customizable
- Great developer experience
- Excellent documentation

## Example

\`\`\`html
<div class="bg-white rounded-lg shadow-lg p-6 hover:shadow-xl transition-shadow">
  <h2 class="text-2xl font-bold text-gray-900">Hello World</h2>
  <p class="text-gray-600 mt-2">This is a card component.</p>
</div>
\`\`\`
        `,
        coverImage: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=1200&h=600&fit=crop',
        tags: ['CSS', 'Tailwind', 'Design', 'Frontend'],
        author: admin._id,
        isPublished: true,
        publishedAt: new Date(),
        views: 523
      }
    ]);
    console.log('Created blog posts');

    // Create projects
    const projects = await Project.create([
      {
        title: 'E-Commerce Platform',
        slug: 'e-commerce-platform',
        description: 'A full-featured e-commerce platform with user authentication, product management, shopping cart, and payment processing.',
        longDescription: 'Built with React, Node.js, Express, and MongoDB. Features include user authentication, product catalog, shopping cart, Stripe payment integration, order management, and admin dashboard.',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=500&fit=crop',
        technologies: ['React', 'Node.js', 'MongoDB', 'Express', 'Stripe', 'Tailwind CSS'],
        githubUrl: 'https://github.com/sakithliyanage/ecommerce',
        liveUrl: 'https://ecommerce-demo.vercel.app',
        featured: true,
        category: 'web',
        status: 'completed'
      },
      {
        title: 'Task Management App',
        slug: 'task-management-app',
        description: 'A collaborative task management application with real-time updates, team workspaces, and progress tracking.',
        longDescription: 'Built with React and Firebase. Features include real-time collaboration, drag-and-drop task management, team workspaces, file attachments, and notification system.',
        image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=800&h=500&fit=crop',
        technologies: ['React', 'Firebase', 'Tailwind CSS', 'Framer Motion'],
        githubUrl: 'https://github.com/sakithliyanage/taskapp',
        liveUrl: 'https://taskapp-demo.vercel.app',
        featured: true,
        category: 'web',
        status: 'completed'
      },
      {
        title: 'Weather Dashboard',
        slug: 'weather-dashboard',
        description: 'A beautiful weather dashboard with location-based forecasts, interactive maps, and weather alerts.',
        image: 'https://images.unsplash.com/photo-1592210454359-9043f067919b?w=800&h=500&fit=crop',
        technologies: ['React', 'OpenWeather API', 'Chart.js', 'Tailwind CSS'],
        githubUrl: 'https://github.com/sakithliyanage/weather',
        liveUrl: 'https://weather-demo.vercel.app',
        featured: false,
        category: 'web',
        status: 'completed'
      },
      {
        title: 'Portfolio Website',
        slug: 'portfolio-website',
        description: 'An immersive 3D portfolio website built with React Three Fiber, featuring scroll animations and interactive elements.',
        image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=500&fit=crop',
        technologies: ['React', 'Three.js', 'GSAP', 'Tailwind CSS', 'Framer Motion'],
        githubUrl: 'https://github.com/sakithliyanage/portfolio',
        liveUrl: 'https://sakithliyanage.com',
        featured: true,
        category: 'web',
        status: 'completed'
      },
      {
        title: 'Chat Application',
        slug: 'chat-application',
        description: 'Real-time chat application with private messaging, group chats, and media sharing capabilities.',
        image: 'https://images.unsplash.com/photo-1611746872915-64382b5c76da?w=800&h=500&fit=crop',
        technologies: ['React', 'Socket.io', 'Node.js', 'MongoDB'],
        githubUrl: 'https://github.com/sakithliyanage/chatapp',
        featured: false,
        category: 'web',
        status: 'in-progress'
      }
    ]);
    console.log('Created projects');

    // Create sample contact messages
    await Contact.create([
      {
        name: 'John Doe',
        email: 'john@example.com',
        subject: 'Project Inquiry',
        message: 'Hi Sakith, I am interested in working with you on a web development project. We need a modern e-commerce platform for our business. Please let me know your availability and rates.',
        isRead: false
      },
      {
        name: 'Jane Smith',
        email: 'jane@company.com',
        subject: 'Job Opportunity',
        message: 'We have an exciting opportunity for a Full Stack Developer position at our company. Your portfolio is impressive and we would love to discuss this opportunity with you.',
        isRead: false
      },
      {
        name: 'Mike Johnson',
        email: 'mike@startup.io',
        subject: 'Collaboration Request',
        message: 'I loved your portfolio! Would you be open to collaborating on an open source project? We are building a developer tool and could use your expertise.',
        isRead: true
      }
    ]);
    console.log('Created sample contacts');

    console.log('\n✅ Database seeded successfully!');
    console.log('\n📧 Admin Login:');
    console.log('   Email: admin@example.com');
    console.log('   Password: admin123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedData();
