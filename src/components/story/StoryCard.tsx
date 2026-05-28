import { Story } from "../../types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, UserCircle, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface StoryCardProps {
  story: Story;
  onLike: (id: string) => void;
}

export const StoryCard = ({ story, onLike }: StoryCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="relative overflow-hidden border-2 bg-gradient-to-br from-background to-muted/20">
        <CardContent className="p-6">
          <div className="mb-4 flex items-center justify-between">
            <Badge variant="secondary" className="rounded-full px-3">
              {story.category}
            </Badge>
            <div className="flex items-center text-xs text-muted-foreground">
              <Calendar className="mr-1 h-3 w-3" />
              {new Date(story.createdAt).toLocaleDateString()}
            </div>
          </div>
          <h3 className="mb-2 text-xl font-bold text-foreground line-clamp-1">{story.title}</h3>
          <p className="mb-6 text-muted-foreground line-clamp-4 leading-relaxed italic">
            "{story.content}"
          </p>
          <div className="flex items-center justify-between pt-4 border-t">
            <div className="flex items-center space-x-2">
              <UserCircle className="h-8 w-8 text-primary" />
              <span className="text-sm font-semibold">{story.author}</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onLike(story.id)}
              className="group space-x-1.5 hover:text-pink-600 hover:bg-pink-50"
            >
              <Heart className={`h-4 w-4 transition-colors ${story.likes > 0 ? 'fill-pink-500 text-pink-500' : 'group-hover:text-pink-600'}`} />
              <span className="text-xs font-medium">{story.likes}</span>
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};