const links = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Services", "#services"],
  ["Contact", "#contact"],
];

export function Nav() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Dipanshu Malviya, home">
        dm<span>.</span>
      </a>
      <nav aria-label="Main navigation">
        {links.map(([label, href]) => (
          <a key={label} href={href}>
            {label}
          </a>
        ))}
      </nav>
      <a className="availability" href="#contact">
        <span className="availability-dot" /> Available for work
      </a>
    </header>
  );
}
