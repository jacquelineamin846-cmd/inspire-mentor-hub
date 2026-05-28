import { Users, Heart } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Users className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">MentorLink</span>
            </div>
            <p className="text-sm text-muted-foreground">
              Connecting passionate learners with experienced mentors to build a community of growth and motivation.
            </p>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Quick Links</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/mentors" className="hover:text-primary">Find a Mentor</a></li>
              <li><a href="/stories" className="hover:text-primary">Success Stories</a></li>
              <li><a href="/register-mentor" className="hover:text-primary">Join as Mentor</a></li>
            </ul>
          </div>
          <div>
            <h3 className="mb-4 text-sm font-semibold uppercase tracking-wider">Community</h3>
            <p className="text-sm text-muted-foreground">
              Join our newsletter to get weekly motivation and top mentorship tips.
            </p>
          </div>
        </div>
        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p className="flex items-center justify-center">
            Made with <Heart className="mx-1 h-4 w-4 text-red-500 fill-red-500" /> for the community © {new Date().getFullYear()} MentorLink
          </p>
        </div>
      </div>
    </footer>
  );
};