# 大学山岳SUMMIT 公式サイト（uni-mt-summit.jp）

全国の山岳部・ワンダーフォーゲル部・探検部が松本に集まる「大学山岳SUMMIT」（2027.3.13）の公式サイトです。
HTML / CSS / JavaScript だけの静的サイトで、**ビルドやインストールは不要**です。

---

## 1. 文章の更新は `data/site.json` だけ

サイトの文章・日程・FAQ・お問い合わせ先は、すべて **`data/site.json`** に入っています。HTMLを触らなくても、このファイルを書き換えればサイトが変わります。

### GitHub上で更新する手順（スマホでも可）
1. GitHubでこのリポジトリを開き、`data/site.json` を開く
2. 右上の鉛筆マーク（Edit）を押す
3. `"..."` の中の文章を書き換える
4. 「Commit changes」を押す → 1〜2分で公開サイトに反映

### JSONを書くときの注意
- 文字は必ず `"ダブルクォート"` で囲む
- 項目の間には `,`（カンマ）が必要。**最後の項目の後ろには付けない**
- 文中で `"` を使いたいときは「」にする
- 保存前に [JSONLint](https://jsonlint.com/) に貼って「Valid JSON」と出るか確認すると安全
- 壊れるとサイトの文章が空になります → GitHubの「History」から1つ前に戻せます

### よくある更新
| やりたいこと | 編集する場所 |
|---|---|
| トップのキャッチ・説明文 | `hero` |
| 「集い 語り 交わる」の紹介文 | `intro` |
| トーク・大学山岳杯・ブースの内容 | `contents`（大学山岳杯のエントリーボタンは `contents` の `button`） |
| 開催概要の表 | `info` |
| 参加のしかた | `join` |
| 大学山岳杯のフォームURL | `entryFormUrl` と `contents` の `button.url`（空にすると「受付開始前」表示） |
| 「3.13までの道のり」 | `upcoming`（終わったものは `"done": true` で「開催済み」マークが付く） |
| よくある質問 | `faq` に `{ "q": "質問", "a": "回答" },` を追加 |
| パートナー（協賛）ページの文章・概要PDFのリンク | `partner`（`overviewUrl` が概要PDF） |
| フッター上のパートナー一覧（ロゴ・リンク先） | `partners`（ロゴ画像は `assets/logo/partners/` に置いて `logo` にパスを書く） |
| 3.13までの道のりのInstagram | `sns`（大学山岳SUMMIT・Mt.・ALPS OUTDOOR SUMMIT） |

`_README` や `_memo` で始まる項目はメモ用で、サイトには表示されません。

---

## 2. 画像

`assets/` のファイルを**同じファイル名で上書き**すると差し替わります。写真は横1400px・300KB以下くらいにしてから入れると表示が速くなります。

| ファイル | 使う場所 |
|---|---|
| `assets/img/hero.jpg` | トップの大きな写真 |
| `assets/img/intro.jpg` | 「集い 語り 交わる」の写真 |
| `assets/img/talk.jpg` / `cup.jpg` / `booth.jpg` | 当日のコンテンツの写真 |
| `assets/img/online.jpg` | 予備（未使用） |
| `assets/img/access-map.jpg` | 予備の地図画像（国土地理院の地図をもとに作成）。サイト本体のアクセス欄は Googleマップの埋め込み（`index.html` の `map--google`）を使用 |
| `assets/img/ogp.jpg` | SNSでシェアされたときの画像（1200×630） |
| `assets/img/topo-*.svg` | 背景の等高線 |
| `assets/logo/` | 大学山岳SUMMIT・Mt.・AOS・カケルバのロゴ |
| `assets/favicon.png` / `apple-touch-icon.png` | タブ・ホーム画面のアイコン |

色を変えたいときは `css/style.css` の先頭 `:root { ... }` の色コードだけ変えてください。

---

## 3. 手元で確認する

`data/site.json` を読み込むしくみなので、`index.html` をダブルクリックで開くと文章が出ません。ターミナルで次を実行し、http://localhost:8080 を開いてください。

```bash
cd ums-website
python3 -m http.server 8080
```

---

## 4. 公開する（GitHub Pages・無料）

1. GitHubで新しいリポジトリを作る（例：`uni-mt-summit`、Public）
2. このフォルダの中身をすべてアップロード（「Add file」→「Upload files」）
3. **Settings → Pages** で Source を **Deploy from a branch**、Branch を **main / (root)** にして Save

### 独自ドメイン uni-mt-summit.jp
現在は `https://mt-shinshu.github.io/uni-mt-summit/` で公開中です。サイト内のURL（OGP・canonical・sitemap・robots.txt）も、このURLにしてあります。

**ドメインをつないだら必ずやること**：全HTML・`sitemap.xml`・`robots.txt` の `https://mt-shinshu.github.io/uni-mt-summit/` を `https://uni-mt-summit.jp/` に一括置換してください。そのあと Google Search Console にも新しいドメインを登録します。

1. ドメイン `uni-mt-summit.jp` を取得（年数千円程度）
2. ドメイン会社のDNS設定
   - Aレコード（@）：`185.199.108.153` / `185.199.109.153` / `185.199.110.153` / `185.199.111.153`
   - CNAMEレコード（www）：`<GitHubアカウント名>.github.io`
3. GitHubの Settings → Pages → Custom domain に `uni-mt-summit.jp` を入力して Save（GitHubが自動で `CNAME` ファイルを作ります）
4. 反映されたら「Enforce HTTPS」にチェック

詳しくは [GitHub公式ドキュメント](https://docs.github.com/ja/pages/configuring-a-custom-domain-for-your-github-pages-site)。

Netlifyの場合は「Add new site → Deploy manually」にフォルダをドラッグするだけで公開できます。

---

## 5. ファイル構成

```
ums-website/
├─ index.html       トップページ
├─ sponsor.html     パートナー（協賛）
├─ privacy.html     プライバシーポリシー
├─ 404.html         ページが見つからないとき
├─ data/site.json   ★文章データ（更新はここ）
├─ css/style.css    デザイン
├─ js/main.js       site.json を読み込んで表示するプログラム
├─ assets/          画像・ロゴ
├─ robots.txt / sitemap.xml   検索エンジン向け
└─ .nojekyll        GitHub Pages用（消さない）
```

ヘッダー・フッターは各HTMLに同じものが入っています。メニューを変えるときは全HTMLを同じように直してください。

---

## 6. 表現ルール（更新するときも守る）
- 「大学山岳部のネットワークが存在しない」とは書かない →「継続的につながる共通の場がない」
- 「協賛」単体ではなく **「パートナー（協賛）」** と書く
- 競技の正式名称は **「大学山岳杯」**（「SUMMIT杯」「UMS杯」とは書かない）
- 決まっていないことは「予定」「決まり次第お知らせ」と書き、確定事項のように書かない
- 学生は「招かれる側」ではなく「つくる側・主役」として書く
- 口調はやわらかく、「行ってみたい」と思える書き方に
