# DeepSeek Proxy API Documentation

## Base URL
`http://localhost:3000/api`

## Endpoints

### POST /chat
Send a message to the DeepSeek engine.

**Request Body:**
```json
{
  "messages": [
    {"role": "system", "content": "You are a helpful assistant."},
    {"role": "user", "content": "Hello!"}
  ],
  "model": "deepseek-chat",
  "temperature": 0.7
}
```

**Response:**
Standard OpenAI-compatible response format.
```json
{
  "id": "...",
  "choices": [
    {
      "message": {
        "role": "assistant",
        "content": "Hello! How can I help you today?"
      }
    }
  ],
  "usage": { ... }
}
```

## Error Handling
Returns standard HTTP error codes (400, 500) with JSON body:
```json
{
  "error": {
    "message": "Error description"
  }
}
```
