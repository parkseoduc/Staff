
import Layout from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { students, competitions, submissions } from "@/lib/mockData";
import { Users, Trophy, Award, Palette, ArrowRight } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

export default function Dashboard() {
  const stats = [
    { label: "Total Students", value: students.length, icon: Users, color: "text-blue-600", bg: "bg-blue-100" },
    { label: "Active Competitions", value: competitions.filter(c => c.status === 'Active').length, icon: Trophy, color: "text-amber-600", bg: "bg-amber-100" },
    { label: "Pending Reviews", value: submissions.filter(s => s.status === 'Pending Evaluation').length, icon: Palette, color: "text-purple-600", bg: "bg-purple-100" },
    { label: "Awards Given", value: "12", icon: Award, color: "text-rose-600", bg: "bg-rose-100" },
  ];

  return (
    <Layout>
      <div className="space-y-8">
        {/* Welcome Section */}
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary to-primary/80 p-8 text-white shadow-2xl">
          <div className="relative z-10 max-w-2xl">
            <h1 className="text-3xl font-serif font-bold mb-2">Welcome back, Jessica</h1>
            <p className="text-blue-100 mb-6 max-w-lg">
              There are <span className="font-bold text-white">3 new submissions</span> waiting for your review today. The "Theme Splash Contest" is ending soon.
            </p>
            <Link href="/submissions">
              <Button className="bg-white text-primary hover:bg-blue-50 border-none shadow-lg transition-transform hover:scale-105">
                Review Submissions
              </Button>
            </Link>
          </div>
          <div className="absolute right-0 top-0 h-full w-1/3 bg-[url('https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-20 mask-gradient" />
        </div>

        {/* Stats Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Card key={i} className="border-none shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
              <CardContent className="p-6 flex items-center gap-4">
                <div className={cn("p-3 rounded-full transition-colors group-hover:scale-110 duration-300", stat.bg)}>
                  <stat.icon className={cn("h-6 w-6", stat.color)} />
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.label}</p>
                  <h3 className="text-2xl font-bold font-serif text-foreground">{stat.value}</h3>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Recent Activity / Competitions */}
        <div className="grid gap-8 lg:grid-cols-3">
          {/* Active Competitions */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-serif font-bold text-foreground">Active Competitions</h3>
              <Link href="/competitions">
                <Button variant="ghost" size="sm" className="text-primary hover:bg-primary/10">View All <ArrowRight className="ml-2 h-4 w-4" /></Button>
              </Link>
            </div>
            
            <div className="space-y-4">
              {competitions.slice(0, 3).map((comp) => (
                <div key={comp.id} className="group flex items-center justify-between rounded-xl bg-white p-4 shadow-sm border border-border/50 hover:border-primary/30 transition-all hover:shadow-md">
                   <div className="flex gap-4 items-center">
                     <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                       <Trophy className="h-6 w-6" />
                     </div>
                     <div>
                       <h4 className="font-semibold text-foreground">{comp.title}</h4>
                       <p className="text-sm text-muted-foreground">Ends: {comp.endDate}</p>
                     </div>
                   </div>
                   <div className="text-right">
                      <div className="flex items-center gap-2 mb-1 justify-end">
                        <span className="text-sm font-medium text-primary">{comp.submissions}</span>
                        <span className="text-xs text-muted-foreground">/ {comp.totalSlots} submissions</span>
                      </div>
                      <div className="h-2 w-32 bg-secondary rounded-full overflow-hidden ml-auto">
                        <div 
                          className="h-full bg-primary rounded-full transition-all duration-1000" 
                          style={{ width: `${(comp.submissions / comp.totalSlots) * 100}%` }}
                        />
                      </div>
                   </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Submissions Mini List */}
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h3 className="text-xl font-serif font-bold text-foreground">Pending Review</h3>
            </div>
            <div className="rounded-xl bg-white shadow-sm border border-border/50 p-4 space-y-4">
              {submissions.filter(s => s.status === 'Pending Evaluation').slice(0, 3).map((sub) => (
                <div key={sub.id} className="flex gap-4 items-start pb-4 border-b border-border/40 last:border-0 last:pb-0">
                  <div className="h-16 w-16 rounded-md overflow-hidden bg-muted flex-shrink-0 border border-border shadow-sm">
                    <img src={sub.image} alt={sub.title} className="h-full w-full object-cover transition-transform hover:scale-110 duration-500" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h5 className="font-medium text-foreground truncate">{sub.title}</h5>
                    <p className="text-xs text-muted-foreground mb-2">by {sub.studentName}</p>
                    <Link href="/submissions">
                      <Button size="sm" variant="outline" className="h-7 text-xs border-primary/20 text-primary hover:bg-primary/5">
                        Evaluate
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
              {submissions.filter(s => s.status === 'Pending Evaluation').length === 0 && (
                 <p className="text-center text-sm text-muted-foreground py-4">No pending submissions.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
