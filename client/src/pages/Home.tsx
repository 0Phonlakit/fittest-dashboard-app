import { useTheme } from "@/contexts/ThemeContext"
import {
  Activity,
  Bell,
  CalendarDays,
  Check,
  ChevronRight,
  CircleHelp,
  Clock3,
  Dumbbell,
  Flame,
  Moon,
  MoreHorizontal,
  Play,
  Plus,
  RotateCcw,
  Scale,
  Settings2,
  Sparkles,
  Sun,
  Target,
  TimerReset,
  TrendingDown,
  TrendingUp,
  Utensils,
  X,
} from "lucide-react"
import { useEffect, useMemo, useState } from "react"
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

export type Exercise = {
  id: string
  name: string
  english: string
  equipment: string
  sets: number
  reps: string
  rest: number
  tip: string
  progression?: string
}

export type WorkoutDay = {
  key: string
  day: string
  label: string
  focus: string
  tone: string
  exercises: Exercise[]
}

export const workoutPlan: WorkoutDay[] = [
  {
    key: "mon", day: "จันทร์", label: "Upper A", focus: "อก · หลัง · ไหล่ข้าง", tone: "violet", exercises: [
      { id: "bench", name: "เบนช์เพรส", english: "Barbell Bench Press", equipment: "Barbell · Bench", sets: 3, reps: "8–10", rest: 90, tip: "บีบสะบักให้แน่น ดันบาร์ขึ้นเป็นแนวตรง", progression: "เมื่อยกบาร์เบล 50 กก. ครบ 10–12 ครั้งสบายๆ ให้เปลี่ยนไปใช้ Dumbbell Bench Press (สูงสุดข้างละ 30 กก.)" },
      { id: "row", name: "บาร์เบลโรว์", english: "Bent-Over Row", equipment: "Barbell", sets: 3, reps: "8–12", rest: 90, tip: "ดึงด้วยศอก ค้างจังหวะบีบหลัง 1 วินาที" },
      { id: "incline", name: "อินไคลน์ดัมเบลเพรส", english: "Incline Dumbbell Press", equipment: "Dumbbells · Bench", sets: 3, reps: "10–12", rest: 75, tip: "ลดดัมเบลช้าๆ ให้รู้สึกตึงที่อกบน" },
      { id: "pullups", name: "ดึงข้อ", english: "Pull-ups", equipment: "Pull-up Bar", sets: 3, reps: "6–10", rest: 90, tip: "จับกว้างกว่าไหล่เล็กน้อย ดึงอกเข้าหาบาร์ กดสะบักลง ไม่เหวี่ยงตัว" },
      { id: "lateral", name: "ยกดัมเบลด้านข้าง", english: "Dumbbell Lateral Raise", equipment: "Dumbbells", sets: 3, reps: "12–15", rest: 60, tip: "ยกด้วยข้อศอก ไม่เหวี่ยงตัว" },
    ]
  },
  {
    key: "tue", day: "อังคาร", label: "Lower A", focus: "ต้นขาหน้า · สะโพก · Core", tone: "orange", exercises: [
      { id: "squat", name: "สควอต", english: "Barbell Squat", equipment: "Barbell", sets: 4, reps: "8–10", rest: 90, tip: "เข่าไปตามแนวปลายเท้า เกร็งท้องตลอดเซ็ต", progression: "เมื่อยกบาร์เบล 50 กก. ครบ 10–12 ครั้งสบายๆ ให้เปลี่ยนไปใช้ Bulgarian Split Squat ถือดัมเบลเล่นทีละข้าง" },
      { id: "lunge", name: "ดัมเบลลันจ์", english: "Dumbbell Lunge", equipment: "Dumbbells", sets: 3, reps: "10/ข้าง", rest: 75, tip: "ก้าวยาวพอดี ดันพื้นด้วยส้นเท้า" },
      { id: "calf", name: "ยกน่องยืน", english: "Standing Calf Raise", equipment: "Dumbbells", sets: 3, reps: "12–15", rest: 60, tip: "ค้างบนสุด 1 วินาที แล้วลงสุดช่วง" },
      { id: "abwheel", name: "กลิ้งล้อหน้าท้อง", english: "Ab Wheel Rollout", equipment: "Ab Wheel", sets: 3, reps: "8–12", rest: 60, tip: "เก็บซี่โครง ไม่แอ่นหลังช่วงเอว" },
    ]
  },
  {
    key: "wed", day: "พุธ", label: "Cardio + Mobility", focus: "Zone 2 · สะโพก · หลังบน", tone: "cyan", exercises: [
      { id: "zone2", name: "วิ่งความเร็วคงที่", english: "Zone 2 Run", equipment: "Running Space", sets: 1, reps: "30–40 นาที", rest: 0, tip: "รักษา pace ที่ยังพูดเป็นประโยคได้ ไม่เร่งเป็น HIIT" },
      { id: "mobility", name: "Mobility Flow", english: "Hip & Upper Back Mobility", equipment: "Mat", sets: 2, reps: "8 นาที", rest: 30, tip: "โฟกัส hip flexor, thoracic rotation และ wall slide" },
    ]
  },
  {
    key: "thu", day: "พฤหัส", label: "Upper B", focus: "ไหล่ · หลัง · อก · แขน", tone: "blue", exercises: [
      { id: "ohp", name: "ดัมเบลโอเวอร์เฮดเพรส", english: "Dumbbell Overhead Press", equipment: "Dumbbells", sets: 3, reps: "8–12", rest: 90, tip: "เกร็งก้นและหน้าท้อง ไม่แอ่นหลัง" },
      { id: "singleRow", name: "ซิงเกิลอาร์มโรว์", english: "Single-Arm Dumbbell Row", equipment: "Dumbbell · Bench", sets: 3, reps: "10–12/ข้าง", rest: 75, tip: "ดึงข้อศอกเข้าหาสะโพก ไม่ยกไหล่" },
      { id: "dips", name: "ดิปส์", english: "Bodyweight Dips", equipment: "Dip Station", sets: 3, reps: "8–12", rest: 75, tip: "เอนไปหน้าเล็กน้อยเพื่อเน้นอก" },
      { id: "rearDelt", name: "ดัมเบลเรียร์เดลท์ฟลาย", english: "Dumbbell Rear Delt Fly", equipment: "Dumbbells", sets: 3, reps: "12–15", rest: 60, tip: "โน้มตัวไปข้างหน้า กางแขนออกด้านข้างเน้นไหล่หลัง ช่วยแก้ไหล่ห่อจากการนั่งเขียนโค้ด" },
      { id: "arms", name: "เคิร์ล + ไทรเซปส์", english: "Curl + Triceps Extension", equipment: "Dumbbells", sets: 3, reps: "10–12", rest: 60, tip: "คุมจังหวะลง ไม่รีบใช้แรงเหวี่ยง" },
    ]
  },
  {
    key: "fri", day: "ศุกร์", label: "Lower B", focus: "ต้นขาหลัง · สะโพก · Lower Abs", tone: "rose", exercises: [
      { id: "rdl", name: "โรมาเนียนเดดลิฟต์", english: "Romanian Deadlift", equipment: "Barbell", sets: 4, reps: "8–10", rest: 90, tip: "ดันสะโพกไปหลัง รักษาหลังเป็นกลาง", progression: "เมื่อยกบาร์เบล 50 กก. ครบ 10–12 ครั้งสบายๆ ให้เปลี่ยนไปใช้ Dumbbell RDL (รวมสูงสุด 60 กก.) และผ่อนลงช้า 3 วินาที" },
      { id: "goblet", name: "โกบเล็ตสควอต", english: "Goblet Squat", equipment: "Dumbbell", sets: 3, reps: "10–12", rest: 75, tip: "ลงลึกเท่าที่หลังยังตรง ดันเข่าออก" },
      { id: "hanging", name: "ยกเข่าห้อยบาร์", english: "Hanging Knee Raise", equipment: "Pull-up Bar", sets: 3, reps: "10–15", rest: 60, tip: "ม้วนเชิงกรานขึ้น อย่าใช้แรงเหวี่ยง" },
      { id: "calf2", name: "ยกน่องยืน", english: "Standing Calf Raise", equipment: "Dumbbells", sets: 3, reps: "12–15", rest: 60, tip: "เต็มช่วงการเคลื่อนไหวทุกครั้ง" },
    ]
  },
  { key: "sat", day: "เสาร์", label: "Recovery", focus: "พักฟื้นเต็มที่", tone: "slate", exercises: [] },
  { key: "sun", day: "อาทิตย์", label: "Recovery", focus: "พักฟื้นเต็มที่", tone: "slate", exercises: [] },
]

