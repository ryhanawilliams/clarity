# Clarity - Student Study Planner

A clean, distraction-free workspace for students to organize tasks, set study goals, and build healthy habits. Built with Next.js, React, and Tailwind CSS.

## Features

### 🗓️ Daily Planner
- **Time-blocking interface** - Drag and drop tasks into specific time slots
- **Visual schedule** - Clean, grid-based layout from 6 AM to 10 PM
- **Task management** - Easy task creation, editing, and completion tracking

### ✅ Task Management
- **Subject categorization** - Organize tasks by Math, Science, English, History
- **Priority levels** - High, Medium, Low priority with color coding
- **Due dates** - Set and track task deadlines
- **Tags** - Add custom tags for better organization
- **Drag & Drop** - Move tasks between time blocks and available tasks

### 🎯 Goal Tracking
- **Progress visualization** - Visual progress bars for each goal
- **Deadline tracking** - Countdown to goal completion
- **Categories** - Academic, Time, Reading, Skill-based goals
- **Weekly overview** - Track progress across multiple goal types

### 🔄 Habit Building
- **Daily/Weekly habits** - Set frequency for habit completion
- **Streak tracking** - Visual indicators for habit consistency
- **Categories** - Focus, Review, Health, Planning habits
- **Progress monitoring** - Track habit completion over time

### 🎨 Focus Mode
- **Distraction-free environment** - Hide unnecessary UI elements
- **Pomodoro timer** - Built-in 25/5 minute focus sessions
- **Notification control** - Mute/unmute notifications during study
- **Customizable settings** - Adjust focus mode preferences

### 📅 Calendar Integration
- **Google Calendar sync** - Connect your Google Calendar
- **Outlook integration** - Sync with Office 365/Outlook
- **Automatic task creation** - Convert calendar events to tasks
- **Deadline reminders** - Get notified of upcoming events

### ⚙️ Customization
- **Theme options** - Light, Dark, and Auto themes
- **Time format** - 12-hour or 24-hour display
- **Study preferences** - Customize study session durations
- **Notification settings** - Configure reminder preferences

## Tech Stack

- **Frontend**: Next.js 14, React 18, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **Icons**: Lucide React
- **Drag & Drop**: React Beautiful DnD
- **State Management**: React Hooks (useState, useEffect)
- **Fonts**: Inter (UI), Poppins (Display)

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd clarity-study-planner
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Building for Production

```bash
npm run build
npm start
```

## Project Structure

```
clarity/
├── app/                    # Next.js app directory
│   ├── dashboard/         # Main dashboard pages
│   │   ├── page.tsx      # Today view
│   │   ├── tasks/        # Tasks management
│   │   ├── habits/       # Habit tracking
│   │   ├── goals/        # Goal management
│   │   └── settings/     # User preferences
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/            # Reusable components
│   ├── DailyPlanner.tsx  # Main planner interface
│   ├── TaskList.tsx      # Task management
│   ├── HabitTracker.tsx  # Habit tracking
│   ├── GoalProgress.tsx  # Goal visualization
│   ├── FocusMode.tsx     # Focus mode controls
│   └── ...               # Other components
├── lib/                   # Utility functions
│   └── utils.ts          # Common utilities
├── public/                # Static assets
└── package.json           # Dependencies and scripts
```

## Key Components

### DailyPlanner
The core component featuring:
- Drag and drop task scheduling
- Time-block visualization
- Available tasks sidebar
- Real-time updates

### TaskList
Comprehensive task management with:
- Subject-based categorization
- Priority levels and due dates
- Filtering and sorting
- Bulk operations

### HabitTracker
Habit building system including:
- Streak tracking with visual indicators
- Category-based organization
- Progress monitoring
- Habit completion tracking

### GoalProgress
Goal visualization featuring:
- Progress bars and percentages
- Deadline countdowns
- Category organization
- Achievement tracking

## Customization

### Colors
The application uses a custom color palette defined in `tailwind.config.js`:
- **Primary**: Blue tones for main actions
- **Secondary**: Gray tones for UI elements
- **Accent**: Yellow tones for highlights
- **Success**: Green tones for positive actions

### Typography
- **Inter**: Primary font for UI elements
- **Poppins**: Display font for headings

### Components
All components use Tailwind CSS utility classes and can be easily customized by modifying the `globals.css` file.

## Future Enhancements

- [ ] **Authentication**: User accounts and data persistence
- [ ] **Backend Integration**: Supabase/Firebase integration
- [ ] **Mobile App**: React Native companion app
- [ ] **Analytics**: Study pattern insights and reports
- [ ] **Collaboration**: Study group features
- [ ] **AI Integration**: Smart task suggestions and scheduling
- [ ] **Offline Support**: PWA capabilities
- [ ] **Export/Import**: Data backup and sharing

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Inspired by Sunsama's clean, distraction-free interface
- Built with modern web technologies for optimal performance
- Designed with students' study needs in mind
- Focus on building healthy study habits and routines

---

**Built with ❤️ for students who want to study smarter, not harder.**
