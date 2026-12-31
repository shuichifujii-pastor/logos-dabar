# データの出典と利用条件

`bible` フォルダにあるデータの出典と利用条件です。アプリのプログラムの条件は `LICENSE` にあります。

ファイル名の `<書>` には、`gen`（創世記）や `jhn`（ヨハネによる福音書）のような書の記号が入ります。

各資料の著者や団体が、このアプリやその内容を推薦し、保証しているという意味ではありません。

## 1. 本文と語の解析（`<書>.js`）

| 書 | 原文と解析の出典 | 条件 | 変えたところ |
|---|---|---|---|
| 旧約39書 | STEPBible TAHOT（Tyndale House Cambridge）。レニングラード写本、ケレー読み | CC BY 4.0 | 節の数え方を口語訳に合わせ、形式を変えた |
| 新約27書 | STEPBible TAGNT（Tyndale House Cambridge）。そのうちネストレ・アーラント版の語とされているものを選び、ない節は公認本文の語で補った | CC BY 4.0 | 語を選び、形式を変えた |
| 第二正典12書（`tob` `jdt` `estg` `1ma` `2ma` `wis` `sir` `bar` `epj` `pra` `sus` `bel`）と `pss` ソロモンの詩篇 | 本文はギリシア語版ウィキソース（ラールフス版1935年）、解析は GLAUx | 本文 CC BY-SA 3.0、解析 CC BY-SA 4.0 | 解析の誤りの一部を直し、辞書の番号を付けた |
| `thc` `thx` パウロとテクラの行伝 | 本文はギリシア語版ウィキソース、解析は GLAUx | 本文 CC BY-SA 3.0、解析 CC BY-SA 4.0 | 書き誤りと解析の一部を直し、節の番号を付けた |
| `did` `1cl` `2cl` `ige` `igm` `igt` `igr` `igph` `igs` `igp` `pol` | 本文は First1KGreek、解析は GLAUx | CC BY-SA 4.0 | 解析の一部を直し、辞書の番号を付けた |
| `brn` バルナバの手紙 | 本文は Perseus Digital Library、解析は GLAUx | CC BY-SA 4.0 | 同上 |
| `hmv` `hmm` `hms` ヘルマスの牧者 | 本文は jtauber/apostolic-fathers、解析は GLAUx | CC BY-SA 4.0 | 同上 |
| `gth` トマスによる福音書（コプト語） | Coptic Scriptorium v6.2.0（Paul Dilley 編）。辞書の番号は Comprehensive Coptic Lexicon（KELLIA） | 本文と解析 CC BY 4.0、辞書の番号 CC BY-SA 4.0 | 語の区切りと表示を整え、節の番号を付けた |
| `gtg` トマスによる福音書（ギリシア語断片） | H. G. Evelyn White, *The Sayings of Jesus from Oxyrhynchus*（1920年） | 著作権保護期間満了 | 補いの範囲を絞った。語の解析は独自 |
| `1en` 第一エノク書 1〜32章 | The Online Critical Pseudepigrapha | CC BY 4.0 | 書き誤りと重複を整え、節を分けた。語の解析は独自 |

GLAUx の解析は自動のものです。`sus`（スザンナ）だけは、GLAUx の一覧で The Harrington Trees（CC BY-SA 4.0）の人の手による解析が使われています。

本文に付いている条件を継ぐため、第二正典、`pss`、`thc`、`thx`、初代教父の `<書>.js` は CC BY-SA 4.0 で利用できます。

新約の「ネストレ・アーラント版の語」は、STEPBible の表示によって選んだものです。ネストレ・アーラント版の発行者から許諾を受けたという意味ではありません。

## 2. 日本語訳と英訳

| ファイル | 内容 | 条件 |
|---|---|---|
| 旧約と新約の `<書>.js` にある日本語訳 | 口語訳聖書（日本聖書協会 1954年・1955年）。電子データは metastable-void/ja-colloquial | パブリックドメイン |
| `bsb_<書>.js`（旧約と新約） | 英訳 Berean Standard Bible | パブリックドメイン（2023年4月30日から） |
| 第二正典、`pss`、`thc`、`thx`、初代教父の日本語訳 | このアプリで作った訳（AI訳、未校閲） | CC BY-SA 4.0 |
| `gth` `gtg` `1en` の日本語訳 | このアプリで作った訳（AI訳、未校閲） | `LICENSE` |

## 3. 句ごとの解析と訳（`phr_<書>.js`）、直訳（`lit_<書>.js`）

