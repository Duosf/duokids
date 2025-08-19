import { reactive } from 'vue'
import dbData from './db.json'

// Simple reactive store for the app state
export const store = reactive({
  // Authentication State
  isAuthenticated: false,
  currentUser: null, // Will hold the full user object from localStorage
  
  // App data
  subject: dbData.subject,
  lessons: dbData.lessons,
  
  // User progress
  currentLessonId: null,
  currentQuestionIndex: 0,
  score: 0,
  completedLessons: [],
  
  // Quiz state
  selectedAnswer: null,
  showFeedback: false,
  isAnswerCorrect: false,
  questionStartTime: null, // Track time spent on each question
  
  // Methods
  init() {
    // Initialize default user if none exists
    this.initializeDefaultUsers()
    
    // Check localStorage for existing session
    const session = localStorage.getItem('duokids_session')
    if (session) {
      const sessionData = JSON.parse(session)
      const users = this.getUsers()
      const user = users.find(u => u.id === sessionData.currentUserId)
      
      if (user) {
        this.isAuthenticated = true
        this.currentUser = user
        this.completedLessons = user.progress.completedLessons
        this.score = user.progress.totalPoints
      }
    }
  },

  initializeDefaultUsers() {
    const existingUsers = localStorage.getItem('duokids_users')
    if (!existingUsers) {
      const defaultUsers = [
        {
          id: 1,
          username: "Leo",
          email: "user@test.com",
          password: "password123",
          progress: {
            totalPoints: 0,
            completedLessons: [],
            quizAttempts: [],
            statistics: {
              totalQuizzesTaken: 0,
              correctAnswers: 0,
              totalAnswers: 0,
              averageScore: 0
            }
          }
        }
      ]
      localStorage.setItem('duokids_users', JSON.stringify(defaultUsers))
    }
  },

  getUsers() {
    const users = localStorage.getItem('duokids_users')
    return users ? JSON.parse(users) : []
  },

  saveUsers(users) {
    localStorage.setItem('duokids_users', JSON.stringify(users))
  },

  login(email, password) {
    const users = this.getUsers()
    const user = users.find(u => u.email === email && u.password === password)
    
    if (user) {
      // Set session
      localStorage.setItem('duokids_session', JSON.stringify({ currentUserId: user.id }))
      
      // Update state
      this.isAuthenticated = true
      this.currentUser = user
      this.completedLessons = user.progress.completedLessons || []
      this.score = user.progress.totalPoints || 0
      
      return true
    }
    
    return false
  },

  register(username, email, password, childData) {
    const users = this.getUsers();
    if (users.some(user => user.email === email)) {
      return false // User already exists
    }
    const newUser = {
      id: Date.now(),
      username,
      email,
      password, // In a real app, hash this!
      child: childData,
      progress: {
        totalPoints: 0,
        completedLessons: [],
        quizAttempts: [],
        statistics: {
          totalQuizzesTaken: 0,
          correctAnswers: 0,
          totalAnswers: 0,
          averageScore: 0
        }
      }
    }
    users.push(newUser)
    this.saveUsers(users)

    // Set session and state, similar to login()
    localStorage.setItem('duokids_session', JSON.stringify({ currentUserId: newUser.id }))
    this.isAuthenticated = true
    this.currentUser = newUser
    this.completedLessons = newUser.progress.completedLessons || []
    this.score = newUser.progress.totalPoints || 0
    
    return true
  },

  logout() {
    localStorage.removeItem('duokids_session')
    this.isAuthenticated = false
    this.currentUser = null
    this.completedLessons = []
    this.score = 0
  },

  updateUserProgress() {
    if (!this.currentUser) return
    
    const users = this.getUsers()
    const userIndex = users.findIndex(u => u.id === this.currentUser.id)
    
    if (userIndex !== -1) {
      users[userIndex].progress.completedLessons = this.completedLessons
      users[userIndex].progress.totalPoints = this.score
      this.saveUsers(users)
      
      // Update current user object
      this.currentUser.progress.completedLessons = this.completedLessons
      this.currentUser.progress.totalPoints = this.score
    }
  },

  recordQuizAttempt(quizData) {
    if (!this.currentUser) return
    
    const users = this.getUsers()
    const userIndex = users.findIndex(u => u.id === this.currentUser.id)
    
    if (userIndex !== -1) {
      if (!users[userIndex].progress.quizAttempts) {
        users[userIndex].progress.quizAttempts = []
      }
      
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
        timeSpent: quizData.timeSpent || 0,
        subject: this.subject
      }
      
      users[userIndex].progress.quizAttempts.push(attempt)
      
      // Update statistics
      if (!users[userIndex].progress.statistics) {
        users[userIndex].progress.statistics = {
          totalQuizzesTaken: 0,
          correctAnswers: 0,
          totalAnswers: 0,
          averageScore: 0
        }
      }
      
      users[userIndex].progress.statistics.totalAnswers++
      if (attempt.isCorrect) {
        users[userIndex].progress.statistics.correctAnswers++
      }
      
      users[userIndex].progress.statistics.averageScore = 
        Math.round((users[userIndex].progress.statistics.correctAnswers / users[userIndex].progress.statistics.totalAnswers) * 100)
      
      this.saveUsers(users)
      this.currentUser = users[userIndex]
    }
  },
  
  startLesson(lessonId) {
    this.currentLessonId = lessonId
    this.currentQuestionIndex = 0
    this.selectedAnswer = null
    this.showFeedback = false
    this.isAnswerCorrect = false
    this.questionStartTime = Date.now()
  },
  
  selectAnswer(option) {
    const timeSpent = this.questionStartTime ? Math.round((Date.now() - this.questionStartTime) / 1000) : 0
    
    this.selectedAnswer = option
    this.isAnswerCorrect = option.isCorrect
    this.showFeedback = true
    
    const pointsEarned = option.isCorrect ? 10 : 0
    this.score += pointsEarned
    
    // Record this quiz attempt
    const currentQuiz = this.getCurrentQuiz()
    if (currentQuiz) {
      this.recordQuizAttempt({
        lessonId: this.currentLessonId,
        questionId: currentQuiz.id,
        questionText: currentQuiz.questionText,
        selectedAnswer: option.text,
        correctAnswer: currentQuiz.options.find(opt => opt.isCorrect)?.text,
        isCorrect: option.isCorrect,
        pointsEarned,
        timeSpent
      })
    }
  },
  
  nextQuestion() {
    this.currentQuestionIndex++
    this.selectedAnswer = null
    this.showFeedback = false
    this.isAnswerCorrect = false
    this.questionStartTime = Date.now()
  },
  
  completeLesson(lessonId, points = 100) {
    const targetLessonId = lessonId || this.currentLessonId
    if (targetLessonId && !this.completedLessons.includes(targetLessonId)) {
      this.completedLessons.push(targetLessonId)
      this.score += points
      this.updateUserProgress()
    }
    if (lessonId === this.currentLessonId) {
      this.currentLessonId = null
      this.currentQuestionIndex = 0
    }
  },
  
  getCurrentLesson() {
    return this.lessons.find(lesson => lesson.id === this.currentLessonId)
  },
  
  getCurrentQuiz() {
    const lesson = this.getCurrentLesson()
    return lesson ? lesson.quizzes[this.currentQuestionIndex] : null
  },
  
  isLastQuestion() {
    const lesson = this.getCurrentLesson()
    return lesson ? this.currentQuestionIndex === lesson.quizzes.length - 1 : false
  },
  
  getTotalQuestions() {
    const lesson = this.getCurrentLesson()
    return lesson ? lesson.quizzes.length : 0
  },
  
  getProgress() {
    return this.getTotalQuestions() > 0 ? (this.currentQuestionIndex + 1) / this.getTotalQuestions() : 0
  },

  // Get statistics for parents
  getStatisticsForParents() {
    if (!this.currentUser || !this.currentUser.progress) {
      return {
        totalPoints: 0,
        lessonsCompleted: 0,
        totalQuizzes: 0,
        accuracy: 0,
        recentActivity: []
      }
    }

    const progress = this.currentUser.progress
    const attempts = progress.quizAttempts || []
    const stats = progress.statistics || { correctAnswers: 0, totalAnswers: 0 }
    
    return {
      totalPoints: progress.totalPoints || 0,
      lessonsCompleted: (progress.completedLessons || []).length,
      totalQuizzes: stats.totalAnswers || 0,
      accuracy: stats.averageScore || 0,
      recentActivity: attempts.slice(-10).reverse(), // Last 10 attempts
      subjectBreakdown: {
        'Razonamiento Verbal': {
          questionsAnswered: stats.totalAnswers || 0,
          accuracy: stats.averageScore || 0
        }
      }
    }
  }
})
