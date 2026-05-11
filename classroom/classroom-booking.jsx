import { useState, useEffect, useCallback } from "react";

const GROUPS = [
  { cols: ["A", "B", "C"], rows: 5, label: "ริมหน้าต่าง" },
  { cols: ["D", "E", "F"], rows: 5, label: "กลางห้อง" },
  { cols: ["G", "H", "I"], rows: 3, label: "ริมประตู" },
];

const STORAGE_KEY = "classroom-booking-v1";
const TOTAL_SEATS = 39;

function SeatBtn({ id, bookedBy, myName, onClick }) {
  const taken = !!bookedBy;
  const isMine = taken && bookedBy === myName;
  let bg = isMine ? "#1B6B3A" : taken ? "#6B6B6B" : "#7A4F2E";
  let border = isMine ? "2.5px solid #5DBB82" : "2px solid rgba(0,0,0,0.18)";
  return (
    <button
      onClick={() => onClick(id)}
      title={taken ? `${bookedBy}` : `จองที่ ${id}`}
      style={{
        width: 46, height: 42, background: bg,
        color: "#fff", border, borderRadius: 6,
        cursor: "pointer", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center",
        gap: 1, padding: 0, fontFamily: "inherit",
        transition: "filter .15s, transform .1s",
        lineHeight: 1,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.filter = "brightness(1.18)";
        e.currentTarget.style.transform = "scale(1.09)";
      }}
      onMouseLeave={e => {
        e.currentTarget.style.filter = "";
        e.currentTarget.style.transform = "";
      }}
    >
      {taken && <span style={{ fontSize: 12, lineHeight: 1 }}>✓</span>}
      <span style={{ fontSize: 10, fontWeight: 700 }}>{id}</span>
    </button>
  );
}

function DeskRow({ cols, rowNum, bookings, myName, onSeatClick }) {
  return (
    <div style={{
      background: "#8C5830",
      borderRadius: 8,
      padding: "7px 8px",
      display: "flex", gap: 5,
      boxShadow: "inset 0 -3px 0 rgba(0,0,0,0.22), 0 2px 5px rgba(0,0,0,0.15)",
    }}>
      {cols.map(c => {
        const id = `${c}${rowNum}`;
        return <SeatBtn key={id} id={id} bookedBy={bookings[id]} myName={myName} onClick={onSeatClick} />;
      })}
    </div>
  );
}

