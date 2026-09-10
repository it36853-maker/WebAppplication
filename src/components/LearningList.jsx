import LearningItem from "./LearningItem"

function LearningList({ learnings, onToggleComplete, onDeleteLearning }) {
  return (
    <section className="learning-list">
      {learnings.length === 0 ? (
        <p className="empty-message">ยังไม่มีหัวข้อการเรียนรู้ กรุณาเพิ่มหัวข้อใหม่</p>
      ) : (
        learnings.map((item) => (
          <LearningItem
            key={item.id}
            item={item}
            onToggleComplete={onToggleComplete}
            onDeleteLearning={onDeleteLearning}
          />
        ))
      )}
    </section>
  )
}

export default LearningList