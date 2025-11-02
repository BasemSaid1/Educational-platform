"use client";
import { useState, useRef, useEffect } from "react";
import { FaPhoneAlt, FaVideo, FaPaperclip, FaSmile } from "react-icons/fa";
import { IoIosArrowForward } from "react-icons/io";
import { IoSend } from "react-icons/io5";

export default function InstructorChat() {
  const [students] = useState([
    {
      id: 1,
      name: "محمد أحمد",
      lastMessage: "يا أستاذ عندي سؤال",
      time: "09:00",
      unread: true,
      avatar: "https://randomuser.me/api/portraits/men/1.jpg",
      status: "online",
    },
    {
      id: 2,
      name: "سارة علي",
      lastMessage: "المذكرة وصلتني",
      time: "10:30",
      unread: false,
      avatar: "https://randomuser.me/api/portraits/women/2.jpg",
      status: "offline",
    },
    {
      id: 3,
      name: "خالد حسن",
      lastMessage: "الامتحان إمتى؟",
      time: "12:15",
      unread: true,
      avatar: "https://randomuser.me/api/portraits/men/3.jpg",
      status: "online",
    },
    {
      id: 4,
      name: "فاطمة إبراهيم",
      lastMessage: "محتاجة مساعدة في البحث",
      time: "13:45",
      unread: false,
      avatar: "https://randomuser.me/api/portraits/women/4.jpg",
      status: "online",
    },
  ]);

  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "السلام عليكم يا أستاذ، عندي مشكلة في حل السؤال التالت.",
      time: "09:00",
      sender: "student",
    },
    {
      id: 2,
      text: "تمام يا محمد، ابعتهولي وهنحل مع بعض.",
      time: "09:05",
      sender: "me",
    },
    { id: 3, text: "جزاك الله خير ❤️", time: "09:06", sender: "student" },
  ]);

  const [activeStudent, setActiveStudent] = useState(null);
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

  const getStatusText = (student) => {
    return student.status === "online" ? "متصل الآن" : "غير متصل";
  };

  const getStatusColor = (student) => {
    return student.status === "online" ? "text-green-500" : "text-gray-500";
  };

  return (
    <div dir="rtl" className="flex h-screen bg-gray-100 overflow-hidden">
      {/* Sidebar - الطلاب */}
      <div
        className={`absolute md:relative md:w-1/4 w-full h-full md:h-auto bg-white border-l border-gray-300 z-20 transform transition-transform duration-300 
        ${
          showChat ? "-translate-x-full md:translate-x-0" : "translate-x-0"
        } overflow-y-auto`}
      >
        <div className="p-4 border-b bg-white sticky top-0 z-10">
          <h2 className="text-lg font-bold">الطلاب</h2>
          <p className="text-xs text-gray-500 mt-1">
            قائمة الطلاب المسجلين في الدورة
          </p>
        </div>
        {students.map((s) => (
          <div
            key={s.id}
            onClick={() => {
              setActiveStudent(s);
              setShowChat(true);
            }}
            className={`flex items-center justify-between p-4 border-b border-gray-300 cursor-pointer transition-colors ${
              activeStudent?.id === s.id ? "bg-red-50" : "hover:bg-gray-100"
            }`}
          >
            <div className="flex items-center">
              <div className="relative">
                <img
                  src={s.avatar}
                  alt={s.name}
                  className="w-12 h-12 rounded-full object-cover mr-3"
                />
                <span
                  className={`absolute bottom-0 right-0 w-3 h-3 rounded-full border-2 border-white ${
                    s.status === "online" ? "bg-green-500" : "bg-gray-400"
                  }`}
                ></span>
              </div>
              <div>
                <h3 className="font-semibold">{s.name}</h3>
                <p className="text-sm text-gray-500 truncate max-w-[140px]">
                  {s.lastMessage}
                </p>
              </div>
            </div>
            <div className="text-left">
              <p className="text-xs text-gray-400">{s.time}</p>
              {s.unread && (
                <span className="w-3 h-3 bg-red-500 rounded-full inline-block mt-1"></span>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {activeStudent ? (
          <>
            {/* Header */}
            <div className="flex items-center justify-between bg-red-600 text-white p-4">
              <div className="flex items-center gap-3">
                {/* زر رجوع في الموبايل */}
                <button
                  onClick={() => setShowChat(false)}
                  className="md:hidden bg-white text-red-600 w-7 h-7 flex justify-center items-center rounded-full"
                >
                  <IoIosArrowForward />
                </button>
                <img
                  src={activeStudent.avatar}
                  alt={activeStudent.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-bold">{activeStudent.name}</h3>
                  <p className={`text-xs ${getStatusColor(activeStudent)}`}>
                    {getStatusText(activeStudent)}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-lg">
                <FaVideo className="cursor-pointer hover:text-red-200 transition-colors" />
                <FaPhoneAlt className="cursor-pointer hover:text-red-200 transition-colors" />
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
                  placeholder="اكتب رد..."
                  className="w-full border border-gray-300 rounded-full px-4 pr-12 py-2 focus:outline-none focus:ring-2 focus:ring-red-300"
                />
                <button className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700">
                  <FaSmile size={16} />
                </button>
                <button className="absolute left-10 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-gray-700">
                  <FaPaperclip size={16} />
                </button>
              </div>
              <button
                onClick={handleSendMessage}
                disabled={message.trim() === ""}
                className="bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <IoSend size={16} />
              </button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-gray-500 bg-gray-50 p-4">
            <div className="text-center max-w-md">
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
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">
                دردشة الطلاب
              </h3>
              <p>اختر طالباً من القائمة لبدء المحادثة</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
