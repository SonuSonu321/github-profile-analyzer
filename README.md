# GitHub Profile Analyzer API

A backend service that analyzes GitHub user profiles and stores insights in MySQL.

## Features

- Fetch public GitHub profile data
- Analyze repository statistics (stars, forks, languages)
- Store profile insights in MySQL database
- REST API to retrieve analyzed profiles

## Tech Stack

- Node.js
- Express.js
- MySQL
- GitHub REST API

## Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```

3. Create `.env` file:
```bash
cp .env.example .env
```

4. Configure your `.env` file with database credentials and optional GitHub token

5. Setup MySQL database:
```bash
mysql -u root -p < config/schema.sql
```

## Usage

Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### 1. Analyze GitHub Profile
**POST** `/api/analyze/:username`

Analyzes a GitHub user and stores results in database.

Example:
```bash
curl -X POST http://localhost:3000/api/analyze/torvalds
```

### 2. Get All Profiles
**GET** `/api/profiles`

Retrieves all analyzed profiles from database.

Example:
```bash
curl http://localhost:3000/api/profiles
```

### 3. Get Single Profile
**GET** `/api/profile/:username`

Retrieves a specific profile by username.

Example:
```bash
curl http://localhost:3000/api/profile/torvalds
```

## Stored Insights

- Username, name, bio, avatar
- Public repository count
- Followers and following count
- Total stars across all repos
- Total forks across all repos
- Most used programming language
- Company, location, blog, Twitter
- Account creation date
- Analysis timestamps

## Notes

- GitHub API has rate limits (60 requests/hour without token, 5000 with token)
- Add a GitHub Personal Access Token to `.env` for higher rate limits
- Profile data is updated on each analysis request

## License

ISC
