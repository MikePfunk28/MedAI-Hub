import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Paperclip, Mic, Image, FileText, Brain } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'text' | 'medical-analysis' | 'research-summary';
}

const ChatInterface = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: 'Hello! I\'m your AI medical assistant. I can help you with symptom analysis, medical research, treatment recommendations, and answer any health-related questions you may have. How can I assist you today?',
      sender: 'ai',
      timestamp: new Date(Date.now() - 300000),
      type: 'text'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      let aiResponse = '';
      let responseType: 'text' | 'medical-analysis' | 'research-summary' = 'text';

      if (inputText.toLowerCase().includes('symptom') || inputText.toLowerCase().includes('pain')) {
        aiResponse = 'Based on the symptoms you\'ve described, I\'d recommend a thorough evaluation. Here are some initial considerations:\n\n• Monitor the frequency and intensity\n• Note any triggers or patterns\n• Consider recent changes in lifestyle or medication\n• Document associated symptoms\n\nWould you like me to guide you through a more detailed symptom analysis?';
        responseType = 'medical-analysis';
      } else if (inputText.toLowerCase().includes('research') || inputText.toLowerCase().includes('study')) {
        aiResponse = 'I found several relevant research papers on this topic. Here\'s a summary of the most recent findings:\n\n• 15 peer-reviewed studies published in 2024\n• Significant improvements shown in 73% of trials\n• Recommended by major medical associations\n• Currently in Phase III clinical trials\n\nWould you like me to provide more detailed information about any specific study?';
        responseType = 'research-summary';
      } else {
        aiResponse = `I understand you're asking about "${inputText}". Let me provide you with accurate, evidence-based medical information. Based on current medical literature and clinical guidelines, here's what I can tell you:\n\nThis is a comprehensive response that takes into account multiple factors and current best practices. Would you like me to elaborate on any specific aspect?`;
      }

      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
        type: responseType
      };

      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 2000);
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-12rem)] flex flex-col">
      {/* Chat Header */}
      <div className="bg-white rounded-t-xl shadow-sm border border-gray-200 border-b-0 p-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center">
            <Brain className="h-5 w-5 text-white" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Medical AI Assistant</h3>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-green-600">Online & Ready</span>
            </div>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div className="flex-1 bg-gray-50 overflow-y-auto p-4 space-y-4">
        {messages.map((message) => (
          <div
            key={message.id}
            className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`max-w-3xl ${message.sender === 'user' ? 'order-2' : 'order-1'}`}>
              <div
                className={`flex items-start space-x-3 ${
                  message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''
                }`}
              >
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === 'user' 
                    ? 'bg-blue-600' 
                    : message.type === 'medical-analysis' 
                      ? 'bg-green-600' 
                      : message.type === 'research-summary'
                        ? 'bg-purple-600'
                        : 'bg-gray-600'
                }`}>
                  {message.sender === 'user' ? (
                    <User className="h-4 w-4 text-white" />
                  ) : (
                    <Bot className="h-4 w-4 text-white" />
                  )}
                </div>
                <div className={`flex-1 ${message.sender === 'user' ? 'text-right' : ''}`}>
                  <div
                    className={`inline-block p-4 rounded-2xl ${
                      message.sender === 'user'
                        ? 'bg-blue-600 text-white'
                        : message.type === 'medical-analysis'
                          ? 'bg-green-50 border border-green-200 text-gray-900'
                          : message.type === 'research-summary'
                            ? 'bg-purple-50 border border-purple-200 text-gray-900'
                            : 'bg-white border border-gray-200 text-gray-900'
                    }`}
                  >
                    <p className="whitespace-pre-line">{message.text}</p>
                  </div>
                  <div className={`text-xs text-gray-500 mt-1 ${message.sender === 'user' ? 'text-right' : ''}`}>
                    {formatTime(message.timestamp)}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Typing Indicator */}
        {isTyping && (
          <div className="flex justify-start">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-gray-600 rounded-full flex items-center justify-center">
                <Bot className="h-4 w-4 text-white" />
              </div>
              <div className="bg-white border border-gray-200 p-4 rounded-2xl">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="bg-white rounded-b-xl shadow-sm border border-gray-200 border-t-0 p-4">
        <div className="flex items-center space-x-3">
          <div className="flex space-x-2">
            <button className="p-2 rounded-md hover:bg-gray-100 transition-colors">
              <Paperclip className="h-5 w-5 text-gray-500" />
            </button>
            <button className="p-2 rounded-md hover:bg-gray-100 transition-colors">
              <Image className="h-5 w-5 text-gray-500" />
            </button>
            <button className="p-2 rounded-md hover:bg-gray-100 transition-colors">
              <Mic className="h-5 w-5 text-gray-500" />
            </button>
          </div>
          <div className="flex-1 relative">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask about symptoms, research, treatments, or any medical question..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isTyping}
            />
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!inputText.trim() || isTyping}
            className={`p-3 rounded-lg transition-all duration-200 ${
              !inputText.trim() || isTyping
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-md hover:shadow-lg'
            }`}
          >
            <Send className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2 mt-3">
          {[
            'Analyze symptoms',
            'Drug interactions',
            'Treatment options',
            'Latest research',
            'Emergency protocols'
          ].map((action) => (
            <button
              key={action}
              onClick={() => setInputText(action)}
              className="px-3 py-1.5 bg-gray-100 text-gray-700 text-sm rounded-full hover:bg-gray-200 transition-colors"
            >
              {action}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;