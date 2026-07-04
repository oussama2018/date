import { useState, useRef } from "react";

// 👉 CHANGE THIS to your WhatsApp number (international format, no + or spaces)
const WHATSAPP_NUMBER = "51697951";

type Screen = "ask" | "when" | "where" | "done";

const PLACES = [
  { id: "pathe", label: "Pathé", emoji: "🎬", desc: "Movie night" },
  { id: "coffee", label: "Coffee", emoji: "☕", desc: "Cozy chats" },
  { id: "bowling", label: "Bowling", emoji: "🎳", desc: "Friendly rivalry" },
];

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

const TIMES = [
  "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM",
  "5:00 PM", "6:00 PM", "7:00 PM", "8:00 PM",
];

function Hearts() {
  const items = Array.from({ length: 14 });
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {items.map((_, i) => {
        const left = (i * 7.3) % 100;
        const delay = (i % 7) * 0.9;
        const dur = 7 + (i % 5) * 1.6;
        const size = 14 + (i % 4) * 8;
        return (
          <span
            key={i}
            className="absolute bottom-[-40px] select-none opacity-70"
            style={{
              left: `${left}%`,
              fontSize: `${size}px`,
              animation: `floatUp ${dur}s linear ${delay}s infinite`,
            }}
          >
            {i % 3 === 0 ? "💖" : i % 3 === 1 ? "💕" : "💗"}
          </span>
        );
      })}
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("ask");

  // date/time state
  const today = new Date();
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [place, setPlace] = useState<string | null>(null);

  // "No" button dodge
  const [noPos, setNoPos] = useState<{ x: number; y: number } | null>(null);
  const [dodges, setDodges] = useState(0);
  const areaRef = useRef<HTMLDivElement>(null);

  const dodgeNo = () => {
    const area = areaRef.current;
    if (!area) return;
    const rect = area.getBoundingClientRect();
    const maxX = rect.width - 130;
    const maxY = rect.height - 60;
    const x = Math.max(0, Math.random() * maxX);
    const y = Math.max(0, Math.random() * maxY);
    setNoPos({ x, y });
    setDodges((d) => d + 1);
  };

  // Calendar grid
  const firstDay = new Date(viewYear, viewMonth, 1).getDay();
  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const isPast = (d: number) => {
    const cell = new Date(viewYear, viewMonth, d);
    const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    return cell < start;
  };

  const prevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else setViewMonth((m) => m - 1);
  };
  const nextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else setViewMonth((m) => m + 1);
  };

  const isSameDay = (a: Date | null, y: number, m: number, d: number) =>
    a && a.getFullYear() === y && a.getMonth() === m && a.getDate() === d;

  const dateStr = selectedDate
    ? selectedDate.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric",
      })
    : "";

  const chosenPlace = PLACES.find((p) => p.id === place);

  const sendWhatsApp = () => {
    const msg =
      `Hey! 💕 It's a date!%0A%0A` +
      `📅 Date: ${dateStr}%0A` +
      `⏰ Time: ${selectedTime}%0A` +
      `📍 Where: ${chosenPlace?.emoji} ${chosenPlace?.label}%0A%0A` +
      `Can't wait to see you! 🥰`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  const noLabels = ["No", "Sure?", "Think again", "Really?", "Please?", "Pretty please?", "🥺"];

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-rose-200 via-pink-100 to-fuchsia-200 font-sans">
      <style>{`
        @keyframes floatUp {
          0% { transform: translateY(0) rotate(0deg); opacity: 0; }
          10% { opacity: .7; }
          90% { opacity: .7; }
          100% { transform: translateY(-110vh) rotate(360deg); opacity: 0; }
        }
        @keyframes pop {
          0% { transform: scale(.7); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
      `}</style>
      <Hearts />

      <div className="relative z-10 flex min-h-screen items-center justify-center p-4">
        <div
          className="w-full max-w-md rounded-3xl bg-white/80 p-8 shadow-2xl shadow-pink-300/50 backdrop-blur-md"
          style={{ animation: "pop .4s ease" }}
          key={screen}
        >
          {/* ---------- SCREEN 1: ASK ---------- */}
          {screen === "ask" && (
            <div className="text-center">
              <div className="mb-4 text-6xl">💌</div>
              <h1 className="mb-2 text-3xl font-extrabold text-rose-600">
                Will you go on a date with me?
              </h1>
              <p className="mb-8 text-rose-400">Choose wisely 😉</p>

              <div ref={areaRef} className="relative mx-auto h-40 w-full">
                <button
                  onClick={() => setScreen("when")}
                  className="absolute left-1/2 top-2 -translate-x-1/2 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 px-10 py-4 text-lg font-bold text-white shadow-lg transition hover:scale-110 active:scale-95"
                >
                  Yes! 💖
                </button>

                <button
                  onMouseEnter={dodgeNo}
                  onClick={dodgeNo}
                  onTouchStart={dodgeNo}
                  style={
                    noPos
                      ? { left: noPos.x, top: noPos.y }
                      : { left: "50%", top: "80px", transform: "translateX(-50%)" }
                  }
                  className="absolute rounded-full border-2 border-rose-300 bg-white px-8 py-3 font-semibold text-rose-500 shadow transition-all"
                >
                  {noLabels[Math.min(dodges, noLabels.length - 1)]}
                </button>
              </div>
              {dodges > 2 && (
                <p className="mt-2 text-sm text-rose-400">
                  You can't say no 😄 just click Yes!
                </p>
              )}
            </div>
          )}

          {/* ---------- SCREEN 2: WHEN ---------- */}
          {screen === "when" && (
            <div>
              <div className="mb-4 text-center">
                <div className="mb-2 text-5xl">🥰</div>
                <h1 className="text-2xl font-extrabold text-rose-600">
                  So... when are you free?
                </h1>
              </div>

              {/* Calendar */}
              <div className="rounded-2xl bg-rose-50 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <button
                    onClick={prevMonth}
                    className="rounded-full bg-white px-3 py-1 text-rose-500 shadow hover:bg-rose-100"
                  >
                    ‹
                  </button>
                  <span className="font-bold text-rose-700">
                    {MONTHS[viewMonth]} {viewYear}
                  </span>
                  <button
                    onClick={nextMonth}
                    className="rounded-full bg-white px-3 py-1 text-rose-500 shadow hover:bg-rose-100"
                  >
                    ›
                  </button>
                </div>
                <div className="mb-1 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-rose-400">
                  {["S", "M", "T", "W", "T", "F", "S"].map((d, i) => (
                    <div key={i}>{d}</div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-1">
                  {cells.map((d, i) => {
                    if (d === null) return <div key={i} />;
                    const past = isPast(d);
                    const sel = isSameDay(selectedDate, viewYear, viewMonth, d);
                    return (
                      <button
                        key={i}
                        disabled={past}
                        onClick={() =>
                          setSelectedDate(new Date(viewYear, viewMonth, d))
                        }
                        className={`aspect-square rounded-full text-sm transition ${
                          past
                            ? "cursor-not-allowed text-rose-200"
                            : sel
                            ? "bg-rose-500 font-bold text-white shadow"
                            : "text-rose-700 hover:bg-rose-200"
                        }`}
                      >
                        {d}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Time picker */}
              <div className="mt-4">
                <p className="mb-2 font-semibold text-rose-600">Pick a time ⏰</p>
                <div className="grid grid-cols-3 gap-2">
                  {TIMES.map((t) => (
                    <button
                      key={t}
                      onClick={() => setSelectedTime(t)}
                      className={`rounded-xl px-2 py-2 text-sm font-medium transition ${
                        selectedTime === t
                          ? "bg-rose-500 text-white shadow"
                          : "bg-rose-100 text-rose-600 hover:bg-rose-200"
                      }`}
                    >
                      {t}
                    </button>
                  ))}
                </div>
              </div>

              <button
                disabled={!selectedDate || !selectedTime}
                onClick={() => setScreen("where")}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500 py-3 font-bold text-white shadow-lg transition hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Set the date 💕
              </button>
            </div>
          )}

          {/* ---------- SCREEN 3: WHERE ---------- */}
          {screen === "where" && (
            <div className="text-center">
              <div className="mb-2 text-5xl">🗺️</div>
              <h1 className="mb-6 text-2xl font-extrabold text-rose-600">
                Where do we go???
              </h1>
              <div className="space-y-3">
                {PLACES.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => setPlace(p.id)}
                    className={`flex w-full items-center gap-4 rounded-2xl border-2 p-4 text-left transition ${
                      place === p.id
                        ? "border-rose-500 bg-rose-50 shadow-lg"
                        : "border-rose-100 bg-white hover:border-rose-300"
                    }`}
                  >
                    <span className="text-4xl">{p.emoji}</span>
                    <span>
                      <span className="block text-lg font-bold text-rose-700">
                        {p.label}
                      </span>
                      <span className="text-sm text-rose-400">{p.desc}</span>
                    </span>
                  </button>
                ))}
              </div>
              <button
                disabled={!place}
                onClick={() => setScreen("done")}
                className="mt-6 w-full rounded-full bg-gradient-to-r from-rose-500 to-pink-500 py-3 font-bold text-white shadow-lg transition hover:scale-[1.02] active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continue 💞
              </button>
            </div>
          )}

          {/* ---------- SCREEN 4: DONE ---------- */}
          {screen === "done" && (
            <div className="text-center">
              <div className="mb-2 text-6xl">🎉</div>
              <h1 className="mb-4 text-3xl font-extrabold text-rose-600">
                It's a date!
              </h1>
              <div className="mb-6 space-y-3 rounded-2xl bg-rose-50 p-5 text-left">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">📅</span>
                  <span className="font-medium text-rose-700">{dateStr}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">⏰</span>
                  <span className="font-medium text-rose-700">{selectedTime}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{chosenPlace?.emoji}</span>
                  <span className="font-medium text-rose-700">
                    {chosenPlace?.label}
                  </span>
                </div>
              </div>
              <button
                onClick={sendWhatsApp}
                className="flex w-full items-center justify-center gap-2 rounded-full bg-green-500 py-4 text-lg font-bold text-white shadow-lg transition hover:scale-[1.02] active:scale-95"
              >
                Yay! Send to WhatsApp 💬
              </button>
              <button
                onClick={() => {
                  setScreen("ask");
                  setSelectedDate(null);
                  setSelectedTime(null);
                  setPlace(null);
                  setNoPos(null);
                  setDodges(0);
                }}
                className="mt-3 text-sm text-rose-400 underline"
              >
                Start over
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
