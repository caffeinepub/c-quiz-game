export default function Footer() {
  const year = new Date().getFullYear();
  const utm = encodeURIComponent(
    typeof window !== "undefined" ? window.location.hostname : "",
  );

  return (
    <footer className="border-t border-border mt-16">
      <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
        <span className="text-xs muted-text">
          <span className="text-primary/60">git log --oneline &gt;</span>{" "}
          <span>
            © {year}. Built with ♥ using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${utm}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              caffeine.ai
            </a>
          </span>
        </span>
        <div className="flex items-center gap-4">
          <span className="text-xs muted-text">[C PROGRAMMING QUIZ v1.0]</span>
        </div>
      </div>
    </footer>
  );
}
