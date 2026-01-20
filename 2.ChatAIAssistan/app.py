from fastapi import FastAPI, HTTPException, Query
from fastapi.staticfiles import StaticFiles
from fastapi.responses import FileResponse
import requests
import os
import json

app = FastAPI()
#serve frontend files
app.mount("/static", StaticFiles(directory="static"), name="static")

# Ollama settings
OLLAMA_URL = "http://localhost:11434/api/generate"
MODEL_NAME = "Mistral"

@app.get("/")
async def serve_Homepage():
    # Serve the index.html file when accessing the root path
    return FileResponse(os.path.join("static", "index.html"))

@app.post("/chat")
def Chat(prompt: str = Query(..., description="The prompt to send to the Ollama model")):
    headers = {"Content-Type": "application/json"}
    try:
        #send request to ollama server
        response = requests.post(
            OLLAMA_URL,
            headers=headers,
            json={
                "model": MODEL_NAME,
                "prompt": prompt,
                "stream": False
            }
        )
        #log response for debugging
        print("Ollama response :", response.text)

        #ensure valid JSON response
        response_data = response.text.strip()
        
        try:
            response_json = json.loads(response_data)
        except json.JSONDecodeError:
            raise HTTPException(status_code=500, detail="Invalid response from Ollama server{response_data}")
        #extract generated text
        ai_response = response_json.get("response")
        if not ai_response:
            raise HTTPException(status_code=500, detail="No response from Ollama model")
        return {"response": ai_response}
    except requests.RequestException as e:
        raise HTTPException(status_code=500, detail=f"Error communicating with Ollama server: {str(e)}")
if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=True) 