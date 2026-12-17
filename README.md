<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# Esports Match Schedule Dashboard with Sportmicro API

Open-source esports match schedule dashboard powered by the [Sportmicro](https://sportmicro.com) API. Explore esports data through a practical developer-focused example.

## Overview
This project demonstrates how developers can build a clean, production-style esports match schedule dashboard using the Sportmicro sports data.

## Features
- Fetch data from Sportmicro
- Responsive developer-friendly interface
- Filtering and search where applicable
- Loading states
- Empty states
- API error handling
- Environment-based configuration
- Reusable data access layer
- Upcoming fixtures
- Schedule browsing
- Date filtering

## Prerequisites
- Node.js
- NPM or Yarn

## Installation
1. Clone the repo:  `git clone https://github.com/<publisher>/esports-match-schedule-dashboard-sportmicro-api`
2. Navigate to the project directory: `cd esports-match-schedule-dashboard-sportmicro-api`
3. Install dependencies: `npm install` (or `yarn install`)

## Environment Variables
Create a `.env` file in the root of your project and add your API key:

```bash
SPORTMICRO_API_KEY=your_api_key_here
```

## Running the Application
To run the application in development mode:

```bash
npm run dev
```

## Project Structure
```
├── src
│   ├── components
│   │   ├── MatchDetails.tsx
│   │   └── MatchList.tsx
│   └── App.tsx
├── tailwind.config.js
├── postcss.config.js
├── .env.example
├── .gitignore
└── package.json
```

## License
This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contributing
Contributions are welcome! Please feel free to submit a pull request.

## Powered by Sportmicro
This project uses Sportmicro as the sports data provider for esports match schedule dashboard. Get a Sportmicro API key at [Sportmicro](https://sportmicro.com).
