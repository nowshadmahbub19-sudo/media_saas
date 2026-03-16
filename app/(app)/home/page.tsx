export default function HomePage() {
  return (
    <section className="flex min-h-[55vh] items-center justify-center">
      <div className="max-w-2xl text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-cyan-200/60">
          Dashboard
        </p>
        <h2 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Create, shape, and share media from one polished workspace.
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-7 text-slate-300 sm:text-lg">
          Use the sidebar to jump into social resizing tools or video uploads.
          The shell is set up to keep everything focused, fast, and easy to
          navigate.
        </p>
      </div>
    </section>
  );
}
