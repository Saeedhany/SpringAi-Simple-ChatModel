# Spring AI Chat

A simple full-stack AI chat application built with **Spring AI** and **React**. Pick a model from the dropdown, send a message, and get the reply rendered as formatted Markdown.

The project connects to two different LLM providers through one small REST API:

| Model | Provider | Spring AI integration |
|-------|----------|-----------------------|
| Gemini | Google GenAI | `spring-ai-starter-model-google-genai` |
| GPT-OSS 120B | Groq (OpenAI-compatible API) | `spring-ai-starter-model-openai` |

---

## Features

- Switch between two AI models from the UI
- Chat interface with typing indicator
- AI replies rendered as Markdown (bold, lists, headings, code blocks, tables)
- Full Arabic (RTL) and English support with automatic text direction
- Light and dark mode, following the system theme
- API keys are read from environment variables and never stored in the code

---

## Tech Stack

**Backend**
- Java 17+
- Spring Boot
- Spring AI (Google GenAI and OpenAI-compatible chat models)

**Frontend**
- React
- Vite
- `react-markdown`
- Plain CSS

---

## Project Structure

```
.
├── backend/                         # Spring Boot application
│   └── src/main/java/com/saeed/springaidemo/
│       ├── GeminiController.java    # POST /api/gemini
│       ├── GroqController.java      # POST /api/openAi
│       └── CorsConfig.java          # allows the React dev server
│
├── frontend/                        # React (Vite) application
│   └── src/
│       ├── App.jsx                  # chat UI + API calls
│       └── App.css
│
└── README.md
```

> If you keep the backend and frontend in separate repositories, split this README accordingly. Each part is documented independently below.

---

## Getting Started

### Prerequisites

- JDK 17 or newer
- Node.js 18 or newer and npm
- A Google AI Studio API key: https://aistudio.google.com/app/apikey
- A Groq API key: https://console.groq.com/keys

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/<your-repo>.git
cd <your-repo>
```

### 2. Run the backend

The backend reads the API keys from environment variables. **Do not hard-code them.**

`src/main/resources/application.properties`:

```properties
spring.application.name=SpringAiDemo

spring.ai.google.genai.api-key=${GEMINI_API_KEY}

spring.ai.openai.api-key=${GROQ_API_KEY}
spring.ai.openai.base-url=https://api.groq.com/openai/v1
spring.ai.openai.chat.model=openai/gpt-oss-120b
```

Set the variables, then start the app.

**macOS / Linux**
```bash
export GEMINI_API_KEY=your_google_key
export GROQ_API_KEY=your_groq_key
cd backend
./mvnw spring-boot:run
```

**Windows (PowerShell)**
```powershell
$env:GEMINI_API_KEY="your_google_key"
$env:GROQ_API_KEY="your_groq_key"
cd backend
.\mvnw spring-boot:run
```

**IntelliJ IDEA:** go to `Run > Edit Configurations > Environment variables` and add `GEMINI_API_KEY=...;GROQ_API_KEY=...`.

> If your project uses Gradle, use `./gradlew bootRun` instead.

The backend starts on **http://localhost:8080**.

### 3. Run the frontend

```bash
cd frontend
npm install
npm run dev
```

Open **http://localhost:5173** in your browser.

To point the frontend at a different backend URL, create a `.env` file inside `frontend/`:

```
VITE_API_URL=http://localhost:8080
```

---

## API Reference

Both endpoints accept the user message as plain text in the request body and return the model's reply as plain text.

| Method | Endpoint | Model |
|--------|----------|-------|
| `POST` | `/api/gemini` | Gemini (Google) |
| `POST` | `/api/openAi` | GPT-OSS 120B (Groq) |

**Request**

```http
POST /api/gemini
Content-Type: text/plain; charset=utf-8

Explain what Spring AI is in two sentences.
```

**Example with curl**

```bash
curl -X POST http://localhost:8080/api/openAi \
  -H "Content-Type: text/plain; charset=utf-8" \
  -d "Hello!"
```

**Controller example**

```java
@RestController
@RequestMapping("/api/gemini")
public class GeminiController {

    @Autowired
    private GoogleGenAiChatModel chatModel;

    @PostMapping
    public ResponseEntity<String> getAnswer(@RequestBody String message) {
        return ResponseEntity.ok(chatModel.call(message));
    }
}
```

---

## CORS

The React dev server runs on a different origin than the backend, so `CorsConfig.java` allows requests from `http://localhost:5173` to `/api/**`. If you deploy the frontend somewhere else, add its domain to `allowedOrigins`.

---

## Troubleshooting

| Problem | Likely cause and fix |
|---------|----------------------|
| `Failed to resolve import "react-markdown"` | Run `npm install react-markdown` inside the `frontend` folder, then restart `npm run dev`. |
| CORS error in the browser console | Make sure `CorsConfig.java` exists, and that the origin matches the URL your frontend runs on. |
| `401` or `403` from the model | The API key is missing or invalid. Check the environment variables and restart the backend. |
| Arabic text appears garbled | Make sure the request uses `Content-Type: text/plain; charset=utf-8`. |
| Replies show raw `**` symbols | The frontend must render AI messages with `react-markdown`. |

---

## Security Notes

- Never commit API keys. Keep them in environment variables or a local `.env` file that is listed in `.gitignore`.
- If a key was ever pushed or shared publicly, revoke it and generate a new one. Deleting it from a later commit does not remove it from the Git history.

---

## Roadmap

- [ ] Streaming responses (token by token)
- [ ] Conversation memory so the model remembers earlier messages
- [ ] Copy button for AI replies
- [ ] Chat history saved between sessions
- [ ] Deployment (Vercel / Netlify for the frontend, Render / Railway for the backend)

---

built as a learning project with Spring AI and React.
