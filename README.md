# Otsukare (お疲れ様) - Japanese SRS Learning App

A modern Japanese language learning application featuring spaced repetition (SRS) for mastering hiragana and katakana.

## Features

- 🧠 **Spaced Repetition Algorithm**: Scientifically-proven learning method
- 📝 **Multiple Exercise Types**: Multiple choice and written response
- 📊 **Progress Tracking**: Visual feedback on your learning journey
- 🌙 **Dark Mode**: Easy on the eyes for extended study sessions
- 📱 **Mobile-First**: Responsive design works on all devices
- 🎯 **No Signup Required**: Start learning immediately

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Fonts**: Inter (body), Noto Sans JP (Japanese)
- **Deployment**: Railway (Docker + nginx)

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Test production build
npm start
```

Visit [http://localhost:3000](http://localhost:3000)

## Deployment

Built as a static Next.js export served via nginx. Configured for Railway deployment at `/projects/otsukare/`.

```bash
# Build Docker image
docker build -t otsukare-next .

# Run locally with Docker
docker run -p 8080:8080 -e PORT=8080 otsukare-next
```

## SRS Algorithm

The app implements a simplified Leitner-style SRS system:

- **Levels**: Each kana character has a level (0-∞) tracking mastery
- **Tokens**: Accumulate tokens for correct answers, lose tokens for incorrect
- **Weighted Selection**: Lower-level items appear more frequently (weight = (max_level - level + 1)³)
- **New Items**: 10% chance of introducing completely new characters

## Data

Kana data converted from the original Flask app's Excel files:
- 105 hiragana characters (basic, medium, hard)
- 105 katakana characters (basic, medium, hard)

## License

MIT License - see original Flask app for attribution

## Credits

Built by Nick Jenkins for the MODERNIZATION.md plan. 
Original Flask app created 2021 for Masters in Educational Technologies.
