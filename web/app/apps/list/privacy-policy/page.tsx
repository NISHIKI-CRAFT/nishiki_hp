import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy Policy | NISHIKI LIST",
  description: "How NISHIKI LIST stores your lists on your device and syncs them with iCloud.",
};

const supportEmail = "hello@nishikicraft.com";
const supportHref = `mailto:${supportEmail}`;

export default function ListPrivacyPolicy() {
  return (
    <div className="legal">
      <header className="legal-top"><div className="legal-wrap"><Link href="/" className="legal-home">← NISHIKI CRAFT</Link></div></header>
      <main className="legal-main legal-wrap">
        <div className="legal-eyebrow">NISHIKI LIST · PRIVACY</div>
        <h1>Privacy Policy</h1>
        <p className="legal-intro">How NISHIKI LIST handles the information you create in the app. <a href="#ja" lang="ja">日本語</a></p>
        <article id="en" lang="en">
          <section>
            <h2>1. Information stored by the app</h2>
            <p>LIST stores your list names, headings, items, their order and strikethrough status, and the input history used to suggest previous entries. Input history may include the text, how often it was used, and when it was last used.</p>
            <p>LIST stores this information on your device. Starting with version 1.1.0, when you are signed in to iCloud and iCloud is enabled for LIST, it also syncs this information and the changes needed to keep your lists in sync, including deletions. It uses Apple’s CloudKit private database associated with your Apple Account. NISHIKI CRAFT does not receive your lists or input history on its own servers and cannot read them through this private database.</p>
          </section>
          <section>
            <h2>2. How the information is used</h2>
            <p>LIST uses this information to display, edit, and restore lists, suggest previous entries, and show the category you select in the Home Screen widget. The widget reads a copy stored on the device. iCloud sync lets you use the same lists on supported devices signed in to the same Apple Account. LIST works locally when iCloud is unavailable.</p>
          </section>
          <section>
            <h2>3. Managing input history</h2>
            <p>Input history is kept separately for each list and syncs when iCloud is enabled for LIST. Removing an item from a list does not automatically remove its entry from input history. You can delete individual history entries from the suggestions screen.</p>
          </section>
          <section>
            <h2>4. Storage, deletion, and restoration</h2>
            <p>You can delete lists and items in the app. When sync is enabled, those changes sync to your other devices. LIST keeps a record of deletions to tell the other devices what was removed. You can stop future syncing on a device in its iCloud settings. Turning sync off does not delete information already synced to iCloud.</p>
            <p>Deleting the app removes its local data but does not automatically remove the data synced to iCloud. Synced lists may return when you reinstall LIST or set it up on another device with the same Apple Account and iCloud enabled for LIST. iCloud sync cannot restore lists or changes that were stored only on the deleted installation. Device backups are separate and are governed by your backup settings and the relevant provider’s policies.</p>
          </section>
          <section>
            <h2>5. Clipboard and sharing</h2>
            <p>When you copy text, the selected text is placed on your device’s clipboard. When you share text, it is passed to the system sharing feature. Any further handling is governed by the policies of the service you choose.</p>
          </section>
          <section>
            <h2>6. Sharing with third parties</h2>
            <p>LIST does not send your list data to third parties for advertising or analytics. Apple provides iCloud and handles iCloud data under its own terms and privacy policies.</p>
          </section>
          <section>
            <h2>7. Changes to this policy</h2>
            <p>We may update this policy to reflect changes in the app or applicable laws. Updates will be posted on this page. The iCloud sync provisions apply to LIST 1.1.0 and later.</p>
          </section>
          <section>
            <h2>8. Operator and contact</h2>
            <p>Operated by NISHIKI CRAFT. For questions about privacy or managing your data, email <a href={supportHref}>{supportEmail}</a>.</p>
          </section>
        </article>
        <article id="ja" lang="ja">
          <section>
            <h2>プライバシーポリシー</h2>
            <p>NISHIKI LISTで作成した情報の取り扱いについて説明します。 <a href="#en" lang="en">English</a></p>
          </section>
          <section>
            <h2>1. アプリが保存する情報</h2>
            <p>LISTは、リスト名、見出し、項目、並び順や打ち消し線の状態、入力候補の表示に使う入力履歴を保存します。入力履歴には、入力したテキスト、使用回数、最後に使った日時が含まれることがあります。</p>
            <p>これらの情報は端末に保存されます。バージョン1.1.0以降では、iCloudにサインインし、LISTのiCloud利用が有効な場合に、この情報と、削除を含む変更内容を同期します。同期先は、利用者のApple Accountに紐づくAppleのCloudKitプライベートデータベースです。NISHIKI CRAFTのサーバーにリストや入力履歴が送信されることはなく、NISHIKI CRAFTがこのデータベースを通じてその内容を閲覧することはできません。</p>
          </section>
          <section>
            <h2>2. 情報の利用目的</h2>
            <p>リストの表示、編集、復元、入力候補の表示、ホーム画面のウィジェットで選択したカテゴリの表示に使います。ウィジェットは端末内のデータを参照します。iCloud同期を使うと、同じApple Accountの対応端末で同じリストを利用できます。iCloudが使えないときも、LISTは端末内のデータで動作します。</p>
          </section>
          <section>
            <h2>3. 入力履歴の管理</h2>
            <p>入力履歴はリストごとに保存され、LISTのiCloud利用が有効な場合は同期されます。リストから項目を削除しても、入力履歴から自動では消えません。入力候補の画面で履歴を個別に削除できます。</p>
          </section>
          <section>
            <h2>4. 保存、削除、復元</h2>
            <p>リストや項目はアプリ内で削除できます。同期が有効な場合、削除はほかの端末にも反映されます。何が削除されたかを同期先の端末に伝えるため、削除の記録が残ります。端末のiCloud設定でLISTの同期を止めることができますが、すでに同期した情報がiCloudから削除されるわけではありません。</p>
            <p>アプリを削除すると端末内のデータが削除されますが、iCloudに同期済みのデータは自動では削除されません。同じApple AccountでLISTのiCloud利用を有効にして再インストールするか、別の端末で使い始めると、同期済みのリストが戻ることがあります。削除したアプリの中にしかなかったリストや未同期の変更は、iCloud同期では復元できません。端末のバックアップはiCloud同期とは別で、バックアップ設定と各提供元のポリシーに従います。</p>
          </section>
          <section>
            <h2>5. コピーと共有</h2>
            <p>テキストをコピーすると、選択した内容が端末のクリップボードに入ります。共有する場合は、OS標準の共有機能に渡されます。共有先での取り扱いは、利用者が選んだサービスのポリシーに従います。</p>
          </section>
          <section>
            <h2>6. 第三者への提供</h2>
            <p>広告や利用状況の分析を目的として、リストのデータを第三者へ送ることはありません。iCloudはAppleが提供し、iCloud上のデータの取り扱いにはAppleの規約とプライバシーポリシーが適用されます。</p>
          </section>
          <section>
            <h2>7. ポリシーの変更</h2>
            <p>アプリや適用される法令の変更に伴い、本ポリシーを改定することがあります。変更はこのページに掲載します。iCloud同期に関する記載はLIST 1.1.0以降に適用されます。</p>
          </section>
          <section>
            <h2>8. 運営者・お問い合わせ</h2>
            <p>運営：NISHIKI CRAFT。プライバシーやデータの管理に関するお問い合わせは <a href={supportHref}>{supportEmail}</a> まで。</p>
          </section>
        </article>
        <p><Link href="/apps/list/support">NISHIKI LIST Support / サポート</Link></p>
      </main>
      <footer className="legal-footer"><div className="legal-wrap">© 2026 NISHIKI CRAFT</div></footer>
    </div>
  );
}
