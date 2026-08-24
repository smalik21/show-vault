# Show Vault

A fast, modern web application for discovering and exploring movies and TV shows. Search for content, browse trending and popular titles, explore detailed information, watch trailers, discover cast and similar content, and interact with an AI-powered chatbot that can navigate and operate the application through natural language.

## Features

- **AI-Powered Chatbot**: Interact with Show Vault through natural language. The AI agent can understand user requests and perform actions across the application.
- **Intelligent Navigation**: The chatbot can route users to relevant sections, filters, and specific movie, TV show, or people pages based on their requests.
- **Content Discovery**: Ask the chatbot to find trending, popular, or filtered movies and TV shows without manually navigating through the application.
- **Search**: Find movies, TV shows, or people, and browse their related or featured content.
- **Details**: View detailed information, cast, similar titles, and trailers for each movie or show.
- **Trailer Playback**: Instantly watch official trailers within the app.
- **People Profiles**: Explore profiles for actors, directors, and creators, including their featured movies and TV shows.
- **Modern UI**: Built with Ant Design alongside custom SCSS styling.
- **Minimal Dependencies**: Core application functionality is built with Next.js and TypeScript, with Ant Design used as the component library.

## AI Agent

Show Vault includes an AI-powered agent that allows users to interact with the application using natural language.

The agent can:

- Fetch **trending** movies and TV shows.
- Fetch **popular** movies and TV shows.
- Handle different content filters and discovery requests.
- Navigate to relevant application tabs and sections.
- Navigate directly to specific movies, TV shows, or people.
- Interpret user intent and choose the appropriate application action.
- Automate actions that would otherwise require manual navigation through the UI.

### AI Stack

- **Google Gemini** — LLM powering the chatbot.
- **Google Gen AI SDK** — Used to integrate Gemini and implement the agent.
- **Tool-based Agent Architecture** — The agent translates natural-language requests into actions that interact with the application's existing functionality.

## Tech Stack

- **Next.js** — React framework
- **TypeScript** — Type-safe application development
- **SCSS** — Custom styling
- **Ant Design** — UI component library
- **Google Gemini** — LLM for the AI chatbot
- **Google Gen AI SDK** — Gemini integration and agent implementation

## Screenshots

<!-- Add updated screenshots of the application and AI chatbot here -->

<img width="1800" height="900" alt="image" src="https://github.com/user-attachments/assets/99c00c1e-2c0d-43a8-ab51-3eca5bd110d9" />
<img width="500" height="300" alt="image" src="https://github.com/user-attachments/assets/57380f30-59da-4aeb-966b-6dd0f9752c44" />
<img width="500" height="300" alt="image" src="https://github.com/user-attachments/assets/21bf9543-0304-4308-ac42-57aa0abb75b8" />

## Getting Started

1. **Clone the repository:**
    ```bash
    git clone https://github.com/smalik21/show-vault.git
    cd show-vault
    ```

2. **Install dependencies:**
    ```bash
    npm install
    ```
3. **Configure environment variables:**
    Create a .env.local file and add the required API credentials.
    ```bash
    GEMINI_API_KEY=your_gemini_api_key
    ```

4. **Run the development server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) in your browser.

5. **Build for production:**
    ```bash
    npm run build
    npm start
    ```

## Project Structure

- `app/` — Next.js pages and routes
- `components/` — UI, chatbot, and application components
- `_styles/` — SCSS styles
- `lib/` — Utility functions
- `types/` — Type Definitions

## Contributing

Contributions are welcome! Please open an issue or submit a pull request.

## License

[MIT](LICENSE)





