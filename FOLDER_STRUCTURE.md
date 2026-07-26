# LeadDesk Mini - Directory Structure

Comprehensive tree layout of the LeadDesk Mini full-stack project repository.

```
LeadDesk/
│
├── .env.example                     # Environment variables template
├── docker-compose.yml               # Multi-container orchestration (MySQL + Backend + Frontend)
├── README.md                        # Complete project setup & execution guide
├── API_DOCUMENTATION.md             # Detailed REST API specification
├── FOLDER_STRUCTURE.md              # Directory layout overview
├── postman_collection.json          # Postman test collection
│
├── backend/                         # Spring Boot 3 + Java 21 REST API Service
│   ├── Dockerfile                   # Multi-stage Maven build & JRE 21 runtime container
│   ├── pom.xml                      # Maven configuration with dependencies
│   └── src/
│       └── main/
│           ├── java/
│           │   └── com/
│           │       └── leaddesk/
│           │           ├── LeadDeskApplication.java   # Spring Boot Main Entry Point
│           │           ├── config/
│           │           │   ├── CorsConfig.java        # Cross-Origin resource sharing configuration
│           │           │   └── SecurityConfig.java    # Spring Security stateless JWT filter chain
│           │           ├── controller/
│           │           │   ├── AuthController.java    # Login & Profile endpoints
│           │           │   └── LeadController.java    # Lead CRUD, search, filter, export endpoints
│           │           ├── dto/
│           │           │   ├── ApiResponse.java       # Standardized JSON response envelope
│           │           │   ├── AuthResponse.java      # Token & Admin details DTO
│           │           │   ├── DashboardStatsResponse.java # Analytics metric counters DTO
│           │           │   ├── LeadCreateRequest.java  # Public submission request payload with validation
│           │           │   ├── LeadResponse.java       # Lead entity response mapping
│           │           │   ├── LeadStatusUpdateRequest.java # Status update payload
│           │           │   ├── LoginRequest.java       # Admin credentials request payload
│           │           │   └── PagedResponse.java      # Pagination wrapper
│           │           ├── entity/
│           │           │   ├── Lead.java              # JPA Lead entity with auto timestamps
│           │           │   ├── LeadStatus.java        # Enum (NEW, CONTACTED, CLOSED)
│           │           │   └── User.java              # JPA User/Admin entity
│           │           ├── exception/
│           │           │   ├── GlobalExceptionHandler.java # @RestControllerAdvice centralized handling
│           │           │   └── ResourceNotFoundException.java # Custom 404 exception
│           │           ├── mapper/
│           │           │   └── LeadMapper.java        # Entity <-> DTO converter
│           │           ├── repository/
│           │           │   ├── LeadRepository.java    # Custom JPA search queries & status counts
│           │           │   └── UserRepository.java    # User database operations
│           │           ├── security/
│           │           │   ├── CustomUserDetailsService.java # Spring Security UserDetailsService
│           │           │   ├── JwtAuthenticationFilter.java # Per-request JWT Bearer token validator
│           │           │   └── JwtTokenProvider.java  # Token generation & validation utility
│           │           └── service/
│           │               ├── AuthService.java       # Admin authentication business logic
│           │               ├── DataInitializer.java   # Automatic admin & sample leads database seeder
│           │               └── LeadService.java       # Lead business logic, CSV generation & pagination
│           └── resources/
│               ├── application.properties # Spring Boot configuration with env overrides
│               ├── schema.sql             # DDL table creation script
│               └── data.sql               # Seed data for admin & sample leads
│
└── frontend/                        # React 19 + Vite + Tailwind CSS Single Page Application
    ├── Dockerfile                   # Multi-stage Node build & Nginx production server
    ├── index.html                   # HTML 5 entry point
    ├── nginx.conf                   # Nginx reverse proxy configuration
    ├── package.json                 # Node dependencies and scripts
    ├── vite.config.js               # Vite bundler & API proxy configuration
    └── src/
        ├── App.jsx                  # Main application component with React Router setup
        ├── index.css                # Tailwind CSS v4 & global theme styles
        ├── main.jsx                 # React root renderer
        ├── components/
        │   ├── Footer.jsx           # Public landing footer
        │   ├── Header.jsx           # Responsive top header & theme toggle
        │   ├── LeadForm.jsx         # Lead capture form with real-time validation
        │   ├── Modal.jsx            # Delete confirmation modal dialog
        │   ├── ProtectedRoute.jsx   # Authentication route guard
        │   ├── Sidebar.jsx          # Admin portal navigation sidebar
        │   ├── SkeletonLoader.jsx   # Table & Card loading skeletons
        │   ├── StatsCard.jsx        # Metric summary card
        │   └── Toast.jsx            # Toast alert notifications
        ├── context/
        │   ├── AuthContext.jsx      # JWT Auth state & login/logout methods
        │   └── ThemeContext.jsx     # Dark / Light mode toggle state
        ├── pages/
        │   ├── AdminLoginPage.jsx   # Admin login portal with auto-fill demo button
        │   ├── DashboardPage.jsx    # Analytics dashboard, search, filter, pagination & table
        │   ├── LandingPage.jsx      # Modern SaaS public landing page
        │   └── NotFoundPage.jsx     # 404 Error page
        └── services/
            ├── api.js               # Axios instance with request/response interceptors
            ├── authService.js       # Login and token storage helper functions
            └── leadService.js       # Lead API service calls and CSV download trigger
```