| 書 | 土台にした資料 | できたデータの条件 |
|---|---|---|
| 新約27書 | 句の構文は MACULA Greek Linguistic Datasets（© Biblica, Inc.、CC BY 4.0） | 土台は CC BY 4.0。区切りの調整、訳、注、直訳は `LICENSE` |
| 旧約39書 | 句の構文は MACULA Hebrew Linguistic Datasets（© Biblica, Inc.、CC BY 4.0） | 同上 |
| 第二正典、`pss`、`thc`、`thx`、初代教父 | 句の構文は GLAUx（CC BY-SA 4.0） | CC BY-SA 4.0 |
| `gth` | Coptic Scriptorium（CC BY 4.0） | 土台は CC BY 4.0。訳と注は `LICENSE` |
| `gtg` `1en` | 独自 | `LICENSE` |

## 4. 辞書、用例、検索

| ファイル | 出典 | 条件 |
|---|---|---|
| `lex_H*.js` `lex_G*.js` `lexhead.js` | STEPBible TBESH と TBESG（Tyndale House Cambridge） | CC BY 4.0。日本語の意味と説明は、これを訳し、要点をまとめたもの（AI訳、未校閲）。英語の短い訳語は入れてあるが、英語の長い説明は同梱していない |
| `lex_C*.js` と、`lexhead.js` のコプト語 | 番号は Comprehensive Coptic Lexicon（KELLIA、doi.org/10.17169/refubium-27566） | 番号は CC BY-SA 4.0。日本語の意味と説明は独自 |
| `usage_*.js` `search_*.js` `lexmap.js` `books.js` | 上の本文、訳、辞書から機械で作った索引 | 含まれている本文、訳、辞書の条件に従う |
| `alt.js` | 訳し方が分かれる所の注。独自 | `LICENSE` |

## 5. 注解（`com_<書>.js`）

注解全体を CC BY-SA 4.0 で利用できます。次の資料と照合し、内容の一部を取り入れて、日本語で要約し書き直したものです。

- The original work by unfoldingWord is available from [unfoldingword.org/utn](https://www.unfoldingword.org/utn)（Translation Notes、CC BY-SA 4.0）
- Tyndale Open Study Notes（Tyndale House Publishers、CC BY-SA 4.0）
- カルヴァンの注解の英訳（19世紀、パブリックドメイン）
- ヨセフスの著作（ウィストンの英訳、1737年、パブリックドメイン）。節の番号は Perseus Digital Library の版（CC BY-SA 4.0）
- 著者問題とQ資料の欄は、ハルナック、モファット、ハリソン、ホート、ヒッチコック、ロバートソンの著作を参照。書名と年は、アプリの注解の欄にある出典に記載

## 6. 地名（`places.js`）

- 位置は STEPBible TIPNR（Tyndale House Cambridge、CC BY 4.0）です。
- TIPNR に位置のない地名は、百科事典の座標をもとに補いました。補った地名には、画面にもその旨を表示します。

## 7. アプリが使う外部の部品

| 部品 | 使い方 | 条件 |
|---|---|---|
| Tailwind CSS 3.4.17（normalize.css を含む） | 作った CSS を `index.html` に入れてある | MIT License |
| Leaflet 1.9.4 | 地名の地図を開くときに読み込む | BSD 2-Clause License |
| OpenStreetMap | 地図の画像を読み込む | © OpenStreetMap contributors（データは ODbL） |
| Firebase JavaScript SDK 10.14.1 | Google ログインと同期を使うときに読み込む | Apache License 2.0（サービスには Google の利用規約） |

## 8. 出典の場所

- STEPBible: <https://github.com/STEPBible/STEPBible-Data>
- MACULA Greek: <https://github.com/Clear-Bible/macula-greek>
- MACULA Hebrew: <https://github.com/Clear-Bible/macula-hebrew>
- GLAUx: <https://github.com/alekkeersmaekers/glaux>
- First1KGreek: <https://github.com/OpenGreekAndLatin/First1KGreek>
- Perseus: <https://github.com/PerseusDL/canonical-greekLit>
- jtauber/apostolic-fathers: <https://github.com/jtauber/apostolic-fathers>
- The Harrington Trees: <https://github.com/perseids-publications/harrington-trees>
- ギリシア語版ウィキソース: <https://el.wikisource.org>
- Coptic Scriptorium: <https://github.com/CopticScriptorium/corpora>
- Online Critical Pseudepigrapha: <https://github.com/OnlineCriticalPseudepigrapha/Online-Critical-Pseudepigrapha>
- 口語訳の電子データ: <https://github.com/metastable-void/ja-colloquial>
- Berean Standard Bible: <https://berean.bible>
- Tyndale Open Study Notes: <https://tyndaleopenresources.com>

## 9. ライセンスの本文

- CC BY 4.0: <https://creativecommons.org/licenses/by/4.0/deed.ja>
- CC BY-SA 4.0: <https://creativecommons.org/licenses/by-sa/4.0/deed.ja>
- CC BY-SA 3.0: <https://creativecommons.org/licenses/by-sa/3.0/deed.ja>
