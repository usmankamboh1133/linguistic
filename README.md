# Qur'anic Linguistics Academy

A full-stack, bilingual (Arabic RTL + English LTR) web application for learning the linguistics of the Holy Quran. Features structured courses in morphology (ṣarf), syntax (naḥw), rhetoric (balāghah), root word exploration, interactive quizzes, vocabulary tracking with spaced repetition, and an admin content studio.

## 🌟 Features

- **Bilingual Interface**: Full RTL support for Arabic and LTR for English with language toggle
- **Root Word Explorer**: Search and explore Arabic roots with derived forms and Quranic occurrences
- **Interactive Learning Modules**:
  - Morphology Trainer (patterns, word building)
  - Syntax Lab (grammatical parsing)
  - Rhetoric Module (balāghah concepts)
- **Quiz Engine**: Multiple question types with explanations and review
- **Spaced Repetition**: Smart vocabulary flashcards with mastery tracking
- **Progress Tracking**: Daily goals, streaks, and comprehensive analytics
- **Admin Content Studio**: Full CRUD for courses, lessons, roots, and quizzes

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router) with TypeScript
- **Styling**: TailwindCSS with custom Islamic aesthetic theme (emerald/gold)
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: NextAuth.js
- **Internationalization**: next-intl
- **Fonts**: Amiri & Scheherazade New (Arabic), Inter (English)

## 📋 Prerequisites

- Node.js 18+ and npm
- MongoDB (local installation or MongoDB Atlas account)

## 🚀 Quick Start

### 1. Clone and Install

```bash
cd linguistic
npm install
```

### 2. Environment Variables

Create `.env.local` file in the root directory:

```env
# Database
MONGODB_URI=mongodb://localhost:27017/quranic-linguistics
# Or use MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/quranic-linguistics

# NextAuth
NEXTAUTH_SECRET=your-super-secret-key-change-this-in-production
NEXTAUTH_URL=http://localhost:3000

# Optional: Google OAuth
# GOOGLE_CLIENT_ID=your-google-client-id
# GOOGLE_CLIENT_SECRET=your-google-client-secret
```

### 3. Seed Database

```bash
npm run seed
```

This will create:
- 2 users (admin@example.com and student@example.com, password: `password123`)
- 5 courses (Beginner to Advanced)
- 5 sample Arabic roots with derived forms
- Sample quizzes

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🌐 Default Credentials

After seeding:

- **Admin**: admin@example.com / password123
- **Student**: student@example.com / password123

## 📁 Project Structure

```
linguistic/
├── app/
│   ├── [locale]/           # Internationalized routes (en/ar)
│   │   ├── dashboard/      # Student dashboard
│   │   ├── courses/        # Course listing and lessons
│   │   ├── roots/          # Root word explorer
│   │   ├── quizzes/        # Quiz engine
│   │   └── ...
│   └── api/                # API routes
├── components/
│   ├── ui/                 # shadcn/ui components
│   ├── layout/             # Topbar, Footer
│   ├── dashboard/          # Dashboard components
│   └── ...
├── lib/
│   ├── db.ts               # MongoDB connection
│   ├── auth.ts             # Auth helpers
│   ├── i18n.ts             # Internationalization config
│   └── utils.ts            # Utilities
├── models/                 # Mongoose schemas
│   ├── User.ts
│   ├── Course.ts
│   ├── Root.ts
│   └── ...
├── messages/               # Translation files
│   ├── en.json
│   └── ar.json
├── seed/                   # Database seeding scripts
└── public/                 # Static assets
```

## 🎨 Theme Customization

The Islamic aesthetic theme uses:
- **Primary**: Emerald (#047857)
- **Accent**: Gold/Amber (#d97706)
- **Background**: Ivory/Stone-50 (#fafaf9)
- **Text**: Charcoal/Stone-900 (#1c1917)

Modify `tailwind.config.ts` and `app/globals.css` to customize.

## 📝 Content Notes

**Important**: The seed data includes:
- Full bilingual UI translations
- English content for courses/lessons/quizzes
- **Placeholder Arabic content** for educational materials
- Sample roots with minimal Arabic linguistic data

For production use, you should:
1. Populate authentic Qur'anic verse text (integrate Tanzil API or similar)
2. Add scholarly Arabic linguistic content
3. Hire academic consultants for curriculum development

## 🔒 Security

- Passwords hashed with bcrypt (12 rounds)
- Environment variables for sensitive data
- Role-based access control (student/contributor/admin)
- Input validation with Zod (recommended to implement in API routes)

## 🚢 Deployment

### Vercel (Recommended for Next.js)

1. Push code to GitHub
2. Import project to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy

### Environment Variables for Production

- Set `MONGODB_URI` to production MongoDB Atlas cluster
- Generate secure `NEXTAUTH_SECRET`: `openssl rand -base64 32`
- Update `NEXTAUTH_URL` to your production domain

### MongoDB Atlas Setup

1. Create free cluster at [https://cloud.mongodb.com](https://cloud.mongodb.com)
2. Create database user
3. Whitelist your deployment platform's IPs (or 0.0.0.0/0 for Vercel)
4. Copy connection string to `MONGODB_URI`

## 📖 API Routes

Key API endpoints:
- `POST /api/auth/signup` - User registration
- `POST /api/auth/[...nextauth]` - NextAuth handlers
- `GET /api/courses` - List courses
- `GET /api/roots?search=...` - Search roots
- `POST /api/quizzes/[id]/submit` - Submit quiz

## 🤝 Contributing

This is a demonstration project. For production:
1. Add comprehensive error handling
2. Implement rate limiting (use Upstash Redis for production)
3. Add automated testing
4. Enhance accessibility (ARIA labels, keyboard navigation)
5. Optimize database queries with proper indexes

## 📄 License

Educational project for learning purposes.

## 🙏 Acknowledgments

- Qur'anic text requires proper attribution
- Arabic linguistic data should be verified by scholars
- Islamic content must be handled with respect and accuracy

---

**Note**: This application is a technical demonstration. Qur'anic and Islamic educational content should be validated by qualified scholars before public use.
