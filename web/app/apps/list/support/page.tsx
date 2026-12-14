import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Support | NISHIKI LIST",
  description: "Help with iCloud sync, widgets, and deleted items in NISHIKI LIST.",
};

const supportEmail = "hello@nishikicraft.com";
const supportHref = "mailto:hello@nishikicraft.com?subject=NISHIKI%20LIST%20%E2%80%94%20Support";

const enFaq = [
  {
    question: "My lists aren’t syncing. What should I check?",
    answer: "Make sure both devices are running NISHIKI LIST 1.1.0 or later, are signed in to iCloud with the same Apple Account, and have iCloud enabled for LIST. Connect both devices to the internet and open LIST on each. Changes may take a little time to appear. If your lists are still missing, contact us before deleting the app.",
  },
  {
    question: "Will my lists come back if I reinstall LIST or switch devices?",
    answer: "Lists already synced to iCloud can return when you open LIST on a device signed in to the same Apple Account with iCloud enabled for LIST. Lists and changes stored only on your device aren’t restored by iCloud sync. Check that your lists have synced before deleting the app or erasing your old device.",
  },
  {
    question: "Why can’t I see my category in the widget?",
    answer: "Open LIST once and check that the category has a heading. Then touch and hold the widget, choose Edit Widget, and select the category again. If your lists haven’t synced to this device yet, wait for them to appear in LIST first.",
  },
  {
    question: "Can I get back an item I deleted by mistake?",
    answer: "Right after deleting a single item, shake your iPhone and tap Undo. This restores only the last item you deleted, and won’t work after another edit or after switching lists. If you deleted a category and still see a Restore button, tap it to bring back the category instead.",
  },
];

const jaFaq = [
  {
    question: "リストが同期されないときは？",
    answer: "両方の端末でNISHIKI LIST 1.1.0以降を使い、同じApple AccountでiCloudにサインインしていること、設定でLISTのiCloud利用がオンになっていることを確認してください。両方をインターネットにつないでLISTを開きます。反映には少し時間がかかることがあります。リストが見つからない場合は、アプリを削除する前にお問い合わせください。",
  },
  {
    question: "入れ直したり、機種変更したりしてもリストは戻りますか？",
    answer: "iCloudに同期済みのリストは、同じApple AccountでiCloudを有効にした端末でLISTを開くと復元できます。端末にしかないリストや未同期の変更は、iCloud同期では復元できません。アプリの削除や旧端末の初期化は、同期を確認してから行ってください。",
  },
  {
    question: "ウィジェットにカテゴリが出ないときは？",
    answer: "まずLISTを一度開き、表示したいカテゴリに見出しがあるか確認してください。そのあと、ウィジェットを長押しして「ウィジェットを編集」からカテゴリを選び直します。リストの同期がまだなら、先にLIST本体に表示されるまでお待ちください。",
  },
  {
    question: "間違えて消した項目は戻せますか？",
    answer: "項目を1件削除した直後にiPhoneを振り、「取り消し」を選ぶと、直前の1件を戻せます。別の編集やリストの切り替えをすると取り消せません。カテゴリを削除した場合は、復元ボタンが表示されている間に押すと戻せます。",
  },
];

function Questions({ items }: { items: typeof enFaq }) {
  return items.map(({ question, answer }) => (
    <p key={question}><strong>{question}</strong><br />{answer}</p>
  ));
}

export default function ListSupport() {
  return (
    <div className="legal">
      <header className="legal-top"><div className="legal-wrap"><Link href="/" className="legal-home">← NISHIKI CRAFT</Link></div></header>
      <main className="legal-main legal-wrap">
        <div className="legal-eyebrow">NISHIKI LIST · SUPPORT</div>
        <h1>Need help?</h1>
        <p className="legal-intro">Help with iCloud sync, widgets, and deleted items. <a href="#ja" lang="ja">日本語</a></p>
        <article id="en" lang="en">
          <section>
            <h2>Contact support</h2>
            <p>Please include your app version, device model, and iOS or iPadOS version if relevant. You don’t need to send the contents of your lists.</p>
            <p><a href={supportHref}>{supportEmail}</a></p>
          </section>
          <section>
            <h2>Frequently asked questions</h2>
            <Questions items={enFaq} />
          </section>
          <section>
            <h2>In-app user guide</h2>
            <p>For everyday gestures and step-by-step instructions, open LIST and choose User Guide from the top-right menu.</p>
          </section>
        </article>
        <article id="ja" lang="ja">
          <section>
            <h2>お問い合わせ</h2>
            <p>必要に応じて、アプリのバージョン・機種・iOSまたはiPadOSのバージョンをお知らせください。リストの内容を送る必要はありません。</p>
            <p><a href={supportHref}>{supportEmail}</a> · <a href="#en" lang="en">English</a></p>
          </section>
          <section>
            <h2>よくある質問</h2>
            <Questions items={jaFaq} />
          </section>
          <section>
            <h2>詳しい操作はアプリ内ガイドへ</h2>
            <p>LISTを開き、右上のメニューから「ユーザーガイド」を選んでください。</p>
          </section>
        </article>
        <p><Link href="/apps/list/privacy-policy">NISHIKI LIST Privacy Policy</Link></p>
      </main>
      <footer className="legal-footer"><div className="legal-wrap">© 2026 NISHIKI CRAFT</div></footer>
    </div>
  );
}
