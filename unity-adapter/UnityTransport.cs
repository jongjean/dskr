using System;
using System.Text;
using System.Threading.Tasks;
using UnityEngine;
using UnityEngine.Networking;

public class UnityTransport : ITransport
{
    private string apiUrl;

    public UnityTransport(string apiUrl = "http://localhost:3000/api/chat")
    {
        this.apiUrl = apiUrl;
    }

    public async Task<ChatResponse> Send(ChatRequest payload)
    {
        string json = JsonUtility.ToJson(payload);
        
        using (UnityWebRequest www = new UnityWebRequest(apiUrl, "POST"))
        {
            byte[] bodyRaw = Encoding.UTF8.GetBytes(json);
            www.uploadHandler = new UploadHandlerRaw(bodyRaw);
            www.downloadHandler = new DownloadHandlerBuffer();
            www.SetRequestHeader("Content-Type", "application/json");

            var operation = www.SendWebRequest();

            while (!operation.isDone)
                await Task.Yield();

            if (www.result != UnityWebRequest.Result.Success)
            {
                throw new Exception($"HTTP Error: {www.error} - {www.downloadHandler.text}");
            }

            return JsonUtility.FromJson<ChatResponse>(www.downloadHandler.text);
        }
    }
}
