# Unity Porting Guide

This project is designed with a 3-Layer Architecture to make Unity porting easy.

## Steps to Port

1. **Copy Files**:
   Copy the files from `unity-adapter/` to your Unity project's `Assets/Scripts/DeepSeek` folder.
   - `DeepSeekCore.cs`
   - `UnityTransport.cs`

2. **Setup Scene**:
   - Create a new script `ChatManager.cs` in Unity.
   - Use `DeepSeekCore` to handle logic.

## Usage Example

```csharp
public class ChatManager : MonoBehaviour {
    private DeepSeekCore engine;
    
    void Start() {
        // Initialize with server URL
        var transport = new UnityTransport("http://localhost:3000/api/chat");
        engine = new DeepSeekCore(transport);
        
        // Set System Prompt
        engine.SetSystemMessage("당신은 유니티 NPC입니다.");
    }
    
    public async void OnSendButtonClick() {
        string response = await engine.SendMessage("안녕하세요!");
        Debug.Log(response);
    }
}
```

## Architecture Note
The `DeepSeekCore` class in C# mirrors the `ChatEngine.js` logic exactly. It handles:
- History management
- Context trimming (keeping only last N messages)
- System prompt preservation
