import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MessageSquare, X, Send, Bot, User, Minimize2, Maximize2 } from 'lucide-react';
import './ChatBot.css';

// Initialize Gemini API
const genAI = new GoogleGenerativeAI(import.meta.env.VITE_GEMINI_API_KEY);

const ChatBot = ({ ingestedText }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isMinimized, setIsMinimized] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: 'NEXUS AI Agent Protocol Initiated. Data ingestion active. How can I assist your investigation today?' }
    ]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const toggleChat = () => {
        setIsOpen(!isOpen);
        setIsMinimized(false);
    };

    const handleSend = async (e) => {
        e.preventDefault();
        if (!inputValue.trim()) return;

        const userMessage = { id: Date.now(), type: 'user', text: inputValue };
        setMessages(prev => [...prev, userMessage]);
        setInputValue('');
        setIsTyping(true);

        try {
            // Create context prompt adding ingested text if available
            let promptContext = "You are a highly secure, professional police AI assistant named NEXUS. Answer the user's questions based on the following case files and extracted data. Do not make up facts if they aren't in the data. If the user asks general questions, be professional and concise.\n\n";

            if (ingestedText) {
                promptContext += `EXTRACTED DATA PORTFOLIO:\n${ingestedText}\n\n`;
            } else {
                promptContext += `WARNING: No data files have been ingested yet. The database is empty.\n\n`;
            }

            const fullPrompt = `${promptContext} USER QUERY: ${userMessage.text}`;

            // Call Gemini API
            const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
            const result = await model.generateContent(fullPrompt);
            const response = await result.response;
            const responseText = response.text();

            setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: responseText }]);
        } catch (error) {
            console.error("Gemini API Error:", error);
            setMessages(prev => [...prev, { id: Date.now() + 1, type: 'bot', text: "ERROR: Connection to NEXUS Mainframe lost, or invalid API key. Please check the logs." }]);
        } finally {
            setIsTyping(false);
        }
    };

    if (!isOpen) {
        return (
            <button className="chatbot-launcher pulse" onClick={toggleChat}>
                <MessageSquare size={24} />
            </button>
        );
    }

    return (
        <div className={`chatbot-window glass-panel ${isMinimized ? 'minimized' : ''}`}>
            <div className="chat-header">
                <div className="header-info">
                    <Bot size={20} className="bot-icon animate-pulse" />
                    <div>
                        <h3>NEXUS Assistant</h3>
                        <span className="status">Online & Secure</span>
                    </div>
                </div>
                <div className="header-actions">
                    <button onClick={() => setIsMinimized(!isMinimized)}>
                        {isMinimized ? <Maximize2 size={16} /> : <Minimize2 size={16} />}
                    </button>
                    <button onClick={() => setIsOpen(false)}>
                        <X size={16} />
                    </button>
                </div>
            </div>

            {!isMinimized && (
                <>
                    <div className="chat-messages">
                        {messages.map((msg) => (
                            <div key={msg.id} className={`message-wrapper ${msg.type}`}>
                                <div className="message-bubble">
                                    {msg.type === 'bot' && <Bot size={14} className="msg-icon msg-bot-icon" />}
                                    <p>{msg.text}</p>
                                </div>
                            </div>
                        ))}
                        {isTyping && (
                            <div className="message-wrapper bot">
                                <div className="message-bubble typing">
                                    <span className="dot"></span>
                                    <span className="dot"></span>
                                    <span className="dot"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <form className="chat-input-area" onSubmit={handleSend}>
                        <input
                            type="text"
                            placeholder="Query database or ask for insights..."
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                        />
                        <button type="submit" disabled={!inputValue.trim()}>
                            <Send size={18} />
                        </button>
                    </form>
                </>
            )}
        </div>
    );
};

export default ChatBot;
