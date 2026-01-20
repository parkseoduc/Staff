
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { exhibitions } from "@/lib/mockData";
import { Plus, MapPin, Calendar, Image as ImageIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function Exhibitions() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-serif font-bold text-foreground">Exhibitions</h1>
            <p className="text-muted-foreground">Manage gallery showcases and artwork selection.</p>
          </div>
          <Button className="bg-primary text-primary-foreground shadow-lg hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" /> New Exhibition
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
           {exhibitions.map((exhib) => (
             <Card key={exhib.id} className="group hover:shadow-lg transition-all border-l-4 border-l-primary overflow-hidden">
               <CardHeader className="bg-muted/10 pb-4">
                 <div className="flex justify-between items-start">
                   <div>
                     <CardTitle className="font-serif text-2xl mb-1">{exhib.title}</CardTitle>
                     <div className="flex items-center text-sm text-muted-foreground gap-2">
                       <MapPin className="h-4 w-4" /> {exhib.location}
                     </div>
                   </div>
                   <Badge variant={exhib.status === 'Upcoming' ? 'default' : 'secondary'}>{exhib.status}</Badge>
                 </div>
               </CardHeader>
               <CardContent className="pt-6">
                 <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-primary" />
                      <span className="font-medium">{exhib.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <ImageIcon className="h-4 w-4 text-primary" />
                      <span className="font-medium">{exhib.artworks} Artworks Selected</span>
                    </div>
                 </div>
                 
                 <div className="flex gap-3">
                   <Button className="flex-1">Manage Artworks</Button>
                   <Button variant="outline" className="flex-1">Edit Details</Button>
                 </div>
               </CardContent>
             </Card>
           ))}
        </div>
      </div>
    </Layout>
  );
}
