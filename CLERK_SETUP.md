# Hướng dẫn cài đặt Clerk Authentication

## Bước 1: Tạo file .env.local

Tạo file `.env.local` trong thư mục gốc của project với nội dung sau:

```env
# Clerk Authentication Keys
# Get these from https://dashboard.clerk.com/
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key_here
CLERK_SECRET_KEY=your_secret_key_here

# Clerk redirect URLs
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-in
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/dashboard
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/dashboard
```

## Bước 2: Lấy Clerk Keys

1. Truy cập https://dashboard.clerk.com/
2. Tạo application mới hoặc chọn application hiện có
3. Vào tab "API Keys"
4. Copy `Publishable key` và `Secret key`
5. Thay thế `your_publishable_key_here` và `your_secret_key_here` trong file `.env.local`

## Bước 3: Test Authentication Flow

Sau khi cấu hình xong:

1. Chạy `npm run dev`
2. Truy cập `http://localhost:3000`
3. Bạn sẽ được redirect đến `/sign-in` nếu chưa đăng nhập
4. Sau khi đăng nhập, bạn sẽ được redirect đến `/dashboard`

## Flow hoạt động:

- `/` → kiểm tra auth → nếu chưa login: middleware redirect đến `/sign-in`
- `/` → kiểm tra auth → nếu đã login: redirect đến `/dashboard`
- Tất cả các route khác đều require authentication trừ `/sign-in` và `/api/status`
