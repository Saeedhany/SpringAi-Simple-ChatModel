
# Spring AI Chat

A simple full-stack AI chat application built with **Spring AI** and **React**. Choose between multiple AI models, send messages, and receive AI-generated responses rendered as formatted Markdown.

The application integrates two different LLM providers through a unified chat interface, allowing users to switch between models without changing how they interact with the application.

## Screenshots

The application supports both Gemini and GPT-OSS 120B, with a clean chat interface for interacting with different AI models.

<table>
  <tr>
    <td align="center"><strong>Gemini (Google)</strong></td>
    <td align="center"><strong>GPT-OSS 120B (Groq)</strong></td>
  </tr>
  <tr>
    <td width="50%">
      <img src="docs/images/gemini-chat.png" alt="Gemini Chat Interface" width="100%">
    </td>
    <td width="50%">
      <img src="docs/images/groq-chat.webp" alt="GPT-OSS 120B Chat Interface" width="100%">
    </td>
  </tr>
</table>

## Features

- **Multiple AI Models:** Switch between Gemini and GPT-OSS 120B directly from the chat interface.
- **Unified Chat Interface:** Interact with different AI providers through one application.
- **Markdown Rendering:** AI responses support formatted text, bold, headings, lists, tables, and code blocks.
- **Code Formatting:** Display programming code in properly formatted code blocks.
- **Arabic & English Support:** Full RTL and LTR support with automatic text direction detection.
- **Responsive Chat UI:** Clean and simple interface for sending and receiving messages.
- **Typing Indicator:** Visual feedback while waiting for AI responses.
- **Light & Dark Mode:** Automatically follows the system theme.
- **Secure API Key Management:** API keys are loaded from environment variables and are never hard-coded.

## Tech Stack

### Backend
- Java 17+
- Spring Boot
- Spring AI
- Google GenAI Integration
- OpenAI-compatible API Integration

### Frontend
- React
- Vite
- JavaScript
- React Markdown
- CSS

### AI Providers

| Model | Provider | Spring AI Integration |
|---|---|---|
| Gemini | Google | `spring-ai-starter-model-google-genai` |
| GPT-OSS 120B | Groq | `spring-ai-starter-model-openai` |

## Architecture

The application follows a simple client-server architecture.

```text
             React Frontend
                   |
                   |
             User Message
                   |
                   v
             Spring Boot API
                   |
          +--------+--------+
          |                 |
          v                 v
    Gemini API          Groq API
          |                 |
          v                 v
    Gemini Model      GPT-OSS 120B
          |                 |
          +--------+--------+
                   |
                   v
             AI Response
                   |
                   v
             React Frontend
                   |
                   v
            Markdown Rendering
```

The frontend communicates with the Spring Boot backend through REST API endpoints. The backend routes each request to the selected AI provider using Spring AI.

## Project Structure

```text
.
├── backend/
│   └── src/main/java/com/saeed/springaidemo/
│       ├── GeminiController.java
│       ├── GroqController.java
│       └── CorsConfig.java
│
├── frontend/
│   └── src/
│       ├── App.jsx
│       └── App.css
│
├── docs/
│   └── images/
│       ├── gemini-chat.png
│       └── groq-chat.webp
│
└── README.md
```

### Backend Components

| Component | Responsibility |
|---|---|
| `GeminiController` | Handles requests sent to the Gemini model. |
| `GroqController` | Handles requests sent to GPT-OSS 120B through Groq. |
| `CorsConfig` | Configures CORS to allow communication with the React frontend. |

### Frontend Components

| Component | Responsibility |
|---|---|
| `App.jsx` | Main chat interface, model selection, and API communication. |
| `App.css` | Chat layout, styling, and responsive design. |

## Getting Started

### Prerequisites

Make sure you have the following installed:

- JDK 17 or newer
- Node.js 18 or newer
- npm
- Maven (if not using the Maven Wrapper)

You will also need API keys from:

- **Google AI Studio:** https://aistudio.google.com/app/apikey
- **Groq Console:** https://console.groq.com/keys

### 1. Clone the Repository

```bash
git clone https://github.com/<your-username>/<your-repo>.git

cd <your-repo>
```

### 2. Configure the Backend

Navigate to the backend directory.

```bash
cd backend
```

Configure the following properties in:

`src/main/resources/application.properties`

