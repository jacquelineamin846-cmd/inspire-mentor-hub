import React from "react";
import { Story } from "../types";
import { getStories, saveStory, updateStoryLikes } from "../lib/storage";
import { StoryCard } from "../components/story/StoryCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from "@/components/ui/dialog";
import { toast } from "sonner";
import { PlusCircle, MessageCircle, Heart, Flame } from "lucide-react";
import { motion } from "framer-motion";

export default function Stories() {
  const [stories, setStories] = React.useState<Story[]>([]);
  const [isDialogOpen, setIsDialogOpen] = React.useState(false);
  const [newStory, setNewStory] = React.useState({
    author: "",
    title: "",
    content: "",
    category: "Motivation",
  });

  React.useEffect(() => {
    setStories(getStories());
  }, []);

  const handleLike = (id: string) => {
    const updated = updateStoryLikes(id);
    setStories(updated);
    toast.success("Thanks for the love! ❤️");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStory.author || !newStory.title || !newStory.content) {
      toast.error("Please fill in all fields");
      return;
    }

    const story: Story = {
      id: Math.random().toString(36).substr(2, 9),
      author: newStory.author,
      title: newStory.title,
      content: newStory.content,
      category: newStory.category,
      likes: 0,
      createdAt: new Date().toISOString(),
    };

    saveStory(story);
    setStories([story, ...stories]);
    setNewStory({ author: "", title: "", content: "", category: "Motivation" });
    setIsDialogOpen(false);
    toast.success("Your story has been shared! Stay inspired.");
  };

  return (
    <div className="container mx-auto px-4 py-16">
      <div className="mb-12 flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center justify-center space-x-2 md:justify-start mb-2"
          >
            <Flame className="h-6 w-6 text-orange-500 fill-orange-500" />
            <span className="text-sm font-bold uppercase tracking-wider text-orange-500">The Hub</span>
          </motion.div>
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Motivation Board</h1>
          <p className="mt-2 text-lg text-muted-foreground">Fuel your journey with stories from the community.</p>
        </div>

        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="rounded-full shadow-lg h-14 px-8 text-lg font-bold">
              <PlusCircle className="mr-2 h-6 w-6" /> Share Your Story
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle>Share a Story</DialogTitle>
              <DialogDescription>
                Your experience can inspire someone today. Keep it positive and motivating!
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="author">Your Name</Label>
                <Input
                  id="author"
                  placeholder="Alex M."
                  value={newStory.author}
                  onChange={(e) => setNewStory({ ...newStory, author: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="title">Headline</Label>
                <Input
                  id="title"
                  placeholder="My Journey into Tech..."
                  value={newStory.title}
                  onChange={(e) => setNewStory({ ...newStory, title: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <select
                  id="category"
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                  value={newStory.category}
                  onChange={(e) => setNewStory({ ...newStory, category: e.target.value })}
                >
                  <option value="Motivation">Motivation</option>
                  <option value="Career Transition">Career Transition</option>
                  <option value="Self Growth">Self Growth</option>
                  <option value="Failure to Success">Failure to Success</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Your Story</Label>
                <Textarea
                  id="content"
                  placeholder="Once upon a time..."
                  className="min-h-[150px]"
                  value={newStory.content}
                  onChange={(e) => setNewStory({ ...newStory, content: e.target.value })}
                />
              </div>
              <Button type="submit" className="w-full h-12 text-lg">Post to Hub</Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="mb-12 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="flex items-center space-x-4 rounded-2xl bg-primary/5 p-6">
          <div className="rounded-full bg-primary/10 p-3 text-primary">
            <MessageCircle className="h-6 w-6" />
          </div>
          <div>
            <p className="text-2xl font-bold">{stories.length}</p>
            <p className="text-sm text-muted-foreground">Stories Shared</p>
          </div>
        </div>
        <div className="flex items-center space-x-4 rounded-2xl bg-pink-500/5 p-6">
          <div className="rounded-full bg-pink-500/10 p-3 text-pink-500">
            <Heart className="h-6 w-6 fill-pink-500" />
          </div>
          <div>
            <p className="text-2xl font-bold">
              {stories.reduce((acc, s) => acc + s.likes, 0)}
            </p>
            <p className="text-sm text-muted-foreground">Total Hearts</p>
          </div>
        </div>
        <div className="flex items-center space-x-4 rounded-2xl bg-orange-500/5 p-6">
          <div className="rounded-full bg-orange-500/10 p-3 text-orange-500">
            <Flame className="h-6 w-6 fill-orange-500" />
          </div>
          <div>
            <p className="text-2xl font-bold">Trending</p>
            <p className="text-sm text-muted-foreground">Community Pulse</p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {stories.map((story) => (
          <StoryCard key={story.id} story={story} onLike={handleLike} />
        ))}
      </div>
    </div>
  );
}