import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, Users, MessageSquare, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { getMentors, getStories } from "../lib/storage";
import { MentorCard } from "../components/mentor/MentorCard";
import { StoryCard } from "../components/story/StoryCard";

export default function Home() {
  const mentors = getMentors().slice(0, 3);
  const stories = getStories().slice(0, 2);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary/5 to-background py-20 lg:py-32">
        <div className="container relative z-10 mx-auto px-4">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-2xl space-y-8"
            >
              <div className="inline-flex items-center rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                <Zap className="mr-2 h-4 w-4" />
                Empowering the next generation
              </div>
              <h1 className="text-5xl font-extrabold tracking-tight md:text-6xl lg:text-7xl">
                Unlock Your Potential with <span className="text-primary">Great Mentors</span>
              </h1>
              <p className="text-xl text-muted-foreground md:text-2xl">
                Connect with industry experts, share motivational stories, and accelerate your career growth today.
              </p>
              <div className="flex flex-col space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
                <Button size="lg" className="h-14 px-8 text-lg font-bold" asChild>
                  <Link to="/mentors">
                    Find a Mentor <ArrowRight className="ml-2 h-5 w-5" />
                  </Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold" asChild>
                  <Link to="/stories">Read Stories</Link>
                </Button>
              </div>
              <div className="flex items-center space-x-6 pt-4 text-muted-foreground">
                <div className="flex items-center">
                  <Star className="mr-2 h-5 w-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold text-foreground">4.9/5</span> Rating
                </div>
                <div className="flex items-center">
                  <Users className="mr-2 h-5 w-5 text-primary" />
                  <span className="font-semibold text-foreground">1,000+</span> Mentors
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-3xl border-8 border-background shadow-2xl overflow-hidden aspect-[4/3]">
                <img
                  src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/c1b1247c-cd60-4e10-97d1-265b595b5475/hero-bg-0395fb01-1780000515870.webp"
                  alt="Mentorship Session"
                  className="h-full w-full object-cover"
                />
              </div>
              {/* Floating element */}
              <div className="absolute -bottom-6 -left-6 rounded-2xl bg-white p-6 shadow-xl border md:p-8">
                <div className="flex items-center space-x-4">
                  <div className="flex -space-x-3">
                    {[1, 2, 3].map((i) => (
                      <div key={i} className="h-10 w-10 rounded-full border-2 border-white bg-primary/20 flex items-center justify-center overflow-hidden">
                        <img src={`https://i.pravatar.cc/150?u=${i}`} alt="user" />
                      </div>
                    ))}
                  </div>
                  <div className="text-sm">
                    <p className="font-bold">Join 500+ Mentees</p>
                    <p className="text-muted-foreground">Growing together</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y bg-muted/20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {[
              { label: "Active Mentors", value: "500+" },
              { label: "Success Stories", value: "2,000+" },
              { label: "Hours of Mentorship", value: "15k+" },
              { label: "Career Boost", value: "85%" },
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <p className="text-3xl font-bold text-primary md:text-4xl">{stat.value}</p>
                <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Mentors */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 flex flex-col items-center justify-between space-y-4 md:flex-row md:space-y-0">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Meet Featured Mentors</h2>
              <p className="mt-2 text-lg text-muted-foreground">Expert guidance from the industry's best.</p>
            </div>
            <Button variant="outline" size="lg" asChild>
              <Link to="/mentors">View All Mentors <ArrowRight className="ml-2 h-4 w-4" /></Link>
            </Button>
          </div>
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {mentors.map((mentor) => (
              <MentorCard key={mentor.id} mentor={mentor} />
            ))}
          </div>
        </div>
      </section>

      {/* Stories Preview */}
      <section className="bg-primary/5 py-24">
        <div className="container mx-auto px-4">
          <div className="mb-16 text-center">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Stories of Success</h2>
            <p className="mt-2 text-lg text-muted-foreground max-w-2xl mx-auto">Get inspired by real people who transformed their lives through mentorship and hard work.</p>
          </div>
          <div className="grid gap-8 md:grid-cols-2 max-w-4xl mx-auto">
            {stories.map((story) => (
              <StoryCard key={story.id} story={story} onLike={() => {}} />
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button size="lg" asChild>
              <Link to="/stories"><MessageSquare className="mr-2 h-5 w-5" /> Explore Story Board</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-[2rem] bg-primary px-8 py-20 text-center text-primary-foreground shadow-2xl">
            <div className="relative z-10 mx-auto max-w-3xl space-y-8">
              <h2 className="text-4xl font-bold md:text-5xl">Ready to transform your career?</h2>
              <p className="text-xl opacity-90">Whether you're looking to learn or wanting to give back as a mentor, there's a place for you in our community.</p>
              <div className="flex flex-col justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
                <Button size="lg" variant="secondary" className="h-14 px-10 text-lg font-bold" asChild>
                  <Link to="/register-mentor">Join as Mentor</Link>
                </Button>
                <Button size="lg" variant="outline" className="h-14 px-10 text-lg font-bold border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary" asChild>
                  <Link to="/mentors">Start Learning</Link>
                </Button>
              </div>
            </div>
            {/* Background pattern */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
               <div className="absolute -top-24 -left-24 h-96 w-96 rounded-full bg-white blur-3xl" />
               <div className="absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-white blur-3xl" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}