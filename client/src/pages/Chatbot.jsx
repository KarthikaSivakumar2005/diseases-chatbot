import { useState } from "react";
import API from "../services/api";

function Chatbot() {
  const [input, setInput] = useState("");

  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "Hello 👋! Please describe your symptoms."
    }
  ]);
  

  const downloadReport = async (
    symptoms,
    disease,
    confidence,
    recommendation
  ) => {
    try {
      const response = await API.post(
        "/report/download",
        {
          symptoms,
          disease,
          confidence,
          recommendation
        },
        {
          responseType: "blob"
        }
      );

      const url = window.URL.createObjectURL(
        new Blob([response.data])
      );

      const link = document.createElement("a");

      link.href = url;

      link.setAttribute(
        "download",
        "MedicalReport.pdf"
      );

      document.body.appendChild(link);

      link.click();

      link.remove();
    } catch (error) {
      console.error(error);
      alert("Unable to download report");
    }
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userInput = input;

    const userMessage = {
      sender: "user",
      text: userInput
    };

    setMessages((prev) => [
      ...prev,
      userMessage
    ]);

    try {
      const res = await API.post(
        "/chat/predict",
        {
          symptoms: userInput
        }
      );

      const topDisease = res.data[0];

      // Save to Local Storage History
      localStorage.setItem(
        "chatHistory",
        JSON.stringify([
          ...(JSON.parse(
            localStorage.getItem(
              "chatHistory"
            ) || "[]"
          )),
          {
            symptoms: userInput,
            disease: topDisease.disease,
            confidence:
              topDisease.score,
            recommendation:
              topDisease.recommendation,
            date:
              new Date().toLocaleString()
          }
        ])
      );

      const botMessage = {
        sender: "bot",

        text: `🩺 Possible Disease: ${topDisease.disease}

📊 Confidence: ${topDisease.score}%

💊 Recommendation:
${topDisease.recommendation}`,

        disease:
          topDisease.disease,

        score:
          topDisease.score,

        recommendation:
          topDisease.recommendation,

        symptoms:
          userInput
      };

      setMessages((prev) => [
        ...prev,
        botMessage
      ]);

      setInput("");

    } catch (error) {

  console.log("FULL ERROR:", error);

  if (error.response) {
    console.log(
      "STATUS:",
      error.response.status
    );

    console.log(
      "DATA:",
      error.response.data
    );
  }

  console.log(
    "MESSAGE:",
    error.message
  );

  setMessages((prev) => [
    ...prev,
    {
      sender: "bot",
      text: "❌ Unable to process request."
    }
  ]);
}
  };
  

  return (
    <div className="container mt-4">

      <h2 className="text-center mb-4">
        🩺 AI Medical Assistant
      </h2>

      <div
        className="border rounded p-3 mb-3"
        style={{
          height: "500px",
          overflowY: "auto",
          background: "#f8f9fa"
        }}
      >
        {messages.map(
          (msg, index) => (
            <div
              key={index}
              className={`d-flex mb-3 ${
                msg.sender === "user"
                  ? "justify-content-end"
                  : "justify-content-start"
              }`}
            >
              <div
                className={`p-3 rounded ${
                  msg.sender === "user"
                    ? "bg-primary text-white"
                    : "bg-light border"
                }`}
                style={{
                  maxWidth: "70%"
                }}
              >
                <div
                  style={{
                    whiteSpace:
                      "pre-line"
                  }}
                >
                  {msg.text}
                </div>

                {msg.sender ===
                  "bot" &&
                  msg.disease && (
                    <button
                      className="btn btn-success btn-sm mt-3"
                      onClick={() =>
                        downloadReport(
                          msg.symptoms,
                          msg.disease,
                          msg.score,
                          msg.recommendation
                        )
                      }
                    >
                      📄 Download Report
                    </button>
                  )}
              </div>
            </div>
          )
        )}
      </div>

      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Describe your symptoms..."
          value={input}
          onChange={(e) =>
            setInput(
              e.target.value
            )
          }
        />

        <button
          className="btn btn-primary"
          onClick={handleSend}
        >
          Send
        </button>
      </div>

    </div>
  );
}

export default Chatbot;