export default function Footer(){
  return (
    <footer className="border-t border-border px-6 py-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-heading text-lg text-foreground tracking-tight">
          THE FIT <span className="text-primary">FACTORY</span>
        </p>
        <p className="text-muted-foreground font-body text-xs">
          © {new Date().getFullYear()} The Fit Factory. All rights reserved.
        </p>
      </div>
    </footer>
  );
};
