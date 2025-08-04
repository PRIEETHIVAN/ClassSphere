import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, FileText, Users, AlertCircle } from "lucide-react";
import { Progress } from "@/components/ui/progress";

interface Assignment {
  id: string;
  title: string;
  dueDate: Date;
  submitted?: boolean;
}

interface ClassCardProps {
  id: string;
  title: string;
  description: string;
  instructor: string;
  schedule: string;
  upcomingAssignments?: Assignment[];
  attendanceRate?: number;
  isInstructor?: boolean;
  onSelect?: (id: string) => void;
  onManage?: (id: string) => void;
}

const ClassCard = ({
  id = "class-1",
  title = "Introduction to Computer Science",
  description = "Fundamentals of programming and computer science concepts",
  instructor = "Dr. Jane Smith",
  schedule = "Mon, Wed, Fri - 10:00 AM",
  upcomingAssignments = [
    {
      id: "a1",
      title: "Homework 1",
      dueDate: new Date(Date.now() + 86400000),
      submitted: false,
    },
    {
      id: "a2",
      title: "Project Proposal",
      dueDate: new Date(Date.now() + 259200000),
      submitted: true,
    },
  ],
  attendanceRate = 85,
  isInstructor = false,
  onSelect = () => {},
  onManage = () => {},
}: ClassCardProps) => {
  const handleCardClick = () => {
    onSelect(id);
  };

  const handleManageClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    onManage(id);
  };

  // Format due date to show relative time (today, tomorrow, or date)
  const formatDueDate = (date: Date) => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
      return "Today";
    } else if (date.toDateString() === tomorrow.toDateString()) {
      return "Tomorrow";
    } else {
      return date.toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
      });
    }
  };

  return (
    <Card
      className="w-full max-w-[350px] h-[220px] cursor-pointer hover:shadow-md transition-shadow bg-white"
      onClick={handleCardClick}
    >
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <CardTitle className="text-lg font-bold">{title}</CardTitle>
          {isInstructor && (
            <Button variant="outline" size="sm" onClick={handleManageClick}>
              Manage
            </Button>
          )}
        </div>
        <CardDescription className="line-clamp-1">
          {description}
        </CardDescription>
      </CardHeader>

      <CardContent className="pb-2">
        <div className="flex items-center text-sm text-muted-foreground mb-2">
          <Users className="h-4 w-4 mr-1" />
          <span>{instructor}</span>
        </div>
        <div className="flex items-center text-sm text-muted-foreground mb-3">
          <Calendar className="h-4 w-4 mr-1" />
          <span>{schedule}</span>
        </div>

        {upcomingAssignments && upcomingAssignments.length > 0 && (
          <div className="space-y-1">
            <p className="text-xs font-medium">Upcoming Assignments:</p>
            {upcomingAssignments.slice(0, 2).map((assignment) => (
              <div
                key={assignment.id}
                className="flex items-center justify-between text-xs"
              >
                <div className="flex items-center">
                  <FileText className="h-3 w-3 mr-1" />
                  <span className="truncate max-w-[180px]">
                    {assignment.title}
                  </span>
                </div>
                <div className="flex items-center">
                  <Clock className="h-3 w-3 mr-1" />
                  <span>{formatDueDate(assignment.dueDate)}</span>
                  {assignment.submitted && (
                    <Badge
                      variant="secondary"
                      className="ml-1 text-[10px] py-0 h-4"
                    >
                      Submitted
                    </Badge>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>

      <CardFooter className="pt-0">
        {attendanceRate !== undefined && (
          <div className="w-full">
            <div className="flex justify-between items-center text-xs mb-1">
              <span>Attendance</span>
              <span>{attendanceRate}%</span>
            </div>
            <Progress value={attendanceRate} className="h-1" />
            {attendanceRate < 70 && (
              <div className="flex items-center mt-1 text-xs text-destructive">
                <AlertCircle className="h-3 w-3 mr-1" />
                <span>Attendance below required minimum</span>
              </div>
            )}
          </div>
        )}
      </CardFooter>
    </Card>
  );
};

export default ClassCard;
