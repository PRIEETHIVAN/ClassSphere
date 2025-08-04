# ClassSphere Virtual Classroom Platform

A comprehensive virtual classroom platform with role-based access control, real-time collaboration, and modern UI/UX.

## Features

### 👥 User Roles and Privileges

#### 🧑‍🏫 Teacher Privileges:
- Full dashboard access to manage classes
- Create, update, and delete classes
- Manage student enrollments (via invite code or email)
- Upload and manage lecture content (PDFs, videos, links)
- Create and publish assignments with deadlines
- Mark and export attendance (manual or QR)
- Launch polls/quizzes with live results
- Moderate real-time class chat
- View and grade submitted student assignments
- Export reports (PDF/CSV)

#### 👨‍🎓 Student Privileges:
- Personalized dashboard to view enrolled classes
- Join classes using class codes
- Access shared materials and resources
- Submit assignments before deadlines
- Participate in polls/quizzes
- Engage in live chat
- Track attendance & performance
- View feedback from teacher

## 🧭 Routing Structure & Access Control

### Public Routes:
- `/` → Landing page
- `/login` → Login (Supabase Auth)
- `/register` → Register (choose role: student or teacher)
- `/404` → Not Found

### Teacher Routes:
- `/teacher/dashboard` → Overview of all classes
- `/teacher/class/:id` → Class details
- `/teacher/class/:id/assignments` → Manage assignments
- `/teacher/class/:id/attendance` → Mark/view attendance
- `/teacher/class/:id/materials` → Upload/view resources
- `/teacher/class/:id/quiz` → Create/manage quizzes
- `/teacher/profile` → Manage teacher profile

### Student Routes:
- `/student/dashboard` → List of joined classes
- `/student/class/:id` → View class details
- `/student/class/:id/materials` → Access shared materials
- `/student/class/:id/assignments` → Submit/view assignments
- `/student/class/:id/quiz` → Participate in quizzes
- `/student/profile` → Manage student profile

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd classsphere
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:
   ```env
   VITE_SUPABASE_URL=your_supabase_project_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   VITE_TEMPO=false
   ```

4. **Set up Supabase Database**
   
   Create the following tables in your Supabase database:

   ```sql
   -- Users table (extends Supabase auth.users)
   CREATE TABLE public.users (
     id UUID REFERENCES auth.users(id) PRIMARY KEY,
     email TEXT NOT NULL,
     name TEXT NOT NULL,
     role TEXT CHECK (role IN ('teacher', 'student')) NOT NULL,
     avatar_url TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Classes table
   CREATE TABLE public.classes (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     title TEXT NOT NULL,
     description TEXT,
     code TEXT UNIQUE NOT NULL,
     teacher_id UUID REFERENCES public.users(id) NOT NULL,
     schedule TEXT,
     location TEXT,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Class enrollments table
   CREATE TABLE public.class_enrollments (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     class_id UUID REFERENCES public.classes(id) ON DELETE CASCADE,
     student_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
     enrolled_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     UNIQUE(class_id, student_id)
   );

   -- Assignments table
   CREATE TABLE public.assignments (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     class_id UUID REFERENCES public.classes(id) ON DELETE CASCADE,
     title TEXT NOT NULL,
     description TEXT,
     due_date TIMESTAMP WITH TIME ZONE NOT NULL,
     points INTEGER DEFAULT 100,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Assignment submissions table
   CREATE TABLE public.assignment_submissions (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     assignment_id UUID REFERENCES public.assignments(id) ON DELETE CASCADE,
     student_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
     content TEXT,
     file_url TEXT,
     submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     grade INTEGER,
     feedback TEXT,
     UNIQUE(assignment_id, student_id)
   );

   -- Materials table
   CREATE TABLE public.materials (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     class_id UUID REFERENCES public.classes(id) ON DELETE CASCADE,
     title TEXT NOT NULL,
     description TEXT,
     file_url TEXT NOT NULL,
     file_type TEXT NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Attendance table
   CREATE TABLE public.attendance (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     class_id UUID REFERENCES public.classes(id) ON DELETE CASCADE,
     student_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
     date DATE NOT NULL,
     status TEXT CHECK (status IN ('present', 'absent', 'late')) NOT NULL,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     UNIQUE(class_id, student_id, date)
   );

   -- Quizzes table
   CREATE TABLE public.quizzes (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     class_id UUID REFERENCES public.classes(id) ON DELETE CASCADE,
     title TEXT NOT NULL,
     questions JSONB NOT NULL,
     is_active BOOLEAN DEFAULT false,
     created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
   );

   -- Quiz responses table
   CREATE TABLE public.quiz_responses (
     id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
     quiz_id UUID REFERENCES public.quizzes(id) ON DELETE CASCADE,
     student_id UUID REFERENCES public.users(id) ON DELETE CASCADE,
     answers JSONB NOT NULL,
     score INTEGER,
     submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
     UNIQUE(quiz_id, student_id)
   );
   ```

5. **Set up Row Level Security (RLS)**
   
   Enable RLS and create policies for each table:

   ```sql
   -- Enable RLS on all tables
   ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.classes ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.class_enrollments ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.assignments ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.assignment_submissions ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.materials ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.attendance ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.quizzes ENABLE ROW LEVEL SECURITY;
   ALTER TABLE public.quiz_responses ENABLE ROW LEVEL SECURITY;

   -- Users can read their own profile
   CREATE POLICY "Users can view own profile" ON public.users
     FOR SELECT USING (auth.uid() = id);

   -- Users can update their own profile
   CREATE POLICY "Users can update own profile" ON public.users
     FOR UPDATE USING (auth.uid() = id);

   -- Teachers can manage their classes
   CREATE POLICY "Teachers can manage their classes" ON public.classes
     FOR ALL USING (auth.uid() = teacher_id);

   -- Students can view classes they're enrolled in
   CREATE POLICY "Students can view enrolled classes" ON public.classes
     FOR SELECT USING (
       EXISTS (
         SELECT 1 FROM public.class_enrollments 
         WHERE class_id = id AND student_id = auth.uid()
       )
     );

   -- Add more policies as needed...
   ```

6. **Run the development server**
   ```bash
   npm run dev
   ```

7. **Open your browser**
   Navigate to `http://localhost:5173`

## 🛠️ Technology Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS + Radix UI
- **Authentication**: Supabase Auth
- **Database**: Supabase PostgreSQL
- **Routing**: React Router DOM
- **Build Tool**: Vite
- **State Management**: React Context + Hooks

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # Radix UI components
│   └── ProtectedRoute.tsx
├── contexts/           # React contexts
│   └── AuthContext.tsx
├── lib/               # Utility libraries
│   ├── supabase.ts    # Supabase client & types
│   └── utils.ts       # Utility functions
├── pages/             # Page components
│   ├── auth/          # Authentication pages
│   ├── teacher/       # Teacher-specific pages
│   ├── student/       # Student-specific pages
│   ├── Landing.tsx    # Landing page
│   └── NotFound.tsx   # 404 page
└── App.tsx            # Main app component
```

## 🔐 Security Features

- Role-based access control (RBAC)
- Protected routes with authentication checks
- Row Level Security (RLS) in database
- Secure authentication with Supabase
- Input validation and sanitization

## 🎨 UI/UX Features

- Responsive design for all devices
- Modern, accessible interface
- Dark/light mode support
- Loading states and error handling
- Intuitive navigation
- Real-time updates

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Netlify
1. Connect your GitHub repository to Netlify
2. Set environment variables in Netlify dashboard
3. Deploy automatically on push to main branch

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, please open an issue in the GitHub repository or contact the development team. 