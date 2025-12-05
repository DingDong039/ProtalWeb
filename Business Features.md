Phase 3: Core Business Features

## Goal
เชื่อมต่อ Frontend และ Backend เพื่อสร้างฟีเจอร์หลักตาม Business Requirement โดยคำนึงถึง Best Practices, Security และ Scalability.

## 3.1 Authentication Flow
**Concept**: Secure Authentication using JWT and HttpOnly Cookies.

### Backend (Security Best Practices)
- **Endpoints**:
    - `POST /api/v1/login`: รับ username/password -> คืน Token ผ่าน **HttpOnly Cookie**.
    - `POST /api/v1/logout`: Clear cookie.
    - `GET /api/v1/me`: คืนข้อมูล User ปัจจุบัน + Role (ใช้ Cookie ในการ authenticate).
- **Token Storage**:
    - **DO NOT** store tokens in `localStorage` or `sessionStorage` (Vulnerable to XSS).
    - **USE** `HttpOnly`, `Secure`, `SameSite=Strict` cookies.
- **Session Management**:
    - Implement Token Expiry and Refresh Token rotation (optional but recommended).

### Frontend (Angular)
- **Reactive Forms**: ใช้ `FormBuilder` สำหรับ Login Form พร้อม Validation.
- **Authentication**:
    - ตั้งค่า `withCredentials: true` ใน `HttpClient` เพื่อให้ส่ง Cookie ไปกับ Request อัตโนมัติ.
    - ไม่ต้องใช้ `AuthInterceptor` สำหรับแนบ Token (เพราะใช้ Cookie) แต่ใช้สำหรับ **Error Handling** (e.g., ถ้าเจอ 401 ให้ Redirect ไป Login).
- **Guards**:
    - `AuthGuard`: ตรวจสอบสถานะ Login ก่อนเข้าหน้า Dashboard (`CanActivate`).

## 3.2 Dashboard (App Launcher)
**Concept**: หน้าแรกหลัง Login แสดงรายการ App ที่ User มีสิทธิ์เข้าถึง.

### Data & Performance
- **Table `APPS`**: เก็บชื่อ, URL, Icon.
- **Table `USER_APPS`**: เก็บความสัมพันธ์ User <-> App.
- **Lazy Loading**:
    - โหลด Module/Component ของแต่ละ App เมื่อจำเป็นเท่านั้น (ถ้าเป็น Micro-frontend หรือ Module ภายใน).
    - ใช้ `Resolver` เพื่อโหลดข้อมูล App List ก่อน render หน้า Dashboard.

### UI
- **Grid Layout**: Responsive Design (CSS Grid/Flexbox).
- **Interaction**: Hover effects, Loading skeletons ขณะดึงข้อมูล.

## 3.3 Profile & Personal History
**Concept**: เก็บข้อมูลประวัติส่วนตัวที่ Portable และยืดหยุ่น.

### Database (PostgreSQL JSONB)
- **Schema**:
    - ใช้ column `data` ประเภท `JSONB` สำหรับเก็บข้อมูลที่ไม่แน่นอน (Job History, Bio, Skills).
    - **Indexing**: สร้าง GIN Index บน column `JSONB` เพื่อให้ Query ข้อมูลภายในได้รวดเร็ว (`CREATE INDEX ON profiles USING GIN (data);`).
- **Validation**:
    - แม้ Database จะยืดหยุ่น แต่ควรมี **DTO/Schema Validation** (e.g., Zod, Joi) ที่ Backend ก่อนบันทึก.

### UI
- **Forms**: Dynamic Forms หรือ Split Forms (Basic Info, History, Preferences).

## 3.4 Admin Settings
**Concept**: User Management for Admins.

### Access Control
- **RBAC**: ตรวจสอบ Role 'Admin' ทั้งที่ API Guard และ Frontend Guard.

### Features & Scalability
- **User List**:
    - **Server-side Pagination**: ห้ามดึง User ทั้งหมดมาที่ Frontend. รับ parameter `page`, `limit`, `sort`.
    - **Search/Filter**: ส่ง query param ไป filter ที่ Database.
- **App Assignment**:
    - UI สำหรับเลือก User และ Assign App (Multi-select dropdown).