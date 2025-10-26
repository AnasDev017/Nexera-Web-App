import React from "react";

export default function ChatsList() {
    const chats = [
        { id: 1, name: "Ali Khan", message: "Hey! What's up?", time: "10:30 AM", avatar: "https://i.pravatar.cc/40?img=1" },
        { id: 2, name: "Sara Malik", message: "Let's meet tomorrow!", time: "9:45 AM", avatar: "https://i.pravatar.cc/40?img=2" },
        { id: 3, name: "Hassan Raza", message: "Did you see that post?", time: "Yesterday", avatar: "https://i.pravatar.cc/40?img=3" },
        { id: 4, name: "Ayesha Noor", message: "Good morning 🌞", time: "8:10 AM", avatar: "https://i.pravatar.cc/40?img=4" },
        { id: 5, name: "Bilal Ahmed", message: "Send the file please.", time: "Yesterday", avatar: "https://i.pravatar.cc/40?img=5" },
        { id: 6, name: "Maryam Fatima", message: "Typing...", time: "Now", avatar: "https://i.pravatar.cc/40?img=6" },
        { id: 7, name: "Zain Shah", message: "Got it ✅", time: "10:05 AM", avatar: "https://i.pravatar.cc/40?img=7" },
        { id: 8, name: "Anaya Khan", message: "LOL 😂", time: "Yesterday", avatar: "https://i.pravatar.cc/40?img=8" },
        { id: 9, name: "Imran Tariq", message: "Let's code tonight!", time: "11:11 PM", avatar: "https://i.pravatar.cc/40?img=9" },
        { id: 10, name: "Hiba Ali", message: "Sure!", time: "Yesterday", avatar: "https://i.pravatar.cc/40?img=10" },
        { id: 11, name: "Sana Javed", message: "Check your mail 📧", time: "9:00 PM", avatar: "https://i.pravatar.cc/40?img=11" },
        { id: 12, name: "Taimoor Khan", message: "I'm coming.", time: "8:22 PM", avatar: "https://i.pravatar.cc/40?img=12" },
        { id: 13, name: "Rabia Saeed", message: "Thanks for helping ❤️", time: "7:45 PM", avatar: "https://i.pravatar.cc/40?img=13" },
        { id: 14, name: "Nabeel Arif", message: "Ok bro", time: "Yesterday", avatar: "https://i.pravatar.cc/40?img=14" },
        { id: 15, name: "Amna Farooq", message: "Call me later", time: "5:10 PM", avatar: "https://i.pravatar.cc/40?img=15" },
        { id: 16, name: "Osama Iqbal", message: "Yo!", time: "6:33 PM", avatar: "https://i.pravatar.cc/40?img=16" },
        { id: 17, name: "Laiba Rehman", message: "Miss you 💕", time: "3:14 PM", avatar: "https://i.pravatar.cc/40?img=17" },
        { id: 18, name: "Danish Ali", message: "What’s the plan?", time: "Yesterday", avatar: "https://i.pravatar.cc/40?img=18" },
        { id: 19, name: "Zoya Tariq", message: "Hmm 🤔", time: "4:20 PM", avatar: "https://i.pravatar.cc/40?img=19" },
        { id: 20, name: "Rehan Malik", message: "See you soon!", time: "2:40 PM", avatar: "https://i.pravatar.cc/40?img=20" },
      ];

  return (
    <div className="h-screen w-full bg-#181818 text-white font-[Ethnocentric] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#1f1f1f]">
        <h1 className="text-xl text-[#0cd8f3c4] tracking-wide font-semibold">
          Chats
        </h1>
        <i className="fas fa-search text-gray-400 text-lg cursor-pointer hover:text-[rgb(23,240,255)] transition" />
      </div>

      {/* Chats List */}
      <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-[#17f0ff]/40 scrollbar-track-[#111]">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className="flex items-center px-4 py-3 hover:bg-[#111] transition cursor-pointer"
          >
            {/* Avatar */}
            <img
              src={chat.avatar}
              alt={chat.name}
              className="w-12 h-12 rounded-full object-cover border border-[#17f0ff]/20"
            />

            {/* Info */}
            <div className="flex-1 ml-3 border-b border-[#111] pb-3">
              <div className="flex justify-between items-center">
                <h2 className="text-sm font-semibold">{chat.name}</h2>
                <span className="text-[10px] text-gray-400">{chat.time}</span>
              </div>
              <div className="flex justify-between items-center">
                <p className="text-xs text-gray-400 truncate">{chat.message}</p>
                {chat.unread > 0 && (
                  <span className="bg-[#0cd8f3c4] text-black text-[10px] font-bold rounded-full px-2 py-0.5">
                    {chat.unread}
                  </span>
                )}
                
              </div>
            </div>
          </div>
        ))}
        
      </div>
</div>
    
  );
}
