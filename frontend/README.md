# AURA Frontend - AI Universal Real-life Assistant

Frontend hoàn chỉnh cho dự án AURA AI Universal Real-life Assistant được xây dựng với React + Vite + Tailwind CSS + Zustand.

## 🚀 Tính năng chính

### 🩺 Health Advisor
- Nhập và theo dõi chỉ số sức khỏe (cân nặng, huyết áp, nhịp tim, nhiệt độ)
- Phân tích AI với GPT-4o và Gemini Vision
- Biểu đồ xu hướng sức khỏe với Recharts
- Khuyến nghị sức khỏe thông minh

### 💸 Finance Tracker
- Quản lý thu chi hàng ngày
- Phân tích xu hướng chi tiêu với AI
- Biểu đồ phân bổ theo danh mục
- Cảnh báo ngân sách thông minh

### 📝 Smart Notes & Planner
- Ghi chú thông minh với AI
- Hỗ trợ voice note
- Tóm tắt note tự động
- Tìm kiếm và phân loại

### 🌍 Translator & Communicator
- Dịch thuật đa ngôn ngữ
- Voice input/output
- Luyện phát âm
- Lịch sử dịch thuật

### 💬 AI Chat & Advisor
- Giao diện chat hiện đại
- Hỗ trợ markdown
- Typing animation
- Streaming response

### 🎨 AI Create
- Tạo ảnh minh họa với AI
- Nhiều phong cách (realistic, anime, flat design)
- Enhance prompt tự động
- Quản lý thư viện ảnh

## 🛠️ Công nghệ sử dụng

- **React 18** - UI Framework
- **Vite** - Build tool và dev server
- **Tailwind CSS** - Styling framework
- **Zustand** - State management
- **React Router** - Routing
- **Axios** - HTTP client
- **Recharts** - Charts và biểu đồ
- **Lucide React** - Icon library

## 📁 Cấu trúc thư mục

```
frontend/
├── .env.example                 # Environment variables template
├── package.json                 # Dependencies và scripts
├── vite.config.js              # Vite configuration
├── tailwind.config.js          # Tailwind configuration
├── postcss.config.js           # PostCSS configuration
└── src/
    ├── main.jsx                # Entry point
    ├── App.jsx                 # Main App component
    ├── index.css               # Global styles
    ├── store/
    │   └── appStore.js         # Zustand global store
    ├── apis/
    │   ├── http.js             # Axios configuration
    │   ├── authApi.js          # Authentication API
    │   ├── healthApi.js        # Health API
    │   ├── financeApi.js       # Finance API
    │   ├── notesApi.js         # Notes API
    │   ├── translatorApi.js     # Translator API
    │   ├── imageApi.js         # Image API
    │   └── chatApi.js          # Chat API
    ├── components/
    │   ├── layout/
    │   │   ├── Sidebar.jsx     # Sidebar navigation
    │   │   ├── Navbar.jsx      # Top navigation
    │   │   └── Footer.jsx      # Footer
    │   ├── auth/
    │   │   ├── Login.jsx       # Login form
    │   │   └── Register.jsx    # Register form
    │   ├── shared/
    │   │   ├── Button.jsx      # Reusable button
    │   │   ├── Alert.jsx      # Alert component
    │   │   └── LoadingSpinner.jsx # Loading spinner
    │   ├── ChatPanel.jsx       # Chat interface
    │   ├── HealthDashboard.jsx # Health management
    │   ├── FinanceDashboard.jsx # Finance management
    │   ├── NotesManager.jsx   # Notes management
    │   ├── Translator.jsx     # Translation tool
    │   ├── ImageCreator.jsx   # Image generation
    │   └── DashboardHome.jsx   # Home dashboard
    └── pages/
        ├── HomePage.jsx        # Home page
        ├── ChatPage.jsx        # Chat page
        ├── HealthPage.jsx     # Health page
        ├── FinancePage.jsx     # Finance page
        ├── NotesPage.jsx       # Notes page
        ├── TranslatePage.jsx    # Translate page
        └── ImagePage.jsx       # Image page
```

## 🚀 Cài đặt và chạy

### 1. Cài đặt dependencies
```bash
cd frontend
npm install
```

