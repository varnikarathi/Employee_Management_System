# Employee Management System

A comprehensive full-stack employee management application built with Next.js frontend and Spring Boot backend. Manage employees, departments, and organizational data with a modern, intuitive interface.

## Features

### Dashboard
- Real-time employee statistics (total employees, active employees, average salary)
- Department distribution bar chart
- Salary distribution pie chart
- Recent hires timeline
- Responsive design with dark/light mode support

### Employee Management
- **List View**: Searchable, filterable employee table with pagination and sorting
- **Add Employee**: Form with validation for name, email, phone, department, designation, salary, and status
- **Edit Employee**: Update employee information
- **View Details**: Comprehensive employee profile page
- **Delete Employee**: Confirmation modal for safe deletion

### Additional Features
- **Departments Overview**: View department statistics and employee breakdown
- **Settings Page**: User profile and notification preferences
- **Dark/Light Mode**: Theme toggle in sidebar
- **Responsive UI**: Mobile-friendly design with sidebar navigation
- **Form Validation**: Client-side and server-side validation
- **Pagination**: Efficient data handling with page navigation

## Tech Stack

### Frontend
- **Framework**: Next.js 14+ (App Router)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **State Management**: SWR (stale-while-revalidate)
- **Forms**: React Hook Form + Zod validation
- **Icons**: Lucide React
- **Theme**: next-themes
- **Charts**: Recharts

### Backend (Spring Boot)
- **Framework**: Spring Boot 3.x
- **Language**: Java 17+
- **Database**: H2 (in-memory for development)
- **ORM**: JPA/Hibernate
- **API Documentation**: Springdoc OpenAPI (Swagger)
- **Build Tool**: Maven

## Getting Started

### Prerequisites
- Node.js 18+ (for Next.js)
- Java 17+ (for Spring Boot)
- Maven 3.8+ (for Spring Boot)
- npm, yarn, pnpm, or bun

### Frontend Setup

1. **Install dependencies**
```bash
pnpm install
# or
npm install
# or
yarn install
```

2. **Run development server**
```bash
pnpm dev
# or
npm run dev
```

3. **Open in browser**
Navigate to `http://localhost:3000`

### Backend Setup

1. **Navigate to backend directory**
```bash
cd spring-boot-backend
```

2. **Run the Spring Boot application**
```bash
mvn spring-boot:run
```

3. **Access the API**
- Base URL: `http://localhost:8080`
- Swagger UI: `http://localhost:8080/swagger-ui.html`

## Project Structure

```
├── app/
│   ├── (dashboard)/
│   │   ├── page.tsx              # Dashboard
│   │   ├── employees/
│   │   │   ├── page.tsx          # Employee list
│   │   │   ├── new/page.tsx      # Add employee
│   │   │   └── [id]/
│   │   │       ├── page.tsx      # Employee details
│   │   │       └── edit/page.tsx # Edit employee
│   │   ├── departments/page.tsx  # Departments
│   │   └── settings/page.tsx     # Settings
│   ├── api/
│   │   ├── employees/
│   │   │   ├── route.ts          # Employee CRUD endpoints
│   │   │   └── [id]/route.ts     # Employee detail endpoints
│   │   └── dashboard/route.ts    # Dashboard stats
│   ├── layout.tsx                # Root layout
│   └── globals.css               # Global styles
├── components/
│   ├── app-sidebar.tsx           # Sidebar navigation
│   ├── app-header.tsx            # Header component
│   ├── dashboard/
│   │   ├── stats-cards.tsx       # Statistics cards
│   │   ├── department-chart.tsx  # Department chart
│   │   ├── salary-chart.tsx      # Salary chart
│   │   └── recent-hires.tsx      # Recent hires
│   └── employees/
│       ├── employee-table.tsx    # Employee data table
│       ├── employee-filters.tsx  # Search and filter
│       ├── employee-form.tsx     # Employee form
│       └── delete-employee-dialog.tsx # Delete confirmation
├── lib/
│   ├── types.ts                  # TypeScript types
│   ├── data-store.ts             # In-memory data store
│   └── utils.ts                  # Utility functions
└── spring-boot-backend/
    ├── src/main/java/com/company/ems/
    │   ├── EmployeeManagementApplication.java
    │   ├── entity/Employee.java
    │   ├── dto/EmployeeDTO.java
    │   ├── repository/EmployeeRepository.java
    │   ├── service/EmployeeService.java
    │   ├── controller/
    │   │   ├── EmployeeController.java
    │   │   └── DashboardController.java
    │   ├── exception/
    │   │   ├── ResourceNotFoundException.java
    │   │   ├── DuplicateResourceException.java
    │   │   └── GlobalExceptionHandler.java
    │   └── config/
    │       ├── CorsConfig.java
    │       ├── OpenApiConfig.java
    │       └── DataInitializer.java
    ├── src/main/resources/application.properties
    └── pom.xml
```

