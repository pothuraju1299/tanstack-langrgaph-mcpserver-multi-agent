# Quick Test Commands

## 1. Start the server
```bash
npm run dev
```

Watch for this log:
```
[AGENT] Initializing LLM agent with available tools: { tools: [...] }
```

---

## 2. Health Check
```bash
curl http://localhost:8787/health
```

**Expected:**
```json
{"ok":true,"transport":"streamable-http"}
```

---

## 3. Test Forex Chat (Main Test)
```bash
curl -X POST http://localhost:8787/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Forex rate on 2024-01-15 USD to INR"
  }'
```

**Expected Response:**
```json
{
  "rate": 83.25,
  "base": "USD",
  "quote": "INR",
  "date": "2024-01-15",
  "source": "fixer.io"
}
```

---

## 4. View Console Logs During Request

The console should show:
```
[AGENT] Processing user input: "Forex rate on 2024-01-15 USD to INR"
[AGENT] Using LLM tool calling approach
[AGENT] Model response: AIMessage {...}
[AGENT] Tool call detected: {name: "get_forex_rate", arguments: {base: "USD", quote: "INR", date: "2024-01-15"}}
[AGENT] Tool name: get_forex_rate
[AGENT] Tool arguments: {base: "USD", quote: "INR", date: "2024-01-15"}
[AGENT] Validated arguments - base: USD, quote: INR, date: 2024-01-15
[TOOL] Calling getForexRate with base=USD, quote=INR, date=2024-01-15
[TOOL] Forex rate result: {rate: 83.25, base: "USD", quote: "INR", date: "2024-01-15", source: "fixer.io"}
[AGENT] Raw tool result: "{\"rate\":83.25,...}"
[AGENT] Parsed tool result: {rate: 83.25, ...}
```

**No error should appear:**
```
❌ "Received tool input did not match expected schema"
```

---

## 5. Alternative Test (Different Currencies)
```bash
curl -X POST http://localhost:8787/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "What is the EUR to GBP exchange rate today?"
  }'
```

---

## 6. Non-Forex Question (Should Not Use Tool)
```bash
curl -X POST http://localhost:8787/api/chat \
  -H "Content-Type: application/json" \
  -d '{
    "message": "Hello, what is your name?"
  }'
```

**Expected:** Direct response without tool call

---

## 7. GET Method (Query Parameter)
```bash
curl "http://localhost:8787/api/chat?message=Forex%20rate%20USD%20to%20EUR"
```

---

## Troubleshooting

### Issue: Tool Schema Error Still Appears
- [ ] Did you pull the latest changes?
- [ ] Clear any node_modules cache: `rm -rf node_modules && npm install`
- [ ] Restart the server: `npm run dev`

### Issue: Ollama Connection Error
- [ ] Make sure Ollama is running: `ollama serve`
- [ ] Check `OLLAMA_BASE_URL` in `.env` (usually `http://localhost:11434`)
- [ ] Verify model is pulled: `ollama list`

### Issue: Empty Response
- [ ] Check LLM model is working: `curl http://localhost:11434/api/tags`
- [ ] Verify `OLLAMA_MODEL` in `.env` is correct

---

## Expected Behavior After Fix

✅ Server initializes with tool list  
✅ User asks forex question  
✅ LLM calls get_forex_rate tool  
✅ Tool validates arguments with new flexible schema  
✅ Tool executes successfully  
✅ Response returned with exchange rate  
✅ No schema validation errors  

Done! 🎉

