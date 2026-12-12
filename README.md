# 數英冒險星球

國小一到六年級的數學和英語練習遊戲，適合手機使用。有兩種玩法：

- **答題練習**：一回合 10 題，答得越快、連對越多，分數越高。
- **怪物對戰**：答對就出招攻擊怪物，答錯或超時會被怪物攻擊。一關 3 隻怪物，最後一隻是頭目。

進度和經驗值存在瀏覽器裡，不需要登入。

## 題庫

| 科目 | 年級 | 每學期題數 | 總題數 |
| --- | --- | --- | --- |
| 數學 | 1–6 年級，上下學期 | 200 | 2400 |
| 英語 | 1–6 年級，上下學期 | 50 | 600 |

題目依 108 課綱的學習內容原創編寫，由 `tools/` 裡的腳本產生，數學答案都由程式計算。每局從選定學期的題庫隨機抽題，各單元平均出現。

修改題目的方式：

1. 數學改 `tools/math-g12.js`、`tools/math-g34.js`、`tools/math-g56.js`；英語改 `tools/en-data.js`。
2. 執行 `node tools/gen-math.js` 和 `node tools/gen-en.js` 重新產生 `data/` 裡的題庫。
3. 執行 `node tools/validate-bank.js` 檢查題數、重複題目、答案位置，並重新計算算式題。

每個單元的 `curriculum` 欄位是對應的課綱代碼，僅供參考，正式使用前請對照課綱確認。

## 本機預覽

```
node tools/serve.js
```

然後打開 <http://localhost:8080>。

## 部署到 GitHub Pages

1. 在 GitHub 建立一個 repo，把這個資料夾推到 `main` 分支。
2. 到 repo 的 **Settings → Pages**，把 **Source** 設成 **GitHub Actions**。
3. 之後每次推送到 `main`，`.github/workflows/pages.yml` 會先檢查題庫，再自動部署。網址是 `https://你的帳號.github.io/repo名稱/`。

改版後如果手機還看到舊版，把 `sw.js` 裡的 `VERSION` 加一，離線快取就會更新。
