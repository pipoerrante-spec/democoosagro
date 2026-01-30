"use client";

import { useState, useRef, useEffect } from "react";
import { X, Send, Paperclip, Mic, Bot, User } from "lucide-react";
import { Button } from "./ui/button";
import { AnimatePresence, motion } from "framer-motion";
import { CoosagroLogo } from "./CoosagroLogo"; // Assuming this exists, or use plain text

export function ChatWidget({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
    const [messages, setMessages] = useState<{ id: number; text: string; sender: "bot" | "user"; time: string }[]>([
        { id: 1, text: "¡Hola! 👋 Bienvenido a Coosagro Digital.", sender: "bot", time: "Justo ahora" },
        { id: 2, text: "¿En qué puedo ayudarte hoy? Puedes preguntarme sobre tus créditos, inversiones o estado de cuenta.", sender: "bot", time: "Justo ahora" }
    ]);
    const [inputValue, setInputValue] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isTyping]);

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const newMessage = {
            id: Date.now(),
            text: inputValue,
            sender: "user" as const,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        setMessages((prev) => [...prev, newMessage]);
        setInputValue("");
        setIsTyping(true);

        // Simulate bot response
        setTimeout(() => {
            setIsTyping(false);
            const botResponse = {
                id: Date.now() + 1,
                text: "Entiendo. Un ejecutivo especializado está analizando tu solicitud en tiempo real. ¿Deseas agendar una videollamada para finalizar el proceso?",
                sender: "bot" as const,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages((prev) => [...prev, botResponse]);
        }, 2000);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20, x: -20 }}
                    animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: 20, x: -20 }}
                    transition={{ duration: 0.3, ease: "easeOut" }}
                    className="fixed bottom-28 left-8 z-[9999] w-[380px] h-[600px] flex flex-col bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden font-sans origin-bottom-left"
                >
                    {/* Header Premium - Redesigned */}
                    <div className="bg-gradient-to-r from-[#16a34a] to-[#15803d] p-5 flex items-center justify-between relative shadow-md">

                        <div className="flex items-center gap-4 relative z-10">
                            <div className="relative">
                                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-white/20">
                                    {/* More professional icon */}
                                    <div className="relative">
                                        <User className="w-6 h-6 text-[#16a34a]" strokeWidth={2.5} />
                                        <div className="absolute -bottom-1 -right-1 bg-[#16a34a] rounded-full p-0.5 border border-white">
                                            <Bot className="w-3 h-3 text-white" />
                                        </div>
                                    </div>
                                </div>
                                <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-400 border-2 border-white rounded-full"></div>
                            </div>
                            <div>
                                <h3 className="font-bold text-white text-lg leading-tight">Soporte Coosagro</h3>
                                <p className="text-green-100 text-xs font-medium opacity-90">
                                    Ejecutivo Virtual • <span className="text-white font-bold">En línea</span>
                                </p>
                            </div>
                        </div>

                        <Button size="icon" variant="ghost" className="text-white hover:bg-white/20 rounded-full h-8 w-8 transition-colors" onClick={onClose}>
                            <X className="w-5 h-5" />
                        </Button>
                    </div>

                    {/* Chat Body */}
                    <div className="flex-1 bg-slate-50 p-5 overflow-y-auto space-y-6">
                        <div className="flex justify-center mb-4">
                            <span className="text-[10px] text-gray-400 bg-gray-100 px-3 py-1 rounded-full uppercase tracking-wider font-semibold">Hoy</span>
                        </div>

                        {messages.map((msg) => (
                            <motion.div
                                key={msg.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                            >
                                <div className={`max-w-[80%] rounded-2xl p-4 shadow-sm text-sm leading-relaxed relative ${msg.sender === "user"
                                    ? "bg-[#16a34a] text-white rounded-tr-none"
                                    : "bg-white text-gray-700 border border-gray-100 rounded-tl-none"
                                    }`}>
                                    {msg.text}
                                    <span className={`text-[10px] absolute bottom-1 ${msg.sender === 'user' ? 'right-2 text-white/70' : 'left-2 text-gray-400'} mt-2 block`}>
                                        {msg.time}
                                    </span>
                                </div>
                            </motion.div>
                        ))}

                        {isTyping && (
                            <div className="flex justify-start">
                                <div className="bg-white border border-gray-100 p-4 rounded-2xl rounded-tl-none flex gap-1 items-center shadow-sm">
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input Area */}
                    <div className="p-4 bg-white border-t border-gray-100">
                        <div className="relative flex items-center gap-2">
                            <Button size="icon" variant="ghost" className="text-gray-400 hover:text-[#16a34a] hover:bg-green-50 transition-colors">
                                <Paperclip className="w-5 h-5" />
                            </Button>
                            <input
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                                placeholder="Escribe tu consulta..."
                                className="flex-1 bg-gray-100 text-gray-900 placeholder:text-gray-400 rounded-full py-3 px-5 focus:outline-none focus:ring-2 focus:ring-[#16a34a]/20 focus:bg-white transition-all text-sm font-medium"
                            />
                            <Button
                                size="icon"
                                className="bg-[#16a34a] hover:bg-[#15803d] text-white rounded-full h-10 w-10 shrink-0 shadow-lg shadow-green-500/20"
                                onClick={handleSend}
                            >
                                {inputValue.trim() ? <Send className="w-4 h-4 ml-0.5" /> : <Mic className="w-4 h-4" />}
                            </Button>
                        </div>
                        <div className="text-center mt-2">
                            <p className="text-[10px] text-gray-300 flex items-center justify-center gap-1">
                                <ShieldCheck className="w-3 h-3" /> Chat seguro y encriptado
                            </p>
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

// Helper icon
function ShieldCheck({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" />
            <path d="m9 12 2 2 4-4" />
        </svg>
    )
}
