import React from "react";
import { useNavigate } from "react-router-dom";
import { Mentor } from "../types";
import { saveMentor } from "../lib/storage";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "sonner";
import { UserPlus, Sparkles, Image as ImageIcon } from "lucide-react";
import { motion } from "framer-motion";

export default function RegisterMentor() {
  const navigate = useNavigate();
  const [formData, setFormData] = React.useState({
    name: "",
    role: "",
    company: "",
    expertise: "",
    bio: "",
    email: "",
    experience: "5",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.role || !formData.email) {
      toast.error("Please fill in all required fields");
      return;
    }

    const newMentor: Mentor = {
      id: Math.random().toString(36).substr(2, 9),
      name: formData.name,
      role: formData.role,
      company: formData.company,
      expertise: formData.expertise.split(",").map((s) => s.trim()),
      bio: formData.bio,
      imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200&auto=format&fit=crop",
      yearsOfExperience: parseInt(formData.experience),
      rating: 5.0,
      contactEmail: formData.email,
      createdAt: new Date().toISOString(),
    };

    saveMentor(newMentor);
    toast.success("Profile registered successfully! Welcome to the community.");
    navigate("/mentors");
  };

  return (
    <div className="container mx-auto max-w-3xl px-4 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-8"
      >
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center rounded-full bg-primary/10 p-3 text-primary mb-4">
            <UserPlus className="h-8 w-8" />
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight">Become a Mentor</h1>
          <p className="text-lg text-muted-foreground">Share your wisdom and help others grow.</p>
        </div>

        <Card className="border-2 shadow-xl">
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
            <CardDescription>This information will be visible to potential mentees.</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input
                    id="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Work Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="role">Current Role</Label>
                  <Input
                    id="role"
                    placeholder="Senior Developer"
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Company</Label>
                  <Input
                    id="company"
                    placeholder="Google"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="experience">Years of Experience</Label>
                <Input
                  id="experience"
                  type="number"
                  min="0"
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="expertise">Expertise (comma separated)</Label>
                <Input
                  id="expertise"
                  placeholder="React, TypeScript, Management"
                  value={formData.expertise}
                  onChange={(e) => setFormData({ ...formData, expertise: e.target.value })}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio">Short Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Tell us about your experience and how you can help..."
                  className="min-h-[120px]"
                  value={formData.bio}
                  onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
                />
              </div>

              <div className="rounded-xl border-2 border-dashed p-8 text-center">
                <ImageIcon className="mx-auto mb-2 h-8 w-8 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">Profile photo upload coming soon</p>
                <p className="text-xs text-muted-foreground mt-1">Default avatar will be used for now.</p>
              </div>

              <Button type="submit" className="w-full h-12 text-lg font-bold">
                Create Mentor Profile <Sparkles className="ml-2 h-5 w-5" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}