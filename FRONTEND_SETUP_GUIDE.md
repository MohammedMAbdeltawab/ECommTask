# Angular Frontend Setup Guide

## Overview
This guide provides complete step-by-step instructions to set up and run the Angular frontend with the .NET backend for the E-Commerce application.

---

## Project Structure

```
EComm-master/
├── EComm.API/                  # Backend API
├── EComm.Application/          # Application layer
├── EComm.Domain/              # Domain models
├── EComm.Infrastructure/      # Data access
└── EComm.Frontend/            # Angular frontend
    └── ecomm-app/             # Angular application
```

---

## Step 1: Prerequisites

Ensure you have the following installed:

- **Node.js**: v20.17.0 or higher
- **npm**: v10.8.2 or higher
- **.NET SDK**: 8.0 or higher

To check your versions:
```bash
node --version
npm --version
dotnet --version
```

---

## Step 2: Navigate to Frontend Directory

```bash
cd /home/gad/Downloads/EComm-master/EComm.Frontend/ecomm-app
```

---

## Step 3: Install Dependencies

The Angular project has already been created. Install the required npm packages:

```bash
npm install
```

This will install:
- Angular 17
- Angular Router
- Angular Forms
- HttpClient
- All other dependencies

---

## Step 4: Configure API Endpoint

The frontend is configured to connect to the backend API at `http://localhost:5000/api`.

If your backend runs on a different port, update the API URL in:
**File**: `src/app/services/product.service.ts`

```typescript
private apiUrl = 'http://localhost:5000/api/products'; // Update port if needed
```

---

## Step 5: Start the Backend API

Open a **new terminal** and navigate to the backend directory:

```bash
cd /home/gad/Downloads/EComm-master/EComm.API
```

Run the backend API:

```bash
dotnet run
```

The API should start on `http://localhost:5000` (or `https://localhost:5001` for HTTPS).

**Note**: CORS is already configured in the backend to allow requests from any origin (see `Program.cs` lines 24-32).

---

## Step 6: Start the Angular Development Server

In your original terminal (in the frontend directory), start the Angular dev server:

```bash
cd /home/gad/Downloads/EComm-master/EComm.Frontend/ecomm-app
ng serve
```

Or use npm:
```bash
npm start
```

The Angular app will be available at: **http://localhost:4200**

---

## Step 7: Access the Application

Open your browser and navigate to:
```
http://localhost:4200
```

You should see the **E-Commerce Product Management** application with a header and navigation.

---

## Features Implemented

### 1. **Product List Page** (`/products`)
- Displays all products in a table
- Shows: ID, Name, Description, Price, Stock, Category
- Actions: View, Edit, Delete buttons for each product
- "Add New Product" button at the top

### 2. **Add Product Page** (`/products/new`)
- Form to create a new product
- Fields:
  - Product Name (required, min 2 characters)
  - Description (required)
  - Price (required, min 0)
  - Stock Quantity (required, min 0)
  - Category ID (required)
- Form validation with error messages
- Cancel button to return to product list

### 3. **Edit Product Page** (`/products/edit/:id`)
- Pre-populated form with existing product data
- Same validation as Add Product
- Update button to save changes

### 4. **API Integration**
All CRUD operations are implemented:
- **GET** `/api/products` - Get all products
- **GET** `/api/products/{id}` - Get product by ID
- **POST** `/api/products` - Create new product
- **PUT** `/api/products/{id}` - Update product
- **DELETE** `/api/products/{id}` - Delete product

---

## File Structure

### Components
```
src/app/components/
├── product-list/
│   ├── product-list.component.ts        # List logic
│   ├── product-list.component.html      # Table template
│   └── product-list.component.css       # Styling
└── product-form/
    ├── product-form.component.ts        # Form logic (Add/Edit)
    ├── product-form.component.html      # Form template
    └── product-form.component.css       # Styling
```

### Services
```
src/app/services/
└── product.service.ts                   # HTTP API calls
```

### Models
```
src/app/models/
└── product.model.ts                     # TypeScript interfaces
```

### Configuration
```
src/app/
├── app.routes.ts                        # Route configuration
├── app.config.ts                        # HTTP client setup
├── app.component.ts                     # Root component
├── app.component.html                   # App template with header
└── app.component.css                    # App styling
```

