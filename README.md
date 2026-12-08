# 📋 Trello Clone API - Backend Service

Backend REST API cho ứng dụng quản lý công việc theo mô hình Kanban, xây dựng bằng **Node.js**, **Express 5** và **MongoDB**. **Socket.io** cung cấp thông báo lời mời tham gia board; **Gemini** hỗ trợ tạo board và thao tác với nội dung thẻ.

---

## 🚀 Tính Năng Chính

- 🔐 **Xác thực & Ủy quyền (Authentication & Authorization)**:
  - Đăng ký và kích hoạt tài khoản qua email; đăng nhập bằng email/mật khẩu hoặc Google.
  - Access token và refresh token qua cookie HttpOnly; refresh access token và đăng xuất.
  - Cập nhật tên hiển thị, ảnh đại diện qua Cloudinary và mật khẩu.
- 📌 **Quản lý Bảng (Board Management)**:
  - Tạo board, xem chi tiết, cập nhật và liệt kê board có phân trang, tìm kiếm.
  - Quản lý thành viên trong bảng, phân quyền (Owner, Member).
  - Mời người dùng đã đăng ký qua email; thông báo lời mời bằng Socket.io; chấp nhận hoặc từ chối lời mời.
- 📑 **Quản lý Cột (Column Management)**:
  - Tạo mới, đổi tên, xóa cột (và toàn bộ thẻ bên trong).
  - Cập nhật thứ tự các cột trên bảng.
- 🗂️ **Quản lý Thẻ (Card Management)**:
  - Thêm mới thẻ, đổi tiêu đề, mô tả.
  - Kéo thả thẻ (Drag & Drop) trong cùng một cột hoặc giữa các cột khác nhau.
  - Upload ảnh bìa lên Cloudinary.
  - Quản lý thành viên, bình luận và hoạt động trên thẻ.
- ⚡ **Giao tiếp Thời gian thực (Real-time with Socket.io)**:
  - Phát thông báo lời mời tham gia board cho người dùng qua Socket.io.
- 🤖 **AI Gemini**:
  - Tạo board Kanban kèm Column và Card từ mô tả dự án.
  - Cải thiện mô tả thẻ, gợi ý checklist và tóm tắt bình luận.
- 🛡️ **Bảo mật & Chuẩn hóa Dữ liệu**:
  - Validate dữ liệu đầu vào bằng **Joi**.
  - Giới hạn tần suất gọi AI; xử lý lỗi tập trung và chuẩn hóa mã lỗi HTTP.
  - Xác thực Google credential; hash mật khẩu bằng **bcrypt**; JWT và cookie bảo mật.
  - CORS, Cookie Parser, Async Exit Hook đảm bảo đóng kết nối Database an toàn khi tắt server.

---

## 🛠️ Công Nghệ Sử Dụng

| Danh mục | Công nghệ / Thư viện |
| :--- | :--- |
| **Môi trường & Framework** | Node.js, Express.js (v5) |
| **Cơ sở dữ liệu** | MongoDB (Official MongoDB Native Driver) |
| **Realtime Engine** | Socket.io |
| **Trình biên dịch & Tooling** | Babel (ES6+ Module import/export), Nodemon, ESLint |
| **Xác thực & Bảo mật** | JSON Web Token (`jsonwebtoken`), `bcrypt`, `cookie-parser` |
| **Validation** | Joi |
| **Media / File Upload** | Multer, Cloudinary, Streamifier |
| **AI & Google Sign-In** | Google Gemini (`@google/genai`), `google-auth-library` |
| **Email Service** | Resend |

---

## 📂 Cấu Trúc Dự Án

Dự án áp dụng kiến trúc chuẩn phân tầng **Controller - Service - Model**:

```text
trello-api/
├── src/
│   ├── config/             # Cấu hình môi trường, Database (MongoDB), CORS, Cloudinary...
│   ├── controllers/        # Tiếp nhận Request, điều hướng logic và trả về Response
│   ├── middlewares/        # Auth middleware, upload middleware, error handling middleware
│   ├── models/             # Schema & tương tác trực tiếp với MongoDB collections
│   ├── providers/          # Tích hợp Cloudinary, Resend, Gemini và JWT
│   ├── routes/             # Định tuyến REST API
│   │   └── v1/             # Endpoint V1: board, column, card, user, invitation, AI
│   ├── services/           # Xử lý toàn bộ nghiệp vụ (Business Logic)
│   ├── sockets/            # Khởi tạo và xử lý các sự kiện Socket.io realtime
│   ├── utils/              # Các hàm tiện ích, constants, formatters, validators
│   ├── validations/        # Joi schema validation cho request body/params/query
│   └── server.js           # Điểm khởi chạy ứng dụng (Entry point)
├── .babelrc                # Cấu hình Babel
├── .eslintrc.cjs           # Cấu hình ESLint
├── .env.example            # Mẫu cấu hình biến môi trường
├── Dockerfile              # Đóng gói backend trong Docker
├── package.json            # Thông tin dependencies và scripts
└── README.md
```

