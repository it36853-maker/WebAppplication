import { useEffect, useState } from "react"
import "./App.css"
import Header from "./components/Header"
import UsageTimer from "./components/UsageTimer"
import LearningForm from "./components/LearningForm"
import LearningList from "./components/LearningList"
import CourseLoader from "./components/CourseLoader"
import SummaryBox from "./components/SummaryBox"
import Footer from "./components/Footer"
import WindowSizeInfo from "./components/WindowSizeInfo"

const STORAGE_KEY = "lab9-learnings"

function App() {
  const [learnings, setLearnings] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("ทั้งหมด")

  // อ่านข้อมูลจาก Local Storage เมื่อเปิดเว็บครั้งแรก
  useEffect(() => {
    const savedLearnings = localStorage.getItem(STORAGE_KEY)
    if (savedLearnings) {
      try {
        setLearnings(JSON.parse(savedLearnings))
      } catch (error) {
        console.error("ไม่สามารถอ่านข้อมูลจาก Local Storage ได้", error)
      }
    }
  }, [])

  // บันทึกข้อมูลลง Local Storage ทุกครั้งที่ learnings เปลี่ยนแปลง
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(learnings))
  }, [learnings])

  // เปลี่ยนชื่อแท็บ Browser ตามจำนวนหัวข้อ
  useEffect(() => {
    document.title = `หัวข้อการเรียนรู้: ${learnings.length} รายการ`
  }, [learnings.length])

  const addLearning = (newLearning) => {
    setLearnings([...learnings, newLearning])
  }

  const toggleComplete = (learningId) => {
    const updatedLearnings = learnings.map((item) => {
      if (item.id === learningId) {
        return { ...item, completed: !item.completed }
      }
      return item
    })
    setLearnings(updatedLearnings)
  }

  const deleteLearning = (learningId) => {
    setLearnings(learnings.filter((item) => item.id !== learningId))
  }

  const clearAllLearnings = () => {
    if (window.confirm("ต้องการลบหัวข้อทั้งหมดหรือไม่")) {
      setLearnings([])
    }
  }

  // ฟีเจอร์เสริม: เรียนรู้แล้วทั้งหมด
  const markAllCompleted = () => {
    setLearnings(learnings.map((item) => ({ ...item, completed: true })))
  }

  // ฟีเจอร์เสริม: ล้างเฉพาะรายการที่เรียนรู้แล้ว
  const removeCompleted = () => {
    setLearnings(learnings.filter((item) => !item.completed))
  }

  // กรองข้อมูลตาม Search Term และ Category
  const filteredLearnings = learnings.filter((item) => {
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "ทั้งหมด" || item.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <UsageTimer />
        <WindowSizeInfo />
        <SummaryBox learnings={learnings} />
        <LearningForm onAddLearning={addLearning} />

        {/* ส่วนค้นหาและตัวกรอง */}
        <div className="card">
          <h2>🔍 ค้นหาและกรองข้อมูล</h2>
          <div className="form-grid">
            <div className="form-group">
              <label>ค้นหาหัวข้อ</label>
              <input
                type="text"
                placeholder="พิมพ์ชื่อหัวข้อที่ต้องการค้นหา..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label>กรองตามหมวดหมู่</label>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
              >
                <option value="ทั้งหมด">ทั้งหมด</option>
                <option value="React">React</option>
                <option value="JavaScript">JavaScript</option>
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
              </select>
            </div>
          </div>
        </div>

        <div className="list-toolbar">
          <h2>หัวข้อที่บันทึกไว้ ({filteredLearnings.length})</h2>
          <div className="item-actions">
            {learnings.length > 0 && (
              <>
                <button onClick={markAllCompleted}>เรียนรู้แล้วทั้งหมด</button>
                <button onClick={removeCompleted}>ล้างเฉพาะที่เรียนรู้แล้ว</button>
                <button className="danger" onClick={clearAllLearnings}>
                  ลบทั้งหมด
                </button>
              </>
            )}
          </div>
        </div>

        <LearningList
          learnings={filteredLearnings}
          onToggleComplete={toggleComplete}
          onDeleteLearning={deleteLearning}
        />

        <CourseLoader />
      </main>
      <Footer />
    </div>
  )
}

export default App