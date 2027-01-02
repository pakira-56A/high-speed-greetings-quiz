// ビルドした物をブラウザで最後まで遊ぶ通しテスト（部品の更新で画面が壊れたら CI で止める）
import assert from "node:assert/strict"
import { after, before, test } from "node:test"
import { brokenImages, startApp } from "./open-page.mjs"

const answers = [
  "おはよう",
  "おやすみ",
  "ごちそうさまでした",
  "夜露死苦",
  "Excuse me",
  "éro",
  "サワディー カー",
  "Goddamn",
  "くゎっちーさびたん"
]

let app
before(async () => {
  app = await startApp()
})
after(() => app?.close())

// 制限時間（3秒）に実時間で追われないよう、時計を止めてテストから進める
const openTop = async () => {
  const { page, problems } = await app.newPage()
  await page.clock.install({ time: new Date("2027-01-01T00:00:00Z") })
  await page.goto(app.url, { waitUntil: "networkidle" })
  // 開いた時点で壊れていたら、ボタンを待ち続けずに原因を出して終わる
  assert.deepEqual(problems, [])
  await page.clock.pauseAt(new Date("2027-01-01T01:00:00Z"))
  return { page, problems }
}
const start = (page) =>
  page.getByRole("button", { name: "みんなに好かれにいく" }).click()
const answer = (page, name) =>
  page.getByRole("button", { name, exact: true }).click()

test(
  "全問正解して結果が出て、もう一度遊べる",
  { timeout: 60_000 },
  async () => {
    const { page, problems } = await openTop()
    await start(page)
    for (const name of answers) {
      await answer(page, name)
      await page.getByText("しゅきぃ").waitFor()
      assert.deepEqual(await brokenImages(page), [])
      await page.clock.runFor(2000)
    }
    await page.getByText("9人中、 9人に好かれた！").waitFor()
    assert.deepEqual(await brokenImages(page), [])
    assert.equal(
      await page.locator("button.react-share__ShareButton").count(),
      1
    )

    await page.getByRole("button", { name: "もっかい好かれに行く" }).click()
    await page.getByRole("button", { name: answers[0], exact: true }).waitFor()
    assert.deepEqual(problems, [])
  }
)

test(
  "間違いと時間切れは、点が入らず次の問題へ進む",
  { timeout: 60_000 },
  async () => {
    const { page, problems } = await openTop()
    await start(page)
    await answer(page, "ありがとう")
    await page.getByText("ちゃうで").waitFor()
    await page.clock.runFor(2000)

    await page.getByRole("button", { name: answers[1], exact: true }).waitFor()
    await page.clock.runFor(3000)
    await page.getByText("時間切れ").waitFor()
    await page.clock.runFor(2000)

    for (const name of answers.slice(2)) {
      await answer(page, name)
      await page.clock.runFor(2000)
    }
    await page.getByText("9人中、 7人に好かれた！").waitFor()
    assert.deepEqual(problems, [])
  }
)
