"use client";

export default function Footer() {
    return (
        <footer className="py-8 text-center text-sm text-muted-foreground border-t border-white/5 bg-background">
            <p>&copy; {new Date().getFullYear()} Aryan Gupta. Engineered with Next.js 14 & Tailwind.</p>
        </footer>
    );
}