---

## Routing Configuration

The following routes are configured:

| Route                    | Component         | Purpose                |
|--------------------------|-------------------|------------------------|
| `/`                      | Redirect          | Redirects to `/products` |
| `/products`              | ProductListComponent | Display all products |
| `/products/new`          | ProductFormComponent | Add new product      |
| `/products/edit/:id`     | ProductFormComponent | Edit existing product |
| `/products/:id`          | ProductFormComponent | View product details |

---

## Backend API Endpoints

The backend provides the following endpoints:

| Method | Endpoint              | Description           |
|--------|-----------------------|-----------------------|
| GET    | `/api/product`        | Get all products      |
| GET    | `/api/product/{id}`   | Get product by ID     |
| POST   | `/api/product`        | Create new product    |
| PUT    | `/api/product/{id}`   | Update product        |
| DELETE | `/api/product/{id}`   | Delete product        |

---

## Testing the Integration

### 1. Start Both Servers
Make sure both backend (port 5000) and frontend (port 4200) are running.

### 2. Test Product List
- Navigate to `http://localhost:4200`
- You should see the product list page
- If there are products in the database, they will be displayed

### 3. Test Add Product
- Click "Add New Product" button
- Fill in the form fields
- Click "Create Product"
- You should be redirected to the product list with the new product

### 4. Test Edit Product
- Click "Edit" button on any product
- Modify the fields
- Click "Update Product"
- Changes should be saved and reflected in the list

### 5. Test Delete Product
- Click "Delete" button on any product
- Confirm the deletion
- Product should be removed from the list

---

## Troubleshooting

### CORS Errors
If you see CORS errors in the browser console:
- Ensure the backend is running
- Check that CORS is enabled in `EComm.API/Program.cs`
- Verify the `UseCors("AllowAll")` middleware is before `UseAuthorization()`

### Port Conflicts
If port 4200 is already in use:
```bash
ng serve --port 4201
```

If port 5000 is already in use for the backend, update it in:
- `EComm.API/Properties/launchSettings.json`
- `src/app/services/product.service.ts`

### Database Issues
If products aren't appearing:
- Check that the backend database is created (EComm.db)
- Verify the backend is running without errors
- Check the browser's Network tab for failed API calls

### Build Errors
If you encounter TypeScript errors:
```bash
npm install
ng build
```

---

## Development Commands

### Frontend (Angular)
```bash
# Start dev server
ng serve

# Build for production
ng build

# Run tests
ng test

# Generate new component
ng generate component components/my-component
```

### Backend (.NET)
```bash
# Run the API
dotnet run

# Build the project
dotnet build

# Run with watch mode (auto-reload)
dotnet watch run
```

---

## Summary of What Was Created

1. **Folder Structure**: Created `EComm.Frontend/ecomm-app/` directory
2. **Angular Project**: Initialized Angular 17 project with routing
3. **Models**: Created TypeScript interfaces for Product data
4. **Service**: Implemented ProductService with all CRUD operations
5. **Components**:
   - ProductListComponent: Display products in a table
   - ProductFormComponent: Add/Edit product form
6. **Routing**: Configured routes for navigation
7. **Styling**: Added CSS for clean, professional UI
8. **App Shell**: Created header with navigation
9. **HTTP Client**: Configured HttpClient for API calls
10. **CORS**: Verified backend CORS configuration

---

## Next Steps

1. **Add Category Management**: Create similar components for categories
2. **Add Authentication**: Implement user login/registration
3. **Improve UI**: Add Bootstrap or Angular Material
4. **Add Validation**: Enhance form validation
5. **Add Loading Indicators**: Show spinners during API calls
6. **Add Pagination**: Implement pagination for large product lists
7. **Add Search/Filter**: Add search and filter functionality
8. **Error Handling**: Improve error messages and handling

---

## Support

For issues or questions:
- Check browser console for errors
- Check backend terminal for API errors
- Verify all services are running
- Ensure database is properly initialized

---

**Created**: 2025-10-19
**Angular Version**: 17
**Backend**: .NET 8.0 with Clean Architecture
