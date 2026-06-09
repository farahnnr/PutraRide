# PutraRide - Student & Driver Carpooling Platform

A modern web application for student and driver registration and authentication, built with React and Tailwind CSS.

## Features

✨ **User Registration Module**
- Separate registration flows for students and drivers
- Student email validation
- Secure password creation with strength requirements
- Username validation
- Phone number validation
- Driver-specific fields (License & Vehicle Registration)

🔐 **Login Module**
- Secure username and password authentication
- "Remember me" functionality
- Password visibility toggle
- Forgot password support (placeholder)
- Demo credentials for testing

🎨 **Design**
- Corporate color theme (#96001E)
- Fully responsive design
- Modern UI with Tailwind CSS
- Smooth animations and transitions

## Corporate Color

**Primary Color:** #96001E

## Tech Stack

- **Frontend Framework:** React 18
- **Build Tool:** Vite
- **Styling:** Tailwind CSS
- **Language:** TypeScript
- **Package Manager:** npm

## Installation

1. Navigate to the project directory:
```bash
cd PutraRide
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── Registration.tsx    # Registration form component
│   ├── Login.tsx           # Login form component
│   └── UserTypeSelector.tsx # User type selection page
├── utils/
│   └── validation.ts       # Form validation utilities
├── App.tsx                 # Main application component
├── main.tsx                # Application entry point
└── index.css               # Global styles
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Validation Rules

### Email
- Must be a valid student/university email
- Examples: `student@university.edu`, `name@student.university.edu`

### Username
- 3-20 characters
- Can contain letters, numbers, underscores, and hyphens
- Examples: `john_doe`, `student-123`

### Password
- Minimum 8 characters
- At least one uppercase letter
- At least one lowercase letter
- At least one number
- At least one special character (!@#$%^&*)

### Phone Number
- Valid international format
- 10-15 characters

## Features by User Type

### Student
- Email-based registration
- Academic credentials verification
- Personal contact information

### Driver
- All student fields
- Additional vehicle information
  - Vehicle License Number
  - Vehicle Registration Number
- Enhanced security verification

## Demo Credentials

For testing login functionality:
- **Username:** `demo_user`
- **Password:** `Password123!`

## Future Enhancements

- [ ] Backend API integration
- [ ] Email verification
- [ ] Two-factor authentication
- [ ] Social login options
- [ ] Profile management
- [ ] Ride booking system
- [ ] Driver rating system
- [ ] Payment integration

## License

All rights reserved © 2024 PutraRide

## Support

For issues or questions, please contact the development team.
