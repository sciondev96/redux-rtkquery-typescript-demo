# README

## 🚀 Features

### Bot Management

- **DataTable with Filtering**: View all bots in a sortable, filterable table
- **Add New Bots**: Form to create new bots with validation
- **Redux State Management**: Centralized state management for filters
- **API Integration**: RTK Query for efficient data fetching and caching

### Ticket Management

- **Tabbed Interface**: Main tab shows all tickets in a DataTable
- **Dynamic Detail Tabs**: Click "View Details" to open ticket details in new tabs
- **Real-time Data**: Automatic data fetching when switching between tabs

## 📁 Project Structure

```
src/
├── pages/              # Main page components
│   ├── BotView.tsx     # Bot management interface
│   └── TicketView.tsx  # Ticket management interface
├── routes/             # Routing configuration
│   └── MainRoutes.tsx  # Main application routes
├── store/              # Redux store and slices
│   ├── store.tsx       # Main Redux store configuration
│   ├── botSlice.tsx    # Bot filter state management
│   ├── botApiSlice.tsx # Bot API endpoints
│   └── ticketApiSlice.tsx # Ticket API endpoints
└── server.js           # Express.js backend server
```

## 📊 API Endpoints

### Bot Endpoints

- `GET /api/bots` - Get all bots (supports filtering)
- `POST /api/bots` - Create a new bot

### Ticket Endpoints

- `GET /api/tickets` - Get all tickets
- `GET /api/tickets/:ticketId` - Get specific ticket details

## 🔧 Configuration

### Redux Store

The application uses Redux Toolkit with RTK Query for efficient state management:

- **botSlice**: Manages bot filter state
- **botApiSlice**: Handles bot API calls
- **ticketApiSlice**: Handles ticket API calls
- **store**: Combines all slices and configures middleware

## 🔄 Data Flow

1. **Bot Management**:

   - User interacts with DataTable filters
   - Redux state updates
   - RTK Query fetches filtered data
   - UI updates with new data

2. **Ticket Management**:
   - User clicks "View Details" on a ticket
   - New tab opens with ticket ID
   - RTK Query fetches ticket details
   - Details displayed in the new tab

## Run

1. npm run start - Application starts up at localhost:3000
2. npm run server:dev - Express server starts up at localhost:3001

## Router

1. http://localhost:3000/bots - **Bot View**
2. http://localhost:3000/tickets - **Ticket View**
