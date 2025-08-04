import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { 
  Plus, 
  Users, 
  FileText, 
  Calendar, 
  BarChart3, 
  Bell,
  LogOut,
  BookOpen,
  Clock,
  TrendingUp,
  CheckCircle,
  AlertCircle,
  Search,
  GraduationCap
} from 'lucide-react'
import { supabase } from '@/lib/supabase'
import type { Class, Assignment, ClassEnrollment } from '@/lib/supabase'

const StudentDashboard: React.FC = () => {
  const { user, signOut } = useAuth()
  const [enrolledClasses, setEnrolledClasses] = useState<Class[]>([])
  const [pendingAssignments, setPendingAssignments] = useState<Assignment[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [classCode, setClassCode] = useState('')

  useEffect(() => {
    fetchStudentData()
  }, [])

  const fetchStudentData = async () => {
    try {
      // Fetch enrolled classes
      const { data: enrollments } = await supabase
        .from('class_enrollments')
        .select('class_id')
        .eq('student_id', user?.id)

      if (enrollments && enrollments.length > 0) {
        const classIds = enrollments.map(e => e.class_id)
        const { data: classesData } = await supabase
          .from('classes')
          .select('*')
          .in('id', classIds)
          .order('created_at', { ascending: false })

        if (classesData) {
          setEnrolledClasses(classesData)
        }

        // Fetch pending assignments
        const { data: assignmentsData } = await supabase
          .from('assignments')
          .select('*')
          .in('class_id', classIds)
          .gte('due_date', new Date().toISOString())
          .order('due_date', { ascending: true })

        if (assignmentsData) {
          setPendingAssignments(assignmentsData)
        }
      }
    } catch (error) {
      console.error('Error fetching student data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleJoinClass = async () => {
    if (!classCode.trim()) return

    try {
      // Find class by code
      const { data: classData } = await supabase
        .from('classes')
        .select('*')
        .eq('code', classCode.trim())
        .single()

      if (classData) {
        // Check if already enrolled
        const { data: existingEnrollment } = await supabase
          .from('class_enrollments')
          .select('*')
          .eq('class_id', classData.id)
          .eq('student_id', user?.id)
          .single()

        if (existingEnrollment) {
          alert('You are already enrolled in this class!')
          return
        }

        // Enroll in class
        const { error } = await supabase
          .from('class_enrollments')
          .insert({
            class_id: classData.id,
            student_id: user?.id,
          })

        if (error) {
          console.error('Error enrolling in class:', error)
          alert('Failed to join class. Please try again.')
        } else {
          alert('Successfully joined class!')
          setClassCode('')
          fetchStudentData() // Refresh data
        }
      } else {
        alert('Class not found. Please check the class code.')
      }
    } catch (error) {
      console.error('Error joining class:', error)
      alert('Failed to join class. Please try again.')
    }
  }

  const handleSignOut = async () => {
    await signOut()
  }

  const filteredClasses = enrolledClasses.filter(cls =>
    cls.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cls.code.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const stats = {
    totalClasses: enrolledClasses.length,
    pendingAssignments: pendingAssignments.length,
    averageGrade: 87, // Mock data
    attendanceRate: 94 // Mock data
  }

  const upcomingDeadlines = pendingAssignments
    .slice(0, 5)
    .map(assignment => ({
      ...assignment,
      daysLeft: Math.ceil((new Date(assignment.due_date).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24))
    }))

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex items-center space-x-2">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span>Loading dashboard...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <BookOpen className="h-8 w-8 text-blue-600" />
              <span className="text-2xl font-bold text-gray-900">ClassSphere</span>
            </div>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" size="sm">
                <Bell className="h-5 w-5" />
              </Button>
              <div className="flex items-center space-x-2">
                <Avatar className="h-8 w-8">
                  <AvatarImage src={user?.user_metadata?.avatar_url} />
                  <AvatarFallback>
                    {user?.user_metadata?.name?.charAt(0) || 'S'}
                  </AvatarFallback>
                </Avatar>
                <div className="hidden md:block">
                  <p className="text-sm font-medium text-gray-900">
                    {user?.user_metadata?.name || 'Student'}
                  </p>
                  <p className="text-xs text-gray-500">Student</p>
                </div>
              </div>
              <Button variant="ghost" size="sm" onClick={handleSignOut}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome back, {user?.user_metadata?.name || 'Student'}!
          </h1>
          <p className="text-gray-600">
            Here's your learning progress and upcoming deadlines.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Enrolled Classes</CardTitle>
              <BookOpen className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalClasses}</div>
              <p className="text-xs text-muted-foreground">
                Active courses
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Assignments</CardTitle>
              <FileText className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.pendingAssignments}</div>
              <p className="text-xs text-muted-foreground">
                Due soon
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Grade</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.averageGrade}%</div>
              <p className="text-xs text-muted-foreground">
                Across all classes
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Attendance Rate</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.attendanceRate}%</div>
              <p className="text-xs text-muted-foreground">
                This semester
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Classes Section */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>My Classes</CardTitle>
                    <CardDescription>
                      Your enrolled courses and learning materials
                    </CardDescription>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                      <Input
                        placeholder="Search classes..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 w-48"
                      />
                    </div>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {enrolledClasses.length === 0 ? (
                  <div className="text-center py-8">
                    <GraduationCap className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <h3 className="text-lg font-medium text-gray-900 mb-2">
                      No classes yet
                    </h3>
                    <p className="text-gray-500 mb-4">
                      Join your first class to get started
                    </p>
                    <div className="flex items-center space-x-2 justify-center">
                      <Input
                        placeholder="Enter class code"
                        value={classCode}
                        onChange={(e) => setClassCode(e.target.value)}
                        className="w-48"
                      />
                      <Button onClick={handleJoinClass}>
                        <Plus className="h-4 w-4 mr-2" />
                        Join Class
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredClasses.map((cls) => (
                      <div
                        key={cls.id}
                        className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                            <BookOpen className="h-6 w-6 text-green-600" />
                          </div>
                          <div>
                            <h3 className="font-medium text-gray-900">
                              {cls.title}
                            </h3>
                            <p className="text-sm text-gray-500">
                              Code: {cls.code} • {cls.description}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Badge variant="secondary">{cls.code}</Badge>
                          <Link to={`/student/class/${cls.id}`}>
                            <Button variant="outline" size="sm">
                              View Class
                            </Button>
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Join New Class */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Join New Class</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Input
                    placeholder="Enter class code"
                    value={classCode}
                    onChange={(e) => setClassCode(e.target.value)}
                  />
                  <Button onClick={handleJoinClass} className="w-full">
                    <Plus className="h-4 w-4 mr-2" />
                    Join Class
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Upcoming Deadlines */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Upcoming Deadlines</CardTitle>
              </CardHeader>
              <CardContent>
                {upcomingDeadlines.length === 0 ? (
                  <p className="text-sm text-gray-500">No upcoming deadlines</p>
                ) : (
                  <div className="space-y-3">
                    {upcomingDeadlines.map((assignment) => (
                      <div key={assignment.id} className="flex items-center space-x-3">
                        <div className={`w-2 h-2 rounded-full ${
                          assignment.daysLeft <= 1 ? 'bg-red-500' : 
                          assignment.daysLeft <= 3 ? 'bg-yellow-500' : 'bg-green-500'
                        }`}></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium text-gray-900 truncate">
                            {assignment.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            {assignment.daysLeft === 0 ? 'Due today' : 
                             assignment.daysLeft === 1 ? 'Due tomorrow' :
                             `Due in ${assignment.daysLeft} days`}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <Link to="/student/assignments">
                    <Button variant="outline" className="w-full justify-start">
                      <FileText className="h-4 w-4 mr-2" />
                      View Assignments
                    </Button>
                  </Link>
                  <Link to="/student/materials">
                    <Button variant="outline" className="w-full justify-start">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Course Materials
                    </Button>
                  </Link>
                  <Link to="/student/grades">
                    <Button variant="outline" className="w-full justify-start">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Grades
                    </Button>
                  </Link>
                  <Link to="/student/attendance">
                    <Button variant="outline" className="w-full justify-start">
                      <Calendar className="h-4 w-4 mr-2" />
                      Attendance History
                    </Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StudentDashboard 