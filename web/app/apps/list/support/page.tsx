import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support | NISHIKI LIST",
  description: "Help and contact information for NISHIKI LIST.",
};

export default function ListSupport() {
  return (
    <div className="legal">
      <header className="legal-top"><div className="legal-wrap"><Link href="/" className="legal-home">← NISHIKI CRAFT</Link></div></header>
      <main className="legal-main legal-wrap">
        <div className="legal-eyebrow">NISHIKI LIST · SUPPORT</div>
        <h1>Need help?</h1>
        <p className="legal-intro">Have a question, found a bug, or want to share feedback? We&rsquo;re here to help.</p>
        <article>
          <section><h2>Contact support</h2><p>Email us and include your device model and iOS version if they are relevant to your question.</p><p><a href="mailto:hello@nishikicraft.com?subject=NISHIKI%20LIST%20%E2%80%94%20Support">hello@nishikicraft.com</a></p></section>
          <section><h2>Frequently asked questions</h2>
            <p><strong>How do I delete an item?</strong><br />Swipe left on an item to remove it from your list.</p>
            <p><strong>How do I turn an item into a heading?</strong><br />Swipe right on an item to turn it into a heading.</p>
            <p><strong>Can I undo an action?</strong><br />Yes. You can undo your most recent action.</p>
            <p><strong>Does NISHIKI LIST support Markdown?</strong><br />Yes. You can copy and paste lists in Markdown format.</p>
            <p><strong>Why are there no checkboxes?</strong><br />NISHIKI LIST is designed around a simple idea: write what you need, and remove it when you&rsquo;re done.</p>
          </section>
        </article>
        <p><Link href="/apps/list/privacy-policy">NISHIKI LIST Privacy Policy</Link></p>
      </main>
      <footer className="legal-footer"><div className="legal-wrap">© 2026 NISHIKI CRAFT</div></footer>
    </div>
  );
}
