import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Calendar,
  Clock,
  FileText,
  MessageSquare,
  PieChart,
  Users,
  ArrowLeft,
  Download,
  Upload,
  QrCode,
  BarChart3,
  Settings,
  Trash2,
  Edit,
  Plus,
} from "lucide-react";
import DiscussionBoard from "./DiscussionBoard";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

interface ClassDetailProps {
  classId?: string;
  isTeacher?: boolean;
  className?: string;
  defaultTab?: string;
}

const ClassDetail = ({
  classId: propClassId,
  isTeacher = true,
  className,
  defaultTab = "materials",
}: ClassDetailProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const classId = propClassId || id || "123";
  const [activeTab, setActiveTab] = useState(defaultTab);

  // Mock data for demonstration
  const classData = {
    id: classId,
    title: "Introduction to Computer Science",
    code: "CS101",
    description:
      "Fundamental concepts of computer science including algorithms, data structures, and basic programming.",
    schedule: "Mon, Wed, Fri - 10:00 AM to 11:30 AM",
    location: "Building A, Room 203",
    enrolledStudents: 32,
    materials: [
      {
        id: "1",
        title: "Week 1: Introduction to Algorithms",
        type: "pdf",
        date: "2023-09-01",
      },
      {
        id: "2",
        title: "Week 2: Data Types and Variables",
        type: "pdf",
        date: "2023-09-08",
      },
      {
        id: "3",
        title: "Introduction to Programming - Video Lecture",
        type: "video",
        date: "2023-09-15",
      },
      {
        id: "4",
        title: "Recommended Reading Resources",
        type: "link",
        date: "2023-09-22",
      },
    ],
    assignments: [
      {
        id: "1",
        title: "Algorithm Analysis Exercise",
        deadline: "2023-09-15",
        status: "active",
        submissions: 18,
      },
      {
        id: "2",
        title: "Programming Basics Quiz",
        deadline: "2023-09-22",
        status: "active",
        submissions: 12,
      },
      {
        id: "3",
        title: "Data Structures Project",
        deadline: "2023-10-05",
        status: "upcoming",
        submissions: 0,
      },
    ],
    attendance: [
      { date: "2023-09-01", present: 30, absent: 2 },
      { date: "2023-09-03", present: 28, absent: 4 },
      { date: "2023-09-08", present: 31, absent: 1 },
    ],
    polls: [
      {
        id: "1",
        title: "Preferred Project Topic",
        status: "active",
        responses: 25,
      },
      {
        id: "2",
        title: "Midterm Review Session",
        status: "ended",
        responses: 30,
      },
    ],
  };

  const renderMaterialsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">Class Materials</h3>
        {isTeacher && (
          <div className="flex gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button>
                  <Upload className="mr-2 h-4 w-4" /> Upload Material
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Upload New Material</DialogTitle>
                  <DialogDescription>
                    Add new learning materials for your students
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input id="title" placeholder="Material title" />
                  </div>
                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      placeholder="Brief description"
                    />
                  </div>
                  <div>
                    <Label htmlFor="file">File</Label>
                    <Input id="file" type="file" />
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    type="submit"
                    onClick={() => alert("Material uploaded successfully!")}
                  >
                    Upload Material
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        )}
      </div>

      <div className="grid gap-4">
        {classData.materials.map((material) => (
          <Card key={material.id}>
            <CardContent className="p-4 flex justify-between items-center">
              <div>
                <h4 className="font-medium">{material.title}</h4>
                <p className="text-sm text-muted-foreground">
                  Added on {new Date(material.date).toLocaleDateString()}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge
                  variant={
                    material.type === "pdf"
                      ? "default"
                      : material.type === "video"
                        ? "secondary"
                        : "outline"
                  }
                >
                  {material.type.toUpperCase()}
                </Badge>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    alert(
                      `${isTeacher ? "Downloading" : "Accessing"} ${material.title}...`,
                    )
                  }
                >
                  <Download className="mr-2 h-4 w-4" />
                  {isTeacher ? "Download" : "Access"}
                </Button>
                {isTeacher && (
                  <>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => alert(`Editing ${material.title}...`)}
                    >
                      <Edit className="mr-2 h-4 w-4" /> Edit
                    </Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-destructive"
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete Material</AlertDialogTitle>
                          <AlertDialogDescription>
                            Are you sure you want to delete this material? This
                            action cannot be undone.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction
                            className="bg-destructive text-destructive-foreground"
                            onClick={() =>
                              alert("Material deleted successfully!")
                            }
                          >
                            Delete
                          </AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderAssignmentsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">
          {isTeacher ? "Manage Assignments" : "My Assignments"}
        </h3>
        {isTeacher && (
          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" /> Create Assignment
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Create New Assignment</DialogTitle>
                <DialogDescription>
                  Create a new assignment for your students
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="assignment-title">Assignment Title</Label>
                  <Input
                    id="assignment-title"
                    placeholder="Enter assignment title"
                  />
                </div>
                <div>
                  <Label htmlFor="assignment-description">Description</Label>
                  <Textarea
                    id="assignment-description"
                    placeholder="Assignment instructions and requirements"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="due-date">Due Date</Label>
                    <Input id="due-date" type="datetime-local" />
                  </div>
                  <div>
                    <Label htmlFor="points">Points</Label>
                    <Input id="points" type="number" placeholder="100" />
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button
                  type="submit"
                  onClick={() => alert("Assignment created successfully!")}
                >
                  Create Assignment
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        )}
      </div>

      <div className="grid gap-4">
        {classData.assignments.map((assignment) => (
          <Card key={assignment.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-medium">{assignment.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    Due: {new Date(assignment.deadline).toLocaleDateString()}
                  </p>
                </div>
                <Badge
                  variant={
                    assignment.status === "active" ? "default" : "secondary"
                  }
                >
                  {assignment.status === "active" ? "Active" : "Upcoming"}
                </Badge>
              </div>

              <div className="flex justify-between items-center">
                {isTeacher ? (
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">
                      {assignment.submissions} submissions
                    </Badge>
                    <span className="text-sm text-muted-foreground">
                      {Math.round(
                        (assignment.submissions / classData.enrolledStudents) *
                          100,
                      )}
                      % submitted
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        assignment.submissions > 0 ? "default" : "secondary"
                      }
                    >
                      {assignment.submissions > 0
                        ? "Submitted"
                        : "Not Submitted"}
                    </Badge>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  {isTeacher ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          alert(
                            `Viewing submissions for ${assignment.title}...`,
                          )
                        }
                      >
                        <BarChart3 className="mr-2 h-4 w-4" /> View Submissions
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => alert(`Editing ${assignment.title}...`)}
                      >
                        <Edit className="mr-2 h-4 w-4" /> Edit
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Delete Assignment
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete this assignment?
                              This will also delete all student submissions.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction className="bg-destructive text-destructive-foreground">
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </>
                  ) : (
                    <>
                      {assignment.submissions > 0 ? (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() =>
                            alert(
                              `Viewing your submission for ${assignment.title}...`,
                            )
                          }
                        >
                          <FileText className="mr-2 h-4 w-4" /> View Submission
                        </Button>
                      ) : (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="default" size="sm">
                              <Upload className="mr-2 h-4 w-4" /> Submit
                              Assignment
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Submit Assignment</DialogTitle>
                              <DialogDescription>
                                Upload your assignment for {assignment.title}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="submission-file">
                                  Assignment File
                                </Label>
                                <Input id="submission-file" type="file" />
                              </div>
                              <div>
                                <Label htmlFor="submission-notes">
                                  Notes (Optional)
                                </Label>
                                <Textarea
                                  id="submission-notes"
                                  placeholder="Any additional notes for your instructor"
                                />
                              </div>
                            </div>
                            <DialogFooter>
                              <Button
                                type="submit"
                                onClick={() =>
                                  alert("Assignment submitted successfully!")
                                }
                              >
                                Submit Assignment
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      )}
                    </>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderAttendanceTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">
          {isTeacher ? "Attendance Management" : "My Attendance"}
        </h3>
        {isTeacher && (
          <div className="flex gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <Users className="mr-2 h-4 w-4" /> Manual Entry
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Manual Attendance Entry</DialogTitle>
                  <DialogDescription>
                    Mark attendance for students manually
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {/* Mock student list */}
                  {Array.from({ length: 10 }, (_, i) => (
                    <div
                      key={i}
                      className="flex items-center justify-between p-2 border rounded"
                    >
                      <span>Student {i + 1}</span>
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          Present
                        </Button>
                        <Button size="sm" variant="secondary">
                          Absent
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <DialogFooter>
                  <Button
                    type="submit"
                    onClick={() => alert("Attendance saved successfully!")}
                  >
                    Save Attendance
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Dialog>
              <DialogTrigger asChild>
                <Button>
                  <QrCode className="mr-2 h-4 w-4" /> Generate QR Code
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Attendance QR Code</DialogTitle>
                  <DialogDescription>
                    Students can scan this QR code to mark their attendance
                  </DialogDescription>
                </DialogHeader>
                <div className="flex flex-col items-center space-y-4">
                  <div className="w-48 h-48 bg-muted flex items-center justify-center">
                    <QrCode className="w-32 h-32" />
                  </div>
                  <p className="text-center text-sm text-muted-foreground">
                    Attendance Code: ABC123
                  </p>
                </div>
                <DialogFooter>
                  <Button
                    onClick={() => alert("QR Code downloaded successfully!")}
                  >
                    Download QR Code
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Button
              variant="outline"
              onClick={() => alert("Attendance report exported successfully!")}
            >
              <Download className="mr-2 h-4 w-4" /> Export Report
            </Button>
          </div>
        )}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Attendance Summary</CardTitle>
          <CardDescription>
            {isTeacher ? "Class" : "Your"} overall attendance rate:{" "}
            {Math.round(
              (classData.attendance.reduce((acc, day) => acc + day.present, 0) /
                classData.attendance.reduce(
                  (acc, day) => acc + day.present + day.absent,
                  0,
                )) *
                100,
            )}
            %
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {classData.attendance.map((day, index) => (
              <div key={index} className="flex justify-between items-center">
                <div>
                  <p className="font-medium">
                    {new Date(day.date).toLocaleDateString()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {isTeacher
                      ? `${day.present} present, ${day.absent} absent`
                      : day.present > 0
                        ? "Present"
                        : "Absent"}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-32 bg-secondary rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{
                        width: `${(day.present / (day.present + day.absent)) * 100}%`,
                      }}
                    ></div>
                  </div>
                  {isTeacher && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() =>
                        alert(
                          `Editing attendance for ${new Date(day.date).toLocaleDateString()}...`,
                        )
                      }
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {!isTeacher && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Mark Your Attendance</CardTitle>
            <CardDescription>
              Scan the QR code or enter the attendance code provided by your
              professor
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-center gap-4">
              <Dialog>
                <DialogTrigger asChild>
                  <Button
                    onClick={() =>
                      alert(
                        "QR Code scanner opened - scan the code displayed by your professor",
                      )
                    }
                  >
                    <QrCode className="mr-2 h-4 w-4" /> Scan QR Code
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Scan QR Code</DialogTitle>
                    <DialogDescription>
                      Use your camera to scan the attendance QR code
                    </DialogDescription>
                  </DialogHeader>
                  <div className="flex justify-center">
                    <div className="w-64 h-64 bg-muted flex items-center justify-center">
                      <p className="text-muted-foreground">Camera View</p>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline">
                    <Calendar className="mr-2 h-4 w-4" /> Enter Code
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Enter Attendance Code</DialogTitle>
                    <DialogDescription>
                      Enter the attendance code provided by your professor
                    </DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="attendance-code">Attendance Code</Label>
                      <Input id="attendance-code" placeholder="Enter code" />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button
                      type="submit"
                      onClick={() => alert("Attendance marked successfully!")}
                    >
                      Mark Attendance
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );

  const renderPollsTab = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-medium">
          {isTeacher ? "Manage Polls & Quizzes" : "Polls & Quizzes"}
        </h3>
        {isTeacher && (
          <div className="flex gap-2">
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="outline">
                  <MessageSquare className="mr-2 h-4 w-4" /> Create Poll
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Create New Poll</DialogTitle>
                  <DialogDescription>
                    Create a quick poll for your students
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="poll-question">Poll Question</Label>
                    <Input
                      id="poll-question"
                      placeholder="What's your question?"
                    />
                  </div>
                  <div>
                    <Label>Options</Label>
                    <div className="space-y-2">
                      <Input placeholder="Option 1" />
                      <Input placeholder="Option 2" />
                      <Button variant="outline" size="sm">
                        <Plus className="mr-2 h-4 w-4" /> Add Option
                      </Button>
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    type="submit"
                    onClick={() => alert("Poll created successfully!")}
                  >
                    Create Poll
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
            <Dialog>
              <DialogTrigger asChild>
                <Button>
                  <FileText className="mr-2 h-4 w-4" /> Create Quiz
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl">
                <DialogHeader>
                  <DialogTitle>Create New Quiz</DialogTitle>
                  <DialogDescription>
                    Create a quiz with multiple questions for your students
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="quiz-title">Quiz Title</Label>
                    <Input id="quiz-title" placeholder="Quiz title" />
                  </div>
                  <div>
                    <Label htmlFor="quiz-description">Description</Label>
                    <Textarea
                      id="quiz-description"
                      placeholder="Quiz instructions"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="time-limit">Time Limit (minutes)</Label>
                      <Input id="time-limit" type="number" placeholder="30" />
                    </div>
                    <div>
                      <Label htmlFor="attempts">Max Attempts</Label>
                      <Input id="attempts" type="number" placeholder="1" />
                    </div>
                  </div>
                </div>
                <DialogFooter>
                  <Button
                    type="submit"
                    onClick={() => alert("Quiz created successfully!")}
                  >
                    Create Quiz
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        )}
      </div>

      <div className="grid gap-4">
        {classData.polls.map((poll) => (
          <Card key={poll.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h4 className="font-medium">{poll.title}</h4>
                  <p className="text-sm text-muted-foreground">
                    {poll.responses} responses
                  </p>
                </div>
                <Badge
                  variant={poll.status === "active" ? "default" : "secondary"}
                >
                  {poll.status === "active" ? "Active" : "Ended"}
                </Badge>
              </div>

              <div className="flex justify-between items-center">
                {isTeacher && (
                  <div className="flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      Response rate:{" "}
                      {Math.round(
                        (poll.responses / classData.enrolledStudents) * 100,
                      )}
                      %
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-2">
                  {isTeacher ? (
                    <>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() =>
                          alert(`Viewing results for ${poll.title}...`)
                        }
                      >
                        <BarChart3 className="mr-2 h-4 w-4" /> View Results
                      </Button>
                      {poll.status === "active" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            alert(`${poll.title} ended successfully!`)
                          }
                        >
                          End Poll
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => alert(`Editing ${poll.title}...`)}
                      >
                        <Edit className="mr-2 h-4 w-4" /> Edit
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="sm"
                            className="text-destructive"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>
                              Delete Poll/Quiz
                            </AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete this poll/quiz?
                              This will also delete all responses.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction className="bg-destructive text-destructive-foreground">
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </>
                  ) : poll.status === "active" ? (
                    <Button
                      variant="default"
                      size="sm"
                      onClick={() => alert(`Participating in ${poll.title}...`)}
                    >
                      <MessageSquare className="mr-2 h-4 w-4" /> Participate
                    </Button>
                  ) : (
                    <Button variant="outline" size="sm">
                      <BarChart3 className="mr-2 h-4 w-4" /> View Results
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderDiscussionTab = () => (
    <DiscussionBoard
      classId={classId}
      currentUser={{
        id: "current-user",
        name: isTeacher ? "Professor Smith" : "Student User",
        role: isTeacher ? "professor" : "student",
      }}
    />
  );

  return (
    <div className={`bg-background min-h-screen ${className}`}>
      {/* Header with back button */}
      <div className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="container flex h-16 items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() =>
              navigate(isTeacher ? "/teacher/dashboard" : "/student/dashboard")
            }
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
          <Separator orientation="vertical" className="h-6" />
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-bold">{classData.title}</h1>
            <Badge variant="outline">{classData.code}</Badge>
          </div>
          {isTeacher && (
            <div className="ml-auto flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => alert("Class settings opened!")}
              >
                <Settings className="h-4 w-4 mr-2" />
                Class Settings
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => alert("Class data exported successfully!")}
              >
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="container py-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
          <div>
            <h2 className="text-3xl font-bold">{classData.title}</h2>
            <div className="flex items-center gap-2 mt-2">
              <Badge variant="outline" className="text-sm">
                {classData.code}
              </Badge>
              <p className="text-sm text-muted-foreground">
                {classData.enrolledStudents} students enrolled
              </p>
              {isTeacher && (
                <Badge variant="secondary" className="text-sm">
                  Teacher View
                </Badge>
              )}
            </div>
            <p className="text-muted-foreground mt-2">
              {classData.description}
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm">
            <div className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-muted-foreground" />
              <span>{classData.schedule}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>{classData.location}</span>
            </div>
          </div>
        </div>

        <Separator className="my-6" />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid grid-cols-2 md:grid-cols-5 gap-2 mb-6">
            <TabsTrigger value="materials">
              <FileText className="h-4 w-4 mr-2" />
              Materials
            </TabsTrigger>
            <TabsTrigger value="assignments">
              <Calendar className="h-4 w-4 mr-2" />
              Assignments
            </TabsTrigger>
            <TabsTrigger value="attendance">
              <Users className="h-4 w-4 mr-2" />
              Attendance
            </TabsTrigger>
            <TabsTrigger value="polls">
              <MessageSquare className="h-4 w-4 mr-2" />
              {isTeacher ? "Polls & Quizzes" : "Activities"}
            </TabsTrigger>
            <TabsTrigger value="discussion">
              <MessageSquare className="h-4 w-4 mr-2" />
              Discussion
            </TabsTrigger>
          </TabsList>

          <TabsContent value="materials">{renderMaterialsTab()}</TabsContent>

          <TabsContent value="assignments">
            {renderAssignmentsTab()}
          </TabsContent>

          <TabsContent value="attendance">{renderAttendanceTab()}</TabsContent>

          <TabsContent value="polls">{renderPollsTab()}</TabsContent>

          <TabsContent value="discussion">{renderDiscussionTab()}</TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default ClassDetail;
