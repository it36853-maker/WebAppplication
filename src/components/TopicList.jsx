import TopicItem from "./TopicItem"

function TopicList({ topics, onToggleComplete, onDeleteTopic, onClearTopics, onMarkAllCompleted }) {
  const completedCount = topics.filter((topic) => topic.completed).length

  // นับจำนวนแยกตามระดับความยาก
  const beginnerCount = topics.filter((t) => t.level === "Beginner").length
  const intermediateCount = topics.filter((t) => t.level === "Intermediate").length
  const advancedCount = topics.filter((t) => t.level === "Advanced").length

  return (
    <section className="card">
      <h2>รายการหัวข้อการเรียนรู้</h2>
      
      {/* สรุปข้อมูลแยกตามระดับ */}
      <div className="list-summary">
        <p>ทั้งหมด: {topics.length}</p>
        <p>เรียนรู้แล้ว: {completedCount}</p>
        <p>คงเหลือ: {topics.length - completedCount}</p>
        <p className="summary-level">Beginner: {beginnerCount} | Inter: {intermediateCount} | Adv: {advancedCount}</p>
      </div>

      {/* ปุ่มเครื่องมือจัดการทั้งหมด */}
      {topics.length > 0 && (
        <div className="button-group" style={{ marginBottom: "16px" }}>
          <button onClick={onMarkAllCompleted}>
            ทำเครื่องหมายว่าเรียนแล้วทั้งหมด
          </button>
          <button className="danger" onClick={onClearTopics}>
            ลบหัวข้อทั้งหมด
          </button>
        </div>
      )}

      {topics.length === 0 ? (
        <p className="empty-message">ยังไม่มีหัวข้อการเรียนรู้</p>
      ) : (
        <ul className="topic-list">
          {topics.map((topic) => (
            <TopicItem
              key={topic.id}
              topic={topic}
              onToggleComplete={onToggleComplete}
              onDeleteTopic={onDeleteTopic}
            />
          ))}
        </ul>
      )}
    </section>
  )
}

export default TopicList