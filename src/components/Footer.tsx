import { Leaf } from 'lucide-react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t mt-12">
      <div className="container py-8 px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-2 mb-4 md:mb-0">
          <Leaf className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">Green Grocer</span>
        </div>
        <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} Green Grocer. All rights reserved.</p>
        <div className="flex gap-4 mt-4 md:mt-0">
          <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Terms of Service</Link>
          <Link href="#" className="text-sm text-muted-foreground hover:text-primary">Privacy Policy</Link>
        </div>
      </div>
    </footer>
  );
}
