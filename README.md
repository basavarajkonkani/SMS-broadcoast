# SMS Broadcast Platform

A complete SMS broadcasting web application for sending bulk SMS messages to organized contact groups.

## 🚀 Features

### ✅ Authentication
- Admin login with JWT-based authentication
- Protected routes and secure logout
- Session management

### ✅ Contact Management
- Add contacts with name and phone number
- Edit and delete contacts
- Assign contacts to multiple groups
- Phone number validation
- Prevent duplicate contacts

### ✅ Group Management
- Create and manage contact groups
- Edit group details (name, description)
- Delete groups
- View contact count per group

### ✅ SMS Broadcasting
- Compose SMS messages (up to 480 characters)
- Character counter
- Select one or multiple groups
- Preview message and recipient count
- Send SMS to all contacts in selected groups
- Real-time sending status

### ✅ SMS Engine
- **MOCK Mode**: Simulate SMS sending (no cost, for testing)
- **PRODUCTION Mode**: Ready for real SMS gateway integration
- Configurable via environment variables
- Error handling and retry logic

### ✅ Logs & History
- View all sent messages
- Message status tracking (delivered, partial, failed)
- Detailed delivery logs per contact
- Filter and search capabilities

## 🛠️ Technology Stack

**Backend:**
- Node.js + Express.js
- MongoDB with Mongoose
- JWT Authentication
- Input validation with express-validator
- Rate limiting and security middleware

**Frontend:**
- React.js with modern hooks
- React Router for navigation
- Axios for API calls
- React Hot Toast for notifications
- Clean, responsive UI

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (running locally or connection string)
- npm or yarn package manager

## 🚀 Quick Start

### 1. Clone and Install

```bash
git clone <repository-url>
cd school-comm-platform

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Configure Environment

Create `backend/.env` file:

```env
PORT=5001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
MONGODB_URI=mongodb://localhost:27017/sms_broadcast
JWT_SECRET=your-secret-key-here
JWT_EXPIRES_IN=7d
SMS_MODE=MOCK
```

### 3. Setup Database

```bash
cd backend
npm run setup-admin
```

This creates an admin user with credentials:
- **Email**: admin@sms.com
- **Password**: admin123

### 4. Start the Application

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 5. Access the Application

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5001
- **Login**: Use admin@sms.com / admin123

## 📱 SMS Configuration

### Mock Mode (Default)
- Set `SMS_MODE=MOCK` in `.env`
- Simulates SMS sending without actual delivery
- Perfect for testing and development
- No costs incurred

### Production Mode
- Set `SMS_MODE=PRODUCTION` in `.env`
- Requires SMS gateway integration (Twilio, AWS SNS, etc.)
- Update `backend/src/services/smsService.js` with your provider

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `GET /api/auth/me` - Get current user

### Contacts
- `GET /api/contacts` - List all contacts
- `POST /api/contacts` - Create contact
- `PUT /api/contacts/:id` - Update contact
- `DELETE /api/contacts/:id` - Delete contact

### Groups
- `GET /api/groups` - List all groups
- `POST /api/groups` - Create group
- `PUT /api/groups/:id` - Update group
- `DELETE /api/groups/:id` - Delete group

### Messages
- `GET /api/messages/recipient-count` - Get recipient count
- `POST /api/messages/send` - Send SMS
- `GET /api/messages` - List sent messages
- `GET /api/messages/:id` - Get message details

### Dashboard
- `GET /api/dashboard/stats` - Get dashboard statistics

## 🧪 Testing the Application

### 1. Login
- Navigate to http://localhost:3000
- Login with admin@sms.com / admin123

### 2. Create Test Data
- Go to **Groups** → Create a test group
- Go to **Contacts** → Add test contacts with phone numbers
- Assign contacts to your test group

### 3. Send Test SMS
- Go to **Send SMS**
- Write a test message
- Select your test group
- Click "Send SMS"
- Check **Logs** to see delivery status

### 4. View Results
- Go to **Logs** to see sent messages
- Click "View Details" to see individual delivery status
- Dashboard shows overall statistics

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Rate limiting on API endpoints
- Input validation and sanitization
- CORS protection
- Helmet security headers

## 📊 Dashboard Statistics

The dashboard displays:
- Total contacts count
- Total groups count
- Total SMS sent
- SMS sent this month
- Recent message history

## 🚨 Error Handling

The application includes comprehensive error handling:
- Frontend toast notifications for user feedback
- Backend validation with detailed error messages
- SMS delivery failure tracking
- Graceful degradation for network issues

## 🔧 Customization

### Adding SMS Providers

Edit `backend/src/services/smsService.js`:

```javascript
async _sendProductionSms(phoneNumber, message) {
  // Add your SMS provider integration here
  // Examples: Twilio, AWS SNS, Nexmo, etc.
}
```

### UI Customization

Edit `frontend/src/styles/global.css` to customize:
- Colors and themes
- Layout and spacing
- Component styling

## 📝 Project Structure

```
school-comm-platform/
├── backend/
│   ├── src/
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── middleware/      # Auth & validation
│   │   └── scripts/         # Setup scripts
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React context
│   │   ├── services/        # API services
│   │   └── styles/          # CSS styles
│   └── package.json
└── README.md
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Ensure MongoDB is running: `brew services start mongodb-community`
- Check connection string in `.env`

### Port Conflicts
- Backend default: 5001
- Frontend default: 3000
- Change ports in respective config files if needed

### SMS Not Sending
- Check `SMS_MODE` in `.env`
- Verify contacts have valid phone numbers
- Check logs for detailed error messages

## 📄 License

This project is licensed under the MIT License.

## 🤝 Support

For issues and questions:
1. Check the troubleshooting section
2. Review error messages in browser console
3. Check backend logs for detailed errors
4. Ensure all dependencies are installed correctly

---

**Ready to broadcast!** 📱✨