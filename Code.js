// 飲料訂購系統 - 後端代碼

// Google Sheet ID - 部署後請替換成你的 Google Sheet ID
const SHEET_ID = 'YOUR_SHEET_ID_HERE';

// 顯示網頁
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('飲料訂購系統')
    .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

// 處理訂單提交
function submitOrder(orderData) {
  try {
    // 獲取或創建 Google Sheet
    const sheet = getOrCreateSheet();

    // 獲取當前時間
    const timestamp = new Date();

    // 準備資料行
    const rowData = [
      timestamp,
      orderData.name,
      orderData.category,
      orderData.drink,
      orderData.size,
      orderData.price,
      orderData.sugar,
      orderData.ice,
      orderData.toppings || '',
      orderData.notes || ''
    ];

    // 新增到 Sheet
    sheet.appendRow(rowData);

    return {
      success: true,
      message: '訂單提交成功！',
      orderNumber: sheet.getLastRow() - 1
    };
  } catch (error) {
    Logger.log('Error: ' + error.toString());
    return {
      success: false,
      message: '訂單提交失敗: ' + error.toString()
    };
  }
}

// 獲取 Google Sheet
function getOrCreateSheet() {
  // 直接使用指定的 Sheet ID
  const spreadsheet = SpreadsheetApp.openById(SHEET_ID);
  let sheet = spreadsheet.getActiveSheet();

  // 檢查是否需要新增表頭
  if (sheet.getLastRow() === 0) {
    const headers = ['訂單時間', '姓名', '分類', '飲料', '大小', '價格', '甜度', '冰量', '加料', '備註'];
    sheet.appendRow(headers);

    // 格式化表頭
    const headerRange = sheet.getRange(1, 1, 1, headers.length);
    headerRange.setFontWeight('bold');
    headerRange.setBackground('#4285f4');
    headerRange.setFontColor('#ffffff');

    // 設定欄寬
    sheet.setColumnWidth(1, 150); // 時間
    sheet.setColumnWidth(2, 100); // 姓名
    sheet.setColumnWidth(3, 120); // 分類
    sheet.setColumnWidth(4, 180); // 飲料
    sheet.setColumnWidth(5, 80);  // 大小
    sheet.setColumnWidth(6, 80);  // 價格
    sheet.setColumnWidth(7, 80);  // 甜度
    sheet.setColumnWidth(8, 80);  // 冰量
    sheet.setColumnWidth(9, 150); // 加料
    sheet.setColumnWidth(10, 200); // 備註
  }

  return sheet;
}

// 獲取所有訂單（可選功能）
function getAllOrders() {
  try {
    const sheet = getOrCreateSheet();
    const data = sheet.getDataRange().getValues();

    // 移除表頭
    data.shift();

    return {
      success: true,
      orders: data
    };
  } catch (error) {
    return {
      success: false,
      message: error.toString()
    };
  }
}
