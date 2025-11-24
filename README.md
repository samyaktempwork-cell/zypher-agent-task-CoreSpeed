# Zypher Study Buddy – AI Agent (CLI + Web UI)

A complete AI Agent built using **Zypher (CoreSpeed)** and **OpenAI**, providing:

- 🖥️ CLI Agent (terminal-based)
- 🌐 Web UI Agent (HTML + CSS + Deno backend)
- 📡 Streamed text responses
- 🔧 Lightweight setup (no frameworks)

---

## 📁 Project Structure

```
├── main.ts             # CLI Agent
├── server.ts           # Web UI backend (Deno)
├── index.html          # Web UI frontend
├── style.css           # Web UI styles
├── deno.json           # Deno deps + tasks
└── README.md           # Documentation
```

---

## 🔧 Requirements

- Deno 1.42+
- OpenAI API Key
- Internet connection

---

## 🔑 Environment Setup

### Windows (PowerShell)
```
$env:OPENAI_API_KEY="your-api-key"
```

### Linux / macOS
```
export OPENAI_API_KEY="your-api-key"
```

---

## ▶️ Running the CLI Agent

### Direct Prompt
```
deno run --allow-env --allow-read --allow-write main.ts "Hello"
```

### Interactive Mode
```
deno run --allow-env --allow-read --allow-write main.ts
```

---

![CLI Screenshot](./screenshots/cli.png)

## 🌐 Running the Web UI

### 1. Start server:
```
deno run --allow-net --allow-env --allow-read server.ts
```

### 2. Open Browser:
```
http://localhost:8000
```

### 3. Use UI:
- Enter prompt in text box
- Click **Ask Zypher**
- View streamed AI response

---

![Web UI Screenshot](./screenshots/ui.png)

## 🖼️ Web UI Layout

```
┌─────────────────────────┐     ┌──────────────────────────┐
│       User Prompt       │ --> │        AI Response        │
└─────────────────────────┘     └──────────────────────────┘
```

---

## 📚 How It Works

### CLI:
1. User enters question  
2. Zypher processes using OpenAI model  
3. Streams back reply  

### Web UI:
1. Browser sends POST → `/ask`
2. `server.ts` runs Zypher Agent
3. Streams events
4. Sends final response → UI

---

## 🎥 Demo Steps (for reviewers)

1. Run CLI and show example
2. Start Web UI server
3. Open browser, type prompt
4. Show response
5. Show project structure
6. Explain minimal setup

---

## 🧑‍💻 Author
Samyak — Zypher AI Agent Submission

---

## 📄 License
MIT
