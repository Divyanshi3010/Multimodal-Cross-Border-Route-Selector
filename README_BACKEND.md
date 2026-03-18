# Route Optimizer - Backend Setup

## Prerequisites
- Python 3.8+
- pip/virtualenv

## Installation & Setup

### 1. Create Virtual Environment
\`\`\`bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
\`\`\`

### 2. Install Dependencies
\`\`\`bash
pip install flask flask-cors networkx matplotlib
\`\`\`

### 3. Run Flask Server
\`\`\`bash
python app.py
\`\`\`
The Flask server will start on `http://localhost:5000`

## Environment Variables

For production or custom ports, set environment variables:

\`\`\`bash
export FLASK_API_URL=http://localhost:5000
# In .env.local for Next.js development
\`\`\`

## API Endpoints

### POST /api/route/optimize
Optimizes a route based on priorities.

**Request:**
\`\`\`json
{
  "source": "Mumbai",
  "destination": "Jeddah",
  "priority": "time,cost"
}
\`\`\`

**Response:**
\`\`\`json
{
  "source": "Mumbai",
  "destination": "Jeddah",
  "priorities": ["time", "cost"],
  "best": {
    "path": ["Mumbai", "Dubai", "Riyadh", "Jeddah"],
    "time": 9,
    "cost": 530,
    "carbon": 180,
    "score": 20.5
  },
  "results": [...],
  "graph_image_url": "/api/graph.png?path=Mumbai,Dubai,Riyadh,Jeddah"
}
\`\`\`

### GET /api/graph.png
Returns a PNG image of the graph with optional path highlighting.

**Query Parameters:**
- `path`: Comma-separated list of nodes to highlight (e.g., `Mumbai,Dubai,Jeddah`)

### GET /api/cities
Returns list of all available cities.

**Response:**
\`\`\`json
{
  "cities": [
    {"name": "Abu Dhabi", "country": "UAE"},
    {"name": "Delhi", "country": "India"},
    ...
  ]
}
\`\`\`

## Connection from Next.js Frontend

The frontend automatically connects to the Flask backend using the `FLASK_API_URL` environment variable. For local development, it defaults to `http://localhost:5000`.

To change the backend URL, add to `.env.local`:
\`\`\`
NEXT_PUBLIC_FLASK_API_URL=http://your-backend-url:5000
