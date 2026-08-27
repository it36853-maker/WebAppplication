function TopicItem({ topic, onToggleComplete, onDeleteTopic }) {
  // ฟังก์ชันคืนค่า class สีตามระดับความยาก
  const getLevelClass = (level) => {
    switch (level) {
      case "Beginner": return "badge-beginner"
      case "Intermediate": return "badge-intermediate"
      case "Advanced": return "badge-advanced"
      default: return ""
    }
  }

  return (
    <li className={`topic-item ${topic.completed ? "completed" : ""}`}>
      <div>
        <h3>{topic.name}</h3>
        <p>
          ระดับ: <span className={`badge ${getLevelClass(topic.level)}`}>{topic.level}</span>
        </p>
        <p>
          สถานะ:{" "}
          <span className={topic.completed ? "status-done" : "status-pending"}>
            {topic.completed ? "เรียนรู้แล้ว" : "ยังไม่เสร็จ"}
          </span>
        </p>
      </div>
      <div className="topic-actions">
        <button onClick={() => onToggleComplete(topic.id)}>
          {topic.completed ? "ยกเลิกสถานะ" : "ทำเครื่องหมายว่าเรียนแล้ว"}
        </button>
        <button 
          className="danger"
          onClick={() => onDeleteTopic(topic.id)}
        >
          ลบ
        </button>
      </div>
    </li>
  )
}

export default TopicItem