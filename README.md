# 📧 shadcn/ui Email Demo

A complete, fully-functional email editor implementation built with React 19, TypeScript 5, Vite, and shadcn/ui components.

## Features

✅ **Email Editor**
- Rich email subject and body input
- Support for multiple recipients (To, CC, BCC)
- Recipient management with easy add/remove interface
- Real-time validation feedback

✅ **Email Preview**
- Real-time HTML preview rendering
- Responsive design preview (Desktop/Mobile modes)
- Live HTML code view
- Email metadata display (From, To, CC, Subject)

✅ **Email Templates**
- Pre-built template library (Welcome, Newsletter, Notification, Promotion)
- One-click template application
- Easy template customization

✅ **Draft Management**
- Auto-save drafts to browser localStorage
- View and load previous drafts
- Delete individual drafts or clear all at once
- Draft timestamp tracking

✅ **Export & Send**
- Export email as standalone HTML file
- Send email simulation with success/failure states
- Visual feedback for email operations
- Success/error notifications

✅ **Undo/Redo**
- Full undo/redo history (50-item buffer)
- Visual indicators for undo/redo availability
- Smooth state management

## Technology Stack

- **Framework**: React 19 with TypeScript 5
- **Build Tool**: Vite 7
- **UI Components**: shadcn/ui (built on Radix UI)
- **Styling**: Tailwind CSS v4
- **State Management**: React Hooks with custom hooks
- **Development**: ESLint, TypeScript strict mode

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── components/
│   ├── ui/                    # shadcn/ui components
│   ├── EmailEditor.tsx        # Email editing panel
│   └── EmailPreview.tsx       # Email preview panel
├── hooks/
│   ├── useDraft.ts           # Draft management hook
│   └── useHistory.ts         # Undo/redo hook
├── types/
│   └── email.ts              # Email data types
├── data/
│   └── templates.ts          # Email templates
├── lib/
│   └── utils.ts              # Utility functions
├── App.tsx                    # Main application
├── main.tsx                   # Entry point
└── index.css                  # Global styles
```

## Key Components

### EmailEditor
Handles all email composition features:
- Subject line input
- Body text editor with HTML support
- Recipient management (To, CC, BCC)
- Template selection

### EmailPreview
Shows real-time preview of the email:
- Desktop/Mobile view switching
- HTML rendering
- Raw HTML code view

### Hooks
- `useDraft`: Manages email drafts with localStorage persistence
- `useHistory`: Implements undo/redo with circular buffer management

## Features in Detail

### Draft System
Emails are automatically saved to browser localStorage:
- Current draft is restored on page load
- Full draft history is maintained
- Each draft has a timestamp

### Export Functionality
Emails can be exported as standalone HTML files:
- Complete HTML structure with styles
- Recipient information included
- Ready to send via email clients

### Template System
Pre-built templates for common email types:
- Welcome emails
- Newsletters
- Notifications
- Promotional content

## Browser Support

Works in all modern browsers with:
- ES2022 JavaScript support
- localStorage API support
- DOM APIs

## Performance

- Vite instant HMR during development
- Tree-shaken production builds (~107KB gzipped)
- Optimized CSS (~4.7KB gzipped)
- Lazy-loaded components with code splitting

## Development Notes

- All components follow shadcn/ui design patterns
- Uses React hooks exclusively (no class components)
- Full TypeScript support with strict mode enabled
- Path aliasing via `@/` for clean imports
- Tailwind CSS design system with CSS variables

## Future Enhancements

- Rich text editor integration
- Email scheduling
- Template builder/editor
- Email sending integration (SMTP)
- Email history/analytics
- Markdown support

## License

MIT
