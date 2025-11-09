'use client'

import { useState, useEffect } from 'react'
import styles from './page.module.css'

interface Goal {
  id: number
  text: string
  category: 'health' | 'career' | 'personal' | 'financial'
  completed: boolean
  progress: number
}

interface DailyHabit {
  id: number
  text: string
  streak: number
  completedToday: boolean
}

export default function Home() {
  const [goals, setGoals] = useState<Goal[]>([])
  const [habits, setHabits] = useState<DailyHabit[]>([])
  const [newGoal, setNewGoal] = useState('')
  const [newHabit, setNewHabit] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<Goal['category']>('health')
  const [activeTab, setActiveTab] = useState<'goals' | 'habits' | 'wellness'>('goals')

  useEffect(() => {
    const savedGoals = localStorage.getItem('goals')
    const savedHabits = localStorage.getItem('habits')
    if (savedGoals) setGoals(JSON.parse(savedGoals))
    if (savedHabits) setHabits(JSON.parse(savedHabits))
  }, [])

  useEffect(() => {
    localStorage.setItem('goals', JSON.stringify(goals))
  }, [goals])

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits))
  }, [habits])

  const addGoal = () => {
    if (newGoal.trim()) {
      const goal: Goal = {
        id: Date.now(),
        text: newGoal,
        category: selectedCategory,
        completed: false,
        progress: 0
      }
      setGoals([...goals, goal])
      setNewGoal('')
    }
  }

  const addHabit = () => {
    if (newHabit.trim()) {
      const habit: DailyHabit = {
        id: Date.now(),
        text: newHabit,
        streak: 0,
        completedToday: false
      }
      setHabits([...habits, habit])
      setNewHabit('')
    }
  }

  const toggleHabit = (id: number) => {
    setHabits(habits.map(habit => {
      if (habit.id === id) {
        const newCompletedToday = !habit.completedToday
        return {
          ...habit,
          completedToday: newCompletedToday,
          streak: newCompletedToday ? habit.streak + 1 : Math.max(0, habit.streak - 1)
        }
      }
      return habit
    }))
  }

  const updateProgress = (id: number, progress: number) => {
    setGoals(goals.map(goal =>
      goal.id === id ? { ...goal, progress, completed: progress === 100 } : goal
    ))
  }

  const deleteGoal = (id: number) => {
    setGoals(goals.filter(goal => goal.id !== id))
  }

  const deleteHabit = (id: number) => {
    setHabits(habits.filter(habit => habit.id !== id))
  }

  const getCategoryEmoji = (category: Goal['category']) => {
    const emojis = {
      health: '💪',
      career: '🎯',
      personal: '🌱',
      financial: '💰'
    }
    return emojis[category]
  }

  const getCategoryName = (category: Goal['category']) => {
    const names = {
      health: 'Здоровье',
      career: 'Карьера',
      personal: 'Личное',
      financial: 'Финансы'
    }
    return names[category]
  }

  const totalProgress = goals.length > 0
    ? Math.round(goals.reduce((sum, goal) => sum + goal.progress, 0) / goals.length)
    : 0

  const totalStreak = habits.reduce((sum, habit) => sum + habit.streak, 0)

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <header className={styles.header}>
          <h1 className={styles.title}>✨ Успешное и здоровое будущее ✨</h1>
          <p className={styles.subtitle}>Планируйте свой путь к успеху и благополучию</p>

          <div className={styles.stats}>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{goals.filter(g => g.completed).length}/{goals.length}</div>
              <div className={styles.statLabel}>Цели достигнуты</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{totalProgress}%</div>
              <div className={styles.statLabel}>Общий прогресс</div>
            </div>
            <div className={styles.statCard}>
              <div className={styles.statValue}>{totalStreak}</div>
              <div className={styles.statLabel}>Дней подряд</div>
            </div>
          </div>
        </header>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${activeTab === 'goals' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('goals')}
          >
            🎯 Цели
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'habits' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('habits')}
          >
            📅 Привычки
          </button>
          <button
            className={`${styles.tab} ${activeTab === 'wellness' ? styles.activeTab : ''}`}
            onClick={() => setActiveTab('wellness')}
          >
            🌟 Благополучие
          </button>
        </div>

        {activeTab === 'goals' && (
          <div className={styles.section}>
            <div className={styles.inputGroup}>
              <input
                type="text"
                value={newGoal}
                onChange={(e) => setNewGoal(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addGoal()}
                placeholder="Добавить новую цель..."
                className={styles.input}
              />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as Goal['category'])}
                className={styles.select}
              >
                <option value="health">💪 Здоровье</option>
                <option value="career">🎯 Карьера</option>
                <option value="personal">🌱 Личное</option>
                <option value="financial">💰 Финансы</option>
              </select>
              <button onClick={addGoal} className={styles.addButton}>Добавить</button>
            </div>

            <div className={styles.goalsList}>
              {goals.map(goal => (
                <div key={goal.id} className={`${styles.goalCard} ${goal.completed ? styles.completed : ''}`}>
                  <div className={styles.goalHeader}>
                    <span className={styles.goalCategory}>
                      {getCategoryEmoji(goal.category)} {getCategoryName(goal.category)}
                    </span>
                    <button onClick={() => deleteGoal(goal.id)} className={styles.deleteButton}>✕</button>
                  </div>
                  <div className={styles.goalText}>{goal.text}</div>
                  <div className={styles.progressContainer}>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={goal.progress}
                      onChange={(e) => updateProgress(goal.id, parseInt(e.target.value))}
                      className={styles.progressSlider}
                    />
                    <span className={styles.progressLabel}>{goal.progress}%</span>
                  </div>
                </div>
              ))}
              {goals.length === 0 && (
                <div className={styles.emptyState}>
                  <p>Начните добавлять цели для вашего успешного будущего!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'habits' && (
          <div className={styles.section}>
            <div className={styles.inputGroup}>
              <input
                type="text"
                value={newHabit}
                onChange={(e) => setNewHabit(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addHabit()}
                placeholder="Добавить новую привычку..."
                className={styles.input}
              />
              <button onClick={addHabit} className={styles.addButton}>Добавить</button>
            </div>

            <div className={styles.habitsList}>
              {habits.map(habit => (
                <div key={habit.id} className={`${styles.habitCard} ${habit.completedToday ? styles.habitCompleted : ''}`}>
                  <div className={styles.habitContent}>
                    <input
                      type="checkbox"
                      checked={habit.completedToday}
                      onChange={() => toggleHabit(habit.id)}
                      className={styles.checkbox}
                    />
                    <div className={styles.habitInfo}>
                      <div className={styles.habitText}>{habit.text}</div>
                      <div className={styles.habitStreak}>🔥 Серия: {habit.streak} дней</div>
                    </div>
                  </div>
                  <button onClick={() => deleteHabit(habit.id)} className={styles.deleteButton}>✕</button>
                </div>
              ))}
              {habits.length === 0 && (
                <div className={styles.emptyState}>
                  <p>Создайте полезные привычки для здорового образа жизни!</p>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'wellness' && (
          <div className={styles.section}>
            <div className={styles.wellnessGrid}>
              <div className={styles.wellnessCard}>
                <h3>🧘‍♀️ Медитация и осознанность</h3>
                <p>Уделяйте 10-15 минут в день для медитации. Это снижает стресс и улучшает концентрацию.</p>
              </div>
              <div className={styles.wellnessCard}>
                <h3>🥗 Здоровое питание</h3>
                <p>Сбалансированное питание - основа энергии и хорошего самочувствия. Ешьте больше овощей и фруктов.</p>
              </div>
              <div className={styles.wellnessCard}>
                <h3>💪 Физическая активность</h3>
                <p>30 минут упражнений в день укрепляют здоровье и повышают настроение.</p>
              </div>
              <div className={styles.wellnessCard}>
                <h3>😴 Качественный сон</h3>
                <p>7-9 часов сна необходимы для восстановления и продуктивности.</p>
              </div>
              <div className={styles.wellnessCard}>
                <h3>📚 Обучение и рост</h3>
                <p>Постоянное развитие навыков открывает новые возможности для карьеры.</p>
              </div>
              <div className={styles.wellnessCard}>
                <h3>👥 Социальные связи</h3>
                <p>Качественное общение с близкими важно для эмоционального здоровья.</p>
              </div>
            </div>

            <div className={styles.motivationBox}>
              <h3>💫 Мотивация дня</h3>
              <p>"Успех - это сумма небольших усилий, повторяемых изо дня в день."</p>
              <p className={styles.motivationAuthor}>— Роберт Кольер</p>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