```properties
spring.application.name=SpringAiDemo

spring.ai.google.genai.api-key=${GEMINI_API_KEY}

spring.ai.openai.api-key=${GROQ_API_KEY}
spring.ai.openai.base-url=https://api.groq.com/openai/v1
spring.ai.openai.chat.model=openai/gpt-oss-120b
```

### 3. Configure Environment Variables

The application reads API keys from environment variables.

**Windows PowerShell:**

```powershell
$env:GEMINI_API_KEY="your_google_api_key"
$env:GROQ_API_KEY="your_groq_api_key"
```

**macOS / Linux:**

```bash
export GEMINI_API_KEY=your_google_api_key
export GROQ_API_KEY=your_groq_api_key
```

You can also configure these variables through IntelliJ IDEA:

`Run → Edit Configurations → Environment Variables`

Add:

```text
GEMINI_API_KEY=your_google_api_key
GROQ_API_KEY=your_groq_api_key
```

**Important:** Never commit your API keys to GitHub.

### 4. Run the Backend

From the backend directory:

**Windows:**

```powershell
.\mvnw spring-boot:run
```

**macOS / Linux:**

```bash
./mvnw spring-boot:run
```

The backend will start at:

```text
http://localhost:8080
```

### 5. Run the Frontend

Open another terminal and navigate to the frontend directory.

```bash
cd frontend
```

Install the dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

## API Reference

The backend exposes two REST endpoints, each connected to a different AI model.

| Method | Endpoint | AI Model |
|---|---|---|
| POST | `/api/gemini` | Gemini (Google) |
| POST | `/api/openAi` | GPT-OSS 120B (Groq) |

### Request Example

```http
POST /api/gemini
Content-Type: text/plain; charset=utf-8

Explain what Spring AI is in two sentences.
```

### Example Using cURL

**Gemini:**

```bash
curl -X POST http://localhost:8080/api/gemini \
  -H "Content-Type: text/plain; charset=utf-8" \
  -d "What is Java?"
```

**GPT-OSS 120B:**

```bash
curl -X POST http://localhost:8080/api/openAi \
  -H "Content-Type: text/plain; charset=utf-8" \
  -d "Write a C++ program to count from 1 to 10."
```

### Controller Example

```java
@RestController
@RequestMapping("/api/gemini")
public class GeminiController {

    @Autowired
    private GoogleGenAiChatModel chatModel;

    @PostMapping
    public ResponseEntity<String> getAnswer(
            @RequestBody String message) {

        return ResponseEntity.ok(
            chatModel.call(message)
        );
    }
}
```

## CORS Configuration

Since the React development server and Spring Boot backend run on different origins, CORS is configured to allow communication between them.

The backend allows requests from:

```text
http://localhost:5173
```

The configuration applies to:

```text
/api/**
```

If you deploy the frontend to another domain, update the allowed origins accordingly.

## Troubleshooting

| Problem | Possible Cause | Solution |
|---|---|---|
| Failed to resolve `react-markdown` | Missing frontend dependency | Run `npm install react-markdown`. |
| CORS error | Incorrect allowed origin | Check `CorsConfig.java`. |
| 401 or 403 from AI provider | Missing or invalid API key | Verify your environment variables. |
| Arabic text appears incorrectly | Incorrect request encoding | Use UTF-8 encoding. |
| Markdown appears as raw symbols | Markdown renderer not configured | Make sure `react-markdown` is installed and used. |
| Backend fails to start | Incorrect configuration or missing dependencies | Check application properties and Maven dependencies. |

## Security Notes

- Never hard-code API keys in the source code.
- Store sensitive credentials in environment variables.
- Never commit `.env` files containing real credentials.
- Add sensitive configuration files to `.gitignore`.
- If an API key is accidentally exposed publicly, revoke it and generate a new one.
- Deleting an exposed key from a later commit does not remove it from Git history.

## Roadmap

Potential improvements for future versions:

- [ ] Streaming AI responses (token by token).
- [ ] Conversation memory to maintain context across messages.
- [ ] Persistent chat history.
- [ ] Copy button for AI responses and code blocks.
- [ ] Better error handling and loading states.
- [ ] Additional AI model providers.
- [ ] Deployment using Vercel / Netlify and Render / Railway.


---

built as a learning project with Spring AI and React.
