# 📋 Job Application Tracker

> A modern, intuitive React application to track your job applications with style and efficiency.

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)

## 🌟 Features

### 🔐 **Secure Authentication System**

- **User Registration**: Create your personal account with name and secure credentials
- **Smart Login**: Secure username/password authentication
- **Puzzle-Based Password Reset**: Unique math puzzle verification for password recovery
- **Local Data Storage**: Your data stays private on your device

### 📊 **Comprehensive Application Tracking**

- **Multi-Status Tracking**: Submit → Screening → Interview → Feedback → Cleared/Rejected
- **Interview Round Management**: Track from initial screening to final rounds with custom options
- **Rich Feedback System**: Detailed notes for each application
- **Real-time Updates**: Instant status changes with auto-save

### 💼 **Professional Dashboard**

- **Clean, Modern Interface**: Beautifully designed with custom CSS and animations
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **Smart Organization**: Easy-to-read cards with all essential information
- **Excel Export**: Download your data for external use

## 🚀 Quick Start

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or higher)
- npm (comes with Node.js)

### Installation & Setup

1. **Clone the repository**

   ```bash
   git clone https://github.com/goutham0697/applications-tracker.git
   cd applications-tracker
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Start the development server**

   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### 🖥️ **For Non-Developers**

- **Windows**: Double-click `setup-windows.bat`
- **Mac/Linux**: Run `./setup-mac-linux.sh` in terminal

## 🛠️ **Technology Stack**

| Technology        | Purpose              | Version               |
| ----------------- | -------------------- | --------------------- |
| **React.js**      | Frontend Framework   | ^18.2.0               |
| **CSS3**          | Styling & Animations | Latest                |
| **Local Storage** | Data Persistence     | Browser API           |
| **Excel Export**  | Data Export          | Custom Implementation |

## 📂 **Project Structure**

```
src/
├── components/
│   ├── Dashboard.js     # Main dashboard with application cards
│   ├── Login.js         # Authentication system
│   └── TrackerForm.js   # New application form
├── utils/
│   └── excelExport.js   # Excel export functionality
├── App.js               # Main app component
├── app.css              # Custom styling
└── index.js             # App entry point
```

## 🎯 **Usage Guide**

### 1️⃣ **Getting Started**

1. **Sign Up**: Create your account with first name, last name, username, and secure password
2. **Login**: Use your credentials to access your personal dashboard

### 2️⃣ **Adding Applications**

1. Click **"Add New Application"**
2. Fill in job details (position, company, vendor, recruiter)
3. Track progress through multiple stages

### 3️⃣ **Managing Data**

- **Edit**: Click the edit button on any application
- **Delete**: Remove applications you no longer need
- **Export**: Download Excel file with all your data

## 🔒 **Privacy & Security**

- ✅ **100% Local Storage**: No data sent to external servers
- ✅ **Secure Password Reset**: Math puzzle verification
- ✅ **Data Persistence**: Survives browser restarts
- ✅ **Multi-User Support**: Different users, separate data

## 🙋‍♂️ **About the Developer**

**Goutham** - _Full Stack Developer_

- 🌐 Passionate about creating user-friendly applications
- 💼 Focus on modern web technologies and clean code
- 📧 Contact: [GitHub Profile](https://github.com/goutham0697)

---

**Made with ❤️ using React.js | © 2025 Goutham**

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