---

## ⚙️ Hướng Dẫn Cài Đặt & Chạy Ứng Dụng

### 1. Yêu cầu môi trường
- **Node.js**: Phiên bản `>= 18.x` hoặc mới nhất
- **NPM** hoặc **Yarn**
- **MongoDB**: MongoDB Atlas Cluster hoặc Local MongoDB instance

### 2. Cài đặt Dependencies

```bash
# Cài đặt các gói thư viện
npm install
# hoặc
yarn install
```

### 3. Cấu hình biến môi trường (`.env`)

Tạo file `.env` từ file `.env.example` và điền các thông số tương ứng:

```bash
cp .env.example .env
```

Trên Windows có thể sao chép `.env.example` thành `.env` thủ công.

Nội dung cấu hình mẫu:

```env
# Server Config
PORT=3000
HOSTNAME=localhost
DOMAIN_DEV=http://localhost:5173
DOMAIN_PRO=https://your-production-app.com

# Database Config
MONGODB_URL=mongodb+srv://<username>:<password>@cluster0.mongodb.net/?retryWrites=true&w=majority
DATABASE_NAME=trello-api-database

# Email Service Config (Resend)
RESEND_APIKEY=re_xxxxxxxxxxxxxxxx
ADMIN_EMAIL_ADDRESS=no-reply@yourdomain.com
ADMIN_EMAIL_NAME=Trello Support

# JWT Authentication Config
ACCESS_SECRET_SIGNATURE=your_jwt_access_secret_key
ACCESS_TOKEN_LIFE=1h
REFRESH_SECRET_SIGNATURE=your_jwt_refresh_secret_key
REFRESH_TOKEN_LIFE=14d

# Cloudinary Config
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Optional: Google Sign-In and Gemini AI
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```

Đây là giá trị ví dụ: cấu hình MongoDB URI, tên database, khóa JWT, API key Resend và thông tin Cloudinary trước khi chạy. Đăng nhập Google cần `GOOGLE_CLIENT_ID`; tính năng AI cần `GEMINI_API_KEY`. Dùng cùng Google OAuth client ID ở frontend và backend. `DOMAIN_DEV` và `DOMAIN_PRO` là URL frontend dùng khi tạo liên kết xác thực email. Khi deploy lên domain mới, cập nhật danh sách CORS trong `src/utils/constants.js`. Không đưa file `.env` chứa secrets lên Git.

### 4. Khởi chạy Ứng dụng

```bash
# Chạy ở môi trường Development (Auto-reload với nodemon + Babel)
npm run dev

# Kiểm tra cú pháp & Lint code
npm run lint

# Build backend vào thư mục build/ (Production)
npm run build

# Chạy bản build ở môi trường Production
npm run production
```

Sau khi cấu hình `.env`, chạy `npm run dev`; API lắng nghe tại `http://localhost:<PORT>` (ví dụ `http://localhost:3000`). Endpoint kiểm tra API v1: `GET /v1/status`.

### Chạy toàn bộ dự án bằng Docker Compose

Từ thư mục cha chứa `docker-compose.yml`, tạo `trello-api/.env` và điền các secrets cần thiết. Compose khởi động MongoDB và API backend tại `http://localhost:3000`. Frontend Dockerfile phục vụ thư mục `dist`, vì vậy build frontend trước khi tạo image:

```bash
# Chạy từ thư mục trello-web; cấu hình frontend .env trước khi build
npm install
npm run build

# Quay lại thư mục chứa docker-compose.yml
docker compose up --build
```

Frontend sẽ được phục vụ tại `http://localhost:5173`; dữ liệu MongoDB được lưu trong Docker volume `mongodb_data`.

---

## 📡 Danh Sách API Endpoints (v1)

Base path: `/v1`. Các endpoint đánh dấu ✅ cần cookie xác thực. Đăng ký, xác thực email, đăng nhập, refresh token và kiểm tra trạng thái không cần access token.

### 0. Trạng thái API

| Phương thức | Endpoint | Mô tả | Yêu cầu xác thực |
| :--- | :--- | :--- | :---: |
| `GET` | `/status` | Kiểm tra API v1 sẵn sàng | ❌ |

