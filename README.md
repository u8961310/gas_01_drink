# 五桐號 - 飲料訂購系統

這是一個基於 Google Apps Script (GAS) 的飲料訂購系統，根據五桐號真實菜單製作，訂單資料會自動儲存到 Google Sheet。

## 功能特點

- 使用五桐號真實菜單（5大分類，共60+款飲料）
- 分類選擇：找好茶、找奶茶、找拿鐵、找新鮮、找冰淇淋
- 即時價格顯示（中杯/大杯）
- 完整甜度選擇（無糖、25%糖、半糖、少糖、全糖）
- 完整冰量選擇（溫熱、去冰、微冰、少冰、正常冰）
- 加料選項（波霸、珍珠、燕麥、椰果）
- 美觀的五桐號品牌色介面
- 訂單自動儲存到 Google Sheet 並帶詳細資訊
- 響應式設計，支援手機存取

## 菜單內容

### 找好茶 FLAVORED TEA
茉莉綠茶、阿薩姆紅茶、四季春青茶、黃金烏龍、蜜果紅/綠、蒸菜紅/綠、鹹檸檬紅/青、綠意綠、檸檬綠、梅の綠、8冰綠/情人茶、多多綠、旺來綠/N、柚子紅/青、鮮柚綠(季節限定)

### 找奶茶 MILK TEA
奶茶、奶綠、烏龍奶、珍珠奶茶、波霸奶茶、燕麥奶茶、燕麥奶綠、蜂蜜奶茶、布丁奶茶、紅茶瑪奇朵、青茶瑪奇朵、阿薩姆、可可芭蕾

### 找拿鐵 TEA LATTE
紅茶拿鐵、綠茶拿鐵、重焙烏龍拿鐵、珍珠小紅茶拿鐵、波霸紅茶拿鐵、燕麥紅茶拿鐵、波霸綠茶拿鐵、燕麥重焙烏龍拿鐵、布丁紅茶拿鐵、阿華田拿鐵、燕麥阿華田拿鐵、可可芭蕾拿鐵

### 找新鮮 FRESH JUICE
蜜茶、8冰茶、柚子茶、檸檬汁、葡萄柚汁(季節限定)、金桔檸檬、檸檬梅汁、檸檬多多、葡萄柚多多(季節限定)

### 找冰淇淋 ICE CREAM
冰淇淋紅茶、芒果青、荔枝烏龍、冰淇淋奶茶、冰淇淋珍茶拿鐵

## 部署步驟

### 1. 登入 CLASP

首次使用需要登入 Google 帳戶：

```bash
clasp login
```

這會開啟瀏覽器，請使用您的 Google 帳戶登入並授權。

### 2. 建立新專案

```bash
clasp create --type standalone --title "五桐號飲料訂購系統" --rootDir .
```

### 3. 推送程式碼到 Google

```bash
clasp push
```

### 4. 部署為 Web 應用程式

開啟 Apps Script 編輯器：
```bash
clasp open
```

在編輯器中：
1. 點選右上角的「部署」>「新增部署作業」
2. 選擇類型：「網頁應用程式」
3. 說明：輸入「初始版本」
4. 執行身分：選擇「我」
5. 具有存取權的使用者：選擇「任何人」
6. 點選「部署」
7. 複製部署後的網頁應用程式 URL

### 5. 設定 Google Sheet ID（重要！）

首次執行時，系統會自動建立一個新的 Google Sheet。請：

1. 造訪部署的網頁應用程式 URL
2. 提交一次測試訂單
3. 在 Apps Script 編輯器中：
   - 點選左側「執行作業」
   - 查看執行記錄
4. 在記錄中找到並複製 Sheet ID
5. 將 Sheet ID 貼到 `Code.js` 檔案的第 4 行：
   ```javascript
   const SHEET_ID = '你的_SHEET_ID';
   ```
6. 重新推送程式碼：
   ```bash
   clasp push
   ```

## Google Sheet 資料結構

訂單資料會按以下格式儲存：

| 訂單時間 | 姓名 | 分類 | 飲料 | 大小 | 價格 | 甜度 | 冰量 | 加料 | 備註 |
|---------|------|------|------|------|------|------|------|------|------|
| 2024-01-01 10:30 | 張三 | 找奶茶 | 珍珠奶茶 | 中杯 | NT$ 40 | 半糖 | 正常冰 | 波霸 | 少冰 |

## 專案檔案說明

- `Code.js` - 後端邏輯，處理訂單提交和 Google Sheet 操作
- `Index.html` - 前端網頁，包含完整的五桐號菜單和訂購表單
- `appsscript.json` - GAS 專案設定檔
- `503493226_714816557730425_5131186894831140501_n.jpg` - 五桐號原始菜單圖片

## 常用 CLASP 指令

```bash
# 登入 Google 帳戶
clasp login

# 查看專案資訊
clasp status

# 拉取遠端程式碼
clasp pull

# 推送本地程式碼
clasp push

# 開啟線上編輯器
clasp open

# 查看部署清單
clasp deployments

# 建立新部署
clasp deploy --description "版本說明"

# 取消部署
clasp undeploy <deploymentId>

# 查看版本
clasp versions

# 查看記錄
clasp logs
```

## 自訂菜單

如需修改飲料菜單，請編輯 `Index.html` 中的 `menuData` 物件（第 347-413 行）：

```javascript
const menuData = {
  '分類名稱': [
    {name: '飲料名稱', price: [中杯價格, 大杯價格]},
    // 新增更多飲料...
  ]
};
```

## 疑難排解

### 問題：訂單提交失敗

1. 檢查 Sheet ID 是否正確設定在 Code.js 中
2. 確保 Google Sheet 存在且有存取權限
3. 查看 Apps Script 執行記錄（執行作業 > 查看執行記錄）

### 問題：CLASP 指令失敗

1. 確認已登入：`clasp login`
2. 檢查是否在正確的專案目錄
3. 確認 `.clasp.json` 檔案存在

### 問題：部署後無法存取

1. 確認部署時選擇了「任何人」可存取
2. 檢查是否使用了正確的部署 URL
3. 嘗試使用無痕模式存取

## 更新部署

當修改程式碼後，需要重新部署：

```bash
# 推送程式碼
clasp push

# 建立新版本部署
clasp deploy --description "更新說明"
```

或者在 Apps Script 編輯器中：
1. 部署 > 管理部署作業
2. 點選現有部署旁的編輯圖示
3. 選擇「新版本」
4. 點選「部署」

## 技術支援

- [CLASP 官方文件](https://github.com/google/clasp)
- [Google Apps Script 文件](https://developers.google.com/apps-script)
- [HTML Service 文件](https://developers.google.com/apps-script/guides/html)

## 授權

本專案基於五桐號真實菜單製作，僅供學習和內部使用。
