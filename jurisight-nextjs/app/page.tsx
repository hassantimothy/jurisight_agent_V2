"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Search,
  Upload,
  ChevronDown,
  FileText,
  Folder,
  BookOpen,
  FileCheck,
  CheckSquare,
  Settings,
  Plus,
  MoreHorizontal,
  Star,
  Clock,
  User,
  Calendar,
  Filter,
  SortAsc,
  Eye,
  Download,
  Share2,
  Trash2,
  Edit3,
  MessageSquare,
  Lightbulb,
  Scale,
  AlertTriangle,
  TrendingUp,
  Users,
  Bell,
} from "lucide-react"

export default function JurisightApp() {
  const [activeTab, setActiveTab] = useState("cases")

  return (
    <div className="h-screen bg-slate-50 dark:bg-slate-900 flex flex-col">
      {/* Top Navigation Bar - Fixed */}
      <div className="h-14 bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center justify-between px-6 flex-shrink-0">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <Scale className="h-6 w-6 text-slate-700 dark:text-slate-300" />
            <span className="text-lg font-semibold text-slate-900 dark:text-slate-100">Jurisight</span>
          </div>
          <Separator orientation="vertical" className="h-6" />
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="sm">
              <Upload className="h-4 w-4 mr-2" />
              Upload
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm">
                  AI Tools
                  <ChevronDown className="h-4 w-4 ml-2" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>
                  <FileCheck className="h-4 w-4 mr-2" />
                  Contract Analysis
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <BookOpen className="h-4 w-4 mr-2" />
                  Legal Research
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <FileText className="h-4 w-4 mr-2" />
                  Citation Check
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Risk Assessment
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <Input placeholder="Search cases, documents..." className="pl-10 w-80" />
          </div>
          <Button variant="ghost" size="sm">
            <Bell className="h-4 w-4" />
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-8 w-8 rounded-full">
                <Avatar className="h-8 w-8">
                  <AvatarImage src="/placeholder-user.jpg" alt="User" />
                  <AvatarFallback>JD</AvatarFallback>
                </Avatar>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent className="w-56" align="end">
              <DropdownMenuItem>
                <User className="h-4 w-4 mr-2" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Left Sidebar - Fixed */}
        <div className="w-64 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700 flex-shrink-0">
          <ScrollArea className="h-full">
            <div className="p-4 space-y-2">
              <Button
                variant={activeTab === "cases" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("cases")}
              >
                <Folder className="h-4 w-4 mr-2" />
                Cases
              </Button>
              <Button
                variant={activeTab === "documents" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("documents")}
              >
                <FileText className="h-4 w-4 mr-2" />
                Documents
              </Button>
              <Button
                variant={activeTab === "research" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("research")}
              >
                <BookOpen className="h-4 w-4 mr-2" />
                Research
              </Button>
              <Button
                variant={activeTab === "templates" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("templates")}
              >
                <FileCheck className="h-4 w-4 mr-2" />
                Templates
              </Button>
              <Button
                variant={activeTab === "tasks" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("tasks")}
              >
                <CheckSquare className="h-4 w-4 mr-2" />
                Tasks
              </Button>
              <Button
                variant={activeTab === "settings" ? "default" : "ghost"}
                className="w-full justify-start"
                onClick={() => setActiveTab("settings")}
              >
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
            </div>
          </ScrollArea>
        </div>

        {/* Main Content Area - Scrollable */}
        <div className="flex-1 flex overflow-hidden">
          {/* Document List Panel - Scrollable */}
          <div className="w-80 bg-white dark:bg-slate-800 border-r border-slate-200 dark:border-slate-700">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">Active Cases</h2>
                <Button size="sm">
                  <Plus className="h-4 w-4 mr-1" />
                  New
                </Button>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="outline" size="sm">
                  <Filter className="h-4 w-4 mr-1" />
                  Filter
                </Button>
                <Button variant="outline" size="sm">
                  <SortAsc className="h-4 w-4 mr-1" />
                  Sort
                </Button>
              </div>
            </div>

            <ScrollArea className="h-[calc(100vh-8rem)]">
              <div className="p-4 space-y-3">
                {[
                  {
                    title: "Smith vs. Johnson Contract Dispute",
                    client: "Smith Industries",
                    status: "Active",
                    priority: "High",
                    lastModified: "2 hours ago",
                    documents: 12,
                  },
                  {
                    title: "Corporate Merger - TechCorp",
                    client: "TechCorp LLC",
                    status: "Review",
                    priority: "Medium",
                    lastModified: "1 day ago",
                    documents: 8,
                  },
                  {
                    title: "Employment Law Consultation",
                    client: "Global Enterprises",
                    status: "Draft",
                    priority: "Low",
                    lastModified: "3 days ago",
                    documents: 5,
                  },
                  {
                    title: "IP Licensing Agreement",
                    client: "Innovation Labs",
                    status: "Active",
                    priority: "High",
                    lastModified: "5 hours ago",
                    documents: 15,
                  },
                  {
                    title: "Real Estate Transaction",
                    client: "Property Holdings",
                    status: "Pending",
                    priority: "Medium",
                    lastModified: "1 week ago",
                    documents: 7,
                  },
                ].map((case_, index) => (
                  <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-medium text-sm text-slate-900 dark:text-slate-100 line-clamp-2">
                          {case_.title}
                        </h3>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit3 className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Share2 className="h-4 w-4 mr-2" />
                              Share
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>

                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">{case_.client}</p>

                      <div className="flex items-center justify-between mb-2">
                        <Badge
                          variant={
                            case_.status === "Active" ? "default" : case_.status === "Review" ? "secondary" : "outline"
                          }
                          className="text-xs"
                        >
                          {case_.status}
                        </Badge>
                        <Badge
                          variant={
                            case_.priority === "High"
                              ? "destructive"
                              : case_.priority === "Medium"
                                ? "default"
                                : "secondary"
                          }
                          className="text-xs"
                        >
                          {case_.priority}
                        </Badge>
                      </div>

                      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                        <div className="flex items-center">
                          <FileText className="h-3 w-3 mr-1" />
                          {case_.documents} docs
                        </div>
                        <div className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {case_.lastModified}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </div>

          {/* Main Editor Area - Scrollable */}
          <div className="flex-1 bg-white dark:bg-slate-800">
            <div className="p-6 border-b border-slate-200 dark:border-slate-700">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h1 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Smith vs. Johnson Contract Dispute
                  </h1>
                  <p className="text-slate-600 dark:text-slate-400">Smith Industries • Last modified 2 hours ago</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="outline" size="sm">
                    <Download className="h-4 w-4 mr-2" />
                    Export
                  </Button>
                  <Button variant="outline" size="sm">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share
                  </Button>
                  <Button size="sm">
                    <FileCheck className="h-4 w-4 mr-2" />
                    AI Review
                  </Button>
                </div>
              </div>

              <div className="flex items-center space-x-4">
                <Badge variant="default">Active</Badge>
                <Badge variant="destructive">High Priority</Badge>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                  <Users className="h-4 w-4 mr-1" />3 collaborators
                </div>
                <div className="flex items-center text-sm text-slate-600 dark:text-slate-400">
                  <Calendar className="h-4 w-4 mr-1" />
                  Due: Dec 15, 2024
                </div>
              </div>
            </div>

            <ScrollArea className="h-[calc(100vh-12rem)]">
              <div className="p-6">
                <div className="prose max-w-none dark:prose-invert">
                  <h2>Case Summary</h2>
                  <p>
                    This contract dispute involves Smith Industries and Johnson Manufacturing regarding a supply
                    agreement that was allegedly breached in Q3 2024. The primary issues include:
                  </p>
                  <ul>
                    <li>Delivery timeline violations</li>
                    <li>Quality specification disputes</li>
                    <li>Payment terms disagreement</li>
                    <li>Force majeure clause interpretation</li>
                  </ul>

                  <h3>Key Documents</h3>
                  <div className="not-prose grid grid-cols-2 gap-4 my-6">
                    {[
                      { name: "Original Contract", type: "PDF", size: "2.4 MB", status: "Reviewed" },
                      { name: "Amendment #1", type: "DOCX", size: "1.1 MB", status: "Pending" },
                      { name: "Email Correspondence", type: "PDF", size: "3.2 MB", status: "Analyzed" },
                      { name: "Delivery Records", type: "XLSX", size: "856 KB", status: "Reviewed" },
                    ].map((doc, index) => (
                      <Card key={index} className="p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-3">
                            <FileText className="h-8 w-8 text-slate-400" />
                            <div>
                              <p className="font-medium text-sm">{doc.name}</p>
                              <p className="text-xs text-slate-500">
                                {doc.type} • {doc.size}
                              </p>
                            </div>
                          </div>
                          <Badge
                            variant={
                              doc.status === "Reviewed"
                                ? "default"
                                : doc.status === "Analyzed"
                                  ? "secondary"
                                  : "outline"
                            }
                          >
                            {doc.status}
                          </Badge>
                        </div>
                      </Card>
                    ))}
                  </div>

                  <h3>Legal Analysis</h3>
                  <p>Based on the contract terms and applicable state law, the following analysis applies:</p>
                  <blockquote>
                    <p>
                      The force majeure clause in Section 12.3 may provide Johnson Manufacturing with a valid defense
                      for the delivery delays, provided they can demonstrate that the delays were caused by
                      circumstances beyond their reasonable control.
                    </p>
                  </blockquote>

                  <h3>Recommended Actions</h3>
                  <ol>
                    <li>Request detailed documentation of the claimed force majeure events</li>
                    <li>Review industry standards for quality specifications</li>
                    <li>Analyze payment history and terms compliance</li>
                    <li>Prepare settlement negotiation strategy</li>
                  </ol>
                </div>
              </div>
            </ScrollArea>
          </div>

          {/* Right AI Assistant Panel - Scrollable */}
          <div className="w-80 bg-slate-50 dark:bg-slate-900 border-l border-slate-200 dark:border-slate-700">
            <div className="p-4 border-b border-slate-200 dark:border-slate-700">
              <h3 className="font-semibold text-slate-900 dark:text-slate-100 mb-2">AI Assistant</h3>
              <p className="text-sm text-slate-600 dark:text-slate-400">Get insights and suggestions for your case</p>
            </div>

            <ScrollArea className="h-[calc(100vh-8rem)]">
              <div className="p-4 space-y-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center">
                      <Lightbulb className="h-4 w-4 mr-2 text-yellow-500" />
                      AI Insights
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <p className="text-sm text-blue-800 dark:text-blue-200">
                        <strong>Contract Analysis:</strong> Found 3 potential issues in the force majeure clause that
                        may favor your client.
                      </p>
                    </div>
                    <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <p className="text-sm text-green-800 dark:text-green-200">
                        <strong>Precedent Match:</strong> Similar case Johnson v. TechCorp (2023) resulted in 85%
                        settlement for plaintiff.
                      </p>
                    </div>
                    <div className="p-3 bg-amber-50 dark:bg-amber-900/20 rounded-lg">
                      <p className="text-sm text-amber-800 dark:text-amber-200">
                        <strong>Risk Assessment:</strong> Medium risk of prolonged litigation. Settlement recommended.
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center">
                      <BookOpen className="h-4 w-4 mr-2 text-blue-500" />
                      Legal Research
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="space-y-2">
                      <h4 className="text-sm font-medium">Relevant Cases</h4>
                      {[
                        "Johnson v. TechCorp Industries (2023)",
                        "Smith Manufacturing v. Global Supply (2022)",
                        "Contract Disputes in Supply Chain Law (2024)",
                      ].map((case_, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-2 bg-white dark:bg-slate-800 rounded border"
                        >
                          <span className="text-xs text-slate-700 dark:text-slate-300">{case_}</span>
                          <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                            <Eye className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center">
                      <MessageSquare className="h-4 w-4 mr-2 text-green-500" />
                      Quick Actions
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <FileCheck className="h-4 w-4 mr-2" />
                      Analyze Contract
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <BookOpen className="h-4 w-4 mr-2" />
                      Research Similar Cases
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <AlertTriangle className="h-4 w-4 mr-2" />
                      Risk Assessment
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start bg-transparent">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Generate Timeline
                    </Button>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm flex items-center">
                      <Star className="h-4 w-4 mr-2 text-purple-500" />
                      Suggestions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                      <p>• Consider requesting mediation before proceeding to trial</p>
                      <p>• Review Section 8.2 for additional leverage points</p>
                      <p>• Gather expert testimony on industry standards</p>
                      <p>• Document all communication attempts</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </ScrollArea>
          </div>
        </div>
      </div>
    </div>
  )
}
