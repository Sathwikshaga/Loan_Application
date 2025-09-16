import { useState, useEffect, useRef } from "react";
import "./LoanApp.css";

const questions = [
  { name: "fullName", text: "What is your full name?" },
  { name: "dob", text: "What is your date of birth?", type: "date" },
  { name: "gender", text: "What is your gender?", type: "select", options: ["Male", "Female", "Other"] },
  { name: "idNumber", text: "Please provide your PAN / Aadhaar number." },
  { name: "phone", text: "What is your phone number?", type: "tel" },
  { name: "email", text: "What is your email address?", type: "email" },
  { name: "permanentAddress", text: "What is your permanent address?" },
  { name: "currentAddress", text: "What is your current address?" },
  { name: "employmentType", text: "What is your employment type?", type: "select", options: ["Salaried", "Self-Employed", "Business Owner"] },
  { name: "employerName", text: "If salaried, what is your employer's name?" },
  { name: "employerAddress", text: "What is your employer's address?" },
  { name: "jobDesignation", text: "What is your job designation?" },
  { name: "workExperience", text: "How many years have you worked in your current job?" },
  { name: "businessType", text: "If self-employed, what type of business do you run?" },
];

export default function LoanApprovalChat() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({});
  const [messages, setMessages] = useState([
    { sender: "bot", text: questions[0].text },
  ]);
  const [input, setInput] = useState("");

  const currentQuestion = questions[step];

  // Ref for auto-scrolling
  const messagesEndRef = useRef(null);

  // Scroll to bottom whenever messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleAnswer = (answer) => {
    setFormData({ ...formData, [currentQuestion.name]: answer });
    setMessages([...messages, { sender: "user", text: answer }]);

    if (step + 1 < questions.length) {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: questions[step + 1].text },
        ]);
        setStep(step + 1);
        setInput("");
      }, 500);
    } else {
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "Thank you! Your loan application has been submitted." },
        ]);
      }, 500);
      console.log("Final Form Data:", { ...formData, [currentQuestion.name]: answer });
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;
    handleAnswer(input);
  };

  return (
    <div className="app-container">
      <div className="chat-card">
        <div className="chat-header">AI Loan Approval Chat</div>

        {/* Chat Window */}
        <div className="chat-window">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`chat-bubble ${msg.sender === "bot" ? "bot" : "user"}`}
            >
              {msg.text}
            </div>
          ))}
          {/* Scroll anchor */}
          <div ref={messagesEndRef} />
        </div>

        {/* Input / Dropdown */}
        <div className="chat-input-area">
          {currentQuestion?.type === "select" ? (
            <select onChange={(e) => handleAnswer(e.target.value)} defaultValue="">
              <option value="" disabled>Select an option</option>
              {currentQuestion.options.map((opt, i) => (
                <option key={i} value={opt}>{opt}</option>
              ))}
            </select>
          ) : (
            <>
              <input
                type={currentQuestion?.type || "text"}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={currentQuestion?.text || "Type your answer..."}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
              />
              <button onClick={handleSend}>Send</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
