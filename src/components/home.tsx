import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import {
  Bell,
  Book,
  Calendar,
  ChevronRight,
  Plus,
  Settings,
  Users,
} from "lucide-react";
import { Separator } from "@/components/ui/separator";
import ClassCard from "./ClassCard";

interface HomeProps {
  userRole?: "professor" | "student";
  userName?: string;
}

const Home = ({ userRole = "professor", userName = "John Doe" }: HomeProps) => {
  const [activeTab, setActiveTab] = useState("classes");

  // Mock data for classes
  const classes = [
    {
      id: "1",
      title: "Introduction to Computer Science",
      description:
        "CS101: Fundamentals of programming and computer science concepts",
      nextDeadline: "2023-06-15",
      nextDeadlineTitle: "Assignment 3: Algorithms",
      attendanceRate: 92,
      students: 45,
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=800&q=80",
    },
    {
      id: "2",
      title: "Data Structures and Algorithms",
      description: "CS201: Advanced data structures and algorithm analysis",
      nextDeadline: "2023-06-18",
      nextDeadlineTitle: "Project Milestone 1",
      attendanceRate: 88,
      students: 38,
      image:
        "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80",
    },
    {
      id: "3",
      title: "Database Systems",
      description: "CS301: Relational databases, SQL, and database design",
      nextDeadline: "2023-06-20",
      nextDeadlineTitle: "Lab Report 5",
      attendanceRate: 95,
      students: 42,
      image:
        "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&q=80",
    },
    {
      id: "4",
      title: "Web Development",
      description: "CS401: Frontend and backend web technologies",
      nextDeadline: "2023-06-22",
      nextDeadlineTitle: "Final Project",
      attendanceRate: 85,
      students: 50,
      image:
        "https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&q=80",
    },
  ];

  // Mock data for notifications
  const notifications = [
    {
      id: "1",
      title: "Assignment Deadline",
      message: "CS101 Assignment 3 due in 2 days",
      time: "2 hours ago",
      read: false,
    },
    {
      id: "2",
      title: "New Discussion Post",
      message: "Jane Smith posted in CS201 discussion board",
      time: "5 hours ago",
      read: false,
    },
    {
      id: "3",
      title: "Attendance Reminder",
      message: "Don't forget to mark attendance for today's CS301 class",
      time: "1 day ago",
      read: true,
    },
    {
      id: "4",
      title: "Quiz Results Available",
      message: "CS401 Quiz 2 results have been published",
      time: "2 days ago",
      read: true,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-xl font-bold">ClassSphere</h1>
            <Separator orientation="vertical" className="h-6" />
            <span className="text-sm text-muted-foreground">
              Smart Classroom Management
            </span>
          </div>

          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Bell className="h-5 w-5" />
              <span className="sr-only">Notifications</span>
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
              <span className="sr-only">Settings</span>
            </Button>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-2">
              <Avatar>
                <AvatarImage
                  src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${userName}`}
                  alt={userName}
                />
                <AvatarFallback>
                  {userName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="hidden md:block">
                <p className="text-sm font-medium">{userName}</p>
                <p className="text-xs text-muted-foreground capitalize">
                  {userRole}
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container py-6">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar */}
          <aside className="md:w-64 shrink-0">
            <div className="sticky top-20">
              <div className="space-y-4">
                <div className="px-3 py-2">
                  <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                    Dashboard
                  </h2>
                  <div className="space-y-1">
                    <Button
                      variant="secondary"
                      className="w-full justify-start"
                      onClick={() => setActiveTab("classes")}
                    >
                      <Book className="mr-2 h-4 w-4" />
                      Classes
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => setActiveTab("calendar")}
                    >
                      <Calendar className="mr-2 h-4 w-4" />
                      Calendar
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start"
                      onClick={() => setActiveTab("people")}
                    >
                      <Users className="mr-2 h-4 w-4" />
                      People
                    </Button>
                  </div>
                </div>
                <div className="px-3 py-2">
                  <h2 className="mb-2 px-4 text-lg font-semibold tracking-tight">
                    Notifications
                  </h2>
                  <div className="space-y-1 max-h-[400px] overflow-y-auto">
                    {notifications.map((notification) => (
                      <div
                        key={notification.id}
                        className={`p-3 rounded-lg ${notification.read ? "bg-muted/50" : "bg-muted"}`}
                      >
                        <div className="flex justify-between items-start">
                          <h3 className="font-medium text-sm">
                            {notification.title}
                          </h3>
                          {!notification.read && (
                            <Badge variant="secondary" className="text-xs">
                              New
                            </Badge>
                          )}
                        </div>
                        <p className="text-xs text-muted-foreground mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-muted-foreground mt-2">
                          {notification.time}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Area */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-3xl font-bold tracking-tight">
                  Welcome, {userName.split(" ")[0]}
                </h1>
                <p className="text-muted-foreground">
                  {userRole === "professor"
                    ? "Manage your classes and engage with your students."
                    : "Access your classes and stay on top of your coursework."}
                </p>
              </div>
              {userRole === "professor" && (
                <Button
                  onClick={() =>
                    alert("Create Class functionality - Coming Soon!")
                  }
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Create Class
                </Button>
              )}
              {userRole === "student" && (
                <Button
                  onClick={() =>
                    alert("Join Class functionality - Coming Soon!")
                  }
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Join Class
                </Button>
              )}
            </div>

            <Tabs defaultValue="all" className="mb-8">
              <TabsList>
                <TabsTrigger value="all">All Classes</TabsTrigger>
                <TabsTrigger value="active">Active</TabsTrigger>
                <TabsTrigger value="archived">Archived</TabsTrigger>
              </TabsList>
              <TabsContent value="all" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {classes.map((classItem) => (
                    <ClassCard
                      key={classItem.id}
                      id={classItem.id}
                      title={classItem.title}
                      description={classItem.description}
                      instructor={
                        userRole === "professor" ? userName : "Dr. Jane Smith"
                      }
                      schedule="Mon, Wed, Fri - 10:00 AM"
                      upcomingAssignments={[
                        {
                          id: "a1",
                          title: "Assignment 1",
                          dueDate: new Date(Date.now() + 86400000),
                          submitted: false,
                        },
                        {
                          id: "a2",
                          title: "Quiz 1",
                          dueDate: new Date(Date.now() + 259200000),
                          submitted: true,
                        },
                      ]}
                      attendanceRate={classItem.attendanceRate}
                      isInstructor={userRole === "professor"}
                      onSelect={(id) =>
                        (window.location.href =
                          userRole === "professor"
                            ? `/teacher/class/${id}`
                            : `/student/class/${id}`)
                      }
                      onManage={(id) =>
                        (window.location.href = `/teacher/class/${id}`)
                      }
                    />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="active" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {classes.slice(0, 3).map((classItem) => (
                    <ClassCard
                      key={classItem.id}
                      id={classItem.id}
                      title={classItem.title}
                      description={classItem.description}
                      instructor={
                        userRole === "professor" ? userName : "Dr. Jane Smith"
                      }
                      schedule="Mon, Wed, Fri - 10:00 AM"
                      upcomingAssignments={[
                        {
                          id: "a1",
                          title: "Assignment 1",
                          dueDate: new Date(Date.now() + 86400000),
                          submitted: false,
                        },
                      ]}
                      attendanceRate={classItem.attendanceRate}
                      isInstructor={userRole === "professor"}
                      onSelect={(id) =>
                        (window.location.href =
                          userRole === "professor"
                            ? `/teacher/class/${id}`
                            : `/student/class/${id}`)
                      }
                      onManage={(id) =>
                        (window.location.href = `/teacher/class/${id}`)
                      }
                    />
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="archived" className="mt-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {classes.slice(3, 4).map((classItem) => (
                    <ClassCard
                      key={classItem.id}
                      id={classItem.id}
                      title={classItem.title}
                      description={classItem.description}
                      instructor={
                        userRole === "professor" ? userName : "Dr. Jane Smith"
                      }
                      schedule="Mon, Wed, Fri - 10:00 AM"
                      upcomingAssignments={[
                        {
                          id: "a1",
                          title: "Final Project",
                          dueDate: new Date(Date.now() + 86400000),
                          submitted: true,
                        },
                      ]}
                      attendanceRate={classItem.attendanceRate}
                      isInstructor={userRole === "professor"}
                      onSelect={(id) =>
                        (window.location.href =
                          userRole === "professor"
                            ? `/teacher/class/${id}`
                            : `/student/class/${id}`)
                      }
                      onManage={(id) =>
                        (window.location.href = `/teacher/class/${id}`)
                      }
                    />
                  ))}
                </div>
              </TabsContent>
            </Tabs>

            {/* Quick Stats Section */}
            <div className="mt-8">
              <h2 className="text-2xl font-bold mb-4">Quick Stats</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total Classes
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">{classes.length}</div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {userRole === "professor"
                        ? "Total Students"
                        : "Assignments Due"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {userRole === "professor" ? "175" : "5"}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {userRole === "professor"
                        ? "Pending Assignments"
                        : "Attendance Rate"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {userRole === "professor" ? "24" : "92%"}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      {userRole === "professor"
                        ? "Average Attendance"
                        : "Current GPA"}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {userRole === "professor" ? "88%" : "3.7"}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Recent Activity Section */}
            <div className="mt-8">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold">Recent Activity</h2>
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1"
                  onClick={() => alert("View All Activity - Coming Soon!")}
                >
                  View All <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
              <div className="space-y-4">
                {[1, 2, 3].map((item) => (
                  <Card key={item}>
                    <CardContent className="p-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <Avatar>
                          <AvatarImage
                            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=user${item}`}
                          />
                          <AvatarFallback>U{item}</AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">
                            {userRole === "professor"
                              ? `Student ${item} submitted an assignment`
                              : `Professor posted new material in ${classes[item - 1].title}`}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {item * 2} hours ago
                          </p>
                        </div>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                          alert(
                            `Viewing activity for ${userRole === "professor" ? "student submission" : "class material"}`,
                          )
                        }
                      >
                        View
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Home;
