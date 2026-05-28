import React from "react";
import { Mentor } from "../types";
import { getMentors } from "../lib/storage";
import { MentorCard } from "../components/mentor/MentorCard";
import { Input } from "@/components/ui/input";
import { Search, Filter, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function Mentors() {
  const [mentors, setMentors] = React.useState<Mentor[]>([]);
  const [search, setSearch] = React.useState("");

  React.useEffect(() => {
    setMentors(getMentors());
  }, []);

  const filteredMentors = mentors.filter((m) =>
    m.name.toLowerCase().includes(search.toLowerCase()) ||
    m.role.toLowerCase().includes(search.toLowerCase()) ||
    m.expertise.some(e => e.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="mb-12 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-4 text-4xl font-extrabold tracking-tight md:text-5xl"
        >
          Find Your Perfect <span className="text-primary">Mentor</span>
        </motion.h1>
        <p className="mx-auto max-w-2xl text-lg text-muted-foreground">
          Browse through our directory of experienced professionals ready to help you reach your goals.
        </p>
      </div>

      <div className="mb-12 flex flex-col space-y-4 md:flex-row md:items-center md:space-x-4 md:space-y-0">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search by name, role, or skill (e.g. React, UI/UX)..."
            className="pl-10 h-12"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex space-x-2">
          <div className="flex h-12 items-center space-x-2 rounded-md border bg-card px-4 text-sm font-medium">
            <Filter className="h-4 w-4 text-muted-foreground" />
            <span>Expertise</span>
          </div>
        </div>
      </div>

      {filteredMentors.length > 0 ? (
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {filteredMentors.map((mentor) => (
            <MentorCard key={mentor.id} mentor={mentor} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 rounded-full bg-muted p-6">
            <Search className="h-12 w-12 text-muted-foreground" />
          </div>
          <h3 className="text-xl font-bold">No mentors found</h3>
          <p className="text-muted-foreground">Try adjusting your search terms or filters.</p>
        </div>
      )}

      {/* Motivation Tip */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-24 rounded-3xl bg-primary/5 p-8 text-center"
      >
        <Sparkles className="mx-auto mb-4 h-8 w-8 text-primary" />
        <h3 className="mb-2 text-xl font-bold">A little tip for your search</h3>
        <p className="mx-auto max-w-xl text-muted-foreground">
          "The delicate balance of mentoring someone is not creating them in your own image, but giving them the opportunity to create themselves."
        </p>
      </motion.div>
    </div>
  );
}