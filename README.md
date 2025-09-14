# Task Manager

A comprehensive task management application built with Next.js, React, and Tailwind CSS. This application provides three main features: Timeline view, Task Sharing, and Reminders.

## Features

### 🕒 Timeline Page
- **Chronological Task View**: Visualize tasks in a timeline format with progress tracking
- **Task Management**: Create, edit, and update task status (pending, in-progress, completed)
- **Priority Levels**: Set task priorities (low, medium, high) with color coding
- **Due Date Tracking**: Visual timeline with due dates and status indicators
- **Interactive Timeline**: Click to mark tasks as completed or in-progress

### 🤝 Task Share Page
- **Collaborative Tasks**: Share tasks with team members via email
- **Real-time Comments**: Add comments and collaborate on shared tasks
- **Team Management**: Invite team members and manage collaborators
- **Status Updates**: Track progress across team members
- **Task Ownership**: Clear ownership and collaboration structure

### 🔔 Reminder Page
- **Smart Notifications**: Real-time clock display and upcoming reminder alerts
- **Priority-based Alerts**: Color-coded reminders based on priority levels
- **Recurring Reminders**: Set daily, weekly, or monthly recurring reminders
- **Overdue Tracking**: Visual indicators for overdue tasks
- **Time Management**: Precise due dates and times with 12-hour format display

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## Project Structure

```
task-manager/
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout with navigation
│   ├── page.tsx             # Home page with feature overview
│   ├── timeline/
│   │   └── page.tsx         # Timeline page component
│   ├── task-share/
│   │   └── page.tsx         # Task sharing page component
│   └── reminder/
│       └── page.tsx         # Reminders page component
├── components/
│   └── Navigation.tsx       # Navigation component
├── package.json
├── tailwind.config.js       # Tailwind CSS configuration
├── tsconfig.json           # TypeScript configuration
└── next.config.js          # Next.js configuration
```

## Technology Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: React Icons (Font Awesome 6)
- **Date Handling**: date-fns
- **State Management**: React useState hooks

## Key Features Implementation

### Timeline Page
- Visual timeline with connecting lines between tasks
- Status-based color coding (green for completed, blue for in-progress, gray for pending)
- Interactive task creation and editing forms
- Priority indicators with color-coded badges

### Task Share Page
- Collaborative task management with email-based sharing
- Real-time comment system
- Team member invitation system
- Status tracking across collaborators

### Reminder Page
- Live clock display with current time
- Smart categorization (overdue, upcoming, completed)
- Recurring reminder support
- Priority-based visual indicators

## Customization

### Styling
The application uses Tailwind CSS with custom color schemes defined in `tailwind.config.js`. You can customize:
- Primary colors (blue theme)
- Secondary colors (gray theme)
- Component styles in `globals.css`

### Adding New Features
- Create new pages in the `app/` directory
- Add navigation items in `components/Navigation.tsx`
- Extend the existing data models for new functionality

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).