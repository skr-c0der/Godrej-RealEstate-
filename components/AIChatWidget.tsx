import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, Send, X, Bot, User, Loader2, Sparkles } from 'lucide-react';
import { sendMessageToGemini } from '../services/geminiService';
import { ChatMessage, ChatRole } from '../types';

const AIChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: ChatRole.MODEL, text: "Hello! I am your Godrej virtual assistant. Ask me anything about price, location, or amenities." }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const toggleChat = () => setIsOpen(!isOpen);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim()) return;

    const userMsg: ChatMessage = { role: ChatRole.USER, text: inputValue };
    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsLoading(true);

    const responseText = await sendMessageToGemini(userMsg.text);
    
    setMessages(prev => [...prev, { role: ChatRole.MODEL, text: responseText }]);
    setIsLoading(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSend();
  };

  return (
    <>
      {/* Trigger Button (Only visible when closed) */}
      {!isOpen && (
        <button
          onClick={toggleChat}
          className="fixed bottom-36 right-4 z-40 bg-brand-dark text-white p-4 rounded-full shadow-2xl hover:shadow-brand-gold/50 transition-all hover:scale-105 group border-2 border-brand-gold flex items-center justify-center"
          title="Ask AI Assistant"
        >
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full animate-pulse border border-white"></div>
          <Bot size={28} className="text-brand-gold group-hover:text-white transition-colors" />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 z-[55] w-[85vw] md:w-96 h-[500px] max-h-[70vh] bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden transition-all duration-300 animate-in slide-in-from-bottom-10 fade-in font-sans">
          
          {/* Header - Fixed at top */}
          <div className="bg-gradient-to-r from-brand-dark to-gray-900 text-white p-4 flex justify-between items-center shadow-md shrink-0">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2 rounded-full backdrop-blur-sm">
                <Bot size={20} className="text-brand-gold" />
              </div>
              <div>
                <h3 className="font-bold text-sm md:text-base leading-tight">Project Assistant</h3>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></span>
                  <span className="text-[10px] text-gray-300 uppercase tracking-wider font-medium">Online</span>
                </div>
              </div>
            </div>
            <button 
              onClick={toggleChat} 
              className="text-gray-400 hover:text-white hover:bg-white/10 p-1.5 rounded-full transition-all"
            >
              <X size={18} />
            </button>
          </div>

          {/* Messages Area - Scrollable */}
          <div className="flex-1 p-4 overflow-y-auto bg-gray-50/80 space-y-4 scrollbar-thin scrollbar-thumb-gray-300">
            {messages.map((msg, idx) => (
              <div key={idx} className={`flex ${msg.role === ChatRole.USER ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-2 duration-300`}>
                
                {msg.role === ChatRole.MODEL && (
                  <div className="w-6 h-6 rounded-full bg-brand-dark flex items-center justify-center shrink-0 mr-2 mt-1">
                    <Sparkles size={12} className="text-brand-gold" />
                  </div>
                )}

                <div className={`max-w-[85%] px-4 py-3 text-sm shadow-sm leading-relaxed ${
                  msg.role === ChatRole.USER 
                    ? 'bg-brand-gold text-gray-900 font-medium rounded-2xl rounded-tr-none' 
                    : 'bg-white text-gray-700 border border-gray-200 rounded-2xl rounded-tl-none'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            
            {isLoading && (
              <div className="flex justify-start animate-pulse">
                 <div className="w-6 h-6 rounded-full bg-brand-dark flex items-center justify-center shrink-0 mr-2 mt-1">
                    <Sparkles size={12} className="text-brand-gold" />
                  </div>
                <div className="bg-white border border-gray-200 px-4 py-3 rounded-2xl rounded-tl-none shadow-sm flex items-center gap-2">
                  <Loader2 size={14} className="animate-spin text-brand-gold" />
                  <span className="text-xs text-gray-400 font-medium">Thinking...</span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area - Fixed at bottom */}
          <div className="p-3 bg-white border-t border-gray-100 shrink-0">
            <div className="flex gap-2 items-center bg-gray-50 border border-gray-200 rounded-full px-1 py-1 focus-within:ring-2 focus-within:ring-brand-gold/30 focus-within:border-brand-gold transition-all">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask about price, location..."
                className="flex-1 px-4 py-2 bg-transparent text-sm text-gray-800 placeholder:text-gray-400 focus:outline-none w-full"
              />
              <button 
                onClick={handleSend}
                disabled={isLoading || !inputValue.trim()}
                className="bg-brand-dark text-white p-2.5 rounded-full hover:bg-black transition-all disabled:opacity-50 disabled:cursor-not-allowed hover:scale-105 active:scale-95"
              >
                <Send size={16} />
              </button>
            </div>
            <div className="text-center mt-2">
               <span className="text-[10px] text-gray-400 font-medium">AI can make mistakes. Please verify with sales team.</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AIChatWidget;