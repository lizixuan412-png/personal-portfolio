const navItems = [
  { label: "申请方向", href: "#apply" },
  { label: "项目", href: "#works" },
  { label: "认可", href: "#recognition" },
  { label: "能力", href: "#capabilities" },
  { label: "联系", href: "#contact" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <a className="wordmark" href="#top">
        <span className="wordmark-mark" aria-hidden="true">L</span>
        <span>个人作品集<span className="wordmark-period">.</span></span>
      </a>
      <nav className="primary-nav" aria-label="主导航">
        {navItems.map(({ label, href }) => (
          <a key={href} href={href}>{label}</a>
        ))}
      </nav>
    </header>
  );
}
