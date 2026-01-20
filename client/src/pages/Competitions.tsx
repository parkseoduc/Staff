
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { competitions } from "@/lib/mockData";
import { Search, Plus, Calendar, Trophy, MoreHorizontal, Edit, Trash } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

export default function Competitions() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">Competitions</h1>
            <p className="text-muted-foreground">Create and manage art contests.</p>
          </div>
          <Button className="bg-primary text-primary-foreground shadow-lg hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" /> New Competition
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
           {competitions.map((comp) => (
             <Card key={comp.id} className="group overflow-hidden border-none shadow-md hover:shadow-xl transition-all duration-300">
                <div className="h-32 bg-gradient-to-r from-blue-600 to-purple-600 relative p-6 flex flex-col justify-between">
                   <div className="absolute top-0 right-0 p-4 opacity-20">
                     <Trophy className="h-24 w-24 text-white rotate-12 transform translate-x-4 -translate-y-4" />
                   </div>
                   <div className="relative z-10 flex justify-between items-start">
                     <Badge className="bg-white/20 hover:bg-white/30 text-white backdrop-blur-md border-none">
                       {comp.status}
                     </Badge>
                     <Button variant="ghost" size="icon" className="h-8 w-8 text-white hover:bg-white/20 rounded-full">
                       <MoreHorizontal className="h-4 w-4" />
                     </Button>
                   </div>
                   <h3 className="relative z-10 text-xl font-bold text-white font-serif tracking-wide">{comp.title}</h3>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div className="flex items-center text-sm text-muted-foreground gap-2">
                    <Calendar className="h-4 w-4 text-primary" />
                    <span>{comp.startDate} — {comp.endDate}</span>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="font-medium text-foreground">Submissions</span>
                      <span className="text-muted-foreground">{comp.submissions} / {comp.totalSlots}</span>
                    </div>
                    <Progress value={(comp.submissions / comp.totalSlots) * 100} className="h-2 bg-secondary" />
                  </div>
                </CardContent>
                <CardFooter className="p-4 bg-muted/20 border-t border-border/50 flex gap-2">
                   <Button variant="outline" className="flex-1 border-primary/20 text-primary hover:bg-primary/5">
                     <Edit className="mr-2 h-4 w-4" /> Edit
                   </Button>
                   <Button variant="outline" className="flex-1 border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300">
                     <Trash className="mr-2 h-4 w-4" /> Delete
                   </Button>
                </CardFooter>
             </Card>
           ))}
        </div>
      </div>
    </Layout>
  );
}
