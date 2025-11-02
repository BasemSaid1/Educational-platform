"use client";
import { useState, useRef, useEffect } from "react";
import { FaPhoneAlt, FaVideo, FaPaperclip, FaSmile } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { IoSend } from "react-icons/io5";

export default function Chat() {
  // بيانات تجريبية كأنها جاية من API
  const [teachers] = useState([
    {
      id: 1,
      name: "احمد علي",
      lastMessage: "السلام عليكم",
      time: "03:00",
      unread: true,
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
    },
    {
      id: 2,
      name: "محمود حسن",
      lastMessage: "تمام يا أستاذ",
      time: "04:10",
      unread: false,
      avatar: "https://randomuser.me/api/portraits/men/2.jpg",
    },
    {
      id: 3,
      name: "سارة محمد",
      lastMessage: "شكراً",
      time: "05:30",
      unread: true,
      avatar: "https://randomuser.me/api/portraits/women/3.jpg",
    },
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "السلام عليكم، عندي مشكلة في رفع مادة الفيزياء للصف الثاني الثانوي. الملف مش راضي يتحمل.",
      time: "03:00",
      sender: "teacher",
    },
    {
      id: 2,
      text: "أهلاً، ممكن توضحلي أكثر نوع المشكلة؟",
      time: "03:02",
      sender: "me",
    },
    {
      id: 3,
      text: "تمام يا أستاذ، هراجع الموضوع مع فريق الدعم وأرد عليك خلال ساعة.",
      time: "03:05",
      sender: "teacher",
    },
  ]);

  const [activeTeacher, setActiveTeacher] = useState(teachers[0]);
  const [showChat, setShowChat] = useState(false);
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = () => {
    if (message.trim() === "") return;

    const newMessage = {
      id: messages.length + 1,
      text: message,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      sender: "me",
    };

    setMessages([...messages, newMessage]);
    setMessage("");
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      handleSendMessage();
    }
  };

  return (
    <div dir="rtl" className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <div
        className={`absolute md:relative md:w-1/4 w-full h-full md:h-auto bg-white border-l border-gray-300 z-20 transform transition-transform duration-300 
        ${
          showChat ? "-translate-x-full md:translate-x-0" : "translate-x-0"
        } overflow-y-auto`}
      >
        <h2 className="text-lg font-bold p-4 border-b">المدرسين</h2>
        {teachers.map((t) => (
          <div
            key={t.id}
            onClick={() => {
              setActiveTeacher(t);
              setShowChat(true);
            }}
            className={`flex items-center justify-between p-4 border-b border-gray-300 hover:bg-gray-100 cursor-pointer ${
              activeTeacher.id === t.id ? "bg-red-50" : ""
            }`}
          >
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden mr-3">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="font-semibold">{t.name}</h3>
                <p className="text-sm text-gray-500 truncate max-w-[140px]">
                  {t.lastMessage}
                </p>
              </div>
            </div>
            <div className="text-left">
              <p className="text-xs text-gray-400">{t.time}</p>
              {t.unread && (
                <span className="w-3 h-3 bg-red-500 rounded-full inline-block mt-1"></span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {activeTeacher ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between bg-red-600 text-white p-4">
              <div className="flex items-center gap-3">
                {/* زر للرجوع في الموبايل */}
                <button
                  onClick={() => setShowChat(false)}
                  className="md:hidden bg-white text-red-600 w-7 h-7 flex justify-center items-center rounded-full"
                >
                  <IoIosArrowForward />
                </button>
                <div className="w-10 h-10 bg-gray-300 rounded-full overflow-hidden">
                  <img
                    src={activeTeacher.avatar}
                    alt={activeTeacher.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold">{activeTeacher.name}</h3>
                  <p className="text-xs">متصل الآن</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-lg">
                <FaVideo className="cursor-pointer" />
                <FaPhoneAlt className="cursor-pointer" />
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-50">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${
                    msg.sender === "me" ? "justify-end" : "justify-start"
                  }`}
                >
                  <div
                    className={`max-w-xs md:max-w-md p-3 rounded-2xl text-sm ${
                      msg.sender === "me"
                        ? "bg-black text-white rounded-tr-none"
                        : "bg-pink-100 text-black rounded-tl-none"
                    }`}
                  >
                    <p className="break-words">{msg.text}</p>
                    <span className="block text-xs mt-2 opacity-70 text-left">
                      {msg.time}
                    </span>
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t bg-white flex gap-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="اكتب رسالة..."
                  className="w-full border rounded-full px-4 pr-12 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                />
                <button className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                  <FaSmile size={16} />
                </button>
                <button className="absolute left-10 top-1/2 transform -translate-y-1/2 text-gray-500">
                  <FaPaperclip size={16} />
                </button>
              </div>
              <button
                onClick={handleSendMessage}
                className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition-colors"
              >
                <IoSend size={16} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-500 bg-gray-50">
            <div className="text-center">
              <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8 text-gray-500"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"
                  />
                </svg>
              </div>
              <p>اختر محادثة لبدء الشات</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
