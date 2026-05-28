import { Mentor } from "../../types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Mail, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

interface MentorCardProps {
  mentor: Mentor;
}

export const MentorCard = ({ mentor }: MentorCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="h-full overflow-hidden border-2 transition-colors hover:border-primary/50">
        <div className="relative h-48 w-full overflow-hidden bg-muted">
          <img
            src={mentor.imageUrl}
            alt={mentor.name}
            className="h-full w-full object-cover transition-transform duration-500 hover:scale-110"
          />
          <div className="absolute top-3 right-3">
            <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm">
              <Star className="mr-1 h-3 w-3 fill-yellow-400 text-yellow-400" />
              {mentor.rating}
            </Badge>
          </div>
        </div>
        <CardHeader className="pb-2">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-lg font-bold leading-none">{mentor.name}</h3>
              <p className="text-sm text-muted-foreground mt-1">{mentor.role}</p>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center text-xs text-muted-foreground">
            <Briefcase className="mr-1 h-3 w-3" />
            {mentor.company} • {mentor.yearsOfExperience} yrs exp
          </div>
          <p className="line-clamp-2 text-sm text-muted-foreground">
            {mentor.bio}
          </p>
          <div className="flex flex-wrap gap-1.5">
            {mentor.expertise.map((skill) => (
              <Badge key={skill} variant="outline" className="text-[10px] font-medium">
                {skill}
              </Badge>
            ))}
          </div>
          <Button className="w-full" variant="outline" asChild>
            <a href={`mailto:${mentor.contactEmail}`}>
              <Mail className="mr-2 h-4 w-4" />
              Get in Touch
            </a>
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};