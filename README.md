# 享哥哥手搖飲訂購系統

一個完整的線上手搖飲訂購系統，提供一頁式購物體驗、購物車功能、自動資料記錄與郵件通知。

## 📋 目錄

- [功能特性](#-功能特性)
- [技術棧](#-技術棧)
- [快速開始](#-快速開始)
- [使用說明](#-使用說明)
- [系統架構](#-系統架構)
- [Make.com 後端設定](#-makecom-後端設定)
- [API 資料格式](#-api-資料格式)
- [部署指南](#-部署指南)
- [維護與更新](#-維護與更新)
- [常見問題](#-常見問題)

---

## 🎯 功能特性

### 核心功能
- ✅ **一頁式訂購介面** - 簡潔高效的購物流程
- ✅ **7 大飲料類別** - 19 種飲品選擇
- ✅ **智能預設值** - 中杯 / 去冰 / 微糖自動選中
- ✅ **購物車管理** - 支援多商品訂購、數量調整、商品移除
- ✅ **即時價格計算** - 商品價格、購物車總額自動更新
- ✅ **客戶分級系統** - Regular / Gold / VIP 自動分類
- ✅ **響應式設計** - 完美支援手機、平板、電腦

### 自動化功能
- 📊 **Google Sheets 整合** - 訂單自動記錄
- 📧 **Gmail 自動發信** - 確認郵件自動發送
- 🤖 **資料預處理** - 智能格式化訂單資訊
- 🎯 **客戶偏好統計** - 冰塊、甜度偏好自動統計

---

## 🏗️ 技術棧

```
前端：HTML5 + CSS3 + Vanilla JavaScript
後端：Make.com (No-code 自動化)
資料庫：Google Sheets
郵件服務：Gmail API
AI 服務：Google Gemini API (可選)
```

---

## 🚀 快速開始

### 前置需求
- 現代化的網頁瀏覽器（Chrome、Safari、Firefox、Edge）
- Make.com 帳號（用於後端自動化）
- Google 帳號（用於 Sheets 和 Gmail）

### 安裝步驟

1. **複製專案檔案到本地**
   ```bash
   git clone <repository-url>
   cd drink
   ```

2. **開啟網站**
   - 直接在瀏覽器開啟 `index.html`
   - 或使用本地伺服器：
     ```bash
     # Python 3
     python -m http.server 8000
     # 訪問 http://localhost:8000
     ```

3. **配置 Webhook URL**
   - 編輯 `script.js` 第 45 行
   - 替換為您的 Make.com Webhook URL：
     ```javascript
     const WEBHOOK_URL = 'https://hook.us2.make.com/xxxxxxxxxxxx';
     ```

---

## 💬 使用說明

### 用戶流程

```
1. 進入網站
   ↓
2. 填寫基本資料
   - 姓名（必填）
   - 電話（必填，格式：09xxxxxxxx）
   - 郵件（必填，有效的 Email 格式）
   ↓
3. 選擇飲料
   - 選擇類別（7 個類別）
   - 選擇品項（依類別動態載入）
   - 選擇尺寸（M 中杯 / L 大杯）
   - 選擇冰塊（5 種選項，預設：去冰）
   - 選擇甜度（6 種選項，預設：微糖）
   - 設定數量（1-10 杯，預設：1）
   - 填寫特殊需求（可選，如：珍珠加量）
   ↓
4. 確認小計價格
   - 系統自動計算：單價 × 數量
   ↓
5. 加入購物車
   - 點擊「➕ 加入購物車」按鈕
   - 成功提示：✅ 已加入購物車！
   ↓
6. 重複步驟 3-5（可選）
   - 可以訂購多種飲料
   ↓
7. 查看購物車
   - 購物車徽章顯示總杯數
   - 購物車區域顯示所有商品
   - 每個商品可以調整數量或移除
   ↓
8. 結帳
   - 點擊「💳 結帳」按鈕
   - 系統驗證購物車和客戶資料
   - 顯示載入動畫
   - 訂單發送到 Make.com Webhook
   ↓
9. 確認成功
   - 顯示訂單編號
   - 收到確認郵件
   - 購物車自動清空
```

### 飲料菜單

#### 1. 旺情鳳梨
- HPP 鮮榨梨可樂達 (M: NT$70, L: NT$85)
- 旺情鳳梨綠 (M: NT$65, L: NT$80)
- 旺情鳳梨奶 (M: NT$75, L: NT$90)

#### 2. 經典綠茶
- 清爽綠茶 (M: NT$55, L: NT$70)
- 綠茶拿鐵 (M: NT$70, L: NT$85)
- 蜜香綠茶 (M: NT$60, L: NT$75)

#### 3. 激推水果茶
- 檸檬水果茶 (M: NT$65, L: NT$80)
- 莓果水果茶 (M: NT$70, L: NT$85)
- 柑橘水果茶 (M: NT$65, L: NT$80)

#### 4. 秋冬暖胃茶
- 紅茶拿鐵 (M: NT$70, L: NT$85)
- 奶茶 (M: NT$65, L: NT$80)
- 黑糖奶茶 (M: NT$75, L: NT$90)

#### 5. 獨門強沙冰
- 芒果沙冰 (M: NT$75, L: NT$90)
- 草莓沙冰 (M: NT$75, L: NT$90)
- 抹茶沙冰 (M: NT$80, L: NT$95)

#### 6. 茶奶雙響炮
- 皇室奶昔 (M: NT$80, L: NT$95)
- 可可奶昔 (M: NT$75, L: NT$90)
- 芒果奶昔 (M: NT$80, L: NT$95)

#### 7. 品味咖啡紅茶
- 美式咖啡 (M: NT$65, L: NT$80)
- 拿鐵咖啡 (M: NT$75, L: NT$90)
- 咖啡紅茶 (M: NT$70, L: NT$85)

### 訂單選項

| 選項 | 類型 | 預設值 | 選擇 |
|------|------|--------|------|
| 尺寸 | 下拉選單 | M (中杯) | M / L |
| 冰塊 | 下拉選單 | 去冰 | 正常冰 / 少冰 / 微冰 / 去冰 / 熱飲 |
| 甜度 | 下拉選單 | 微糖 | 正常糖 / 七分糖 / 半糖 / 三分糖 / 微糖 / 無糖 |
| 數量 | 數字輸入 | 1 | 1-10 杯 |
| 特殊需求 | 文字區 | 空 | 自由填寫 |

### 客戶分級規則

系統根據訂單總金額自動分級：

| 分級 | 條件 | 說明 |
|------|------|------|
| VIP | 總金額 ≥ NT$500 | VIP 尊享會員 |
| Gold | NT$200 ≤ 總金額 < NT$500 | 黃金會員 |
| Regular | 總金額 < NT$200 | 一般會員 |

---

## 🔌 系統架構

### 資料流程

```
┌─────────────────┐
│  客戶瀏覽器      │
│  (index.html)    │
└────────┬────────┘
         │ (填寫訂單表單)
         ↓
┌─────────────────────────────┐
│  前端 JavaScript 預處理      │
│  (script.js)                │
│  - 驗證資料                  │
│  - 計算統計資訊              │
│  - 預處理變數                │
└────────┬────────────────────┘
         │ (發送 JSON)
         ↓
┌──────────────────────┐
│  Make.com Webhook    │
│  (automation.make.com)│
└────────┬─────────────┘
         │ (分流處理)
    ┌────┴────┐
    ↓         ↓
┌──────────┐ ┌──────────────┐
│  Google  │ │    Gmail     │
│ Sheets   │ │   (發信)     │
│(記錄訂單)│ │  (確認郵件)  │
└──────────┘ └──────────────┘
```

### 資料預處理

前端會自動計算以下資訊並發送到後端：

```javascript
{
    // 基本資訊
    orderId: "CO1699347045XXXXX",      // 訂單編號
    orderTime: "2025/11/07 15:30:45",  // 訂購時間
    customerName: "王小明",             // 客戶姓名
    email: "example@gmail.com",        // 郵件
    phone: "0912345678",               // 電話

    // 統計資訊
    totalItems: 9,                     // 總杯數
    totalAmount: 530,                  // 總金額（NT$）
    itemTypes: 3,                      // 商品種類數
    avgPrice: 59,                      // 平均單價
    customerTier: "VIP",               // 客戶分級

    // 商品陣列
    items: [
        {
            id: "item-xxx-xxx",
            category: "旺情鳳梨",
            drink: "HPP鮮榨梨可樂達",
            size: "M",
            ice: "去冰",
            sugar: "微糖",
            quantity: 1,
            notes: "珍珠加量",
            unitPrice: 70,
            itemTotal: 70
        },
        // ... 更多商品
    ],

    // 格式化字串（供郵件使用）
    itemsDetail: "HPP鮮榨梨可樂達(M杯)x1杯=NT$70 | 皇室奶昔(M杯)x4杯=NT$320",
    itemsSummary: "HPP鮮榨梨可樂達(M)x1, 皇室奶昔(M)x4",
    categoryList: "旺情鳳梨, 獨門強沙冰, 經典綠茶",
    icePreference: "去冰, 少冰, 少冰",
    sugarPreference: "微糖, 七分糖, 七分糖",
    orderSummary: "3種商品，共9杯，總計NT$530",
    firstDrink: "HPP鮮榨梨可樂達",
    firstCategory: "旺情鳳梨"
}
```

---

## ⚙️ Make.com 後端設定

### 步驟 1: 建立 Make.com Scenario

1. 登入 [Make.com](https://www.make.com)
2. 點擊「Create a new scenario」
3. 搜尋並選擇「Webhooks」作為觸發器
4. 點擊「Add」創建 Webhook
5. 複製生成的 Webhook URL

### 步驟 2: 配置 Webhook

1. 命名 Webhook：「享哥哥飲料訂單」
2. 選擇「Accept both GET and POST requests」
3. 點擊「Save」保存

### 步驟 3: 複製 Webhook URL

在 Webhooks 模組中點擊「Copy address to clipboard」，將 URL 貼到前端設定：

```javascript
// script.js 第 45 行
const WEBHOOK_URL = 'https://hook.us2.make.com/xxxxxxxxxxxx';
```

### 步驟 4: 建立 Google Sheets 連接

1. 在 Make.com Scenario 中新增模組
2. 搜尋「Google Sheets」
3. 選擇「Create a spreadsheet row」
4. 授權 Google 帳號
5. 選擇或建立試算表
6. 設定欄位對應（見下方表格）

### 步驟 5: 設定 Google Sheets 欄位

在 Google Sheets 中建立以下欄位（A-P 列）：

| 欄位 | Make.com 變數 | 資料類型 | 說明 |
|------|---|---|---|
| A: 訂單編號 | `{{orderId}}` | 文字 | 訂單唯一識別碼 |
| B: 訂購時間 | `{{orderTime}}` | 日期時間 | 訂單提交時間 |
| C: 客戶姓名 | `{{customerName}}` | 文字 | 顧客姓名 |
| D: 電子郵件 | `{{email}}` | Email | 聯絡郵件 |
| E: 電話號碼 | `{{phone}}` | 文字 | 聯絡電話 |
| F: 客戶等級 | `{{customerTier}}` | 文字 | VIP/Gold/Regular |
| G: 商品種類數 | `{{itemTypes}}` | 數字 | 不同商品的數量 |
| H: 商品總杯數 | `{{totalItems}}` | 數字 | 全部飲料的杯數 |
| I: 訂單總金額 | `{{totalAmount}}` | 數字 | 訂單總額（NT$） |
| J: 平均單價 | `{{avgPrice}}` | 數字 | 平均每杯價格 |
| K: 商品分類 | `{{categoryList}}` | 文字 | 所有類別（去重） |
| L: 商品明細 | `{{itemsDetail}}` | 文字 | 詳細商品列表 |
| M: 冰塊偏好 | `{{icePreference}}` | 文字 | 各商品冰塊選擇 |
| N: 甜度偏好 | `{{sugarPreference}}` | 文字 | 各商品甜度選擇 |
| O: 第一商品 | `{{firstDrink}}` | 文字 | 訂單第一件商品 |
| P: 訂單摘要 | `{{orderSummary}}` | 文字 | 訂單簡要總結 |

### 步驟 6: 建立 Gmail 自動發信

1. 在 Make.com Scenario 中新增模組
2. 搜尋「Gmail」
3. 選擇「Send an email」
4. 授權 Google 帳號
5. 配置郵件參數：

**收件人設定：**
```
收件人：{{email}}
主旨：🥤 享哥哥手搖飲 - 訂單確認 #{{orderId}}
```

**郵件內容 HTML 版本：**
```html
<div style="font-family: Arial; max-width: 600px; margin: 0 auto;">
    <div style="background: linear-gradient(135deg, #74b9ff 0%, #0984e3 100%); color: white; padding: 20px; text-align: center; border-radius: 15px 15px 0 0;">
        <h1>🥤 享哥哥手搖飲</h1>
        <h2>訂單確認</h2>
    </div>

    <div style="padding: 20px; background: #f8f9fa;">
        <p>親愛的 <strong>{{customerName}}</strong>，</p>
        <p>感謝您的訂購！以下是您的訂單資訊：</p>

        <h3>📋 訂單資訊</h3>
        <p><strong>訂單編號：</strong>{{orderId}}</p>
        <p><strong>訂購時間：</strong>{{orderTime}}</p>
        <p><strong>聯絡電話：</strong>{{phone}}</p>

        <h3>🧊 訂購商品</h3>
        <div style="background: white; padding: 15px; border-radius: 8px; border-left: 4px solid #74b9ff;">
            <p>{{itemsDetail}}</p>
        </div>

        <h3>💰 訂單統計</h3>
        <div style="background: #00b894; color: white; padding: 15px; border-radius: 8px; text-align: center;">
            <h3 style="margin: 0;">{{orderSummary}}</h3>
            <p style="margin: 5px 0;">平均每杯 NT$ {{avgPrice}} | {{customerTier}} 會員</p>
        </div>

        <h3>⏰ 準備時間</h3>
        <p>預計準備時間：<strong>15-20 分鐘</strong></p>

        <hr style="border: none; border-top: 1px solid #dfe6e9; margin: 20px 0;">

        <p style="color: #636e72; font-size: 0.9em;">
            如有任何問題，請回覆此郵件或致電我們。<br>
            感謝您的光顧！
        </p>
    </div>
</div>
```

### 步驟 7: 測試 Scenario

1. 填寫訂購表單測試
2. 點擊「結帳」按鈕
3. 檢查 Make.com Scenario 是否成功執行
4. 驗證 Google Sheets 是否記錄訂單
5. 檢查是否收到確認郵件

### 步驟 8: 設定錯誤處理（可選）

在 Make.com Scenario 中新增錯誤處理器：

1. 新增「Set multiple variables」模組
2. 記錄錯誤詳情
3. 新增「Send an email」模組
4. 發送錯誤通知到店家郵箱

---

## 📊 API 資料格式

### Webhook 請求

**URL：** `POST https://hook.us2.make.com/xxxxxxxxxxxx`

**Content-Type：** `application/json`

**完整請求範例：**
```json
{
  "orderId": "CO1699347045ABC12",
  "orderTime": "2025/11/07 15:30:45",
  "customerName": "王小明",
  "email": "example@gmail.com",
  "phone": "0912345678",
  "customerTier": "VIP",
  "totalItems": 9,
  "totalAmount": 530,
  "avgPrice": 59,
  "itemTypes": 3,
  "items": [
    {
      "id": "item-1699347045-abc123",
      "category": "旺情鳳梨",
      "drink": "HPP鮮榨梨可樂達",
      "size": "M",
      "ice": "去冰",
      "sugar": "微糖",
      "quantity": 1,
      "notes": "珍珠加量",
      "unitPrice": 70,
      "itemTotal": 70
    },
    {
      "id": "item-1699347045-def456",
      "category": "茶奶雙響炮",
      "drink": "皇室奶昔",
      "size": "M",
      "ice": "少冰",
      "sugar": "七分糖",
      "quantity": 4,
      "notes": "",
      "unitPrice": 80,
      "itemTotal": 320
    },
    {
      "id": "item-1699347045-ghi789",
      "category": "經典綠茶",
      "drink": "綠茶拿鐵",
      "size": "L",
      "ice": "少冰",
      "sugar": "七分糖",
      "quantity": 4,
      "notes": "",
      "unitPrice": 85,
      "itemTotal": 340
    }
  ],
  "itemsDetail": "HPP鮮榨梨可樂達(M杯)x1杯=NT$70 | 皇室奶昔(M杯)x4杯=NT$320 | 綠茶拿鐵(L杯)x4杯=NT$340",
  "itemsSummary": "HPP鮮榨梨可樂達(M)x1, 皇室奶昔(M)x4, 綠茶拿鐵(L)x4",
  "categoryList": "旺情鳳梨, 茶奶雙響炮, 經典綠茶",
  "icePreference": "去冰, 少冰, 少冰",
  "sugarPreference": "微糖, 七分糖, 七分糖",
  "orderSummary": "3種商品，共9杯，總計NT$530",
  "firstDrink": "HPP鮮榨梨可樂達",
  "firstCategory": "旺情鳳梨"
}
```

### 回應範例

**成功回應：**
```
HTTP/1.1 200 OK
Content-Type: application/json

{
  "success": true,
  "message": "訂單已收到"
}
```

**失敗回應：**
```
HTTP/1.1 400 Bad Request
Content-Type: application/json

{
  "success": false,
  "error": "缺少必要欄位"
}
```

---

## 🚀 部署指南

### 本地部署

使用 Python 簡單伺服器：

```bash
# 進入專案目錄
cd /path/to/drink

# Python 3
python -m http.server 8000

# 訪問：http://localhost:8000
```

### 雲端部署選項

#### 選項 1: GitHub Pages（推薦 - 完全免費）

1. 建立 GitHub 倉庫
2. 上傳專案檔案
3. 進入 Settings → Pages
4. 選擇「Deploy from a branch」
5. 選擇 `main` 分支
6. 網站將發佈到 `https://yourusername.github.io/drink`

#### 選項 2: Netlify（推薦 - 功能豐富）

1. 訪問 [Netlify](https://www.netlify.com)
2. 點擊「Add new site」
3. 選擇「Deploy manually」
4. 拖拖放放上傳資料夾
5. 網站將自動發佈

#### 選項 3: Vercel

1. 訪問 [Vercel](https://vercel.com)
2. 匯入 Git 倉庫
3. 點擊「Deploy」
4. 網站將自動部署

#### 選項 4: 傳統虛擬主機

1. 上傳 `index.html`、`style.css`、`script.js` 到伺服器
2. 確保支援 HTTPS
3. 確保 Make.com Webhook 能正常連接

### HTTPS 配置

大多數雲端平台會自動提供 SSL 憑證。若使用傳統虛擬主機，建議：

- 使用 Let's Encrypt（免費 SSL）
- 或向主機商申請 SSL 憑證

### 環境變數配置（可選）

若要安全地存儲 Webhook URL，可使用環境變數：

```javascript
// 在部署環境中設定
const WEBHOOK_URL = process.env.WEBHOOK_URL || 'https://hook.us2.make.com/xxxxx';
```

---

## 🔧 維護與更新

### 更新飲料菜單

編輯 [script.js](script.js) 的 `drinkMenu` 物件（第 1-40 行）：

```javascript
const drinkMenu = {
    "新類別": {
        "新飲料名稱": { M: 中杯價格, L: 大杯價格 },
        // 新增更多飲料...
    },
    // 新增更多類別...
};
```

**步驟：**
1. 找到對應類別或建立新類別
2. 新增飲料品項和價格
3. 儲存檔案
4. 在瀏覽器重新整理頁面測試

### 修改預設值

編輯 [script.js](script.js) 的 `DOMContentLoaded` 事件：

```javascript
elements.size.value = 'M';      // 預設尺寸：中杯
elements.ice.value = '去冰';    // 預設冰塊：去冰
elements.sugar.value = '微糖';   // 預設甜度：微糖
```

### 調整客戶分級規則

編輯 [script.js](script.js) 的 `prepareOrderData` 函數：

```javascript
let customerTier = "Regular";
if (totalAmount >= 500) customerTier = "VIP";      // 修改此處
else if (totalAmount >= 200) customerTier = "Gold"; // 修改此處
```

### 修改樣式

編輯 [style.css](style.css)：

**主色調：**
```css
--primary-color: #74b9ff;      /* 藍色主色 */
--primary-dark: #0984e3;       /* 深藍色 */
--accent-color: #fdcb6e;       /* 橙色強調色 */
```

**常見調整：**
- 顏色：搜尋 `#74b9ff` 或 `#fdcb6e`
- 間距：修改 `padding` 和 `margin` 值
- 字體：修改 `font-family` 和 `font-size`

### 品牌資訊修改

編輯 [index.html](index.html) 的 header：

```html
<div class="logo">
    <h1>🥤 享哥哥手搖飲</h1>
    <p>HPP 鮮榨梨可樂達 | 夏日限定特調</p>
</div>
```

### 修改郵件模板

在 Make.com Scenario 中編輯 Gmail 模組的郵件內容。

---

## 📱 測試清單

### 功能測試
- [ ] 基本資料填寫與驗證
- [ ] 飲料類別動態載入
- [ ] 價格即時計算
- [ ] 加入購物車功能
- [ ] 購物車數量增減
- [ ] 商品移除功能
- [ ] 購物車清空功能
- [ ] 結帳流程完整性
- [ ] 載入動畫顯示
- [ ] 成功訊息顯示

### 資料驗證測試
- [ ] Google Sheets 訂單記錄正確
- [ ] 郵件發送成功
- [ ] 多商品訂單正確處理
- [ ] 訂單編號唯一性
- [ ] 時間格式正確
- [ ] 客戶分級邏輯正確

### UI/UX 測試
- [ ] 手機版面正常（< 480px）
- [ ] 平板版面正常（480-768px）
- [ ] 電腦版面正常（> 768px）
- [ ] 按鈕 hover 效果
- [ ] 輸入框 focus 效果
- [ ] 錯誤訊息顯示清晰

### 瀏覽器相容性
- [ ] Chrome 最新版本
- [ ] Safari 最新版本
- [ ] Firefox 最新版本
- [ ] Edge 最新版本
- [ ] 手機瀏覽器（iOS Safari、Chrome）

### 效能測試
- [ ] 首次載入 < 2 秒
- [ ] 互動回應 < 100ms
- [ ] Webhook 回應 < 3 秒

---

## ❓ 常見問題

### Q: Webhook URL 在哪裡獲取？
**A:** 登入 Make.com，建立新 Scenario，新增 Webhooks 模組，點擊「Copy address to clipboard」即可複製 URL。

### Q: 如何修改訂單郵件內容？
**A:** 在 Make.com Scenario 中，進入 Gmail 模組編輯郵件 HTML。使用變數如 `{{customerName}}`、`{{itemsDetail}}` 等進行個性化設定。

### Q: 如何新增新的飲料類別？
**A:** 編輯 `script.js` 的 `drinkMenu` 物件，新增類別和飲料品項即可。

### Q: 系統支援什麼付款方式？
**A:** 目前版本不支援線上付款，需要客戶提前或現場支付。可透過 Make.com 整合 LINE Pay、街口支付等服務。

### Q: 如何備份訂單資料？
**A:** 訂單自動記錄到 Google Sheets，可直接下載 CSV 或導出至其他工具。

### Q: 可以修改訂單金額限制嗎？
**A:** 可以。在 `script.js` 的數量欄位中修改 `max="10"` 的值。

### Q: 系統每月成本是多少？
**A:**
- Make.com：免費版 (1,000 次操作/月)
- Google Sheets：免費
- Gmail：免費 (500 封郵件/日)
- **總成本：$0 - 免費！**（超過限額需升級付費）

### Q: 支援多語言嗎？
**A:** 目前為繁體中文版本。需要其他語言可複製並翻譯相應文字。

### Q: 如何解決訂單未送達問題？
**A:**
1. 檢查 Webhook URL 是否正確配置
2. 確認 Make.com Scenario 是否啟用
3. 檢查 Make.com 執行歷史是否有錯誤
4. 驗證 Gmail 授權是否有效
5. 檢查郵件是否進入垃圾郵件

### Q: 如何新增訂單追蹤功能？
**A:** 可在 Make.com 中建立額外的 Scenario，透過 Gmail 發送訂單進度更新給客戶。

### Q: 系統安全性如何？
**A:**
- ✅ HTTPS 加密傳輸
- ✅ 前端基本驗證
- ✅ Webhook 驗證
- ⚠️ 建議加入 CAPTCHA 防機器人
- ⚠️ 建議加入 Rate Limiting

---

## 📧 技術支援

### 獲取幫助

- **GitHub Issues：** 在倉庫提交 Issue
- **電郵：** [support@example.com](mailto:support@example.com)
- **Make.com 文件：** https://www.make.com/en/help

### 常用資源

- [Make.com 文件](https://www.make.com/en/help)
- [Google Sheets API](https://developers.google.com/sheets/api)
- [Gmail API](https://developers.google.com/gmail/api)
- [Gemini API](https://ai.google.dev/)
- [MDN Web 文件](https://developer.mozilla.org/)

### 回報 Bug

若發現任何問題，請提供：
1. 錯誤描述
2. 瀏覽器和版本
3. 錯誤訊息（如有）
4. 操作步驟重現問題

---

## 📄 授權條款

本專案採用 MIT 授權。詳見 [LICENSE](LICENSE) 檔案。

---

## 👨‍💼 作者

**享哥哥手搖飲**

- **版本：** 1.0.0
- **最後更新：** 2025 年 11 月 7 日
- **狀態：** 生產環境

---

## 🎯 未來規劃

### 短期 (1-3 個月)
- [ ] 會員登入功能
- [ ] 訂單歷史記錄
- [ ] 優惠券系統
- [ ] LINE 通知整合

### 中期 (3-6 個月)
- [ ] 線上付款整合（LINE Pay、街口支付）
- [ ] 庫存管理系統
- [ ] 後台管理介面
- [ ] 數據分析儀表板

### 長期 (6-12 個月)
- [ ] 行動 App 開發
- [ ] AI 推薦系統
- [ ] 多店家支援
- [ ] 配送追蹤系統

---

**祝您使用愉快！🥤**
