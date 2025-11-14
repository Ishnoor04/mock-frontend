# Product Search and Filtering Application

A modern, responsive product search and filtering application built with React, TypeScript, and Tailwind CSS. This application allows users to search, filter, and sort products from the FakeStoreAPI.

## Features

- **Product Listing**: Display products with name, description, price, and images
- **Search Functionality**: Real-time search by product name or description
- **Category Filters**: Filter products by multiple categories using checkboxes
- **Price Range Filter**: Filter products by minimum and maximum price
- **Sorting Options**: Sort products by:
  - Price: Low to High
  - Price: High to Low
  - Rating: Low to High
  - Rating: High to Low
  - Name: A to Z
  - Name: Z to A
- **Responsive Design**: Fully responsive layout that works on desktop and mobile devices
- **No Results State**: Clear messaging when no products match the search/filter criteria
- **Loading States**: Loading spinner while fetching products
- **Error Handling**: Error messages with retry functionality

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory:
```bash
cd assignment
```

2. Install dependencies:
```bash
npm install
```

### Running the Application

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173` (or the port shown in your terminal).

### Building for Production

Build the application for production:
```bash
npm run build
```