function ClassroomFloorPlan({ bookings, myName, onSeatClick }) {
  return (
    <div style={{
      background: "#F0EBE0",
      border: "9px solid #585858",
      borderRadius: 6,
      position: "relative",
      overflow: "hidden",
    }}>
      {/* Top bar: TV + Teacher desk */}
      <div style={{
        background: "#E6E0D2",
        borderBottom: "2px solid #CECCA0",
        padding: "10px 16px 10px 16px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
      }}>
        <div style={{ width: 50 }} />
        <div style={{
          background: "#1A1A1A", width: 120, height: 34, borderRadius: 4,
          display: "flex", alignItems: "center", justifyContent: "center",
          border: "2px solid #3A3A3A",
        }}>
          <span style={{ color: "#888", fontSize: 11 }}>ทีวี</span>
        </div>
        <div style={{
          background: "#6B4226", width: 86, height: 62, borderRadius: 4,
          display: "flex", alignItems: "center", justifyContent: "center",
          color: "#D4A060", fontSize: 10, fontWeight: 700,
          boxShadow: "inset 0 -4px 0 rgba(0,0,0,0.22)",
          flexDirection: "column", gap: 2,
        }}>
          <span>📄</span>
          <span>โต๊ะครู</span>
        </div>
      </div>

      {/* Main floor area */}
      <div style={{ display: "flex", position: "relative", padding: "18px 36px 22px 30px" }}>
        {/* Window strip left */}
        <div style={{
          position: "absolute", left: 0, top: 0, bottom: 0, width: 14,
          background: "repeating-linear-gradient(180deg,#A8C8E8 0,#A8C8E8 18px,#C8E0F4 18px,#C8E0F4 36px)",
          borderRight: "2px solid #7FA8CC",
        }} />

        {/* Door strips right */}
        <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: 14, background: "#E6E0D2", borderLeft: "2px solid #CECCA0" }}>
          <div style={{ position: "absolute", top: 20, right: 0, width: 14, height: 44, background: "#8C6040", borderRadius: "4px 0 0 4px" }} />
          <div style={{ position: "absolute", top: 130, right: 0, width: 14, height: 44, background: "#8C6040", borderRadius: "4px 0 0 4px" }} />
        </div>

        {/* Seat groups */}
        <div style={{ display: "flex", gap: 22, alignItems: "flex-start" }}>
          {GROUPS.map((group, gi) => (
            <div key={gi} style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {Array.from({ length: group.rows }, (_, ri) => (
                <DeskRow
                  key={ri} cols={group.cols} rowNum={ri + 1}
                  bookings={bookings} myName={myName} onSeatClick={onSeatClick}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Trash can */}
        <div style={{
          position: "absolute", bottom: 14, right: 22,
          width: 34, height: 34, borderRadius: "50%",
          background: "#555", display: "flex", alignItems: "center", justifyContent: "center",
          fontSize: 17,
        }}>🗑️</div>
      </div>

      {/* Wall labels */}
      <div style={{ position: "absolute", left: 2, top: "50%", transform: "translateY(-50%) rotate(-90deg)", fontSize: 9, color: "#888", whiteSpace: "nowrap", letterSpacing: 1 }}>
        หน้าต่าง
      </div>
      <div style={{ position: "absolute", right: 1, top: 40, fontSize: 8, color: "#888", writingMode: "vertical-rl" }}>
        ประตูหน้า
      </div>
      <div style={{ position: "absolute", right: 1, top: 150, fontSize: 8, color: "#888", writingMode: "vertical-rl" }}>
        ประตูหลัง
      </div>
    </div>
  );
}

function Modal({ children, onBgClick }) {
  return (
    <div
      onClick={e => e.target === e.currentTarget && onBgClick()}
      style={{
        position: "fixed", inset: 0,
        background: "rgba(0,0,0,0.58)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 999, padding: "1rem",
      }}
    >
      <div style={{
        background: "#fff", borderRadius: 20, padding: "1.75rem 1.5rem",
        width: "100%", maxWidth: 300, textAlign: "center",
        animation: "popIn .18s ease",
      }}>
        {children}
      </div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState("name");
  const [name, setName] = useState("");
  const [bookings, setBookings] = useState({});
  const [popup, setPopup] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState("");

  const load = useCallback(async () => {
    try {
      const r = await window.storage.get(STORAGE_KEY, true);
      if (r) setBookings(JSON.parse(r.value));
    } catch (_) {}
    setLoading(false);
  }, []);

  useEffect(() => {
    load();
    const iv = setInterval(load, 6000);
    return () => clearInterval(iv);
  }, [load]);

  function showToast(msg) {
    setToast(msg);
    setTimeout(() => setToast(""), 3200);
  }

  function handleSeatClick(id) {
    const owner = bookings[id];
    const myTrimmed = name.trim();
    const mySeatNow = Object.keys(bookings).find(k => bookings[k] === myTrimmed);
    if (owner === myTrimmed) {
      setPopup({ type: "mine", seat: id });
    } else if (owner) {
      setPopup({ type: "taken", seat: id, owner });
    } else if (mySeatNow) {
      setPopup({ type: "change", seat: id, from: mySeatNow });
    } else {
      setPopup({ type: "confirm", seat: id });
    }
  }

  async function confirmBook() {
    const seat = popup.seat;
    const myTrimmed = name.trim();
    setSaving(true);
    const nb = { ...bookings };
    if (popup.from) delete nb[popup.from];
    nb[seat] = myTrimmed;
    try {
      await window.storage.set(STORAGE_KEY, JSON.stringify(nb), true);
      setBookings(nb);
      showToast(popup.from ? `🔄 ย้ายที่นั่งจาก ${popup.from} → ${seat} แล้ว!` : `✅ จองที่นั่ง ${seat} เรียบร้อยแล้ว!`);
    } catch (_) {
      showToast("❌ เกิดข้อผิดพลาด กรุณาลองใหม่");
    }
    setSaving(false);
    setPopup(null);
  }

  async function cancelBook() {
    const seat = popup.seat;
    setSaving(true);
    const nb = { ...bookings };
    delete nb[seat];
    try {
      await window.storage.set(STORAGE_KEY, JSON.stringify(nb), true);
      setBookings(nb);
      showToast(`🗑️ ยกเลิกที่นั่ง ${seat} แล้ว`);
    } catch (_) {
      showToast("❌ เกิดข้อผิดพลาด กรุณาลองใหม่");
    }
    setSaving(false);
    setPopup(null);
  }

  const bookedCount = Object.keys(bookings).length;
  const mySeat = Object.keys(bookings).find(k => bookings[k] === name.trim());

  const legend = [
    { color: "#7A4F2E", label: "ว่าง" },
    { color: "#6B6B6B", label: "มีคนจองแล้ว" },
    { color: "#1B6B3A", border: "2px solid #5DBB82", label: "ที่นั่งของคุณ" },
  ];

  if (loading) {
    return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: 380, flexDirection: "column", gap: 12 }}>
        <div style={{ fontSize: 40 }}>⏳</div>
        <p style={{ color: "#888", fontSize: 16, fontFamily: "Tahoma, sans-serif" }}>กำลังโหลด...</p>
      </div>
    );
  }

  return (
    <div style={{ fontFamily: "Tahoma, 'Segoe UI', sans-serif", maxWidth: 700, margin: "0 auto", padding: "1rem 1rem 2rem" }}>
      <style>{`
        @keyframes popIn { from { transform: scale(.82); opacity: 0; } to { transform: scale(1); opacity: 1; } }
        @keyframes slideUp { from { transform: translateX(-50%) translateY(20px); opacity: 0; } to { transform: translateX(-50%) translateY(0); opacity: 1; } }
      `}</style>

      {screen === "name" ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 440, gap: 20 }}>
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 64 }}>🏫</div>
            <h1 style={{ margin: "8px 0 4px", fontSize: 26, color: "#3B2010", fontWeight: 800 }}>จองที่นั่งเรียน</h1>
            <p style={{ margin: 0, color: "#7A5030", fontSize: 14 }}>ใส่ชื่อของคุณเพื่อเข้าเลือกที่นั่ง</p>
          </div>

          <div style={{
            background: "#fff", border: "1px solid #D5C9BE", borderRadius: 16,
            padding: "1.75rem 1.5rem", width: "100%", maxWidth: 340,
            boxShadow: "0 6px 24px rgba(60,30,10,.09)",
          }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <label style={{ fontWeight: 700, color: "#3B2010", fontSize: 14 }}>ชื่อ-นามสกุล</label>
              <input
                autoFocus
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                onKeyDown={e => e.key === "Enter" && name.trim() && setScreen("map")}
                placeholder="เช่น สมชาย ใจดี"
                style={{
                  padding: "11px 14px", fontSize: 15, borderRadius: 10,
                  border: "1.5px solid #D5C9BE", outline: "none",
                  width: "100%", boxSizing: "border-box", fontFamily: "inherit",
                }}
                onFocus={e => { e.target.style.borderColor = "#8B5E3C"; }}
                onBlur={e => { e.target.style.borderColor = "#D5C9BE"; }}
              />
              <button
                onClick={() => name.trim() && setScreen("map")}
                disabled={!name.trim()}
                style={{
                  padding: "12px", borderRadius: 10, border: "none",
                  background: name.trim() ? "#6B3A1E" : "#C4AFA5",
                  color: "#fff", fontSize: 15, fontWeight: 700,
                  cursor: name.trim() ? "pointer" : "not-allowed",
                  fontFamily: "inherit", letterSpacing: ".3px",
                  transition: "background .2s",
                }}
              >
                เข้าเลือกที่นั่ง →
              </button>
            </div>
          </div>

          <p style={{ color: "#A88060", fontSize: 13, margin: 0 }}>
            ที่นั่งทั้งหมด {TOTAL_SEATS} ที่ · จองแล้ว {bookedCount} ที่นั่ง
          </p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
          {/* Header */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 19, color: "#3B2010" }}>
                สวัสดี, <strong>{name}</strong> 👋
              </h2>
              <p style={{ margin: "3px 0 0", color: "#8B6040", fontSize: 13 }}>
                {mySeat
                  ? <><span style={{ color: "#1B6B3A", fontWeight: 700 }}>✓ คุณจองที่นั่ง {mySeat} แล้ว</span></>
                  : "กดโต๊ะเพื่อจองที่นั่ง"
                }
                {" · "}จองแล้ว {bookedCount}/{TOTAL_SEATS} ที่นั่ง
              </p>
            </div>
            <button
              onClick={() => { setScreen("name"); }}
              style={{
                padding: "6px 14px", borderRadius: 8, cursor: "pointer",
                background: "#F2EBE2", color: "#6B3A1E",
                border: "1px solid #D5C9BE", fontSize: 13, fontFamily: "inherit",
              }}
            >
              ← เปลี่ยนชื่อ
            </button>
          </div>

          {/* Legend */}
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
            {legend.map(l => (
              <div key={l.label} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div style={{ width: 18, height: 18, background: l.color, borderRadius: 4, border: l.border || "none" }} />
                <span style={{ fontSize: 12, color: "#8B6040" }}>{l.label}</span>
              </div>
            ))}
          </div>

          {/* Group labels */}
          <div style={{ display: "flex", gap: 22, paddingLeft: 28 }}>
            {GROUPS.map(g => (
              <div key={g.label} style={{ width: 174, fontSize: 11, color: "#A88060", textAlign: "center" }}>
                {g.label}
              </div>
            ))}
          </div>

          {/* Floor plan */}
          <ClassroomFloorPlan bookings={bookings} myName={name.trim()} onSeatClick={handleSeatClick} />

          {/* Refresh note */}
          <p style={{ fontSize: 11, color: "#BBB", textAlign: "center", margin: 0 }}>
            ข้อมูลอัปเดตทุก 6 วินาที · ข้อมูลนี้แชร์กับทุกคนที่เปิดเว็บนี้
          </p>
        </div>
      )}

      {popup && (
        <Modal onBgClick={() => setPopup(null)}>
          {popup.type === "taken" && (
            <>
              <div style={{ fontSize: 52 }}>🚫</div>
              <h3 style={{ color: "#B71C1C", margin: "8px 0 4px", fontSize: 17 }}>ที่นั่งนี้ถูกจองแล้ว!</h3>
              <p style={{ color: "#777", fontSize: 13, margin: "0 0 12px" }}>โต๊ะ <strong style={{ fontSize: 16 }}>{popup.seat}</strong></p>
              <div style={{
                background: "#FFF3E0", border: "1.5px solid #FFCC02",
                borderRadius: 12, padding: "11px 14px", marginBottom: 14,
                fontSize: 16, fontWeight: 700, color: "#E65100",
              }}>
                👤 {popup.owner}
              </div>
              <button onClick={() => setPopup(null)} style={{ width: "100%", padding: "11px", background: "#455A64", color: "#fff", border: "none", borderRadius: 10, fontSize: 14, cursor: "pointer", fontFamily: "inherit", fontWeight: 600 }}>
                ปิด
              </button>
            </>
          )}

          {popup.type === "mine" && (
            <>
              <div style={{ fontSize: 52 }}>🪑</div>
              <h3 style={{ color: "#1B6B3A", margin: "8px 0 4px", fontSize: 17 }}>ที่นั่งของคุณ</h3>
              <div style={{ fontSize: 28, fontWeight: 900, color: "#1B6B3A", margin: "6px 0 14px" }}>โต๊ะ {popup.seat}</div>
              <p style={{ color: "#777", fontSize: 13, margin: "0 0 16px" }}>ต้องการยกเลิกที่นั่งนี้ไหม?</p>
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setPopup(null)} style={{ flex: 1, padding: "11px", background: "#F0F0F0", color: "#555", border: "1px solid #DDD", borderRadius: 10, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
                  ปิด
                </button>
                <button onClick={cancelBook} disabled={saving} style={{ flex: 1, padding: "11px", background: saving ? "#90A4AE" : "#C62828", color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, fontFamily: "inherit", cursor: saving ? "not-allowed" : "pointer" }}>
                  {saving ? "กำลังยกเลิก..." : "🗑️ ยกเลิกที่นั่ง"}
                </button>
              </div>
            </>
          )}

          {(popup.type === "confirm" || popup.type === "change") && (
            <>
              <div style={{ fontSize: 52 }}>{popup.type === "change" ? "🔄" : "📋"}</div>
              <h3 style={{ color: "#1565C0", margin: "8px 0 10px", fontSize: 17 }}>
                {popup.type === "change" ? "เปลี่ยนที่นั่ง" : "ยืนยันการจองที่นั่ง"}
              </h3>
              {popup.type === "change" && (
                <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, marginBottom: 12 }}>
                  <div style={{ background: "#6B6B6B", color: "#fff", borderRadius: 8, padding: "6px 14px", fontSize: 18, fontWeight: 800 }}>{popup.from}</div>
                  <span style={{ fontSize: 18, color: "#888" }}>→</span>
                  <div style={{ background: "#1565C0", color: "#fff", borderRadius: 8, padding: "6px 14px", fontSize: 18, fontWeight: 800 }}>{popup.seat}</div>
                </div>
              )}
              {popup.type === "confirm" && (
                <>
                  <p style={{ color: "#666", fontSize: 13, margin: "0 0 4px" }}>คุณ <strong>{name}</strong></p>
                  <div style={{ fontSize: 30, fontWeight: 900, color: "#1565C0", margin: "8px 0 18px" }}>โต๊ะ {popup.seat}</div>
                </>
              )}
              <div style={{ display: "flex", gap: 10 }}>
                <button onClick={() => setPopup(null)} style={{ flex: 1, padding: "11px", background: "#F0F0F0", color: "#555", border: "1px solid #DDD", borderRadius: 10, fontSize: 14, cursor: "pointer", fontFamily: "inherit" }}>
                  ยกเลิก
                </button>
                <button onClick={confirmBook} disabled={saving} style={{ flex: 1, padding: "11px", background: saving ? "#90A4AE" : "#1565C0", color: "#fff", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 700, fontFamily: "inherit", cursor: saving ? "not-allowed" : "pointer", transition: "background .2s" }}>
                  {saving ? "กำลังบันทึก..." : popup.type === "change" ? "ยืนยันการย้าย ✓" : "ยืนยัน ✓"}
                </button>
              </div>
            </>
          )}
        </Modal>
      )}

      {/* Toast */}
      {toast && (
        <div style={{
          position: "fixed", bottom: 24, left: "50%",
          transform: "translateX(-50%)",
          background: "#212121", color: "#fff",
          padding: "12px 24px", borderRadius: 24,
          fontSize: 14, zIndex: 1000, whiteSpace: "nowrap",
          boxShadow: "0 4px 20px rgba(0,0,0,.3)",
          animation: "slideUp .2s ease",
        }}>
          {toast}
        </div>
      )}
    </div>
  );
}
