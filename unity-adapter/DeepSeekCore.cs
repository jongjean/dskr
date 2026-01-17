using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using UnityEngine;

[Serializable]
public class Message
{
    public string role;
    public string content;
}

[Serializable]
public class ChatRequest
{
    public List<Message> messages;
    public string model;
    public float temperature;
}

[Serializable]
public class ChatResponse
{
    public List<Choice> choices;
    public Usage usage;
}

[Serializable]
public class Choice
{
    public Message message;
}

[Serializable]
public class Usage
{
    public int total_tokens;
}

public interface ITransport
{
    Task<ChatResponse> Send(ChatRequest payload);
}

public class DeepSeekCore
{
    private List<Message> messages = new List<Message>();
    private ITransport transport;
    private int maxMessages;
    private string model;

    public DeepSeekCore(ITransport transport, int maxMessages = 20, string model = "deepseek-chat")
    {
        this.transport = transport;
        this.maxMessages = maxMessages;
        this.model = model;
    }

    public void AddMessage(string role, string content)
    {
        messages.Add(new Message { role = role, content = content });
        TrimHistory();
    }

    public void SetSystemMessage(string content)
    {
        messages.RemoveAll(m => m.role == "system");
        messages.Insert(0, new Message { role = "system", content = content });
    }

    private void TrimHistory()
    {
        var systemMsgs = messages.FindAll(m => m.role == "system");
        var others = messages.FindAll(m => m.role != "system");

        if (others.Count > maxMessages)
        {
            messages.Clear();
            messages.AddRange(systemMsgs);
            messages.AddRange(others.GetRange(others.Count - maxMessages, maxMessages));
        }
    }

    public async Task<string> SendMessage(string userInput)
    {
        AddMessage("user", userInput);

        try
        {
            var payload = new ChatRequest
            {
                messages = this.messages,
                model = this.model,
                temperature = 0.7f
            };

            var response = await transport.Send(payload);
            
            if (response.choices != null && response.choices.Count > 0)
            {
                var assistantText = response.choices[0].message.content;
                AddMessage("assistant", assistantText);
                return assistantText;
            }
            return "Error: No response from server";
        }
        catch (Exception e)
        {
            Debug.LogError($"DeepSeek Error: {e.Message}");
            return $"Error: {e.Message}";
        }
    }
}
