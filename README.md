# Jesse Portfolio - Full-Stack Developer

A modern, responsive portfolio website built with Next.js 14, TypeScript, TailwindCSS, Prisma, and PostgreSQL. This portfolio showcases projects, skills, and experience with a clean, professional design.

## 🚀 Features

- **Modern Tech Stack**: Next.js 14 with App Router, TypeScript, TailwindCSS
- **Database Integration**: Prisma ORM with PostgreSQL for project data
- **Responsive Design**: Mobile-first approach with TailwindCSS
- **Component Library**: Built with shadcn/ui components
- **SEO Optimized**: Proper metadata and semantic HTML
- **Deployment Ready**: Configured for Vercel deployment

## 📁 Project Structure

```
src/
├── app/                    # Next.js App Router pages
│   ├── about/             # About page
│   ├── contact/           # Contact page
│   ├── projects/          # Projects page
│   ├── layout.tsx         # Root layout
│   ├── page.tsx           # Home page
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── ui/               # shadcn/ui components
│   ├── Navbar.tsx        # Navigation component
│   ├── Footer.tsx        # Footer component
│   └── ProjectCard.tsx   # Project display component
├── lib/                   # Utility functions
│   ├── prisma.ts         # Prisma client
│   └── utils.ts          # Utility functions
└── types/                 # TypeScript type definitions
    └── index.ts          # Shared types
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **UI Components**: shadcn/ui
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Deployment**: Vercel

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- SQLite (included with Node.js) for local development
- PostgreSQL database (for production)
- npm, yarn, or pnpm

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables (Optional)**
   ```bash
   cp .env.example .env.local
   ```
   
   For local development, the SQLite database is already configured. For production, update `.env.local` with your PostgreSQL connection:
   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/portfolio_db"
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Push schema to database
   npm run db:push
   
   # Seed the database with sample data
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Database Schema

The portfolio uses a simple Project model with SQLite for local development:

```prisma
datasource db {
  provider = "sqlite"
  url      = "file:./dev.db"
}

model Project {
  id          Int      @id @default(autoincrement())
  title       String
  description String
  techStack   String
  imageUrl    String
  githubUrl   String
  demoUrl     String
  createdAt   DateTime @default(now())
}
```

**Note**: For production deployment, change the datasource to PostgreSQL in `prisma/schema.prisma`.

## 🎨 Customization

### Adding Projects

1. **Via Database Seed**: Edit `prisma/seed.ts` and run `npm run db:seed`
2. **Via Database**: Directly insert records into the projects table
3. **Via Admin Interface**: (Future feature)

### Styling

- **Colors**: Modify CSS variables in `src/app/globals.css`
- **Components**: Update shadcn/ui components in `src/components/ui/`
- **Layout**: Modify page components in `src/app/`

### Content

- **About Page**: Update skills and experience in `src/app/about/page.tsx`
- **Contact**: Update social links in `src/components/Footer.tsx`
- **Hero Section**: Modify content in `src/app/page.tsx`

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in Vercel dashboard:
   - `DATABASE_URL`: Your production PostgreSQL URL
3. **Deploy**: Vercel will automatically deploy on push

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- Render
- DigitalOcean App Platform

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema to database
- `npm run db:seed` - Seed database with sample data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing framework
- [TailwindCSS](https://tailwindcss.com/) for utility-first CSS
- [shadcn/ui](https://ui.shadcn.com/) for beautiful components
- [Prisma](https://prisma.io/) for database management
- [Vercel](https://vercel.com/) for seamless deployment

---

Built with ❤️ by Jesse
