"use client";

import { MessageCircle, Send } from "lucide-react";

export default function Chat() {
  return (
    <div className="lg:w-1/2 lg:min-h-screen bg-primary-dark flex flex-col">

      <div className="px-6 py-5 border-b border-white/10 flex items-center gap-3">
        <div className="w-9 h-9 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
          <MessageCircle size={16} color="white" />
        </div>
        <div className="flex-1">
          <p className="text-white text-sm font-medium">CastorBot</p>
          <div className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 inline-block" />
            <span className="text-white/40 text-xs">En ligne</span>
          </div>
        </div>
      </div>

      <div className="flex-1 px-6 py-8 flex flex-col gap-4 overflow-y-auto">
        <div className="flex gap-3 items-end">
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
            <MessageCircle size={13} color="white" />
          </div>
          <div className="bg-white/10 backdrop-blur-sm text-white/90 text-sm px-4 py-3 rounded-2xl rounded-bl-sm max-w-xs leading-relaxed">
            Bonjour ! Je suis CastorBot, votre conseiller salle de bain. Recherchez-vous quelque chose en particulier ?
          </div>
        </div>
      </div>

      <div className="px-6 py-5 border-t border-white/10">
        <div className="flex gap-3 items-center bg-white/10 rounded-2xl px-4 py-3">
          <input
            type="text"
            placeholder="Posez votre question..."
            className="flex-1 bg-transparent text-white placeholder:text-white/30 text-sm outline-none"
          />
          <button className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center flex-shrink-0 hover:bg-primary/80 transition-colors">
            <Send size={14} color="white" />
          </button>
        </div>
      </div>

    </div>
  );
}