# Lanny Yoga LINE Login 整合指南

這份文件將引導你完成 LINE Login 的完整設定。

## 📑 目錄

1. [Supabase 專案建立](#1-supabase-專案建立)
2. [LINE Developers 設定](#2-line-developers-設定)
3. [Supabase 資料庫設定](#3-supabase-資料庫設定)
4. [Supabase LINE Provider 設定](#4-supabase-line-provider-設定)
5. [Vercel 環境變數設定](#5-vercel-環境變數設定)
6. [設定老師權限](#6-設定老師權限)

---

## 1. Supabase 專案建立

### 1.1 註冊 / 登入 Supabase

1. 前往 https://supabase.com/dashboard
2. 使用 GitHub 帳號登入（或註冊新帳號）

### 1.2 建立新專案

1. 點擊 "New Project"
2. 填寫專案資訊：
   - **Name**: `lanny-yoga`
   - **Database Password**: （自動產生或自定，請儲存好）
   - **Region**: 選擇 `Northeast Asia (Tokyo)` （最接近台灣）
   - **Pricing Plan**: Free （免費版）
3. 點擊 "Create new project"
4. 等待 2-3 分鐘專案建立完成

### 1.3 取得 API 金鑰

專案建立完成後：

1. 點擊左側選單 "Settings" > "API"
2. 找到以下資訊並複製：
   - **Project URL**: `https://xxxxx.supabase.co`
   - **anon public key**: `eyJhbGc...` （很長的字串）

⚠️ **重要**：請將這兩個值儲存起來，稍後需要用到！

---

## 2. LINE Developers 設定

### 2.1 建立 LINE Login Channel

1. 前往 https://developers.line.biz/console/
2. 登入你的 LINE 帳號
3. 點擊 "Create a new provider" （如果是第一次）
4. 填寫 Provider 名稱：`Lanny Yoga`
5. 在 Provider 下點擊 "Create a LINE Login channel"

### 2.2 設定 LINE Login Channel

填寫以下資訊：

- **Channel type**: LINE Login
- **Provider**: 選擇剛才建立的 Provider
- **Channel name**: `Lanny Yoga Login`
- **Channel description**: `Lanny Yoga 會員登入系統`
- **App types**: Web app

點擊 "Create" 建立 Channel。

### 2.3 設定 Callback URL

1. 進入剛才建立的 Channel
2. 點擊 "LINE Login" tab
3. 找到 "Callback URL" 欄位
4. 填入：
   ```
   https://你的supabase專案ID.supabase.co/auth/v1/callback
   ```
   例如：`https://abcdefghijk.supabase.co/auth/v1/callback`

5. 點擊 "Update"

### 2.4 取得 Channel ID 和 Secret

1. 點擊 "Basic settings" tab
2. 複製以下資訊：
   - **Channel ID**: `1234567890`
   - **Channel secret**: （點擊 "Issue" 如果還沒有）

⚠️ **重要**：請將這兩個值儲存起來！

---

## 3. Supabase 資料庫設定

### 3.1 建立 users 表

1. 回到 Supabase Dashboard
2. 點擊左側選單 "SQL Editor"
3. 點擊 "New query"
4. 貼上以下 SQL 並執行：

```sql
-- 建立 users 資料表
create table users (
  id uuid primary key default gen_random_uuid(),
  line_user_id text unique not null,
  name text,
  email text,
  avatar text,
  role text default 'student' check (role in ('student', 'teacher', 'admin')),
  credits int default 0,
  active_plan text,
  bookings jsonb default '[]'::jsonb,
  phone text,
  address text,
  point_history jsonb default '[]'::jsonb,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- 建立索引
create index users_line_user_id_idx on users(line_user_id);
create index users_role_idx on users(role);

-- 啟用 Row Level Security
alter table users enable row level security;

-- 允許已認證用戶讀取自己的資料
create policy "Users can view own data"
  on users for select
  using (auth.uid()::text = line_user_id);

-- 允許已認證用戶更新自己的資料
create policy "Users can update own data"
  on users for update
  using (auth.uid()::text = line_user_id);

-- 允許系統建立新用戶
create policy "Enable insert for authenticated users"
  on users for insert
  with check (auth.uid()::text = line_user_id);
```

5. 點擊 "Run" 執行 SQL
6. 確認成功後，你應該能在左側選單 "Table Editor" 看到 `users` 表

---

## 4. Supabase LINE Provider 設定

1. 在 Supabase Dashboard 點擊左側選單 "Authentication" > "Providers"
2. 找到 "LINE" 並點擊展開
3. 開啟 "Enable Sign in with LINE"
4. 填入你在 LINE Developers 取得的資訊：
   - **LINE Channel ID**: 貼上你的 Channel ID
   - **LINE Channel Secret**: 貼上你的 Channel Secret
5. 點擊 "Save"

✅ LINE Provider 設定完成！

---

## 5. Vercel 環境變數設定

### 5.1 前往 Vercel Dashboard

1. 登入 https://vercel.com/dashboard
2. 選擇你的 `lanny-yoga` 專案
3. 點擊 "Settings" > "Environment Variables"

### 5.2 新增環境變數

新增以下兩個變數：

**變數1**:
- **Key**: `VITE_SUPABASE_URL`
- **Value**: `https://你的專案ID.supabase.co` （從 Supabase 取得）
- **Environment**: Production, Preview, Development （全選）

**變數2**:
- **Key**: `VITE_SUPABASE_ANON_KEY`
- **Value**: `eyJhbGc...` （從 Supabase 取得的 anon key）
- **Environment**: Production, Preview, Development （全選）

### 5.3 重新部署

1. 回到 "Deployments" tab
2. 點擊最新的 deployment 右側的 "..." > "Redeploy"
3. 等待部署完成

---

## 6. 設定老師權限

### 6.1 獲取 LINE User ID

1. 用你自己的 LINE 帳號登入網站一次
2. 登入後，回到 Supabase Dashboard
3. 點擊 "Table Editor" > "users"
4. 找到你剛才登入的記錄，複製 `line_user_id` 欄位的值

### 6.2 設定為老師

1. 在 Supabase 點擊 "SQL Editor"
2. 執行以下 SQL（更改為你的 line_user_id）：

```sql
update users 
set role = 'teacher',
    name = 'Lanny 老師'
where line_user_id = '你的LINE_USER_ID';
```

3. 再次登入網站，你現在應該能看到後台功能了！

---

## ✅ 完成！

現在你的 Lanny Yoga 網站已經完成 LINE Login 整合：

- ✅ 一般會員可以使用 LINE 登入
- ✅ 老師可以登入後台管理課程
- ✅ 用戶資料安全儲存在 Supabase
- ✅ 支援角色權限管理

### 測試清單

- [ ] 一般會員 LINE 登入
- [ ] 老師 LINE 登入
- [ ] 後台功能權限檢查
- [ ] 課程新增 / 修改功能

---

## 常見問題

### Q: 登入後顯示錯誤？
A: 確認 Vercel 環境變數是否正確設定，並且已重新部署。

### Q: 如何新增更多老師？
A: 讓他們先登入一次，然後在 Supabase SQL Editor 執行 update 語法修改 role。

### Q: 如何備份資料？
A: Supabase 免費版沒有自動備份，建議定期在 SQL Editor 執行匯出。

---

如有問題，請參考：
- [Supabase 文檔](https://supabase.com/docs)
- [LINE Login 文檔](https://developers.line.biz/en/docs/line-login/)
