
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { submissions } from "@/lib/mockData";
import { Search, Filter, CheckCircle, XCircle, Star, MessageSquare } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useState } from "react";

export default function Submissions() {
  const [selectedSubmission, setSelectedSubmission] = useState<typeof submissions[0] | null>(null);

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">Submissions</h1>
            <p className="text-muted-foreground">Review and grade student artwork.</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 bg-white p-4 rounded-xl shadow-sm border border-border/40">
           <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search by student or title..." className="pl-10" />
          </div>
          <div className="flex gap-2">
            <Button variant="outline"><Filter className="mr-2 h-4 w-4" /> Filter</Button>
            <Select defaultValue="all">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Competition" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Competitions</SelectItem>
                <SelectItem value="theme">Theme Splash</SelectItem>
                <SelectItem value="nature">Nature's Beauty</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {submissions.map((sub) => (
            <div key={sub.id} className="group relative bg-white rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300 border border-border/40">
               {/* Image Container */}
               <div className="aspect-[4/5] overflow-hidden bg-gray-100 relative cursor-pointer" onClick={() => setSelectedSubmission(sub)}>
                  <img src={sub.image} alt={sub.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                     <div className="text-white">
                        <p className="font-serif text-lg font-bold">{sub.title}</p>
                        <p className="text-sm opacity-80">{sub.studentName}</p>
                     </div>
                  </div>
                  {/* Status Badge */}
                  <div className="absolute top-3 right-3">
                     <Badge className={sub.status === 'Evaluated' ? 'bg-green-500' : 'bg-yellow-500'}>
                       {sub.status === 'Evaluated' ? sub.grade : 'Pending'}
                     </Badge>
                  </div>
               </div>
               
               {/* Footer */}
               <div className="p-4 bg-white">
                  <div className="flex justify-between items-center mb-2">
                     <span className="text-xs font-semibold uppercase tracking-wider text-muted-foreground line-clamp-1">{sub.competition}</span>
                     <span className="text-xs text-muted-foreground">{sub.date}</span>
                  </div>
                  
                  <Dialog>
                    <DialogTrigger asChild>
                       <Button className="w-full mt-2" variant={sub.status === 'Evaluated' ? "outline" : "default"}>
                         {sub.status === 'Evaluated' ? "View Evaluation" : "Evaluate"}
                       </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
                       <div className="grid md:grid-cols-2 gap-8">
                          <div className="space-y-4">
                             <div className="rounded-lg overflow-hidden border shadow-inner bg-black/5">
                               <img src={sub.image} alt={sub.title} className="w-full h-auto object-contain" />
                             </div>
                             <div className="space-y-1">
                               <h3 className="text-2xl font-serif font-bold">{sub.title}</h3>
                               <p className="text-muted-foreground">by {sub.studentName}</p>
                             </div>
                             <div className="bg-muted/30 p-4 rounded-lg">
                               <h4 className="font-semibold text-sm mb-2">Artist Statement</h4>
                               <p className="text-sm text-foreground/80 italic">"{sub.description}"</p>
                             </div>
                          </div>

                          <div className="space-y-6">
                            <DialogHeader>
                              <DialogTitle>Evaluation Form</DialogTitle>
                              <DialogDescription>
                                Grade and provide feedback for this submission.
                              </DialogDescription>
                            </DialogHeader>

                            <div className="space-y-4 py-4">
                               <div className="space-y-2">
                                  <Label>Grade Category</Label>
                                  <div className="grid grid-cols-3 gap-2">
                                     {['Best', 'Better', 'Good', 'Moderate', 'Normal', 'Disqualified'].map((grade) => (
                                        <Button 
                                          key={grade} 
                                          variant="outline" 
                                          className="h-auto py-3 justify-start px-4 hover:bg-primary hover:text-white transition-colors"
                                          type="button"
                                        >
                                          {grade}
                                        </Button>
                                     ))}
                                  </div>
                               </div>

                               <div className="space-y-2">
                                  <Label>Strengths</Label>
                                  <Textarea placeholder="What stands out about this piece?" />
                               </div>

                               <div className="space-y-2">
                                  <Label>Weaknesses / Areas for Improvement</Label>
                                  <Textarea placeholder="Constructive criticism..." />
                               </div>
                            </div>

                            <DialogFooter>
                               <Button variant="outline">Cancel</Button>
                               <Button>Submit Evaluation</Button>
                            </DialogFooter>
                          </div>
                       </div>
                    </DialogContent>
                  </Dialog>
               </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}
