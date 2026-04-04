import { useState } from 'react';

const canned = [
  { question: 'How do I submit a claim?', answer: 'The system auto-detects income loss and creates a claim for you.' },
  { question: 'What affects my premium?', answer: 'Weekly earnings, hours worked, and risk level determine your premium.' },
  { question: 'How do I check policy status?', answer: 'Use the Policy and Dashboard pages to review your coverage.' },
];

export default function ChatbotPage() {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('Ask anything about your policy, claims, or disruptions.');

  const ask = (event) => {
    event.preventDefault();
    const match = canned.find((item) => item.question.toLowerCase().includes(query.toLowerCase()));
    setResponse(match ? match.answer : 'I am reviewing your question. Please try a simpler query like "premium" or "claim status".');
  };

  return (
    <div className="page-card">
      <h1>Chatbot Support</h1>
      <form className="chat-form" onSubmit={ask}>
        <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Ask about policy, claims, or payout" />
        <button className="primary-button" type="submit">Send</button>
      </form>
      <div className="chat-response">
        <p>{response}</p>
      </div>
    </div>
  );
}
