import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

const sampleProjects = [
  {
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce platform built with Next.js, featuring user authentication, payment integration, and admin dashboard. Includes real-time inventory management and order tracking.',
    techStack: 'Next.js, TypeScript, Prisma, PostgreSQL, Stripe, TailwindCSS',
    imageUrl: '/placeholder-ecommerce.jpg',
    githubUrl: 'https://github.com/jesse/ecommerce-platform',
    demoUrl: 'https://ecommerce-demo.vercel.app'
  },
  {
    title: 'Task Management App',
    description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features. Built with modern web technologies.',
    techStack: 'React, Node.js, Socket.io, MongoDB, Express, Material-UI',
    imageUrl: '/placeholder-task.jpg',
    githubUrl: 'https://github.com/jesse/task-manager',
    demoUrl: 'https://taskmanager-demo.vercel.app'
  },
  {
    title: 'Data Visualization Dashboard',
    description: 'An interactive dashboard for visualizing complex datasets with custom charts, filters, and real-time data updates. Features advanced analytics and export capabilities.',
    techStack: 'Python, Flask, D3.js, PostgreSQL, Chart.js, Bootstrap',
    imageUrl: '/placeholder-dashboard.jpg',
    githubUrl: 'https://github.com/jesse/data-dashboard',
    demoUrl: 'https://data-dashboard.vercel.app'
  },
  {
    title: 'Weather Forecast App',
    description: 'A responsive weather application with location-based forecasts, interactive maps, and detailed weather analytics. Includes historical data and weather alerts.',
    techStack: 'Vue.js, Express, OpenWeather API, Leaflet, PWA',
    imageUrl: '/placeholder-weather.jpg',
    githubUrl: 'https://github.com/jesse/weather-app',
    demoUrl: 'https://weather-app-demo.vercel.app'
  },
  {
    title: 'Social Media Analytics',
    description: 'A comprehensive social media analytics platform that tracks engagement metrics, sentiment analysis, and provides actionable insights for content creators.',
    techStack: 'React, Python, FastAPI, Redis, TensorFlow, AWS',
    imageUrl: '/placeholder-social.jpg',
    githubUrl: 'https://github.com/jesse/social-analytics',
    demoUrl: 'https://social-analytics.vercel.app'
  },
  {
    title: 'Portfolio Website',
    description: 'This very portfolio website! Built with Next.js 14, TypeScript, and TailwindCSS. Features a modern design, responsive layout, and seamless user experience.',
    techStack: 'Next.js 14, TypeScript, TailwindCSS, Prisma, PostgreSQL, Vercel',
    imageUrl: '/placeholder-portfolio.jpg',
    githubUrl: 'https://github.com/jesse/portfolio',
    demoUrl: 'https://jesse-portfolio.vercel.app'
  }
]

async function main() {
  console.log('Starting database seeding...')

  // Clear existing projects
  await prisma.project.deleteMany({})
  console.log('Cleared existing projects')

  // Create sample projects
  for (const project of sampleProjects) {
    await prisma.project.create({
      data: project
    })
  }

  console.log(`Created ${sampleProjects.length} sample projects`)
  console.log('Database seeding completed!')
}

main()
  .catch((e) => {
    console.error('Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
