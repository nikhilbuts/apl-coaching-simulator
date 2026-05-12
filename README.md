# 🏏 APL Coaching Simulator

> **Agent Premier League — Challenge 1**
> Real-time cricket coaching decisions. Compare your tactics with the captain. Win the leaderboard.

---

## 🏗️ Architecture

```
apl-coaching-simulator/
├── frontend/          # Next.js 14 + TypeScript + Tailwind
└── backend/           # Node.js + Socket.io + Supabase
```

### Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14 (App Router), TypeScript, Tailwind CSS |
| Real-time | Socket.io (client + server) |
| Backend | Node.js, Express, Socket.io |
| Database | Supabase (PostgreSQL + Realtime) |
| State | Zustand |
| Animations | Framer Motion |

---

## 🚀 Quick Start

### 1. Clone & Install

```bash
git clone https://github.com/your-org/apl-coaching-simulator
cd apl-coaching-simulator

# Backend
cd backend && npm install

# Frontend
cd ../frontend && npm install
```

### 2. Environment Setup

**Backend** — create `backend/.env`:
```env
PORT=3001
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_KEY=your_service_key
```

**Frontend** — create `frontend/.env.local`:
```env
NEXT_PUBLIC_SOCKET_URL=http://localhost:3001
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 3. Supabase Setup

Run the SQL in `backend/supabase/schema.sql` in your Supabase SQL editor.

### 4. Run

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🎮 How It Works

1. **Join** — Enter your name, pick a team to coach
2. **Decide** — Every over, you get 20 seconds to:
   - Set your field placement (drag fielders on the pitch)
   - Choose your next bowler
3. **Compare** — See what the actual captain did vs your call
4. **Score** — Tactical merit engine scores your decision using historical data:
   - Matchup analysis (bowler vs batsman history)
   - Field optimization for current batsman's weak zones
   - Pressure index (required run rate, wickets in hand)
5. **Leaderboard** — Real-time ranking of all fans competing live

---

## 📊 Scoring Engine

Each decision is scored out of **100 tactical points**:

| Factor | Weight | Description |
|--------|--------|-------------|
| Bowler Matchup | 30pts | Historical wicket % of bowler vs batsman type |
| Field Placement | 25pts | Coverage of batsman's scoring zones |
| Pressure Read | 20pts | Right call given game situation |
| Economy Defense | 15pts | Predicted run-saving vs conceding |
| Captain Match | 10pts bonus | Exactly matched the captain's call |

---

## 🔌 Socket Events

### Client → Server
| Event | Payload | Description |
|-------|---------|-------------|
| `join_match` | `{ userId, name, matchId }` | Join a live match room |
| `submit_decision` | `{ fieldPlacement, bowler, overId }` | Submit tactical decision |

### Server → Client
| Event | Payload | Description |
|-------|---------|-------------|
| `match_state` | `MatchState` | Full current match state |
| `over_starting` | `{ overId, battingTeam, bowlingTeam }` | New over window opens |
| `decision_window_open` | `{ secondsLeft, overId }` | 20s decision timer starts |
| `decision_window_closed` | `{ overId }` | Window closed, captain's call revealed |
| `captain_decision` | `CaptainDecision` | What the captain actually did |
| `score_update` | `UserScore` | Your updated tactical score |
| `leaderboard_update` | `LeaderboardEntry[]` | Real-time leaderboard |

---

## 📁 Project Structure

```
frontend/src/
├── app/
│   ├── page.tsx              # Landing / Join screen
│   ├── match/[id]/page.tsx   # Live match coaching view
│   └── leaderboard/page.tsx  # Full leaderboard
├── components/
│   ├── field/                # Cricket field + fielder placement
│   ├── bowling/              # Bowler selection panel
│   ├── scoring/              # Score display + comparison
│   └── leaderboard/          # Live leaderboard
├── lib/
│   ├── socket/               # Socket.io client
│   └── supabase/             # Supabase client
├── hooks/                    # useMatch, useDecision, useLeaderboard
├── store/                    # Zustand stores
└── types/                    # Shared TypeScript types

backend/src/
├── socket/                   # Socket.io event handlers
├── routes/                   # REST API routes
├── services/                 # Match simulator, scoring engine
└── data/                     # Mock match data + historical stats
```

---

## 🏆 Live Deployment

| Service | Platform |
|---------|----------|
| Frontend | Vercel |
| Backend | Railway / Render |
| Database | Supabase (managed) |

---

## 📜 License

MIT — Built for APL Challenge 1, GDG Gandhinagar × Agent Premier League