### 2. Cấu hình environment variables
```bash
cp env.example .env
```

Chỉnh sửa file `.env`:
```env
VITE_API_BASE_URL=https://your-backend-domain.com/api/v1
```

### 3. Chạy development server
```bash
npm run dev
```

Ứng dụng sẽ chạy tại `http://localhost:3000`

### 4. Build cho production
```bash
npm run build
```

## 🎨 Design System

### Màu sắc chính
- **Primary**: #0F5DAA (AURA Blue)
- **Secondary**: #1E40AF
- **Accent**: #3B82F6
- **Background**: #F8FAFC
- **Surface**: #FFFFFF
- **Text**: #1E293B
- **Text Muted**: #64748B

### Typography
- **Font Family**: System fonts (Inter, -apple-system, BlinkMacSystemFont)
- **Font Sizes**: 12px, 14px, 16px, 18px, 20px, 24px, 32px
- **Font Weights**: 400, 500, 600, 700

### Spacing
- **Base Unit**: 4px
- **Common Spacing**: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px

## 🔧 State Management

Sử dụng Zustand để quản lý global state:

### Store Structure
```javascript
{
  userData: { ... },           // Thông tin user
  healthRecords: { ... },       // Dữ liệu sức khỏe
  financeRecords: { ... },      // Dữ liệu tài chính
  notesData: { ... },           // Dữ liệu ghi chú
  translatorData: { ... },      // Dữ liệu dịch thuật
  imageData: { ... },           // Dữ liệu ảnh
  chatData: { ... },            // Dữ liệu chat
  appSettings: { ... }          // Cài đặt ứng dụng
}
```

### Persistence
- Tự động lưu vào localStorage
- Chỉ persist các data cần thiết
- Tự động restore khi reload

## 🌐 API Integration

### HTTP Client
- Sử dụng Axios với interceptors
- Tự động thêm auth token
- Error handling tự động
- Request/Response logging

### API Endpoints
- **Auth**: `/auth/*` - Authentication
- **Health**: `/health/*` - Health management
- **Finance**: `/finance/*` - Finance tracking
- **Notes**: `/notes/*` - Notes management
- **Translator**: `/translator/*` - Translation
- **Image**: `/image/*` - Image generation
- **Chat**: `/chat/*` - Chat functionality

## 📱 Responsive Design

- **Mobile First**: Thiết kế ưu tiên mobile
- **Breakpoints**: 
  - sm: 640px
  - md: 768px
  - lg: 1024px
  - xl: 1280px
- **Touch Friendly**: Tối ưu cho touch devices
- **Progressive Enhancement**: Tăng cường dần theo screen size

## 🔐 Authentication

### Features
- Login/Register forms
- JWT token management
- Protected routes
- Auto logout on token expiry
- Remember me functionality

### Security
- Token stored in localStorage
- Automatic token refresh
- Secure API calls
- Input validation

## 🎯 Performance

### Optimization
- Code splitting với React.lazy
- Image optimization
- Bundle size optimization
- Lazy loading components
- Memoization với React.memo

### Loading States
- Skeleton screens
- Loading spinners
- Progressive loading
- Error boundaries

## 🧪 Testing

### Test Setup
```bash
npm run test
```

### Test Coverage
- Unit tests cho components
- Integration tests cho API
- E2E tests cho user flows

## 📦 Deployment

### Build Optimization
- Tree shaking
- Code minification
- Asset optimization
- Bundle analysis

### Environment Variables
- Production API URL
- Feature flags
- Analytics keys
- Error tracking

## 🤝 Contributing

### Code Style
- ESLint configuration
- Prettier formatting
- Husky pre-commit hooks
- Conventional commits

### Development Workflow
1. Fork repository
2. Create feature branch
3. Make changes
4. Add tests
5. Submit pull request

## 📄 License

MIT License - Xem file LICENSE để biết thêm chi tiết.

## 🆘 Support

- **Documentation**: [Link to docs]
- **Issues**: [GitHub Issues]
- **Discord**: [Discord Server]
- **Email**: support@aura.com

---

**AURA AI Universal Real-life Assistant** - Trợ lý AI đa năng cho cuộc sống hàng ngày 🚀