## API Endpoints

### Employees
- `GET /api/employees` - Get all employees (supports pagination, search, filter)
- `GET /api/employees/:id` - Get employee by ID
- `POST /api/employees` - Create new employee
- `PUT /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Dashboard
- `GET /api/dashboard` - Get dashboard statistics (total employees, departments, average salary)

## Configuration

### Frontend Environment Variables
No environment variables required for local development. The app uses API routes at `/api/*`.

### Backend Configuration
Edit `spring-boot-backend/src/main/resources/application.properties`:

```properties
# Server
server.port=8080

# Database
spring.datasource.url=jdbc:h2:mem:testdb
spring.datasource.driver-class-name=org.h2.Driver
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect

# JPA
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=false

# OpenAPI/Swagger
springdoc.api-docs.path=/v3/api-docs
springdoc.swagger-ui.path=/swagger-ui.html
```

## Sample Data

The application comes with 50 sample employees pre-loaded in the H2 database. The data includes:
- Various departments (Engineering, Sales, Marketing, HR, Finance)
- Different designations and salary ranges
- Mix of active and inactive employees
- Realistic hire dates

Access sample data through:
1. Dashboard - View statistics
2. Employee List - Browse all employees
3. Swagger UI - `/swagger-ui.html`

## Switching to a Real Database

To use a production database (PostgreSQL, MySQL, etc.):

1. **Update Spring Boot pom.xml** - Replace H2 with your database driver
2. **Update application.properties** - Configure database connection
3. **Update spring.jpa.hibernate.ddl-auto** - Change from `create-drop` to `update`

Example for PostgreSQL:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/employee_db
spring.datasource.driver-class-name=org.postgresql.Driver
spring.jpa.database-platform=org.hibernate.dialect.PostgreSQLDialect
spring.jpa.hibernate.ddl-auto=update
```

## Theme Customization

The application uses a professional dark theme by default. Customize colors in `app/globals.css`:

```css
@theme inline {
  --color-background: #0f172a;
  --color-foreground: #f1f5f9;
  --color-primary: #3b82f6;
  --color-accent: #10b981;
}
```

## Building for Production

### Frontend
```bash
pnpm build
pnpm start
```

### Backend
```bash
cd spring-boot-backend
mvn clean package
java -jar target/employee-management-system-1.0.0.jar
```

## Troubleshooting

### Frontend Issues
- **Port 3000 already in use**: Change port with `pnpm dev -- -p 3001`
- **Hydration errors**: Clear `.next` folder and rebuild
- **API calls failing**: Ensure backend is running on port 8080

### Backend Issues
- **Port 8080 already in use**: Change in `application.properties` with `server.port=8081`
- **Database errors**: Ensure H2 database driver is in classpath (check pom.xml)
- **CORS errors**: Check CorsConfig.java allows your frontend origin

## Contributing

1. Create a feature branch: `git checkout -b feature/your-feature`
2. Commit changes: `git commit -m 'Add your feature'`
3. Push to branch: `git push origin feature/your-feature`
4. Submit a pull request

## License

MIT License - feel free to use this project for personal and commercial purposes.

## Support

For issues, questions, or feature requests, please open an issue on the repository.

---

**Happy Managing! 🚀**
