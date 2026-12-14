import { Main } from "$/_ui/atoms/main";
import Image from "next/image";

export const runtime = "edge";

export default function Home() {
  const linkIcon = (
    <svg
      className="mb-[.125rem] mr-[.125rem] inline h-4 w-4 scale-x-[-1] scale-y-[1] fill-none stroke-current stroke-1"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
    >
      <path
        d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
  return (
    <Main className="h-screen w-screen sm:carousel sm:carousel-vertical">
      {/* Hero、区切り区切りに入れていく */}
      <div
        className="carousel-item hero min-h-screen bg-base-200 pt-10 sm:pt-0"
        id="top"
      >
        <div className="hero-content max-w-3xl flex-col sm:flex-row">
          <Image
            className="!static max-w-xs"
            alt="Profile image"
            src="/miko.PNG"
            fill
          />
          <div>
            <h1 className="text-xl font-bold">フロントエンド・Webエンジニア</h1>
            <p className="py-6">
              Webフロントエンドの開発が好きな二児の父です。最近は、TypeScriptやReact、Next.js、Tailwind
              CSSなどを中心に使っています。
              {/* JSXでは、タグの間に直接書いた文字はそのまま画面に出る文章（テキスト）になります。行をまたいで書いても、JSXは行と行の間の改行を取り除くので、前の文とスペースなしでつながります。どちらの文も同じ <p> の中にあるので、1つの段落として表示されます。（この行のように波かっこ＋スラッシュとアスタリスクで囲んだ部分は、画面に出ないJSXのコメントです。） */}
              また、Claude CodeなどAIコーディングエージェント向けのツール（Agent Skillsなど）も作っています。
            </p>
            {/* className: chat-start で吹き出しを左寄せにする（残り1つなので右寄せをやめた） */}
            <div className="chat chat-start">
              <div className="chat-bubble text-sm">
                <a
                  href="https://techbookfest.org/organization/4848038407307264"
                  className="link"
                  target="_blank"
                >
                  {linkIcon}
                  {/* 吹き出しの文章。参加した回を21まで更新 */}
                  技術書典11〜21へ参加、個人で技術同人誌をいくつか頒布。
                </a>
              </div>
            </div>
            <a
              className="btn btn-primary mt-4 animate-bounce text-neutral-content"
              /* href: リンク先（同じページ内の #results へ移動） */
              href="#results"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                stroke="currentColor"
                viewBox="0 0 24 24"
                className="h-6 w-6"
                strokeWidth={1.5}
                fill="none"
              >
                <path
                  d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
      {/* カード、本や個人開発などの実績 */}
      <div
        className="carousel-item grid grid-cols-1 gap-4 bg-secondary-content p-4 pt-28 md:grid-cols-2 xl:grid-cols-3"
        id="results"
      >
        {/* ここから技術書典17〜21の新刊のカードです（表紙画像はまだないので文字だけ） */}
        {/* 新しい本ほど先に表示したいので、技術書典21 → 18 → 17 の順に書きます。JSXでは、書いた順番がそのまま画面に並ぶ順番になります。 */}
        {/* カード全体の箱（書き方は下の商業版カードと同じ） */}
        <div className="card bg-base-300 shadow-xl lg:card-side">
          {/* 文章の箱（画像なし） */}
          <div className="card-body">
            {/* 見出し */}
            <h2 className="card-title">Tailwind CSS v4 まとめ Advanced！新世界へ</h2>
            {/* バッジ（頒布したイベント） */}
            <div className="badge badge-secondary">技術書典21</div>
            {/* 段落の開始 */}
            <p className="text-sm">
              {/* 表示する文章。文章の中の「」は、JSXでもただの文字としてそのまま表示されます。 */}
              既刊「Tailwind CSS まとめ 2nd Edition」をTailwind CSS v4前提で全面的に改訂した第三版です。CSSファーストの書き方やv3からの移行、AIが書いたコードとの付き合い方も扱っています。
              {/* 段落に一文を追加（v4版はKindle版がないことを伝える） */}
              v4版はBOOTHのみで頒布しています（Kindle版はありません）。
              {/* 段落を閉じる */}
            </p>
            {/* ボタンの箱 */}
            <div className="card-actions justify-end">
              {/* リンクの開始タグ（下の > の行まで） */}
              <a
                /* ボタンのクラス（ESLintのルールで、長い属性ほど先に書く決まりなので href より前に置く） */
                className="btn btn-neutral btn-outline btn-xs"
                /* リンク先のURL（BOOTHの商品ページ） */
                href="https://booth.pm/ja/items/3039023"
                /* 新しいタブで開く */
                target="_blank"
              >
                {/* アイコンを埋め込み＋ボタンの文字 */}
                {linkIcon}Booth
                {/* リンクを閉じる */}
              </a>
              {/* ボタンの箱を閉じる */}
            </div>
            {/* 文章の箱を閉じる */}
          </div>
          {/* カード全体を閉じる */}
        </div>
        {/* カード全体の箱 */}
        <div className="card bg-base-300 shadow-xl lg:card-side">
          {/* 文章の箱（画像なし） */}
          <div className="card-body">
            {/* 見出し */}
            <h2 className="card-title">なぜ、そのコードをAIに任せてはいけないのか？</h2>
            {/* バッジ */}
            <div className="badge badge-secondary">技術書典18</div>
            {/* 段落の開始 */}
            <p className="text-sm">
              {/* 表示する文章 */}
              プログラミングで生成AIを使うときの限界や落とし穴（文脈の理解、ハルシネーション、創造性への影響）を掘り下げた本です。PDFは無料で配布しています。
              {/* 段落を閉じる */}
            </p>
            {/* ボタンの箱 */}
            <div className="card-actions justify-end">
              {/* リンクの開始タグ（下の > の行まで） */}
              <a
                /* ボタンのクラス（長い属性を先に書く） */
                className="btn btn-neutral btn-outline btn-xs"
                /* リンク先のURL */
                href="https://booth.pm/ja/items/6988322"
                /* 新しいタブで開く */
                target="_blank"
              >
                {/* アイコンを埋め込み＋ボタンの文字 */}
                {linkIcon}Booth
                {/* リンクを閉じる */}
              </a>
              {/* ボタンの箱を閉じる */}
            </div>
            {/* 文章の箱を閉じる */}
          </div>
          {/* カード全体を閉じる */}
        </div>
        {/* カード全体の箱 */}
        <div className="card bg-base-300 shadow-xl lg:card-side">
          {/* 文章の箱（画像なし） */}
          <div className="card-body">
            {/* 見出し。タイトルが長いので、開始タグと終了タグを別の行に分けて書きます。 */}
            <h2 className="card-title">
              未来を創るアクセシビリティ React Aria究極ガイド 〜全ての開発者が押さえるべきヘッドレスUIの最前線〜
              {/* 見出しを閉じる */}
            </h2>
            {/* バッジ */}
            <div className="badge badge-secondary">技術書典17</div>
            {/* 段落の開始 */}
            <p className="text-sm">
              {/* 表示する文章 */}
              AdobeのReact AriaでアクセシブルなUIを作るための基本と考え方、日本のWebアクセシビリティの状況をまとめた本です。
              {/* 段落を閉じる */}
            </p>
            {/* ボタンの箱 */}
            <div className="card-actions justify-end">
              {/* リンクの開始タグ（下の > の行まで） */}
              <a
                /* ボタンのクラス（長い属性を先に書く） */
                className="btn btn-neutral btn-outline btn-xs"
                /* リンク先のURL */
                href="https://booth.pm/ja/items/6238256"
                /* 新しいタブで開く */
                target="_blank"
              >
                {/* アイコンを埋め込み＋ボタンの文字 */}
                {linkIcon}Booth
                {/* リンクを閉じる */}
              </a>
              {/* ボタンの箱を閉じる */}
            </div>
            {/* 文章の箱を閉じる */}
          </div>
          {/* カード全体を閉じる */}
        </div>
        <div className="card bg-base-300 shadow-xl lg:card-side">
          <figure>
            <Image
              alt="VivlioStyleとRehype/RemarkではじめるCSS組版による同人誌制作!!の表紙"
              className="!static !max-h-40 object-cover"
              /* next/image のローカル画像は public フォルダーからの絶対パスなので先頭に / が必要（なかったので表紙が表示されていなかった） */
              src="/vivliostyle-rehype-remark.png"
              fill
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              VivlioStyleとRehype/RemarkではじめるCSS組版による同人誌制作!!
            </h2>
            {/* バッジ。BOOTHでは技術書典16の本なので16に直す */}
            <div className="badge badge-secondary">技術書典16</div>
            <p className="text-sm">
              VivlioStyle Viewerと Remark・Rehype
              を利用して、筆者が考える魅力的な同人誌を効率よく作成するためのノウハウをまとめた本になります。
            </p>
            <div className="card-actions justify-end">
              <a
                href="https://techbookfest.org/product/irrGnuyPPYz2g1jHizV6cZ"
                className="btn btn-primary btn-outline btn-xs"
                target="_blank"
              >
                技術書典
              </a>
              <a
                className="btn btn-primary  btn-outline btn-xs"
                href="https://booth.pm/ja/items/5757411"
                target="_blank"
              >
                Booth
              </a>
            </div>
          </div>
        </div>
        <div className="card bg-base-300 shadow-xl lg:card-side">
          <figure>
            <Image
              alt="Next.jsとTailwind CSSで始めるWebアプリケーション開発!!の表紙"
              className="!static !max-h-40 object-cover"
              /* 上と同じ理由で、先頭に / を付けて public フォルダーからの絶対パスにする */
              src="/nextjs-tailwindcss.jpg"
              fill
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              Next.jsとTailwind CSSで始めるWebアプリケーション開発!!
            </h2>
            <div className="badge badge-secondary">技術書典15</div>
            <p className="text-sm">
              Next.jsとTailwind CSS、App
              Routerによるアプリケーション作成のノウハウをまとめた本になります。
            </p>
            <div className="card-actions justify-end">
              <a
                href="https://techbookfest.org/product/bNzSigTMgMXUWWRSyCdHuU"
                className="btn btn-primary btn-outline btn-xs"
                target="_blank"
              >
                技術書典
              </a>
              <a
                className="btn btn-primary  btn-outline btn-xs"
                href="https://booth.pm/ja/items/4485386"
                target="_blank"
              >
                Booth
              </a>
            </div>
          </div>
        </div>
        <div className="card bg-base-300 shadow-xl lg:card-side">
          <figure>
            <Image
              className="!static !max-h-40 object-cover"
              src="/tailwindcss-matome-cover.png"
              alt="Tailwind CSSまとめの表紙"
              fill
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Tailwind CSSまとめ</h2>
            <div className="badge badge-secondary">技術書典14</div>
            <p className="text-sm">
              VivlioStyle で作成した「Tailwind CSS
              の推し理由を語る本」をベースに、第一版の「Tailwind CSS
              まとめ」の構成やデザインを改善し、本の内容も全体的に現在の最新の
              Tailwind 3.0 ベースにした本です。
              {/* 段落に一文を追加（Kindle版はv3のままと伝える） */}
              Kindle版はこのv3の内容のままです。最新のv4版はBOOTHで頒布しています。
            </p>
            <div className="card-actions justify-end">
              <a
                href="https://techbookfest.org/product/fqwn57yGyfD6S1UAgd8fCF"
                className="btn btn-primary btn-xs"
                target="_blank"
              >
                {linkIcon}技術書典
              </a>
              {/* Boothのリンクはv4版の商品ページになったので削除 */}
              <a
                className="btn btn-neutral  btn-outline btn-xs"
                href="https://www.amazon.co.jp/dp/B0BFHZG1QK"
                target="_blank"
              >
                {/* ボタンの文字にKindle版と明記 */}
                {linkIcon}Amazon（Kindle版）
              </a>
            </div>
          </div>
        </div>
        {/* ここから商業版のカードです。この行のように波かっこ＋スラッシュとアスタリスクで囲んだものはJSXのコメントで、画面には出ません。 */}
        {/* <div> は箱を作るタグです。className="..." はCSSのクラス名を指定する属性で、HTMLの class と同じ役割です（class はJavaScriptの予約語なので、JSXでは className と書きます）。card や bg-base-300 は daisyUI と Tailwind CSS のクラスです。 */}
        <div className="card bg-base-300 shadow-xl lg:card-side">
          {/* 表紙画像の figure は置かず、文章の箱だけを入れます。className はクラス名の指定です。 */}
          <div className="card-body">
            {/* <h2> は見出しのタグです。開始タグと終了タグの間の文字が見出しとして表示されます。 */}
            <h2 className="card-title">Tailwind CSS まとめ（商業版）</h2>
            {/* 小さなラベル（バッジ）の箱。className でクラス指定。 */}
            <div className="badge badge-secondary">技術の泉シリーズ</div>
            {/* <p> は段落のタグ。className でクラス指定。 */}
            <p className="text-sm">
              {/* タグの間に書いた文字は、そのまま文章として表示。 */}
              技術書典で頒布した同人誌「Tailwind CSS まとめ」の商業版です。インプレスR&Dの技術の泉シリーズとして、カラー製本で刊行されました。
              {/* 段落に一文を追加（もとになったバージョン） */}
              内容はTailwind CSS v3をもとにしています。
              {/* 下の </p> で段落を閉じます。 */}
            </p>
            {/* ボタンを並べる箱。className でクラス指定。 */}
            <div className="card-actions justify-end">
              {/* <a> はリンクのタグです。属性が長いので複数行に分けて書き、下の > の行で開始タグが終わります。 */}
              <a
                /* href="..." はリンク先のURLを指定する属性で、押すとこのURLへ移動します。 */
                href="https://www.amazon.co.jp/dp/4295600237/"
                /* className でボタンの見た目を指定（btn は daisyUI のボタン）。 */
                className="btn btn-neutral btn-outline btn-xs"
                /* target="_blank" は、リンクを新しいタブで開くための指定です。 */
                target="_blank"
              >
                {/* 波かっこで linkIcon を囲むと、JavaScriptの値をJSXの中に埋め込めます。ここでは関数の最初で作った外部リンクのアイコン（SVG）を出し、続く文字がボタンの文字になります。 */}
                {linkIcon}Amazon
                {/* 下の </a> でリンクを閉じます。 */}
              </a>
              {/* 2つ目のリンク。書き方は上と同じ。 */}
              <a
                /* リンク先のURL */
                href="https://github.com/kght6123/irdtechbook-tailwind-css-matome-samplecode"
                /* ボタンのクラス */
                className="btn btn-neutral btn-outline btn-xs"
                /* 新しいタブで開く */
                target="_blank"
              >
                {/* アイコンを埋め込み＋ボタンの文字 */}
                {linkIcon}サンプルコード・正誤表
                {/* リンクを閉じる */}
              </a>
              {/* 下の </div> でボタンの箱を閉じます。 */}
            </div>
            {/* 文章の箱を閉じる */}
          </div>
          {/* カード全体を閉じる */}
        </div>
        <div className="card bg-base-300 shadow-xl lg:card-side">
          <figure>
            <Image
              className="!static !max-h-40 object-cover"
              alt="Tailwind CSSの推し理由を語る本の表紙"
              src="/tailwindcss-oshi.png"
              fill
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">Tailwind CSSの推し理由を語る本</h2>
            <div className="badge badge-secondary">技術書典13</div>
            <p className="text-sm">
              CSSフレームワークに関する経験や過去に作ってきたものを思い起こしながら、なぜ、Tailwind
              CSSを推すのか？をまとめた本になります。
            </p>
            <div className="card-actions justify-end">
              <a
                href="https://techbookfest.org/product/fn0HMHZqnDEr6LVKYA1r78"
                className="btn btn-primary btn-xs"
                target="_blank"
              >
                {linkIcon}技術書典
              </a>
              <a
                className="btn btn-neutral  btn-outline btn-xs"
                href="https://kght6123.booth.pm/items/4151967"
                target="_blank"
              >
                {linkIcon}Booth
              </a>
              <a
                className="btn btn-neutral  btn-outline btn-xs"
                href="https://www.amazon.co.jp/dp/B0BF34MLL9"
                target="_blank"
              >
                {linkIcon}Amazon
              </a>
            </div>
          </div>
        </div>
        {/* ここから個人開発（AIエージェント向けツールなど）の新しいカードを2つ並べます（その後ろは以前からある個人開発のカード）。書き方は上の商業版カードと同じです。 */}
        {/* カード全体の箱 */}
        <div className="card bg-base-300 shadow-xl lg:card-side">
          {/* 文章の箱（画像なし） */}
          <div className="card-body">
            {/* 見出し */}
            <h2 className="card-title">skill-marketplace-template</h2>
            {/* バッジ */}
            <div className="badge badge-secondary">ぷらいべーと開発</div>
            {/* 段落の開始 */}
            <p className="text-sm">
              {/* 表示する文章 */}
              Claude Code・Copilot CLI・Codex CLI・OpenCode で使える Agent Skills の配布リポジトリです。画像・動画生成のプロンプト作成や漫画のコマ割り設計、PRの構文コメントなどのスキルを公開しています。
              {/* 段落を閉じる */}
            </p>
            {/* ボタンの箱 */}
            <div className="card-actions justify-end">
              {/* リンクの開始タグ（下の > の行まで） */}
              <a
                /* リンク先のURL */
                href="https://github.com/kght6123/skill-marketplace-template"
                /* ボタンのクラス */
                className="btn btn-neutral btn-outline btn-xs"
                /* 新しいタブで開く */
                target="_blank"
              >
                {/* アイコンを埋め込み＋ボタンの文字 */}
                {linkIcon}GitHub
                {/* リンクを閉じる */}
              </a>
              {/* ボタンの箱を閉じる */}
            </div>
            {/* 文章の箱を閉じる */}
          </div>
          {/* カード全体を閉じる */}
        </div>
        {/* カード全体の箱 */}
        <div className="card bg-base-300 shadow-xl lg:card-side">
          {/* 文章の箱（画像なし） */}
          <div className="card-body">
            {/* 見出し */}
            <h2 className="card-title">tailwind-qr-playground</h2>
            {/* バッジ */}
            <div className="badge badge-secondary">ぷらいべーと開発</div>
            {/* 段落の開始 */}
            <p className="text-sm">
              {/* 表示する文章 */}
              サーバーに保存しない Tailwind CSS のプレイグラウンドです。コードを複数のQRコードに分けて読み取り、1枚のQRシート画像に書き出せます。
              {/* 段落を閉じる */}
            </p>
            {/* ボタンの箱 */}
            <div className="card-actions justify-end">
              {/* リンクの開始タグ（下の > の行まで） */}
              <a
                /* リンク先のURL */
                href="https://github.com/kght6123/tailwind-qr-playground"
                /* ボタンのクラス */
                className="btn btn-neutral btn-outline btn-xs"
                /* 新しいタブで開く */
                target="_blank"
              >
                {/* アイコンを埋め込み＋ボタンの文字 */}
                {linkIcon}GitHub
                {/* リンクを閉じる */}
              </a>
              {/* ボタンの箱を閉じる */}
            </div>
            {/* 文章の箱を閉じる */}
          </div>
          {/* カード全体を閉じる */}
        </div>
        <div className="card bg-base-300 shadow-xl lg:card-side">
          <figure>
            <Image
              className="!static !max-h-40 object-cover"
              alt="MiraiBoardのスクリーンショット"
              src="/MiraiBoard.jpg"
              fill
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">MiraiBoard</h2>
            <div className="badge badge-secondary">ぷらいべーと開発</div>
            <p className="text-sm">
              BacklogのAPIを使って、Backlogでのタスク管理を簡単にするためのツールを作成中、Next.js/Tailwind
              CSSで作成しています。
              <br />
              （Backlog APIキーでログイン）
            </p>
            <div className="card-actions justify-end">
              <a
                href="https://github.com/kght6123/MiraiBoard/tree/backlog"
                className="btn btn-neutral btn-outline btn-xs"
                target="_blank"
              >
                {linkIcon}GitHub
              </a>
            </div>
          </div>
        </div>
        <div className="card bg-base-300 shadow-xl lg:card-side">
          <figure>
            <Image
              className="!static !max-h-40 object-cover"
              alt="OpenAIChatExtentionのスクリーンショット"
              src="/VSCode_Chat.png"
              fill
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">OpenAI Chat Extention</h2>
            <div className="badge badge-secondary">ぷらいべーと開発</div>
            <p className="text-sm">
              Copilot
              Chatが使えない間の一時凌ぎで代わりのAIとチャットできるツールをOpenAI
              APIで作成、React.js/Tailwind CSSで作成しています。
            </p>
            <div className="card-actions justify-end">
              <a
                href="https://toranoana-lab.hatenablog.com/entry/2023/07/13/140000"
                className="btn btn-neutral btn-outline btn-xs"
                target="_blank"
              >
                {linkIcon}虎の穴開発室ブログ
              </a>
            </div>
          </div>
        </div>
        <div className="card bg-base-300 shadow-xl lg:card-side">
          <figure>
            <Image
              className="!static !max-h-40 object-cover"
              alt="作成したカスタム構文を使った書面のサンプル"
              src="/20220713174523.png"
              fill
            />
          </figure>
          <div className="card-body">
            <h2 className="card-title">
              Markdownでカスタム構文が使える技術同人誌の執筆環境を作ってみた!!
            </h2>
            <div className="badge badge-secondary">ぷらいべーと開発</div>
            <p className="text-sm">
              VivlioStyleのビルド前にテンプレートエンジンの「Handlebars.js」のビルドを挟むことで、MarkdownでMustacheテンプレートのカスタム構文が使える技術同人誌の執筆環境を作成しています。
              <br />
              最近、執筆した技術同人誌のベースです。
            </p>
            <div className="card-actions justify-end">
              <a
                href="https://toranoana-lab.hatenablog.com/entry/2022/07/18/110000"
                className="btn btn-neutral btn-outline btn-xs"
                target="_blank"
              >
                {linkIcon}虎の穴開発室ブログ
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* クリックしたら、詳細をモーダルで表示する */}
      <div
        className="carousel-item grid grid-cols-1 items-center gap-4 bg-primary-content px-4 pb-4 pt-28 sm:h-full sm:overflow-x-auto md:grid-cols-2 xl:grid-cols-3"
        id="documents"
      >
        <div className="space-y-2 rounded bg-base-content p-4 drop-shadow">
          <iframe
            src="https://docs.google.com/presentation/d/e/2PACX-1vR92fIRKyO78_iZ9kqHpJ7hM9-gsMsdbILhLSdxlLKPNcUdxA-xOvGuJ4wfsNGl7g/embed?start=false&loop=true&delayms=3000"
            className="h-80 w-full"
            allowFullScreen={true}
          ></iframe>
          <div className="text-sm">
            「オタクが最新技術を追う LTイベント
            2023夏」に登壇した時のスライドです。
          </div>
        </div>
        <div className="space-y-2 rounded bg-base-content p-4 drop-shadow">
          <iframe
            src="https://speakerdeck.com/player/56c6ad02ad7e4dc5bf47bb28ba8bae12?slide=1"
            title="20230331_とらのあな通販へ導入したオンライン待合室について"
            className="h-80 w-full"
            allowFullScreen={true}
          ></iframe>
          <div className="text-sm">
            「オタクが最新技術を追う LTイベント
            2023春」に登壇した時のスライドです。
          </div>
        </div>
        <div className="space-y-2 rounded bg-base-content p-4 drop-shadow">
          <iframe
            src="https://www.youtube-nocookie.com/embed/4oiqNSfzzdI?si=ytjsiKJ516vVunLp"
            className="h-80 w-full"
            allowFullScreen={true}
          ></iframe>
          <div className="text-sm">
            虎の穴ラボの「TechConference Vol.3」に登壇した時の動画です。
          </div>
        </div>
        <div className="space-y-2 rounded bg-base-content p-4 drop-shadow">
          <iframe
            src="https://www.youtube-nocookie.com/embed/eThggWcCM6s?si=4g5RokpGLa2CoIeW"
            className="h-80 w-full"
            allowFullScreen={true}
          ></iframe>
          <div className="text-sm">
            虎の穴ラボの「TechConference
            Vol.3」で開催したLT大会に登壇した時の動画です。
          </div>
        </div>
        <div className="space-y-2 rounded bg-base-content p-4 drop-shadow">
          <iframe
            src="https://speakerdeck.com/player/488cdc518eab47c28dc6e95c2ce62be7?slide=1"
            title="新規社内システムのモダンなフロントエンド開発について 〜開発の高速化でDXを促進！〜"
            className="h-80 w-full"
            allowFullScreen={true}
          ></iframe>
          <div className="text-sm">
            「TechConference Vol.2」に登壇した時のスライドです。
          </div>
        </div>
        <div className="space-y-2 rounded bg-base-content p-4 drop-shadow">
          <iframe
            src="https://speakerdeck.com/player/ef9a5d3f8ca349298557920a5efc8ea9?slide=1"
            title="Webページの更新を検知するツールを作った話"
            className="h-80 w-full"
            allowFullScreen={true}
          ></iframe>
          <div className="text-sm">
            「TechConference Vol.2」で開催したLT大会に登壇した時のスライドです。
          </div>
        </div>
        <div className="space-y-2 rounded bg-base-content p-4 drop-shadow">
          <iframe
            src="https://www.docswell.com/slide/KNVL2Z/embed"
            className="h-64 w-full"
            allowFullScreen={true}
          ></iframe>
          <div className="text-sm">
            Another
            works様主催の「フロントエンドLT」イベントに登壇した時のスライドです。
          </div>
        </div>
        <div className="space-y-2 rounded bg-base-content p-4 drop-shadow">
          <iframe
            src="https://www.slideshare.net/slideshow/embed_code/key/6pJeVeFLt6DUmv?startSlide=1"
            className="h-80 w-full"
            allowFullScreen={true}
          ></iframe>
          <div className="text-sm">
            「toranoana@LT #27 x
            Serverless（サーバーレス）」に登壇した時のスライドです。
          </div>
        </div>
        <div className="space-y-2 rounded bg-base-content p-4 drop-shadow">
          <iframe
            src="https://docs.google.com/presentation/d/e/2PACX-1vSX-hY-np9-zxupsXLRad9VIZGjsxaJIp4CUL3j0BEEa6tGe73AZv5NbOiVieVmCA/embed?start=false&loop=true&delayms=3000"
            className="h-80 w-full"
            allowFullScreen={true}
          ></iframe>
          <div className="text-sm">
            「オタクが最新技術を追う LTイベント
            #25」に登壇した時のスライドです。
          </div>
        </div>
        <div className="space-y-2 rounded bg-base-content p-4 drop-shadow">
          <iframe
            src="https://www.slideshare.net/slideshow/embed_code/key/J8wiVTdY4RLfyS?startSlide=1"
            className="h-80 w-full"
            allowFullScreen={true}
          ></iframe>
          <div className="text-sm">
            「オタクが最新技術を追うLTイベント#24」に登壇した時のスライドです。
          </div>
        </div>
        <div className="space-y-2 rounded bg-base-content p-4 drop-shadow">
          <iframe
            src="https://www.slideshare.net/slideshow/embed_code/key/y66bsaKqF1CiiE?startSlide=1"
            className="h-80 w-full"
            allowFullScreen={true}
          ></iframe>
          <div className="text-sm">
            「オタクが最新技術を追うLTイベント#23」に登壇した時のスライドです。
            <a
              href="https://toranoana-lab.hatenablog.com/entry/2021/03/02/175626"
              className="link"
              target="_blank"
            >
              ブログ版はこちら。
            </a>
          </div>
        </div>
      </div>
    </Main>
  );
}
