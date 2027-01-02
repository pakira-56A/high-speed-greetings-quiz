# [**高速ご挨拶クイズ**](https://high-speed-greetings-quiz.vercel.app/)
[![高速ご挨拶クイズ](public/OGP.png)](https://high-speed-greetings-quiz.vercel.app/)
- React（JavaScript）をキャッチアップし始めて３日後、４日間（20時間）で作ったミニアプリです！
- 「**Reactのキャッチアップの為、"書く力"より先に"読み取って修正する力"をつけるため**のミニアプリ」です。    
  なので、このクイズアプリのコードは一部 V0 という AI に書かせました。  
  そこから手動で修正やコンポーネント化を加えたり、基礎的なJavaScriptの書き方を模写して学んでゆきました。
  - **なぜAIに書かせたのか**  
    Github内でReact(JavaScript)のコードを検索して読もうとはしたのですが  
    純粋なReactだけのコードを探し出すのは難しかったので、一旦AIに書かせた次第です。
    
## 当サービス概要
- **とにかく高速でご挨拶をして、好かれてください！！**  
  <img src="docs/images/play.gif" alt="クイズに答えて遊んでいる画面" height="500"/>
- 遊んでいただいた皆様の感想はこちら → [#高速ご挨拶クイズ](https://x.com/search?q=%23高速ご挨拶クイズ&src=recent_search_click&f=live)  
  <img src="docs/images/finish.gif" alt="全問正解して、結果とXのシェアボタンが出るまでの画面" width="500"/>

![高速ご挨拶クイズの技術構成図](docs/images/architecture.png)

|       | 技術スタック                         |
|---------|------------------------------|
| 技術    | React、CSS    |
| デプロイ| Vercel                      |
| 機能    | Xシェア機能、OGP機能      |

## 今回のアプリで、Reactキャッチアップとして学んだ事
- Reactのコンポーネント化の際に渡す`props`の存在と渡し方
- コンポーネントの呼び出し方（エクスポートの仕方）
- コンポーネント化すると、１つのファイルの中でHTML/CSS/JavaScriptの記載がまとまっており、管理しやすいと感じた
  - ボタンのスタイル等もコンポーネント化しておくと、共通化できて便利！
- ライブラリ`react-share`を使うと、X以外にもあらゆる媒体のシェアボタンが実装できる
- OGPの設定は、HTMLに追記することで事足りる
