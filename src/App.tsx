import { useState } from 'react'
import { ChipList } from './components/ChipList'
import styles from './App.module.css'

const CHIPS = Array.from({ length: 13 }, (_, i) => ({
  id: `chip-${i + 1}`,
  label: `Чипс ${i + 1}`,
}))

function App() {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <div className={styles.app}>
      <main className={styles.main}>
        <h1 className={styles.title}>Список чипсов</h1>
        <div className={styles.chipListWrapper}>
          <ChipList
            items={CHIPS}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>
        {selectedId && (
          <p className={styles.selectedInfo}>
            Выбран: {CHIPS.find((c) => c.id === selectedId)?.label}
          </p>
        )}
      </main>
    </div>
  )
}

export default App
