import { useState } from 'react';
import API from '../api/axios';

const AIAssistant = () => {
    const [question, setQuestion] = useState('');
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleAsk = async () => {
        if (!question.trim()) return;
        const userMsg = { role: 'user', text: question };
        setMessages(prev => [...prev, userMsg]);
        setQuestion('');
        setLoading(true);
        try {
            const { data } = await API.post('/ai/ask', { question });
            setMessages(prev => [...prev, { role: 'ai', text: data.answer }]);
        } catch (err) {
            setMessages(prev => [...prev, { role: 'ai', text: 'Sorry, something went wrong.' }]);
        }
        setLoading(false);
    };

    return (
        <div className="ss-ai-container">
            <h2 className="ss-ai-title">🤖 AI Assistant</h2>
            <p className="ss-ai-sub">Ask anything about your sites, payments, or expenses</p>
            <div className="ss-ai-chat">
                {messages.length === 0 && (
                    <div className="ss-ai-examples">
                        <p className="ss-ai-ex-title">Try asking:</p>
                        <p className="ss-ai-ex" onClick={() => setQuestion('How much did I spend on cement this month?')}>💬 How much did I spend on cement this month?</p>
                        <p className="ss-ai-ex" onClick={() => setQuestion('Which site has the most pending payment?')}>💬 Which site has the most pending payment?</p>
                        <p className="ss-ai-ex" onClick={() => setQuestion('What was the last update on my sites?')}>💬 What was the last update on my sites?</p>
                    </div>
                )}
                {messages.map((msg, i) => (
                    <div key={i} className={`ss-ai-msg ${msg.role === "user" ? "ss-ai-user" : "ss-ai-bot"}`}>
                        <span className="ss-ai-role">{msg.role === 'user' ? '👷 You' : '🤖 AI'}</span>
                        <p className="ss-ai-text">{msg.text}</p>
                    </div>
                ))}
                {loading && <div className="ss-ai-aiMsg"><p className="ss-ai-text">Thinking...</p></div>}
            </div>
            <div className="ss-ai-input-row">
                <input className="ss-ai-input" placeholder="Ask your AI assistant..." value={question} onChange={e => setQuestion(e.target.value)} onKeyDown={e => e.key === 'Enter' && handleAsk()} />
                <button className="ss-ai-btn" onClick={handleAsk} disabled={loading}>Send</button>
            </div>
        </div>
    );
};

export default AIAssistant;