const macroMeals = [
  { id: "whey-am", label: "เวย์โปรตีน รอบเช้า", kcal: 120, p: 24, c: 4, f: 2, icon: "◒" },
  { id: "lunch", label: "มื้อกลางวัน · ไม่ราดน้ำแกง", kcal: 520, p: 35, c: 64, f: 12, icon: "◉" },
  { id: "whey-pm", label: "เวย์โปรตีน หลังออกกำลัง", kcal: 120, p: 24, c: 4, f: 2, icon: "◒" },
  { id: "dinner", label: "มื้อเย็น · เพิ่มข้าว + อกไก่", kcal: 560, p: 48, c: 62, f: 10, icon: "◉" },
  { id: "snack", label: "โควต้าขนม 150 kcal", kcal: 150, p: 3, c: 20, f: 7, icon: "✦" },
]

const progressData = [
  { week: "เริ่มต้น", weight: 70.4, waist: 80.2, sleep: 6.2 },
  { week: "สัปดาห์ 1", weight: 70.1, waist: 79.8, sleep: 6.6 },
  { week: "สัปดาห์ 2", weight: 69.8, waist: 79.5, sleep: 6.7 },
  { week: "สัปดาห์ 3", weight: 69.6, waist: 79.1, sleep: 6.9 },
  { week: "สัปดาห์ 4", weight: 69.4, waist: 78.8, sleep: 7.1 },
  { week: "สัปดาห์ 5", weight: 69.2, waist: 78.5, sleep: 7.2 },
  { week: "สัปดาห์ 6", weight: 69.0, waist: 78.1, sleep: 7.3 },
  { week: "สัปดาห์ 7", weight: 68.8, waist: 77.9, sleep: 7.4 },
  { week: "สัปดาห์ 8", weight: 68.6, waist: 77.6, sleep: 7.5 },
]

