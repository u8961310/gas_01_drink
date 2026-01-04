# 設定說明

本專案使用 Google Apps Script (GAS) 和 CLASP 進行開發與部署。

## 初次設定步驟

### 1. 安裝 CLASP

```bash
npm install -g @google/clasp
```

### 2. 登入 Google 帳戶

```bash
clasp login
```

### 3. 設定 CLASP 專案檔案

複製範例設定檔並填入您的專案資訊：

```bash
cp .clasp.json.example .clasp.json
```

編輯 `.clasp.json`，將 `YOUR_SCRIPT_ID_HERE` 替換為您的 Apps Script 專案 ID。

### 4. 設定 Google Sheet ID

編輯 `Code.js`，將第 4 行的 `YOUR_SHEET_ID_HERE` 替換為您的 Google Sheet ID：

```javascript
const SHEET_ID = '你的_SHEET_ID';
```

### 5. 推送程式碼

```bash
clasp push
```

### 6. 部署為網頁應用程式

```bash
clasp open
```

在開啟的編輯器中：
1. 點選「部署」>「新增部署作業」
2. 選擇「網頁應用程式」
3. 設定執行身分為「我」，存取權限為「任何人」
4. 點選「部署」

## 取得 Sheet ID

1. 建立或開啟一個 Google Sheet
2. 從 URL 中複製 Sheet ID
   ```
   https://docs.google.com/spreadsheets/d/SHEET_ID_在這裡/edit
   ```

## 注意事項

- `.clasp.json` 包含敏感資訊，已加入 `.gitignore`
- 請勿將包含真實 Sheet ID 的 `Code.js` 提交到公開儲存庫
- 使用前請先完成上述設定步驟
