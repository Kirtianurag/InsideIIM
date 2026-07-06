const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api";

export const performResearch = async (companyName, onProgress, onComplete, onError) => {
  try {
    const response = await fetch(`${API_BASE_URL}/research`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ companyName }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.error || `HTTP error! status: ${response.status}`);
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let done = false;
    let buffer = "";

    while (!done) {
      const { value, done: doneReading } = await reader.read();
      done = doneReading;
      if (value) {
        buffer += decoder.decode(value, { stream: true });
        
        // Split on SSE format "data: {...}\n\n"
        const parts = buffer.split("\n\n");
        // The last part is incomplete, keep it in buffer
        buffer = parts.pop();

        for (const part of parts) {
          if (part.startsWith("data: ")) {
            const dataStr = part.slice(6);
            try {
              const data = JSON.parse(dataStr);
              if (data.status === "error") {
                onError(data.message);
              } else if (data.step === "final") {
                onComplete(data.result);
              } else {
                onProgress(data);
              }
            } catch (e) {
              console.warn("Failed to parse SSE JSON", e, dataStr);
            }
          }
        }
      }
    }
  } catch (error) {
    onError(error.message);
  }
};
