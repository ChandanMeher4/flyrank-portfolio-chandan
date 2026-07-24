export default function Home() {
  return (
    <main className="flex-1 flex flex-col items-center justify-center px-6 text-center">
      <div className="mb-6 h-16 w-16 rounded-xl bg-main flex items-center justify-center">
        <span
          className="text-white text-2xl font-bold"
          style={{ fontFamily: "var(--font-heading)" }}
        >
          CM
        </span>
      </div>

      <h1
        className="text-3xl sm:text-5xl font-bold tracking-tight"
        style={{ fontFamily: "var(--font-heading)" }}
      >
        Chandan Meher
      </h1>

      <p className="mt-4 max-w-xl text-base sm:text-lg text-foreground/70">
        I engineer scalable, full-stack applications with functional AI
        integrations using Next.js and TypeScript.
      </p>

      <p className="mt-8 text-sm uppercase tracking-widest text-accent font-medium">
        Portfolio in progress
      </p>
    </main>
  );
}