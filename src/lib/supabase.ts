import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

// Create a mock client for development when environment variables are not set
let supabase: any;

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "Supabase environment variables not found. Using mock client for development.",
  );

  // Mock Supabase client for development
  supabase = {
    auth: {
      signUp: () => Promise.resolve({ data: null, error: null }),
      signInWithPassword: () => Promise.resolve({ data: null, error: null }),
      signOut: () => Promise.resolve({ error: null }),
      getUser: () => Promise.resolve({ data: { user: null }, error: null }),
      onAuthStateChange: () => ({
        data: { subscription: { unsubscribe: () => {} } },
      }),
    },
    from: () => ({
      select: () => Promise.resolve({ data: [], error: null }),
      insert: () => Promise.resolve({ data: null, error: null }),
      update: () => Promise.resolve({ data: null, error: null }),
      delete: () => Promise.resolve({ data: null, error: null }),
    }),
  };
} else {
  supabase = createClient(supabaseUrl, supabaseAnonKey);
}

export { supabase };

// Database types
export interface User {
  id: string;
  email: string;
  name: string;
  role: "teacher" | "student";
  avatar_url?: string;
  created_at: string;
}

export interface Class {
  id: string;
  title: string;
  description: string;
  code: string;
  teacher_id: string;
  schedule: string;
  location: string;
  created_at: string;
  updated_at: string;
}

export interface ClassEnrollment {
  id: string;
  class_id: string;
  student_id: string;
  enrolled_at: string;
}

export interface Assignment {
  id: string;
  class_id: string;
  title: string;
  description: string;
  due_date: string;
  points: number;
  created_at: string;
}

export interface AssignmentSubmission {
  id: string;
  assignment_id: string;
  student_id: string;
  content: string;
  file_url?: string;
  submitted_at: string;
  grade?: number;
  feedback?: string;
}

export interface Material {
  id: string;
  class_id: string;
  title: string;
  description: string;
  file_url: string;
  file_type: string;
  created_at: string;
}

export interface Attendance {
  id: string;
  class_id: string;
  student_id: string;
  date: string;
  status: "present" | "absent" | "late";
  created_at: string;
}

export interface Quiz {
  id: string;
  class_id: string;
  title: string;
  questions: QuizQuestion[];
  is_active: boolean;
  created_at: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correct_answer: number;
}

export interface QuizResponse {
  id: string;
  quiz_id: string;
  student_id: string;
  answers: number[];
  score: number;
  submitted_at: string;
}
