export default function PageHeader({ title, intro, section = "About" }: { title: string; intro: string; section?: string }) {
  return (
    <header className="bg-green text-white">
      <div className="wrap py-14">
        <nav aria-label="Breadcrumb" className="text-sm">
          <a href="/" className="underline">Home</a> / {section} / <span aria-current="page">{title}</span>
        </nav>
        <h1 className="mt-4 font-display text-4xl md:text-6xl">{title}</h1>
        <p className="mt-4 max-w-prose text-lg">{intro}</p>
      </div>
    </header>
  );
}
