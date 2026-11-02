"use client";

import { useState } from "react";
import { Coffee, MessageSquare, X, Send, Sparkles, Tag, ChevronDown, CheckCircle2 } from "lucide-react";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  ctaLink?: string;
  ctaText?: string;
}

export default function BaristaChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "msg-welcome",
      sender: "bot",
      text: "أهلاً بك يا فندم! أنا باريستا المتجر الذكي ☕ جاهز أساعدك تختار الماكينة الأنسب لذوقك وميزانيتك، أو حجم الكوب المناسب، أو تفعيل أقوى كود خصم متاح اليوم.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const quickQuestions = [
    {
      q: "إيه أفضل ماكينة للمبتدئين في المنزل؟",
      a: "ماكينة ديلونجي ديديكا EC685 هي الخيار الذهبي للمبتدئين! حجمها نحيف جداً (15 سم)، مضخة إيطالية 15 بار، وسعرها اقتصادي وتبخير حليب ممتاز للكابتشينو واللاتيه.",
      link: "#machines-store",
      linkText: "عرض ديلونجي ديديكا بالخصم",
    },
    {
      q: "ما الفرق بين ديلونجي وبريفيل باريستا إكسبريس؟",
      a: "ديديكا ممتازة واقتصادية لكنها تحتاج مطحنة خارجية، بينما بريفيل باريستا إكسبريس هي محطة كافيه متكاملة تحتوي على مطحنة مدمجة وتروس مخروطية ومقياس ضغط تناظري وتحكم حراري PID وتصنيع ستانلس ستيل ثقيل للمحترفين.",
      link: "#machines-store",
      linkText: "عرض بريفيل باريستا إكسبريس",
    },
    {
      q: "إزاي أختار حجم الفنجان المناسب للاتيه والكابتشينو؟",
      a: "للإسبريسو: كاسات 80 مل دبل وول. للكورتادو والفلات وايت: 135 إلى 180 مل. للكابتشينو واللاتيه آرت: فناجين بورسلين لوفرامكس 200 مل. للمجات الكبيرة والأمريكانو: مجات 350 مل.",
      link: "#drinkware",
      linkText: "تصفح بوتيك الأكواب والفناجين",
    },
    {
      q: "عايز أقوى كود خصم متاح لطلبي الآن",
      a: "كود الخصم الحصري اليوم هو: BARISTA15 يمنحك خصماً فورياً على كافة ماكينات القهوة، أو كود CUPS10 على تشكيلة الأكواب الفاخرة!",
      link: "#bundles",
      linkText: "تصفح باقات ركن القهوة الأكثر توفيراً",
    },
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: text,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");

    // Simulate smart barista response
    setTimeout(() => {
      let botResponse = "سعيد بمساعدتك! أنصحك بمطالعة باقات ركن القهوة المتكاملة أو تجربة كويز اختيار الماكينة لمعرفة التوليفة الأنسب لك فوراً.";
      let ctaLink = "#machines-store";
      let ctaText = "تصفح استور الماكينات";

      const lower = text.toLowerCase();
      if (lower.includes("خصم") || lower.includes("كود") || lower.includes("توفير")) {
        botResponse = "تفضل يا فندم! يمكنك استخدام كود الخصم BARISTA15 عند تأكيد أي ماكينة، أو كود BUNDLE3400 على باقات ركن القهوة الشاملة.";
        ctaLink = "#bundles";
        ctaText = "عرض الباقات الشاملة";
      } else if (lower.includes("فنجان") || lower.includes("كوب") || lower.includes("مج") || lower.includes("زجاج")) {
        botResponse = "لدينا تشكيلة فاخرة من كاسات الزجاج المزدوج العازل، وفناجين البورسلين المعتمدة لبطولات اللاتيه آرت، ومجات الفخار اليدوية.";
        ctaLink = "#drinkware";
        ctaText = "مشاهدة الأكواب والفناجين";
      } else if (lower.includes("سفر") || lower.includes("مكتب") || lower.includes("سيارة")) {
        botResponse = "ماكينة واكاكو بيكوبريسو 18 بار مع المج الحراري الذكي بشاشة ديجيتال LED هي أفضل باقة سفر ومكتب بدون أي كهرباء.";
        ctaLink = "#bundles";
        ctaText = "مشاهدة باقة السفر الذكية";
      }

      setMessages((prev) => [
        ...prev,
        {
          id: "bot-" + Date.now(),
          sender: "bot",
          text: botResponse,
          ctaLink,
          ctaText,
        },
      ]);
    }, 600);
  };

  const handleQuickAsk = (q: string, a: string, link: string, linkText: string) => {
    const userMsg: ChatMessage = {
      id: "user-" + Date.now(),
      sender: "user",
      text: q,
    };
    const botMsg: ChatMessage = {
      id: "bot-" + Date.now(),
      sender: "bot",
      text: a,
      ctaLink: link,
      ctaText: linkText,
    };
    setMessages((prev) => [...prev, userMsg, botMsg]);
  };

  return (
    <div className="fixed bottom-6 left-6 z-40">
      {/* Floating Trigger Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2.5 bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-black py-3 px-4.5 rounded-full shadow-2xl shadow-amber-950/40 hover:scale-105 transition-all text-xs border border-amber-400/30 group"
        >
          <div className="relative">
            <Coffee className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping" />
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-emerald-500 rounded-full" />
          </div>
          <span>اسأل باريستا المتجر الآلي ☕</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 rounded-3xl w-[340px] sm:w-[380px] shadow-2xl flex flex-col overflow-hidden text-stone-900 dark:text-stone-100 max-h-[540px] animate-in slide-in-from-bottom duration-300">
          {/* Header */}
          <div className="bg-gradient-to-r from-stone-900 via-stone-900 to-stone-950 text-white p-4 flex items-center justify-between border-b border-stone-800">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-600 flex items-center justify-center text-white font-bold shadow-md">
                <Coffee className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold flex items-center gap-1.5">
                  باريستا المتجر الذكي
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                </h4>
                <p className="text-[10px] text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  متصل ومستعد للمساعدة
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full hover:bg-stone-800 text-stone-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Container */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 text-xs max-h-[320px]">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex flex-col ${m.sender === "user" ? "items-start" : "items-end"}`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[85%] leading-relaxed ${
                    m.sender === "user"
                      ? "bg-amber-600 text-white rounded-br-none"
                      : "bg-stone-100 dark:bg-stone-800 text-stone-800 dark:text-stone-200 rounded-bl-none border border-stone-200 dark:border-stone-700/60"
                  }`}
                >
                  <p>{m.text}</p>

                  {m.ctaLink && (
                    <a
                      href={m.ctaLink}
                      onClick={() => setIsOpen(false)}
                      className="inline-block mt-2 text-[11px] font-bold text-amber-600 dark:text-amber-400 hover:underline"
                    >
                      👉 {m.ctaText}
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Quick Questions Chips */}
          <div className="p-2.5 bg-stone-50 dark:bg-stone-950/60 border-t border-stone-100 dark:border-stone-800 flex gap-1.5 overflow-x-auto scrollbar-none text-[11px]">
            {quickQuestions.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickAsk(q.q, q.a, q.link, q.linkText)}
                className="bg-white dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-xl px-2.5 py-1 whitespace-nowrap text-stone-700 dark:text-stone-300 hover:border-amber-500 transition-colors shrink-0"
              >
                {q.q}
              </button>
            ))}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputValue);
            }}
            className="p-3 bg-white dark:bg-stone-900 border-t border-stone-100 dark:border-stone-800 flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="اكتب استفسارك للباريستا..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="flex-1 px-3.5 py-2 rounded-xl bg-stone-100 dark:bg-stone-800 text-xs border border-stone-200 dark:border-stone-700 focus:outline-none focus:ring-1 focus:ring-amber-500"
            />
            <button
              type="submit"
              className="p-2 rounded-xl bg-amber-600 hover:bg-amber-500 text-white transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
