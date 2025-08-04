import React, { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { Paperclip, Send, Reply, ThumbsUp, MoreVertical } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface Message {
  id: string;
  userId: string;
  userName: string;
  userRole: "professor" | "student";
  userAvatar?: string;
  content: string;
  timestamp: Date;
  attachments?: Array<{
    id: string;
    name: string;
    url: string;
  }>;
  replies?: Message[];
  likes: number;
}

interface DiscussionBoardProps {
  classId?: string;
  currentUser?: {
    id: string;
    name: string;
    role: "professor" | "student";
    avatar?: string;
  };
  messages?: Message[];
  onSendMessage?: (message: string, attachments?: File[]) => void;
  onReplyToMessage?: (
    messageId: string,
    reply: string,
    attachments?: File[],
  ) => void;
  onLikeMessage?: (messageId: string) => void;
}

const DiscussionBoard: React.FC<DiscussionBoardProps> = ({
  classId = "class-123",
  currentUser = {
    id: "user-1",
    name: "Jane Doe",
    role: "professor" as const,
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
  },
  messages = [
    {
      id: "msg-1",
      userId: "user-2",
      userName: "John Smith",
      userRole: "student" as const,
      userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
      content:
        "When is the next assignment due? I couldn't find it in the syllabus.",
      timestamp: new Date(Date.now() - 86400000), // 1 day ago
      likes: 2,
      replies: [
        {
          id: "msg-2",
          userId: "user-1",
          userName: "Jane Doe",
          userRole: "professor" as const,
          userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Jane",
          content:
            "The next assignment is due this Friday at 11:59 PM. I've also updated the syllabus with this information.",
          timestamp: new Date(Date.now() - 43200000), // 12 hours ago
          likes: 5,
        },
      ],
    },
    {
      id: "msg-3",
      userId: "user-3",
      userName: "Emily Chen",
      userRole: "student" as const,
      userAvatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=Emily",
      content:
        "I've uploaded my project presentation slides. Could someone give me feedback before the final submission?",
      timestamp: new Date(Date.now() - 7200000), // 2 hours ago
      attachments: [
        {
          id: "att-1",
          name: "Project_Presentation.pdf",
          url: "#",
        },
      ],
      likes: 0,
    },
  ],
  onSendMessage = () => {},
  onReplyToMessage = () => {},
  onLikeMessage = () => {},
}) => {
  const [newMessage, setNewMessage] = useState("");
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState("");
  const [attachments, setAttachments] = useState<File[]>([]);

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      onSendMessage(newMessage, attachments);
      setNewMessage("");
      setAttachments([]);
      alert("Message sent successfully!");
    }
  };

  const handleReply = (messageId: string) => {
    if (replyContent.trim()) {
      onReplyToMessage(messageId, replyContent);
      setReplyContent("");
      setReplyingTo(null);
      alert("Reply sent successfully!");
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  return (
    <div className="flex flex-col h-full bg-background border rounded-lg overflow-hidden">
      <div className="p-4 border-b bg-muted/30">
        <h2 className="text-xl font-semibold">Class Discussion</h2>
        <p className="text-sm text-muted-foreground">
          Share questions, resources, and engage with your classmates
        </p>
      </div>

      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          {messages.map((message) => (
            <div key={message.id} className="space-y-4">
              <Card>
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className="flex items-center gap-2">
                      <Avatar>
                        <AvatarImage
                          src={message.userAvatar}
                          alt={message.userName}
                        />
                        <AvatarFallback>
                          {message.userName.substring(0, 2)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-medium">
                            {message.userName}
                          </span>
                          <Badge
                            variant={
                              message.userRole === "professor"
                                ? "default"
                                : "secondary"
                            }
                            className="text-xs"
                          >
                            {message.userRole}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">
                          {formatDate(message.timestamp)}
                        </p>
                      </div>
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          onClick={() => alert("Link copied to clipboard!")}
                        >
                          Copy Link
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() =>
                            alert("Message reported successfully!")
                          }
                        >
                          Report
                        </DropdownMenuItem>
                        {currentUser.id === message.userId && (
                          <DropdownMenuItem
                            className="text-destructive"
                            onClick={() =>
                              alert("Message deleted successfully!")
                            }
                          >
                            Delete
                          </DropdownMenuItem>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="whitespace-pre-wrap">{message.content}</p>
                  {message.attachments && message.attachments.length > 0 && (
                    <div className="mt-3 space-y-1">
                      {message.attachments.map((attachment) => (
                        <div
                          key={attachment.id}
                          className="flex items-center gap-2 p-2 bg-muted rounded-md"
                        >
                          <Paperclip className="h-4 w-4 text-muted-foreground" />
                          <a
                            href={attachment.url}
                            className="text-sm text-primary hover:underline"
                          >
                            {attachment.name}
                          </a>
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
                <CardFooter className="pt-0 flex justify-between">
                  <div className="flex gap-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs flex items-center gap-1"
                      onClick={() =>
                        setReplyingTo(
                          replyingTo === message.id ? null : message.id,
                        )
                      }
                    >
                      <Reply className="h-3 w-3" />
                      Reply
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-xs flex items-center gap-1"
                      onClick={() => {
                        onLikeMessage(message.id);
                        alert("Message liked!");
                      }}
                    >
                      <ThumbsUp className="h-3 w-3" />
                      {message.likes > 0 && message.likes}
                    </Button>
                  </div>
                </CardFooter>
              </Card>

              {replyingTo === message.id && (
                <div className="ml-10 mt-2">
                  <div className="flex gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage
                        src={currentUser.avatar}
                        alt={currentUser.name}
                      />
                      <AvatarFallback>
                        {currentUser.name.substring(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <Input
                        placeholder="Write a reply..."
                        value={replyContent}
                        onChange={(e) => setReplyContent(e.target.value)}
                        className="mb-2"
                      />
                      <div className="flex justify-end gap-2">
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => setReplyingTo(null)}
                        >
                          Cancel
                        </Button>
                        <Button
                          size="sm"
                          onClick={() => handleReply(message.id)}
                        >
                          Reply
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {message.replies && message.replies.length > 0 && (
                <div className="ml-10 space-y-3">
                  {message.replies.map((reply) => (
                    <Card
                      key={reply.id}
                      className="border-l-4 border-l-primary"
                    >
                      <CardHeader className="pb-2">
                        <div className="flex justify-between items-start">
                          <div className="flex items-center gap-2">
                            <Avatar className="h-6 w-6">
                              <AvatarImage
                                src={reply.userAvatar}
                                alt={reply.userName}
                              />
                              <AvatarFallback>
                                {reply.userName.substring(0, 2)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-medium text-sm">
                                  {reply.userName}
                                </span>
                                <Badge
                                  variant={
                                    reply.userRole === "professor"
                                      ? "default"
                                      : "secondary"
                                  }
                                  className="text-xs"
                                >
                                  {reply.userRole}
                                </Badge>
                              </div>
                              <p className="text-xs text-muted-foreground">
                                {formatDate(reply.timestamp)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent>
                        <p className="text-sm whitespace-pre-wrap">
                          {reply.content}
                        </p>
                      </CardContent>
                      <CardFooter className="pt-0">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-xs flex items-center gap-1"
                          onClick={() => {
                            onLikeMessage(reply.id);
                            alert("Reply liked!");
                          }}
                        >
                          <ThumbsUp className="h-3 w-3" />
                          {reply.likes > 0 && reply.likes}
                        </Button>
                      </CardFooter>
                    </Card>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      <Separator />

      <div className="p-4 bg-background">
        <div className="flex flex-col gap-2">
          <Textarea
            placeholder="Write a message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            className="min-h-[100px]"
          />
          <div className="flex justify-between items-center">
            <Button
              variant="outline"
              size="sm"
              className="gap-1"
              onClick={() => alert("File attachment feature - Coming Soon!")}
            >
              <Paperclip className="h-4 w-4" />
              Attach
            </Button>
            <Button onClick={handleSendMessage} className="gap-1">
              <Send className="h-4 w-4" />
              Send
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DiscussionBoard;