### 1. 👥 Người dùng (Users) - `/v1/users`
| Phương thức | Endpoint | Mô tả | Yêu cầu xác thực |
| :--- | :--- | :--- | :---: |
| `POST` | `/register` | Đăng ký tài khoản mới | ❌ |
| `PUT` | `/verify` | Xác thực tài khoản qua email token | ❌ |
| `POST` | `/login` | Đăng nhập hệ thống | ❌ |
| `POST` | `/google-login` | Đăng nhập bằng Google credential | ❌ |
| `DELETE`| `/logout` | Đăng xuất, xóa cookies | ❌ |
| `GET` | `/refresh_token` | Cấp mới Access Token bằng Refresh Token | ❌ |
| `PUT` | `/update` | Cập nhật thông tin / avatar / đổi mật khẩu | ✅ |

### 2. 📋 Bảng làm việc (Boards) - `/v1/boards`
| Phương thức | Endpoint | Mô tả | Yêu cầu xác thực |
| :--- | :--- | :--- | :---: |
| `GET` | `/` | Lấy danh sách Board của người dùng (có phân trang) | ✅ |
| `POST` | `/` | Tạo mới một Board | ✅ |
| `GET` | `/:id` | Lấy chi tiết Board (kèm danh sách Columns & Cards) | ✅ |
| `PUT` | `/:id` | Cập nhật thông tin Board | ✅ |
| `PUT` | `/supports/moving_card` | Cập nhật vị trí Card khi kéo thả sang Column khác | ✅ |

### 3. 📑 Cột (Columns) - `/v1/columns`
| Phương thức | Endpoint | Mô tả | Yêu cầu xác thực |
| :--- | :--- | :--- | :---: |
| `POST` | `/` | Tạo mới Column | ✅ |
| `PUT` | `/:id` | Cập nhật Column (tiêu đề, thứ tự cardIds...) | ✅ |
| `DELETE`| `/:id` | Xóa Column và các Cards thuộc Column | ✅ |

### 4. 🗂️ Thẻ công việc (Cards) - `/v1/cards`
| Phương thức | Endpoint | Mô tả | Yêu cầu xác thực |
| :--- | :--- | :--- | :---: |
| `POST` | `/` | Tạo mới Card | ✅ |
| `PUT` | `/:id` | Cập nhật chi tiết Card (Title, Description, Cover, Comments, Members...) | ✅ |

### 5. ✉️ Lời mời (Invitations) - `/v1/invitations`
| Phương thức | Endpoint | Mô tả | Yêu cầu xác thực |
| :--- | :--- | :--- | :---: |
| `POST` | `/board` | Gửi lời mời tham gia Board cho người dùng khác | ✅ |
| `GET` | `/` | Lấy danh sách lời mời của người dùng hiện tại | ✅ |
| `PUT` | `/board/:invitationId` | Phản hồi lời mời (Accept / Reject) | ✅ |

### 6. 🤖 Gemini AI - `/v1/ai`

| Phương thức | Endpoint | Mô tả | Yêu cầu xác thực |
| :--- | :--- | :--- | :---: |
| `POST` | `/generate-board` | Tạo board cùng Column và Card từ `prompt`; tùy chọn `type` (`public` hoặc `private`) | ✅ |
| `POST` | `/card-assistant` | Nhận gợi ý cho Card theo action được chọn | ✅ |

Các action được hỗ trợ bởi `/card-assistant`: `improve_description`, `suggest_subtasks`, `summarize_comments`. Có thể gửi thêm `extraInstruction`. Giới hạn chung cho các endpoint AI là **30 yêu cầu mỗi 15 phút trên mỗi địa chỉ IP**.

Ví dụ tạo board:

```json
{
  "prompt": "Lập kế hoạch ra mắt ứng dụng trong 4 tuần",
  "type": "private"
}
```

Ví dụ dùng trợ lý Card:

```json
{
  "cardId": "<card-id>",
  "action": "suggest_subtasks"
}
```

---

## 🔌 Socket.io Events (Real-time)

| Event Name | Chiều | Mô tả |
| :--- | :--- | :--- |
| `FE_USER_INVITED_TO_BOARD` | Client ➔ Server | Client gửi lời mời Board để báo cho các client khác |
| `BE_USER_INVITED_TO_BOARD` | Server ➔ Client | Client nhận thông báo Board invitation |

---

## 🧪 Kiểm thử

```bash
# Unit tests và coverage
npm test
npm run test:coverage

# Kiểm tra lint
npm run lint
```

Backend unit tests dùng Jest. End-to-end tests cho frontend nằm trong dự án `trello-web`.

---

## 📝 License

Dự án được phân phối dưới giấy phép **ISC License**.
