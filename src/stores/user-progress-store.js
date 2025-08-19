import { defineStore } from 'pinia'
import { reactive, computed } from 'vue'

export const useUserProgressStore = defineStore('userProgress', () => {
  // State
  const state = reactive({
    totalPoints: 0,
    completedLessonIds: [],
    userName: '',
    userId: null,
    quizAttempts: [], // Array of quiz attempt objects
    learningStreak: 1,
    dailyGoal: 50, // points per day
    achievements: [],
    statistics: {
      totalQuizzesTaken: 0,
      correctAnswers: 0,
      totalAnswers: 0,
      averageScore: 0,
      timeSpent: 0, // in minutes
      subjectProgress: {
        'Razonamiento Verbal': {
          lessonsCompleted: 0,
          totalLessons: 0,
          accuracy: 0
        }
      }
    }
  })

  // Getters
  const lessonsCompleted = computed(() => state.completedLessonIds.length)
  
  const accuracy = computed(() => {
    return state.statistics.totalAnswers > 0 
      ? Math.round((state.statistics.correctAnswers / state.statistics.totalAnswers) * 100)
      : 0
  })

  const userLevel = computed(() => Math.floor(state.totalPoints / 100) + 1)

  const progressToNextLevel = computed(() => {
    return (state.totalPoints % 100) / 100
  })

  const recentAttempts = computed(() => {
    return state.quizAttempts
      .slice(-10) // Last 10 attempts
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
  })

  const weeklyProgress = computed(() => {
    const oneWeekAgo = new Date()
    oneWeekAgo.setDate(oneWeekAgo.getDate() - 7)
    
    return state.quizAttempts.filter(attempt => 
      new Date(attempt.timestamp) >= oneWeekAgo
    )
  })

  const strengths = computed(() => {
    const subjectStats = {}
    state.quizAttempts.forEach(attempt => {
      if (!subjectStats[attempt.subject]) {
        subjectStats[attempt.subject] = { correct: 0, total: 0 }
      }
      subjectStats[attempt.subject].total++
      if (attempt.isCorrect) {
        subjectStats[attempt.subject].correct++
      }
    })

    return Object.entries(subjectStats)
      .map(([subject, stats]) => ({
        subject,
        accuracy: stats.total > 0 ? (stats.correct / stats.total) * 100 : 0
      }))
      .sort((a, b) => b.accuracy - a.accuracy)
  })

  const weaknesses = computed(() => {
    return strengths.value.slice().reverse()
  })

  // Actions
  function initializeStore() {
    const savedData = localStorage.getItem('duokids_user_progress')
    if (savedData) {
      const parsed = JSON.parse(savedData)
      Object.assign(state, parsed)
    }
  }

  function saveProgress() {
    localStorage.setItem('duokids_user_progress', JSON.stringify(state))
  }

  function addPoints(points) {
    state.totalPoints += points
    saveProgress()
  }

  function completeLesson(lessonId, points = 100) {
    if (!state.completedLessonIds.includes(lessonId)) {
      state.completedLessonIds.push(lessonId)
      addPoints(points)
      
      // Record completion time
      const attempt = {
        id: Date.now(),
        lessonId,
        timestamp: new Date().toISOString(),
        pointsEarned: points,
        type: 'lesson_completion'
      }
      state.quizAttempts.push(attempt)
      saveProgress()
    }
  }

  function recordQuizAttempt(quizData) {
    const attempt = {
      id: Date.now(),
      timestamp: new Date().toISOString(),
      lessonId: quizData.lessonId,
      questionId: quizData.questionId,
      questionText: quizData.questionText,
      selectedAnswer: quizData.selectedAnswer,
      correctAnswer: quizData.correctAnswer,
      isCorrect: quizData.isCorrect,
      pointsEarned: quizData.pointsEarned || 0,
      timeSpent: quizData.timeSpent || 0, // in seconds
      subject: quizData.subject || 'Razonamiento Verbal',
      type: 'quiz_attempt'
    }

    state.quizAttempts.push(attempt)
    
    // Update statistics
    state.statistics.totalQuizzesTaken++
    state.statistics.totalAnswers++
    if (attempt.isCorrect) {
      state.statistics.correctAnswers++
    }
    
    // Update average score
    state.statistics.averageScore = state.statistics.totalAnswers > 0 
      ? Math.round((state.statistics.correctAnswers / state.statistics.totalAnswers) * 100)
      : 0

    saveProgress()
  }

  function resetProgress() {
    Object.assign(state, {
      totalPoints: 0,
      completedLessonIds: [],
      userName: '',
      userId: null,
      quizAttempts: [],
      learningStreak: 1,
      achievements: [],
      statistics: {
        totalQuizzesTaken: 0,
        correctAnswers: 0,
        totalAnswers: 0,
        averageScore: 0,
        timeSpent: 0,
        subjectProgress: {
          'Razonamiento Verbal': {
            lessonsCompleted: 0,
            totalLessons: 0,
            accuracy: 0
          }
        }
      }
    })
    localStorage.removeItem('duokids_user_progress')
  }

  function setUserInfo(name, id) {
    state.userName = name
    state.userId = id
    saveProgress()
  }

  function getStatisticsForParents() {
    const totalTime = state.quizAttempts.reduce((total, attempt) => {
      return total + (attempt.timeSpent || 0)
    }, 0)

    const subjects = {}
    state.quizAttempts.forEach(attempt => {
      if (attempt.type === 'quiz_attempt') {
        const subject = attempt.subject || 'Razonamiento Verbal'
        if (!subjects[subject]) {
          subjects[subject] = {
            totalQuestions: 0,
            correctAnswers: 0,
            accuracy: 0,
            timeSpent: 0
          }
        }
        subjects[subject].totalQuestions++
        if (attempt.isCorrect) {
          subjects[subject].correctAnswers++
        }
        subjects[subject].timeSpent += attempt.timeSpent || 0
      }
    })

    // Calculate accuracy for each subject
    Object.keys(subjects).forEach(subject => {
      subjects[subject].accuracy = subjects[subject].totalQuestions > 0
        ? Math.round((subjects[subject].correctAnswers / subjects[subject].totalQuestions) * 100)
        : 0
    })

    return {
      totalPoints: state.totalPoints,
      lessonsCompleted: state.completedLessonIds.length,
      totalTimeSpent: Math.round(totalTime / 60), // Convert to minutes
      overallAccuracy: accuracy.value,
      subjects,
      recentActivity: recentAttempts.value.slice(0, 5),
      learningStreak: state.learningStreak,
      level: userLevel.value
    }
  }

  return {
    // State
    state,
    
    // Getters
    lessonsCompleted,
    accuracy,
    userLevel,
    progressToNextLevel,
    recentAttempts,
    weeklyProgress,
    strengths,
    weaknesses,
    
    // Actions
    initializeStore,
    saveProgress,
    addPoints,
    completeLesson,
    recordQuizAttempt,
    resetProgress,
    setUserInfo,
    getStatisticsForParents
  }
})
