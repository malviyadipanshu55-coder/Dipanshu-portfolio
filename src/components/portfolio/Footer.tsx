export function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <a className="wordmark" href="#top">dm<span>.</span></a>
      <span className="footer-note">Made with care in Indore, India <span>♡</span></span>
      <div className="footer-links">
        <a href="mailto:hello@dipanshumalviya.com">Email</a>
        <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href="#top">Back to top ↑</a>
      </div>
      <span className="copyright mono">© {new Date().getFullYear()} DIPANSHU MALVIYA</span>
    </footer>
  );
}