function formatTime(total: number) {
  const mins = Math.floor(total / 60).toString().padStart(2, "0")
  const secs = (total % 60).toString().padStart(2, "0")
  return `${mins}:${secs}`
}

export default function Home() {
  const { theme, toggleTheme } = useTheme()
  const [activeDay, setActiveDay] = useState("mon")
  const [doneMeals, setDoneMeals] = useState<string[]>(["whey-am", "lunch"])
  const [timer, setTimer] = useState(75)
  const [timerPreset, setTimerPreset] = useState(75)
  const [timerRunning, setTimerRunning] = useState(false)
  const [logOpen, setLogOpen] = useState(false)
  const [workoutMode, setWorkoutMode] = useState(false)
  const [weight, setWeight] = useState("22.5")
  const [reps, setReps] = useState("10")
  const [logged, setLogged] = useState<Record<string, string>>({})
  const [activeExercise, setActiveExercise] = useState<Exercise | null>(null)
  const [activeTab, setActiveTab] = useState<"overview" | "workout" | "nutrition" | "progress">("overview")

  useEffect(() => {
    if (!timerRunning) return
    const id = window.setInterval(() => setTimer((current) => {
      if (current <= 1) { setTimerRunning(false); return timerPreset }
      return current - 1
    }), 1000)
    return () => window.clearInterval(id)
  }, [timerRunning, timerPreset])

  const selectedDay = workoutPlan.find((day) => day.key === activeDay) ?? workoutPlan[0]
  const totals = useMemo(() => macroMeals.filter((meal) => doneMeals.includes(meal.id)).reduce((acc, meal) => ({ kcal: acc.kcal + meal.kcal, p: acc.p + meal.p, c: acc.c + meal.c, f: acc.f + meal.f }), { kcal: 0, p: 0, c: 0, f: 0 }), [doneMeals])
  const targetKcal = activeDay === "sat" || activeDay === "sun" ? 1650 : 1900
  const kcalPct = Math.min(100, Math.round((totals.kcal / targetKcal) * 100))
  const openLog = (exercise: Exercise) => { setActiveExercise(exercise); setLogOpen(true); setWeight(logged[exercise.id]?.split(" × ")[0] ?? "22.5"); setReps(logged[exercise.id]?.split(" × ")[1] ?? exercise.reps.split("–")[0]) }
  const saveLog = (exercise: Exercise) => { setLogged((current) => ({ ...current, [exercise.id]: `${weight} × ${reps}` })); setLogOpen(false) }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><div className="brand-mark"><Activity size={19} strokeWidth={2.8} /></div><div><div className="brand-name">FIT<span>RECOMP</span></div><div className="brand-sub">PERSONAL DASHBOARD</div></div></div>
        <div className="profile-card"><div className="avatar">N</div><div><div className="profile-name">0Phonlakit</div><div className="profile-meta">Body recomposition · Week 03</div></div><MoreHorizontal size={17} className="muted-icon" /></div>
        <nav className="main-nav">
          {[{ id: "overview", label: "ภาพรวม", icon: Activity }, { id: "workout", label: "ตารางฝึก", icon: Dumbbell }, { id: "nutrition", label: "โภชนาการ", icon: Utensils }, { id: "progress", label: "ความก้าวหน้า", icon: TrendingUp }].map((item) => <button key={item.id} className={`nav-item ${activeTab === item.id ? "active" : ""}`} onClick={() => setActiveTab(item.id as typeof activeTab)}><item.icon size={17} /><span>{item.label}</span>{item.id === "workout" && <span className="nav-badge">5</span>}</button>)}
        </nav>
        <div className="sidebar-bottom"><div className="coach-note"><Sparkles size={15} /><div><strong>Consistency wins.</strong><span>อีก 5 สัปดาห์ถึงเป้าหมาย</span></div></div><button className="nav-item"><Settings2 size={17} /><span>ตั้งค่าโปรไฟล์</span></button></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div><div className="eyebrow"><span className="live-dot" /> TUESDAY, 08 DECEMBER 2026</div><h1>{activeTab === "overview" ? "สวัสดี, 0Phonlakit" : activeTab === "workout" ? "ตารางฝึกของคุณ" : activeTab === "nutrition" ? "โภชนาการวันนี้" : "ความก้าวหน้า 8 สัปดาห์"}</h1><p className="subtitle">{activeTab === "overview" ? "พร้อมสร้างเวอร์ชันที่แข็งแรงกว่าเดิมหรือยัง?" : "ข้อมูลเล็ก ๆ ที่ทำต่อเนื่อง จะพาไปถึงเป้าหมาย"}</p></div><div className="top-actions"><button className="icon-button" onClick={toggleTheme} aria-label="Toggle theme">{theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}</button><button className="icon-button notification"><Bell size={18} /><span /></button><button className="mode-button" onClick={() => setWorkoutMode(true)}><Play size={15} fill="currentColor" /> Workout mode</button></div></header>

        {activeTab === "overview" && <>
          <section className="hero-grid"><div className="hero-card"><div className="hero-copy"><div className="section-kicker">TODAY'S FOCUS <span className="kicker-line" /></div><h2>Upper A <span>·</span> อก + หลัง</h2><p>15 เซ็ตคุณภาพ · ประมาณ 52 นาที</p><button className="primary-button" onClick={() => { setActiveDay("mon"); setWorkoutMode(true) }}><Play size={15} fill="currentColor" /> เริ่ม workout</button></div><div className="hero-orbit"><div className="orbit orbit-1" /><div className="orbit orbit-2" /><div className="hero-stat"><Dumbbell size={20} /><strong>03</strong><span>WEEK</span></div></div></div><div className="sleep-card"><div className="card-heading"><span><Moon size={16} /> การนอนเมื่อคืน</span><MoreHorizontal size={17} className="muted-icon" /></div><div className="sleep-value">6<span>.7</span> <small>ชม.</small></div><div className="progress-track"><div className="progress-fill sleep-fill" style={{ width: "89%" }} /></div><div className="card-foot"><span>เป้าหมาย 7.5 ชม.</span><span className="positive"><TrendingUp size={13} /> +0.4 ชม. จากสัปดาห์ก่อน</span></div><div className="sleep-bars">{[42, 55, 46, 65, 70, 78, 89].map((height, i) => <div className="sleep-day" key={i}><div className={`bar ${i === 6 ? "today" : ""}`} style={{ height: `${height}%` }} /><span>{["พ", "อ", "พ", "พฤ", "ศ", "ส", "อา"][i]}</span></div>)}</div></div></section>

          <section className="metric-row"><div className="metric-card"><div className="metric-icon purple"><Scale size={17} /></div><div><span className="metric-label">น้ำหนักตัว</span><div className="metric-value">70.4 <small>kg</small></div><span className="metric-trend"><TrendingDown size={13} /> −4.6 kg ใน 12 เดือน</span></div><div className="sparkline purple-line">╱╲_╱╲╱</div></div><div className="metric-card"><div className="metric-icon orange"><Target size={17} /></div><div><span className="metric-label">รอบเอว <small>ระดับสะดือ</small></span><div className="metric-value">80.2 <small>cm</small></div><span className="metric-trend"><TrendingDown size={13} /> −1.8 cm ใน 3 สัปดาห์</span></div><div className="sparkline orange-line">╲╱╲_╱</div></div><div className="metric-card"><div className="metric-icon cyan"><Flame size={17} /></div><div><span className="metric-label">แคลอรีวันนี้</span><div className="metric-value">{totals.kcal.toLocaleString()} <small>/ {targetKcal}</small></div><span className="metric-trend neutral">เหลืออีก {targetKcal - totals.kcal} kcal</span></div><div className="ring-progress" style={{ background: `conic-gradient(#2bc6c4 ${kcalPct * 3.6}deg, var(--border) 0)` }}><span>{kcalPct}%</span></div></div></section>

          <section className="content-grid"><div className="panel workout-panel"><div className="panel-header"><div><div className="section-kicker">WEEKLY PLAN</div><h3>ตารางฝึกสัปดาห์นี้</h3></div><button className="text-button" onClick={() => setActiveTab("workout")}>ดูทั้งหมด <ChevronRight size={15} /></button></div><div className="week-strip">{workoutPlan.map((day) => <button key={day.key} className={`week-day ${activeDay === day.key ? "selected" : ""} ${day.exercises.length === 0 ? "rest" : ""}`} onClick={() => setActiveDay(day.key)}><span>{day.day.slice(0, 2)}</span><strong>{day.key === "mon" ? "08" : day.key === "tue" ? "09" : day.key === "wed" ? "10" : day.key === "thu" ? "11" : day.key === "fri" ? "12" : day.key === "sat" ? "13" : "14"}</strong><i>{day.exercises.length ? "•" : "—"}</i></button>)}</div><div className="selected-workout"><div className={`day-token ${selectedDay.tone}`}>{selectedDay.day.slice(0, 2)}</div><div className="selected-details"><div className="selected-title"><strong>{selectedDay.label}</strong><span>{selectedDay.focus}</span></div><div className="exercise-preview">{selectedDay.exercises.slice(0, 3).map((exercise) => <div className="exercise-line" key={exercise.id}><span className="exercise-check">{logged[exercise.id] ? <Check size={12} /> : <Dumbbell size={12} />}</span><span>{exercise.name}</span><em>{exercise.sets} × {exercise.reps}</em></div>)}</div></div><button className="round-arrow" onClick={() => setActiveTab("workout")}><ChevronRight size={16} /></button></div></div>

            <div className="panel macro-panel"><div className="panel-header"><div><div className="section-kicker">NUTRITION CHECK-IN</div><h3>Macro วันนี้</h3></div><button className="text-button" onClick={() => setActiveTab("nutrition")}>แก้ไข <ChevronRight size={15} /></button></div><div className="macro-overview"><div className="macro-total"><strong>{totals.kcal.toLocaleString()}</strong><span>kcal / {targetKcal}</span></div><div className="macro-ring" style={{ background: `conic-gradient(#9b8afb ${kcalPct * 3.6}deg, var(--border) 0)` }}><div><strong>{kcalPct}%</strong><span>complete</span></div></div></div><div className="macro-bars"><div><span>โปรตีน <b>{totals.p}g</b></span><div className="mini-track"><i className="p-bar" style={{ width: `${Math.min(100, (totals.p / 145) * 100)}%` }} /></div></div><div><span>คาร์บ <b>{totals.c}g</b></span><div className="mini-track"><i className="c-bar" style={{ width: `${Math.min(100, (totals.c / 190) * 100)}%` }} /></div></div><div><span>ไขมัน <b>{totals.f}g</b></span><div className="mini-track"><i className="f-bar" style={{ width: `${Math.min(100, (totals.f / 60) * 100)}%` }} /></div></div></div><div className="quick-checks">{macroMeals.slice(0, 4).map((meal) => <button key={meal.id} className={doneMeals.includes(meal.id) ? "checked" : ""} onClick={() => setDoneMeals((current) => current.includes(meal.id) ? current.filter((id) => id !== meal.id) : [...current, meal.id])}><span>{doneMeals.includes(meal.id) ? <Check size={12} /> : <Plus size={12} />}</span>{meal.label.split("·")[0]}</button>)}</div></div></section>

          <section className="content-grid lower-grid"><div className="panel progress-panel"><div className="panel-header"><div><div className="section-kicker">8-WEEK RECOMPOSITION</div><h3>ร่างกายกำลังเปลี่ยนแปลง</h3></div><button className="date-button"><CalendarDays size={14} /> 8 สัปดาห์</button></div><div className="chart-legend"><span><i className="legend-dot purple-dot" /> น้ำหนักตัว</span><span><i className="legend-dot cyan-dot" /> รอบเอว</span><span className="chart-stat"><b>−1.8 cm</b> <small>ใน 3 สัปดาห์</small></span></div><div className="chart-wrap"><ResponsiveContainer width="100%" height={190}><AreaChart data={progressData}><defs><linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9b8afb" stopOpacity={0.3} /><stop offset="100%" stopColor="#9b8afb" stopOpacity={0} /></linearGradient><linearGradient id="cyanGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#2bc6c4" stopOpacity={0.22} /><stop offset="100%" stopColor="#2bc6c4" stopOpacity={0} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} /><XAxis dataKey="week" tick={{ fill: "var(--muted-text)", fontSize: 10 }} axisLine={false} tickLine={false} interval={1} /><YAxis hide domain={[65, 73]} /><Tooltip contentStyle={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 10, fontSize: 11 }} /><Area type="monotone" dataKey="weight" stroke="#9b8afb" strokeWidth={2.5} fill="url(#purpleGradient)" /><Area type="monotone" dataKey="waist" stroke="#2bc6c4" strokeWidth={2} fill="url(#cyanGradient)" /></AreaChart></ResponsiveContainer></div></div><div className="panel tip-panel"><div className="tip-label"><CircleHelp size={15} /> COACH'S NOTE</div><h3>อย่าไล่ตัวเลข<br /><span>ให้ไล่ความสม่ำเสมอ</span></h3><p>น้ำหนักอาจขึ้นลงรายวัน แต่ถ้าคุณทำตามแผนได้ 80% ร่างกายจะค่อย ๆ เปลี่ยนไปในทิศทางที่ถูกต้อง</p><div className="tip-progress"><div><span>ความสม่ำเสมอสัปดาห์นี้</span><strong>4 / 5 วัน</strong></div><div className="dot-progress">{[1, 1, 1, 1, 0].map((done, i) => <i key={i} className={done ? "done" : ""} />)}</div></div></div></section>
        </>}

        {activeTab === "workout" && <WorkoutView selectedDay={selectedDay} activeDay={activeDay} setActiveDay={setActiveDay} logged={logged} openLog={openLog} setWorkoutMode={setWorkoutMode} />}
        {activeTab === "nutrition" && <NutritionView doneMeals={doneMeals} setDoneMeals={setDoneMeals} totals={totals} targetKcal={targetKcal} />}
        {activeTab === "progress" && <ProgressView />}

        <footer className="app-footer"><span>FitRecomp v1.0 · Built for consistency</span><span><Clock3 size={13} /> ข้อมูลบันทึกในเครื่องนี้</span></footer>
      </main>

      <div className="timer-dock"><div className="timer-icon"><TimerReset size={17} /></div><div className="timer-text"><span>REST TIMER</span><strong>{formatTime(timer)}</strong></div><div className="timer-actions">{[60, 75, 90].map((preset) => <button key={preset} className={timerPreset === preset ? "active" : ""} onClick={() => { setTimerPreset(preset); setTimer(preset); setTimerRunning(false) }}>{preset}s</button>)}<button className={`timer-play ${timerRunning ? "running" : ""}`} onClick={() => setTimerRunning((running) => !running)}>{timerRunning ? "Ⅱ" : <Play size={13} fill="currentColor" />}</button><button className="timer-reset" onClick={() => { setTimer(timerPreset); setTimerRunning(false) }}><RotateCcw size={13} /></button></div></div>

      {logOpen && <div className="modal-backdrop" onClick={() => setLogOpen(false)}><div className="modal" onClick={(event) => event.stopPropagation()}><button className="modal-close" onClick={() => setLogOpen(false)}><X size={17} /></button><div className="section-kicker">WORKOUT LOG</div><h3>บันทึกผลการฝึก</h3><p className="modal-sub">{activeExercise?.name ?? "ท่าฝึก"} · ใส่น้ำหนักและจำนวนครั้งที่ทำได้จริง เพื่อดู Progressive Overload</p><div className="input-row"><label>น้ำหนักที่ใช้ (kg)<input value={weight} onChange={(e) => setWeight(e.target.value)} /></label><label>จำนวนครั้ง<input value={reps} onChange={(e) => setReps(e.target.value)} /></label></div><button className="primary-button full" onClick={() => { if (activeExercise) saveLog(activeExercise) }}>บันทึกเซ็ตนี้ <Check size={15} /></button></div></div>}
      {workoutMode && <div className="mode-overlay"><div className="mode-card"><button className="modal-close" onClick={() => setWorkoutMode(false)}><X size={17} /></button><div className="mode-top"><div className="section-kicker">WORKOUT MODE · {selectedDay.day.toUpperCase()}</div><div className="mode-time">45:00</div></div><div className={`day-token ${selectedDay.tone}`}>{selectedDay.day.slice(0, 2)}</div><h2>{selectedDay.label}</h2><p>{selectedDay.focus}</p><div className="mode-exercises">{selectedDay.exercises.map((exercise, i) => <button key={exercise.id} onClick={() => openLog(exercise)}><span className="mode-number">0{i + 1}</span><span><strong>{exercise.name}</strong><small>{exercise.english}</small></span><em>{logged[exercise.id] ?? `${exercise.sets} × ${exercise.reps}`}</em><ChevronRight size={16} /></button>)}</div><button className="primary-button full" onClick={() => setWorkoutMode(false)}>จบ workout <Check size={15} /></button></div></div>}
    </div>
  )
}

