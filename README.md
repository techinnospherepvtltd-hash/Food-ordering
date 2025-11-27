# Campus Canteen Food Ordering System

A complete full-stack food ordering system built with Next.js, React, MySQL, and Express.js. Features a beautiful, responsive UI for customers and a comprehensive admin panel for managing orders and menu items.

## Features

### Customer Features
- **Browse Menu**: View food items organized by categories with high-quality images
- **Shopping Cart**: Add items to cart with quantity selection
- **Order Placement**: Complete checkout with customer details and order preferences
- **Order Tracking**: Track order status using phone number
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

### Admin Features
- **Dashboard Overview**: Real-time statistics and metrics
- **Order Management**: View, update, and manage incoming orders
- **Menu Management**: Add, edit, and toggle availability of food items
- **Order Status Updates**: Update orders through different stages (pending → confirmed → preparing → ready → completed)

## Technology Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS v4** - Styling and responsive design
- **Shadcn/ui** - UI component library
- **Zustand** - State management for cart
- **Lucide React** - Icons

### Backend
- **Next.js API Routes** - Server-side API endpoints
- **MySQL** - Database
- **mysql2** - Database driver

## Database Schema

The system uses MySQL with the following main tables:
- `categories` - Food categories (Appetizers, Main Course, etc.)
- `food_items` - Menu items with prices, descriptions, and images
- `orders` - Customer orders with status tracking
- `order_items` - Individual items within each order
- `customers` - Customer information
- `admin_users` - Admin authentication

## Getting Started

### Prerequisites
- Node.js 18+ 
- MySQL 8.0+
- npm or yarn

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone <repository-url>
   cd food-ordering-system
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   \`\`\`env
   DB_HOST=localhost
   DB_USER=root
   DB_PASSWORD=your_mysql_password
   DB_NAME=food_ordering_system
   \`\`\`

4. **Set up the database**
   - Create a MySQL database named `food_ordering_system`
   - Run the SQL scripts in the `scripts/` folder:
     \`\`\`bash
     # Run these SQL files in your MySQL client
     scripts/01-create-database.sql
     scripts/02-seed-data.sql
     \`\`\`

5. **Start the development server**
   \`\`\`bash
   npm run dev
   \`\`\`

6. **Access the application**
   - Customer interface: http://localhost:3000
   - Admin panel: http://localhost:3000/admin
   - Order tracking: http://localhost:3000/track

## Usage

### For Customers
1. Browse the menu by categories
2. Add items to your cart
3. Proceed to checkout and fill in your details
4. Choose dine-in or takeaway
5. Place your order and receive confirmation
6. Track your order status using your phone number

### For Administrators
1. Access the admin panel at `/admin`
2. View dashboard statistics
3. Manage incoming orders and update their status
4. Add/edit menu items and toggle availability
5. Monitor customer orders in real-time

## API Endpoints

### Public Endpoints
- `GET /api/categories` - Get all food categories
- `GET /api/food-items` - Get all available food items
- `POST /api/orders` - Create a new order
- `GET /api/orders?phone=xxx` - Track orders by phone number
- `GET /api/orders/[id]` - Get specific order details

### Admin Endpoints
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/orders` - Get all orders for management
- `PATCH /api/admin/orders/[id]` - Update order status
- `GET /api/admin/food-items` - Get all food items for management
- `PATCH /api/admin/food-items/[id]` - Update food item availability

## Customization

### Adding New Food Items
1. Use the admin panel to add items through the UI, or
2. Insert directly into the `food_items` table in MySQL

### Styling
- Modify `app/globals.css` for global styles
- Update Tailwind classes in components for design changes
- The color scheme uses CSS custom properties for easy theming

### Database
- Add new tables by creating migration scripts in the `scripts/` folder
- Update TypeScript interfaces in `lib/db.ts` for new data structures

## Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms
- Ensure your hosting platform supports Node.js and MySQL
- Set up environment variables
- Run database migrations
- Deploy the application

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

For support or questions, please open an issue in the repository or contact the development team.
