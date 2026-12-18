import React, { useState, useEffect, useRef } from 'react';
import {
  Bot, Send, Sparkles, Info, RefreshCw, User,
  HeartPulse, Camera, Image as ImageIcon, X, Trash2,
  ChefHat, Utensils, Apple, ShieldCheck
} from 'lucide-react';
import api from '../../services/api';
import toast from 'react-hot-toast';

// ─── Helper: Compress image to avoid excessive payload size ───
const compressImage = (file, maxWidth = 1024, quality = 0.8) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;
      img.onload = () => {
        let width = img.width;
        let height = img.height;
        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
};

// ─── Helper: Lightweight Rich Markdown & Table Renderer ───
function FormattedMessage({ content }) {
  if (!content) return null;

  // Split into lines for parsing
  const lines = content.split('\n');
  const renderedElements = [];
  let tableRows = [];
  let inTable = false;

  const flushTable = (key) => {
    if (tableRows.length === 0) return null;
    const headerRow = tableRows[0];
    const dataRows = tableRows.slice(1).filter(r => !r.every(c => /^[-:| ]+$/.test(c)));

    const tableEl = (
      <div key={`table-${key}`} className="my-3 overflow-x-auto rounded-xl border border-gray-200 dark:border-dark-700 bg-white/50 dark:bg-dark-900/50">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-primary-500/10 text-primary-600 dark:text-primary-400 font-bold border-b border-gray-200 dark:border-dark-700">
            <tr>
              {headerRow.map((cell, idx) => (
                <th key={idx} className="px-3 py-2 border-r last:border-r-0 border-gray-200 dark:border-dark-700">
                  {cell.trim()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100 dark:divide-dark-800">
            {dataRows.map((row, rIdx) => (
              <tr key={rIdx} className="hover:bg-primary-500/5 transition-colors">
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="px-3 py-2 border-r last:border-r-0 border-gray-100 dark:border-dark-800 font-medium">
                    {formatInlineText(cell.trim())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );

    tableRows = [];
    inTable = false;
    return tableEl;
  };

  function formatInlineText(text) {
    // Handle **bold**
    const parts = text.split(/(\*\*[^*]+\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith('**') && part.endsWith('**')) {
        return <strong key={i} className="font-bold text-gray-950 dark:text-gray-100">{part.slice(2, -2)}</strong>;
      }
      return part;
    });
  }

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];

    // Table row detection (| ... |)
    if (line.trim().startsWith('|') && line.trim().endsWith('|')) {
      inTable = true;
      const cells = line.trim().slice(1, -1).split('|');
      tableRows.push(cells);
      continue;
    } else if (inTable) {
      renderedElements.push(flushTable(i));
    }

    // Headings
    if (line.startsWith('### ')) {
      renderedElements.push(
        <h3 key={i} className="text-base sm:text-lg font-bold text-primary-600 dark:text-primary-400 mt-3 mb-1.5 flex items-center gap-1.5">
          {formatInlineText(line.slice(4))}
        </h3>
      );
    } else if (line.startsWith('#### ')) {
      renderedElements.push(
        <h4 key={i} className="text-sm sm:text-base font-semibold text-gray-900 dark:text-gray-100 mt-2.5 mb-1">
          {formatInlineText(line.slice(5))}
        </h4>
      );
    } else if (line.startsWith('---')) {
      renderedElements.push(
        <hr key={i} className="my-2.5 border-gray-200 dark:border-dark-700" />
      );
    } else if (line.trim().startsWith('• ') || line.trim().startsWith('- ')) {
      renderedElements.push(
        <div key={i} className="flex items-start gap-2 my-1 pl-1">
          <span className="text-primary-500 font-bold shrink-0">•</span>
          <span className="flex-1">{formatInlineText(line.trim().slice(2))}</span>
        </div>
      );
    } else if (/^\d+\.\s/.test(line.trim())) {
      const match = line.trim().match(/^(\d+\.)\s(.*)$/);
      renderedElements.push(
        <div key={i} className="flex items-start gap-2 my-1 pl-1">
          <span className="text-primary-500 font-bold shrink-0">{match[1]}</span>
          <span className="flex-1">{formatInlineText(match[2])}</span>
        </div>
      );
    } else if (line.trim() === '') {
      renderedElements.push(<div key={i} className="h-1.5" />);
    } else {
      renderedElements.push(
        <p key={i} className="my-0.5 leading-relaxed">
          {formatInlineText(line)}
        </p>
      );
    }
  }

  if (inTable) {
    renderedElements.push(flushTable(lines.length));
  }

  return <div className="space-y-0.5">{renderedElements}</div>;
}

export default function AICoach() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: `### 🌟 Welcome to LifeSync AI Health & Nutrition Coach!

I'm your personalized Health, Nutrition & Cooking AI assistant (smart, responsive & ChatGPT-grade).

**Here's what you can ask me:**
• 🥗 **Food Nutrition Breakdown:** Type any food name or upload a photo — I'll immediately calculate its protein, fat, carbohydrates, and calories!
• 🍳 **Healthy Cooking Recipes:** Ask for step-by-step healthy cooking instructions for meals (chicken, oats, dal, eggs, fish, etc.) with minimal oil and preserved nutrients.
• 🏋️‍♂️ **Fitness & Diet Guidance:** Goal-based workout routines, hydration plans, and wellness advice.

🌐 **Language Policy:** I respond in **English** by default. However, if you ask a question in your mother tongue (বাংলা, हिन्दी, Español, etc.), I will respond in that same language!

🚫 **Health Policy:** I strictly answer questions related to **health, fitness, nutrition, and cooking**. Off-topic queries will be politely declined.

What would you like to know today? Type your question below or upload a food photo!`,
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [aiStatus, setAiStatus] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const messagesEndRef = useRef(null);
  const fileInputRef = useRef(null);

  const fetchStatus = async () => {
    try {
      const res = await api.get('/ai/status');
      if (res.data?.success) {
        setAiStatus(res.data.data);
      }
    } catch (err) {
      console.warn('Could not fetch AI status');
    }
  };

  useEffect(() => {
    fetchStatus();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  // Handle image file selection
  const handleFileChange = async (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please select an image file.');
      return;
    }

    try {
      const compressedBase64 = await compressImage(file);
      setSelectedImage(compressedBase64);
      toast.success('Food photo attached!');
    } catch (err) {
      toast.error('Failed to process image');
    }
  };

  // Handle clipboard paste of images (Ctrl+V)
  const handlePaste = async (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;

    for (const item of items) {
      if (item.type.indexOf('image') !== -1) {
        const file = item.getAsFile();
        if (file) {
          await handleFileChange(file);
          e.preventDefault();
          break;
        }
      }
    }
  };

  // Handle drag and drop
  const handleDrop = async (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = e.dataTransfer?.files;
    if (files && files.length > 0) {
      await handleFileChange(files[0]);
    }
  };

  const handleSendMessage = async (queryText) => {
    const textToSend = (queryText || inputMessage).trim();
    const imageToSend = selectedImage;

    if ((!textToSend && !imageToSend) || loading) return;

    // Build user message for UI
    const userMsg = {
      role: 'user',
      content: textToSend || 'Analyze this food photo for nutrition and calories',
      image: imageToSend,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setInputMessage('');
    setSelectedImage(null);
    setLoading(true);

    // Format recent history for ChatGPT-like context
    const historyPayload = messages
      .filter(m => m.role === 'user' || m.role === 'assistant')
      .slice(-8)
      .map(m => ({
        role: m.role === 'user' ? 'user' : 'model',
        parts: [{ text: m.content }]
      }));

    try {
      const res = await api.post('/ai/chat', {
        message: textToSend,
        image: imageToSend,
        history: historyPayload
      });

      if (res.data?.success) {
        const assistantMsg = {
          role: 'assistant',
          content: res.data.data.reply,
          isAIGenerated: res.data.data.isAIGenerated,
          mode: res.data.data.mode,
          statusMessage: res.data.data.statusMessage,
          timestamp: new Date(res.data.data.timestamp)
        };
        setMessages(prev => [...prev, assistantMsg]);
      }
    } catch (err) {
      const errorReply = err.response?.data?.message || 'Unable to process query at this time. Please try again.';
      toast.error(errorReply);
      setMessages(prev => [
        ...prev,
        {
          role: 'assistant',
          content: `**[System Notice]:** ${errorReply}`,
          timestamp: new Date()
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const clearChat = () => {
    if (window.confirm('Clear conversation history?')) {
      setMessages([
        {
          role: 'assistant',
          content: 'Chat restarted. Feel free to ask about food nutrition, recipes, workouts, or upload a photo!',
          timestamp: new Date()
        }
      ]);
      setSelectedImage(null);
      toast.success('Conversation reset');
    }
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
      className={`p-3 sm:p-6 lg:p-8 max-w-5xl mx-auto flex flex-col h-[calc(100vh-5rem)] space-y-3 animate-fade-in ${
        isDragging ? 'ring-2 ring-primary-500 rounded-3xl bg-primary-500/5' : ''
      }`}
    >
      {/* Header & Status Banner */}
      <div className="pb-3 border-b border-gray-100 dark:border-dark-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-0.5 rounded-full bg-primary-500/10 text-primary-500 text-xs font-bold uppercase mb-1">
            <Bot size={13} /> Real-Time Health & Nutrition AI
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-gray-900 dark:text-gray-100 flex items-center gap-2">
            <span>LifeSync AI Coach</span>
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {/* Engine status indicator */}
          {aiStatus && (
            <div className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-xl bg-gray-100 dark:bg-dark-800 border border-gray-200 dark:border-dark-700">
              <span className={`w-2.5 h-2.5 rounded-full ${aiStatus.isConfigured ? 'bg-emerald-500 animate-pulse' : 'bg-cyan-500'}`} />
              <span className="text-gray-700 dark:text-gray-300 font-semibold">
                {aiStatus.isConfigured ? 'Google Gemini 2.0 Flash (Live AI)' : 'LifeSync Nutrition Engine'}
              </span>
            </div>
          )}

          {/* Clear conversation button */}
          <button
            onClick={clearChat}
            className="p-2 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
            title="Reset conversation"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      {/* Feature Capability Badges */}
      <div className="grid grid-cols-3 gap-2 shrink-0 text-xs">
        <div className="p-2 rounded-xl bg-primary-500/5 border border-primary-500/10 flex items-center gap-2 text-gray-700 dark:text-gray-300">
          <Apple size={16} className="text-primary-500 shrink-0" />
          <span className="truncate">Food Protein & Fat Analysis</span>
        </div>
        <div className="p-2 rounded-xl bg-primary-500/5 border border-primary-500/10 flex items-center gap-2 text-gray-700 dark:text-gray-300">
          <ChefHat size={16} className="text-primary-500 shrink-0" />
          <span className="truncate">Healthy Cooking Recipes</span>
        </div>
        <div className="p-2 rounded-xl bg-primary-500/5 border border-primary-500/10 flex items-center gap-2 text-gray-700 dark:text-gray-300">
          <ShieldCheck size={16} className="text-primary-500 shrink-0" />
          <span className="truncate">Health & Nutrition Scope Only</span>
        </div>
      </div>

      {/* Chat Messages Log Area */}
      <div className="flex-1 overflow-y-auto space-y-4 p-4 rounded-2xl bg-white dark:bg-dark-900 border border-gray-200 dark:border-dark-700 shadow-sm">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`flex items-start gap-3 ${
              msg.role === 'user' ? 'flex-row-reverse' : ''
            }`}
          >
            {/* Avatar */}
            <div
              className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${
                msg.role === 'user'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gradient-to-tr from-primary-500 to-accent-500 text-white shadow-sm'
              }`}
            >
              {msg.role === 'user' ? <User size={16} /> : <Bot size={16} />}
            </div>

            {/* Content Bubble */}
            <div
              className={`max-w-[88%] sm:max-w-[80%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                msg.role === 'user'
                  ? 'bg-primary-600 text-white rounded-tr-none'
                  : 'bg-gray-50 dark:bg-dark-800 border border-gray-100 dark:border-dark-700 text-gray-800 dark:text-gray-200 rounded-tl-none'
              }`}
            >
              {/* If user uploaded an image with their message */}
              {msg.image && (
                <div className="mb-3 rounded-xl overflow-hidden border border-white/20 max-w-xs shadow-md">
                  <img
                    src={msg.image}
                    alt="Food item uploaded"
                    className="w-full h-auto max-h-56 object-cover"
                  />
                  <div className="bg-black/40 text-white text-[11px] px-2 py-1 flex items-center gap-1.5 backdrop-blur-sm">
                    <Camera size={12} />
                    <span>Uploaded Food Photo</span>
                  </div>
                </div>
              )}

              {/* Message text with rich markdown formatting */}
              {msg.role === 'user' ? (
                <div className="whitespace-pre-line font-medium">{msg.content}</div>
              ) : (
                <FormattedMessage content={msg.content} />
              )}

              {/* Status footer for assistant messages */}
              {msg.role === 'assistant' && msg.statusMessage && (
                <div className="mt-3 pt-2 border-t border-gray-200/50 dark:border-dark-700/50 text-[10px] text-gray-400 flex items-center justify-between">
                  <span className="flex items-center gap-1">
                    <Sparkles size={11} className="text-primary-500" />
                    {msg.statusMessage}
                  </span>
                  <span>{new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-primary-500 to-accent-500 text-white flex items-center justify-center animate-pulse">
              <Bot size={16} />
            </div>
            <div className="p-3.5 rounded-2xl rounded-tl-none bg-gray-50 dark:bg-dark-800 border border-gray-100 dark:border-dark-700 text-xs text-gray-500 flex items-center gap-2">
              <RefreshCw size={14} className="animate-spin text-primary-500" />
              <span>
                {selectedImage ? 'Scanning food photo & analyzing nutrition...' : 'Analyzing from health & nutrition database...'}
              </span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Prompt Chips */}
      {aiStatus?.suggestions && aiStatus.suggestions.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-1 shrink-0">
          <span className="text-[11px] font-bold text-gray-400 shrink-0 flex items-center gap-1">
            <Sparkles size={12} className="text-primary-500" />
            <span>Suggested:</span>
          </span>
          {aiStatus.suggestions.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="text-xs px-3 py-1.5 rounded-xl border border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-gray-600 dark:text-gray-300 hover:border-primary-500 hover:text-primary-500 shrink-0 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Image Preview Banner if an image is selected */}
      {selectedImage && (
        <div className="p-2.5 rounded-2xl bg-primary-500/10 border border-primary-500/20 flex items-center justify-between shrink-0 animate-fade-in">
          <div className="flex items-center gap-3">
            <img
              src={selectedImage}
              alt="Selected food preview"
              className="w-12 h-12 object-cover rounded-xl border border-primary-500/30"
            />
            <div>
              <div className="text-xs font-bold text-primary-600 dark:text-primary-400 flex items-center gap-1">
                <Camera size={13} /> Food Photo Attached
              </div>
              <div className="text-[11px] text-gray-500 dark:text-gray-400">
                Click send or type additional questions
              </div>
            </div>
          </div>
          <button
            onClick={() => setSelectedImage(null)}
            className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
            title="Remove image"
          >
            <X size={16} />
          </button>
        </div>
      )}

      {/* Chat Input Bar */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleSendMessage();
        }}
        className="flex items-center gap-2 shrink-0"
      >
        {/* Hidden file input for camera/photo upload */}
        <input
          type="file"
          ref={fileInputRef}
          accept="image/*"
          className="hidden"
          onChange={(e) => {
            if (e.target.files && e.target.files[0]) {
              handleFileChange(e.target.files[0]);
            }
          }}
        />

        {/* Upload Photo Button */}
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={loading}
          className={`p-3 rounded-xl border transition-all flex items-center justify-center shrink-0 ${
            selectedImage
              ? 'border-primary-500 bg-primary-500/10 text-primary-500'
              : 'border-gray-200 dark:border-dark-700 bg-white dark:bg-dark-900 text-gray-500 hover:text-primary-500 hover:border-primary-500'
          }`}
          title="Upload / Capture food photo"
        >
          <Camera size={18} />
        </button>

        {/* Text Input */}
        <div className="relative flex-1">
          <input
            type="text"
            placeholder="Ask about food nutrition, healthy recipes, workouts, or upload a photo..."
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onPaste={handlePaste}
            disabled={loading}
            maxLength={4000}
            className="input py-3 px-4 text-xs sm:text-sm"
          />
        </div>

        {/* Send Button */}
        <button
          type="submit"
          disabled={loading || (!inputMessage.trim() && !selectedImage)}
          className="btn-primary p-3 rounded-xl disabled:opacity-50 shrink-0"
          title="Send message"
        >
          <Send size={18} />
        </button>
      </form>

      {/* Non-medical Disclaimer Footer */}
      <div className="flex items-center justify-center gap-1.5 text-[11px] text-gray-400 text-center shrink-0">
        <HeartPulse size={12} className="text-gray-400 shrink-0" />
        <span>LifeSync AI provides health, nutrition & cooking guidance only. Not intended as medical advice or prescription.</span>
      </div>
    </div>
  );
}