function WorkoutView({ selectedDay, activeDay, setActiveDay, logged, openLog, setWorkoutMode }: { selectedDay: WorkoutDay; activeDay: string; setActiveDay: (day: string) => void; logged: Record<string, string>; openLog: (exercise: Exercise) => void; setWorkoutMode: (open: boolean) => void }) {
  return (
    <section className="detail-layout">
      <div className="panel day-list-panel">
        <div className="panel-header">
          <div>
            <div className="section-kicker">YOUR SPLIT</div>
            <h3>Upper / Lower · 5 วัน</h3>
          </div>
          <button className="mode-button" onClick={() => setWorkoutMode(true)}>
            <Play size={14} fill="currentColor" /> เริ่มโหมดฝึก
          </button>
        </div>
        {workoutPlan.map((day) => (
          <button key={day.key} className={`day-list-item ${activeDay === day.key ? "active" : ""}`} onClick={() => setActiveDay(day.key)}>
            <span className={`day-token small ${day.tone}`}>{day.day.slice(0, 2)}</span>
            <span><strong>{day.day} · {day.label}</strong><small>{day.focus}</small></span>
            <em>{day.exercises.length ? `${day.exercises.reduce((sum, ex) => sum + ex.sets, 0)} sets` : "พัก"}</em>
            <ChevronRight size={15} />
          </button>
        ))}
      </div>
      <div className="panel exercise-panel">
        <div className="panel-header">
          <div>
            <div className="section-kicker">{selectedDay.day.toUpperCase()} · {selectedDay.label.toUpperCase()}</div>
            <h3>{selectedDay.focus}</h3>
          </div>
          <span className="set-limit">{selectedDay.exercises.reduce((sum, ex) => sum + ex.sets, 0)} / 15 sets</span>
        </div>
        {selectedDay.exercises.map((exercise, index) => (
          <div className="exercise-item" key={exercise.id}>
            <div className="exercise-card">
              <div className="exercise-index">0{index + 1}</div>
              <div className="exercise-content">
                <div className="exercise-title"><strong>{exercise.name}</strong><span>{exercise.english}</span></div>
                <div className="exercise-meta">
                  <span><Dumbbell size={12} /> {exercise.equipment}</span>
                  <span><Target size={12} /> {exercise.sets} sets × {exercise.reps}</span>
                  <span><Clock3 size={12} /> {exercise.rest || "—"} sec</span>
                </div>
                <div className="exercise-tip"><Sparkles size={12} /> {exercise.tip}</div>
              </div>
              <div className="exercise-log">
                <span>{logged[exercise.id] ? "บันทึกแล้ว" : "ยังไม่บันทึก"}</span>
                <button onClick={() => openLog(exercise)}>{logged[exercise.id] ?? "บันทึกผล"}</button>
              </div>
            </div>
            {exercise.progression && (
              <div className="progression-note">
                <TrendingUp size={13} />
                <span><strong>Progression:</strong> {exercise.progression}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}

function NutritionView({ doneMeals, setDoneMeals, totals, targetKcal }: { doneMeals: string[]; setDoneMeals: (fn: (current: string[]) => string[]) => void; totals: { kcal: number; p: number; c: number; f: number }; targetKcal: number }) {
  return <section className="nutrition-layout"><div className="panel macro-hero-panel"><div className="section-kicker">DAILY MACRO TARGET</div><h3>พลังงานและสารอาหารวันนี้</h3><div className="big-macro"><strong>{totals.kcal.toLocaleString()}</strong><span>/ {targetKcal} kcal</span></div><div className="macro-progress"><div style={{ width: `${Math.min(100, (totals.kcal / targetKcal) * 100)}%` }} /></div><div className="macro-stat-grid"><div><span>โปรตีน</span><strong>{totals.p} <small>/ 145g</small></strong></div><div><span>คาร์โบไฮเดรต</span><strong>{totals.c} <small>/ 190g</small></strong></div><div><span>ไขมัน</span><strong>{totals.f} <small>/ 60g</small></strong></div></div></div><div className="panel checklist-panel"><div className="panel-header"><div><div className="section-kicker">MEAL CHECKLIST</div><h3>รูทีนมื้ออาหาร</h3></div><span className="completion-pill">{doneMeals.length}/5 เสร็จแล้ว</span></div>{macroMeals.map((meal) => <button className={`meal-row ${doneMeals.includes(meal.id) ? "done" : ""}`} key={meal.id} onClick={() => setDoneMeals((current) => current.includes(meal.id) ? current.filter((id) => id !== meal.id) : [...current, meal.id])}><span className="meal-icon">{meal.icon}</span><span><strong>{meal.label}</strong><small>{meal.kcal} kcal · P {meal.p}g · C {meal.c}g · F {meal.f}g</small></span><i>{doneMeals.includes(meal.id) ? <Check size={14} /> : <Plus size={15} />}</i></button>)}</div></section>
}

function ProgressView() { return <section className="progress-layout"><div className="panel full-chart-panel"><div className="panel-header"><div><div className="section-kicker">BODY RECOMPOSITION TRACKER</div><h3>8 สัปดาห์แห่งความสม่ำเสมอ</h3></div><button className="date-button"><CalendarDays size={14} /> สัปดาห์ 1–8</button></div><div className="progress-stat-row"><div><span>น้ำหนักล่าสุด</span><strong>70.4 <small>kg</small></strong><em><TrendingDown size={13} /> −4.6 kg ใน 12 เดือน</em></div><div><span>รอบเอวล่าสุด</span><strong>80.2 <small>cm</small></strong><em><TrendingDown size={13} /> −1.8 cm ใน 3 สัปดาห์</em></div><div><span>การนอนเฉลี่ย</span><strong>6.7 <small>ชม.</small></strong><em><TrendingUp size={13} /> +0.4 ชม. จากเดิม</em></div><div><span>เป้าหมายสิ้นสุด</span><strong>77.6 <small>cm</small></strong><em className="neutral">รอบเอวระดับสะดือ</em></div></div><ResponsiveContainer width="100%" height={300}><AreaChart data={progressData}><defs><linearGradient id="fullPurple" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#9b8afb" stopOpacity={0.35} /><stop offset="100%" stopColor="#9b8afb" stopOpacity={0.03} /></linearGradient></defs><CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} /><XAxis dataKey="week" tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} /><YAxis tick={{ fill: "var(--muted-text)", fontSize: 11 }} axisLine={false} tickLine={false} domain={[65, 82]} /><Tooltip contentStyle={{ background: "var(--panel)", border: "1px solid var(--border)", borderRadius: 10 }} /><Area type="monotone" dataKey="waist" name="รอบเอว (cm)" stroke="#9b8afb" strokeWidth={3} fill="url(#fullPurple)" /></AreaChart></ResponsiveContainer></div><div className="progress-note"><Target size={17} /><span><strong>โฟกัสของคุณ:</strong> รอบเอวกำลังลงอย่างช้า ๆ และสม่ำเสมอ รักษาโปรตีน 125–145g/วัน และนอนให้ได้ 7–7.5 ชั่วโมง</span></div></section> }
