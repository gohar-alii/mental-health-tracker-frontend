# Mental Health Tracker - Frontend

A modern, responsive React application for tracking and visualizing mental health metrics. This frontend application provides an intuitive interface for users to log their daily mental health data, view comprehensive analytics, and monitor trends over time.

![React](https://img.shields.io/badge/React-19.1.0-61DAFB?logo=react)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.5-7952B3?logo=bootstrap)
![Chart.js](https://img.shields.io/badge/Chart.js-4.4.8-FF6384?logo=chart.js)
![License](https://img.shields.io/badge/license-MIT-blue)

## 📋 Table of Contents

- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Getting Started](#-getting-started)
- [Project Structure](#-project-structure)
- [Key Components](#-key-components)
- [Authentication](#-authentication)
- [API Integration](#-api-integration)
- [Real-time Features](#-realtime-features)
- [Data Visualization](#-data-visualization)
- [Environment Variables](#-environment-variables)
- [Available Scripts](#-available-scripts)
- [Deployment](#-deployment)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### 🔐 User Authentication
- **JWT-based authentication** with secure token management
- **Google OAuth 2.0 integration** for seamless social login
- **Protected routes** with automatic redirection for unauthorized access
- **Persistent login state** across browser sessions
- **Secure logout** with complete token cleanup

### 📝 Daily Logging Interface
- **Comprehensive form** for tracking daily mental health metrics
- **Mood rating** (1-5 scale) with intuitive visual interface
- **Anxiety level tracking** (1-5 scale)
- **Sleep monitoring** including hours, quality, and disturbances
- **Stress level assessment** (1-5 scale)
- **Physical activity tracking** (type and duration)
- **Social interaction monitoring** (0-5 scale)
- **Symptom logging** for depression and anxiety
- **Personal notes** for reflections and observations
- **Update existing logs** for the same day

### 📊 Data Visualization & Analytics
- **Interactive charts** built with Chart.js
- **Mood trend analysis** with time-based filtering
- **Anxiety level patterns** visualization
- **Sleep quality tracking** with detailed metrics
- **Multi-timeframe analysis** (weekly, monthly views)
- **Real-time data updates** via WebSocket connections
- **Responsive charts** that adapt to all screen sizes

### 🔄 Real-time Features
- **Live data synchronization** with backend server
- **Automatic chart updates** when new data is added
- **WebSocket connection management** with automatic reconnection
- **Real-time notifications** for data updates
- **Connection status indicators** for user awareness

### 🎨 User Experience
- **Fully responsive design** optimized for mobile, tablet, and desktop
- **Intuitive navigation** with clear user flows
- **Loading states** and comprehensive error handling
- **Toast notifications** for user feedback
- **Smooth animations** powered by Framer Motion
- **Accessible interface** with proper ARIA labels and keyboard navigation

## 🏗️ Tech Stack

### Core Framework
- **React 19.1.0** - UI library with functional components and hooks
- **React DOM 19.1.0** - DOM rendering
- **React Router DOM 7.5.0** - Client-side routing

### UI & Styling
- **React Bootstrap 2.10.9** - Bootstrap components for React
- **Bootstrap 5.3.5** - CSS framework for responsive design
- **React Icons 5.5.0** - Comprehensive icon library
- **Framer Motion 12.6.3** - Production-ready motion library

### Data Visualization
- **Chart.js 4.4.8** - Powerful charting library
- **React-ChartJS-2 5.3.0** - React wrapper for Chart.js

### HTTP & Real-time Communication
- **Axios 1.8.4** - Promise-based HTTP client
- **Socket.IO Client 4.8.1** - Real-time bidirectional event-based communication

### Authentication & Security
- **jwt-decode 4.0.0** - JWT token decoding utility

### Utilities
- **date-fns 4.1.0** - Modern JavaScript date utility library
- **React Toastify 11.0.5** - Beautiful toast notifications

### Development & Testing
- **React Scripts 5.0.1** - Create React App build tools
- **@testing-library/react** - React testing utilities
- **@testing-library/jest-dom** - Custom Jest matchers
- **@testing-library/user-event** - User interaction testing
- **Web Vitals 2.1.4** - Performance monitoring

## 🚀 Getting Started

### Prerequisites
- **Node.js** (v16 or higher recommended)
- **npm** or **yarn** package manager
- Backend API server running (see backend repository for setup)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/gohar-alii/mental-health-tracker-frontend.git
   cd mental-health-tracker-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   Create a `.env` file in the root directory:
   ```env
   REACT_APP_API_URL=http://localhost:5000/api
   REACT_APP_GOOGLE_CLIENT_ID=your-google-client-id
   REACT_APP_SOCKET_URL=http://localhost:5000
   ```

4. **Start the development server**
   ```bash
   npm start
   ```
   The application will open at [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
mental-health-tracker-frontend/
├── public/
│   ├── index.html          # Main HTML template
│   ├── favicon.ico         # Application favicon
│   ├── manifest.json       # PWA manifest
│   ├── robots.txt          # SEO robots file
│   └── logo*.png           # Application logos
├── src/
│   ├── components/
│   │   ├── AnxietyChart.jsx    # Anxiety level visualization component
│   │   ├── AuthSuccess.jsx     # OAuth success callback handler
│   │   ├── LoginForm.jsx       # User authentication form component
│   │   ├── MoodChart.jsx       # Mood trend visualization component
│   │   ├── Navbar.jsx          # Navigation bar component
│   │   ├── PrivateRoute.jsx    # Protected route wrapper component
│   │   └── SleepChart.jsx      # Sleep pattern visualization component
│   ├── contexts/
│   │   └── AuthContext.jsx     # Authentication context provider
│   ├── pages/
│   │   ├── DailyLogForm.jsx    # Daily log entry form page
│   │   ├── Login.jsx           # Login page component
│   │   └── Trends.jsx          # Analytics and trends page
│   ├── services/
│   │   ├── api.js              # HTTP API client configuration
│   │   ├── auth.js             # Authentication utility functions
│   │   └── websocket.js        # WebSocket service for real-time updates
│   ├── App.js                  # Main application component
│   ├── index.js                # Application entry point
│   └── styles.css              # Global styles and custom CSS
├── .gitignore                  # Git ignore rules
├── package.json                # Dependencies and scripts
└── README.md                   # Project documentation
```

## 🔑 Key Components

### Pages

#### Login Page (`src/pages/Login.jsx`)
- Google OAuth authentication button
- Clean and minimal login interface
- Handles authentication state

#### Daily Log Form (`src/pages/DailyLogForm.jsx`)
- Comprehensive form for daily mental health metrics
- Form validation and error handling
- Ability to update existing daily logs
- Date selection and automatic date population

#### Trends Page (`src/pages/Trends.jsx`)
- Interactive charts for mood, anxiety, and sleep
- Time range filtering (weekly, monthly)
- Real-time data updates via WebSocket
- Connection status indicators

### Components

#### MoodChart (`src/components/MoodChart.jsx`)
- Line chart showing mood trends over time
- Smooth gradient fill
- Responsive design

#### AnxietyChart (`src/components/AnxietyChart.jsx`)
- Bar chart displaying anxiety level patterns
- Color-coded severity levels
- Interactive tooltips

#### SleepChart (`src/components/SleepChart.jsx`)
- Multi-metric sleep quality visualization
- Hours and quality tracking
- Disturbance indicators

#### Navbar (`src/components/Navbar.jsx`)
- Responsive navigation bar
- User authentication state display
- Navigation links for authenticated users
- Logout functionality

#### PrivateRoute (`src/components/PrivateRoute.jsx`)
- Route protection wrapper
- Authentication check
- Automatic redirection for unauthorized access

### Contexts

#### AuthContext (`src/contexts/AuthContext.jsx`)
- Global authentication state management
- User information provider
- Login and logout functions
- Authentication status checks

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication with Google OAuth integration.

### Authentication Flow
1. User clicks "Continue with Google"
2. Redirected to Google OAuth consent screen
3. Upon successful authentication, receives JWT token
4. Token stored in localStorage
5. Token automatically attached to API requests via Axios interceptors
6. Protected routes check authentication status

### Protected Routes
Routes requiring authentication are wrapped with the `PrivateRoute` component, which:
- Checks for valid JWT token
- Verifies user authentication status
- Redirects to login if unauthenticated
- Renders protected content if authenticated

## 🔌 API Integration

### HTTP API Client (`src/services/api.js`)
- Axios instance configured with base URL
- Automatic JWT token attachment to requests
- Global error handling
- Automatic logout on 401 responses

### API Endpoints (Expected)
- `GET /api/auth/me` - Get current user information
- `POST /api/logs` - Create new daily log
- `GET /api/logs` - Fetch logs with filters
- `PUT /api/logs/:id` - Update existing log
- `GET /api/auth/google` - Initiate Google OAuth

## 🔄 Real-time Features

### WebSocket Integration (`src/services/websocket.js`)
- Socket.IO client connection
- Automatic reconnection on disconnect
- User-specific subscriptions
- Real-time log update events
- Connection status monitoring

### Real-time Updates
- Charts automatically update when new logs are created
- Live connection status indicator
- Manual reconnection option
- Update counter for real-time events

## 📊 Data Visualization

### Chart Types
1. **Mood Chart** - Line chart showing mood trends
2. **Anxiety Chart** - Bar chart displaying anxiety levels
3. **Sleep Chart** - Multi-metric sleep visualization

### Chart Features
- Responsive design
- Interactive tooltips
- Time-based filtering
- Smooth animations
- Custom color schemes

## ⚙️ Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
# Backend API base URL
REACT_APP_API_URL=http://localhost:5000/api

# Google OAuth Client ID (optional if using OAuth)
REACT_APP_GOOGLE_CLIENT_ID=your-google-client-id

# WebSocket server URL
REACT_APP_SOCKET_URL=http://localhost:5000
```

## 📜 Available Scripts

In the project directory, you can run:

### `npm start`
Runs the app in development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm run build`
Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

### `npm test`
Launches the test runner in interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run eject`
**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time.

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

This creates an optimized production build in the `build` folder.

### Deployment Options

#### Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`
4. Add environment variables in Netlify dashboard
5. Deploy!

#### Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts
4. Add environment variables in Vercel dashboard

#### AWS S3 + CloudFront
1. Build the project: `npm run build`
2. Upload `build` folder contents to S3 bucket
3. Configure CloudFront distribution
4. Set up environment variables in CloudFront

#### GitHub Pages
1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "homepage": "https://gohar-alii.github.io/mental-health-tracker-frontend",
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d build"
   }
   ```
3. Deploy: `npm run deploy`

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Follow coding standards**
   - Use functional components with hooks
   - Maintain responsive design principles
   - Add proper error handling
   - Include accessibility features
4. **Write tests** for new components and features
5. **Test WebSocket functionality** thoroughly
6. **Test on multiple devices** and browsers
7. **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
8. **Push to the branch** (`git push origin feature/AmazingFeature`)
9. **Open a Pull Request**

### Code Style Guidelines
- Use functional components with React Hooks
- Follow React best practices and patterns
- Maintain consistent code formatting
- Add comments for complex logic
- Use meaningful variable and function names
- Ensure responsive design on all components

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👤 Author

**Gohar Ali**
- GitHub: [@gohar-alii](https://github.com/gohar-alii)
- Email: gorry445@gmail.com

## 🙏 Acknowledgments

- React team for the amazing framework
- Chart.js for powerful data visualization
- Bootstrap for responsive design components
- Socket.IO for real-time communication capabilities
- All contributors and users of this application

---

**Note**: This application requires a backend API server to function properly. Make sure the backend is running and properly configured before starting the frontend application.
