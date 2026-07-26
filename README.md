# Password Generator

A responsive React password generator built with Vite, Tailwind CSS, and Lucide React. The app helps users create strong, memorable, and customizable passwords with a clean interface and practical security feedback.

## Features

- Generate secure random passwords
- Choose password length from 8 to 50 characters
- Include uppercase letters, lowercase letters, numbers, and symbols
- Guarantee at least one character from every selected type
- Generate 10 passwords at once
- Copy any password to the clipboard
- Keep the last 10 generated passwords in history
- Regenerate passwords without changing settings
- Pronounceable password mode for easier-to-remember passwords
- Custom character set support
- Exclude ambiguous symbols such as `"`, `'`, `` ` ``, `\`, and `|`
- Avoid repeated characters when possible
- Password strength meter based on length, character variety, and entropy
- Estimated crack time and password stats
- Dark and light theme toggle
- Responsive layout for desktop, tablet, and mobile

## Tech Stack

- React
- Vite
- Tailwind CSS
- Lucide React
- Browser Clipboard API
- localStorage

## React Concepts Used

- `useState`
- `useEffect`
- `useMemo`
- `useCallback`
- Custom hooks
- Controlled form inputs
- Props and component composition
- Conditional rendering
- Array methods
- Utility functions

## Project Structure

```text
src/
├── components/
│   ├── PasswordDisplay.jsx
│   ├── PasswordOptions.jsx
│   ├── StrengthMeter.jsx
│   ├── PasswordHistory.jsx
│   ├── Stats.jsx
│   ├── ThemeToggle.jsx
│   └── GenerateButton.jsx
├── hooks/
│   └── usePasswordGenerator.js
├── utils/
│   ├── generatePassword.js
│   ├── calculateStrength.js
│   ├── entropy.js
│   └── crackTime.js
├── App.jsx
├── index.css
└── main.jsx
```

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

```bash
npm install
```

### Run The Development Server

```bash
npm run dev
```

Open the local URL shown in the terminal. By default, Vite usually runs on:

```text
http://localhost:5173/
```

### Build For Production

```bash
npm run build
```

### Preview The Production Build

```bash
npm run preview
```

## How It Works

The password generator uses a custom hook, `usePasswordGenerator`, to manage settings, generated passwords, history, copy state, and errors. Password creation logic lives in utility files so the UI stays focused on rendering controls and feedback.

Strength is calculated using a combination of:

- Password length
- Character variety
- Estimated entropy

This gives better feedback than relying on length alone.

## Notes

- Password history and theme preference are saved in `localStorage`.
- Clipboard copying uses `navigator.clipboard.writeText()` when available, with a fallback copy method.
- Custom character sets are treated as the allowed pool. If required character types are enabled, the custom set must contain at least one matching character for each selected type.
