// ビルド済みの dist を配り、画面に出ない Chrome で開く。通しテストの共通部分
import { chromium } from "playwright-core"
import { preview } from "vite"

// 今の画面に出ている画像（背景も）を読み終わるまで待ち、読めなかった物を返す
export const brokenImages = (page) =>
  page.evaluate(async () => {
    const backgrounds = [...document.querySelectorAll("*")]
      .map(
        (el) =>
          getComputedStyle(el).backgroundImage.match(/^url\("(.+)"\)$/)?.[1]
      )
      .filter(Boolean)
    const urls = [...[...document.images].map((img) => img.src), ...backgrounds]
    const load = (src) => Object.assign(new Image(), { src }).decode()
    const results = await Promise.allSettled(urls.map(load))
    return urls
      .filter((_, i) => results[i].status === "rejected")
      .map(decodeURI)
  })

export async function startApp() {
  const server = await preview({ preview: { port: 0, host: "127.0.0.1" } })
  // 開けなかったときに配る側だけ残ると、テストが終わらず CI が時間切れまで待つ
  const browser = await chromium
    .launch({ channel: "chrome" })
    .catch(async (e) => {
      await server.close()
      throw e
    })
  const { port } = server.httpServer.address()

  return {
    url: `http://127.0.0.1:${port}/`,
    newPage: async () => {
      const page = await browser.newPage({
        locale: "ja-JP",
        timezoneId: "Asia/Tokyo"
      })
      const problems = []
      page.on("pageerror", (e) => problems.push(`例外: ${e.message}`))
      page.on("console", (m) => {
        if (m.type() === "error") problems.push(`コンソール: ${m.text()}`)
      })
      // 無い画像にも index.html が 200 で返るので、中身の種類まで見る
      page.on("response", (r) => {
        const type = r.headers()["content-type"] ?? ""
        if (
          r.request().resourceType() === "image" &&
          !type.startsWith("image/")
        )
          problems.push(`画像が無い: ${decodeURIComponent(r.url())}`)
      })
      return { page, problems }
    },
    close: async () => {
      await browser.close()
      await server.close()
    }
  }
}
