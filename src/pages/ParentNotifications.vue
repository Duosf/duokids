<template>
  <q-page class="parent-notifications-page">
    <!-- Header -->
    <q-header class="bg-primary text-white parent-header" elevated>
      <q-toolbar>
        <q-btn
          flat
          round
          dense
          icon="arrow_back"
          @click="$router.go(-1)"
          class="q-mr-sm"
        />
        <q-toolbar-title class="text-h6 text-weight-bold">
          Notificaciones
        </q-toolbar-title>
      </q-toolbar>
    </q-header>

    <!-- Main Content -->
    <div class="notifications-container q-pa-md">
      <!-- Notification Cards -->
      <div class="notifications-list">
        <!-- Excellent Progress Notification -->
        <q-card class="notification-card excellent-progress q-mb-md" flat bordered>
          <q-card-section class="q-pa-lg">
            <div class="row items-start">
              <div class="col-auto q-mr-md">
                <q-avatar size="50px" class="bg-blue-2">
                  <q-img
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face"
                    class="rounded-borders"
                  />
                </q-avatar>
              </div>
              <div class="col">
                <div class="notification-header">
                  <h6 class="text-subtitle1 text-weight-bold q-ma-none text-grey-8">
                    El progreso de tu hijo es excelente
                  </h6>
                  <p class="text-caption text-blue-7 q-ma-none q-mt-xs">
                    Matemáticas
                  </p>
                </div>
                <div class="notification-content q-mt-sm">
                  <p class="text-body2 text-grey-7 q-ma-none">
                    Tu hijo ha mostrado un progreso excepcional en matemáticas, superando las expectativas en álgebra y geometría. Su capacidad para resolver problemas complejos y aplicar conceptos matemáticos es notable. ¡Sigue así!
                  </p>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <!-- Additional Support Needed Notification -->
        <q-card class="notification-card support-needed q-mb-md" flat bordered>
          <q-card-section class="q-pa-lg">
            <div class="row items-start">
              <div class="col-auto q-mr-md">
                <q-avatar size="50px" class="bg-orange-2">
                  <q-img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face"
                    class="rounded-borders"
                  />
                </q-avatar>
              </div>
              <div class="col">
                <div class="notification-header">
                  <h6 class="text-subtitle1 text-weight-bold q-ma-none text-grey-8">
                    Tu hijo necesita apoyo adicional
                  </h6>
                  <p class="text-caption text-orange-7 q-ma-none q-mt-xs">
                    Ciencias
                  </p>
                </div>
                <div class="notification-content q-mt-sm">
                  <p class="text-body2 text-grey-7 q-ma-none">
                    En ciencias, tu hijo necesita apoyo adicional, especialmente en biología y química. Se recomienda revisar los conceptos básicos y buscar recursos adicionales para reforzar su comprensión. ¡Con un poco de esfuerzo puede mejorar!
                  </p>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <!-- Good Progress Notification -->
        <q-card class="notification-card good-progress q-mb-md" flat bordered>
          <q-card-section class="q-pa-lg">
            <div class="row items-start">
              <div class="col-auto q-mr-md">
                <q-avatar size="50px" class="bg-blue-2">
                  <q-img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face"
                    class="rounded-borders"
                  />
                </q-avatar>
              </div>
              <div class="col">
                <div class="notification-header">
                  <h6 class="text-subtitle1 text-weight-bold q-ma-none text-grey-8">
                    Tu hijo está progresando bien
                  </h6>
                  <p class="text-caption text-blue-7 q-ma-none q-mt-xs">
                    Historia
                  </p>
                </div>
                <div class="notification-content q-mt-sm">
                  <p class="text-body2 text-grey-7 q-ma-none">
                    Tu hijo está progresando bien en historia, mostrando un buen entendimiento de los eventos y personajes clave. Su capacidad para conectar y recordar diferentes períodos históricos es impresionante. ¡Continúa fomentando su interés en la historia!
                  </p>
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <!-- Statistics Summary Card -->
        <q-card class="statistics-card q-mt-xl" flat bordered>
          <q-card-section class="bg-grey-1">
            <div class="row items-center">
              <div class="col">
                <h6 class="text-h6 text-weight-bold text-grey-8 q-ma-none">
                  Resumen Estadístico
                </h6>
                <p class="text-body2 text-grey-6 q-ma-none q-mt-xs">
                  Progreso general de {{ getCurrentChildName() }}
                </p>
              </div>
              <div class="col-auto">
                <q-icon name="analytics" size="32px" color="primary" />
              </div>
            </div>
          </q-card-section>
          
          <q-card-section class="q-pa-lg">
            <div class="stats-grid">
              <div class="stat-item">
                <div class="stat-number text-h4 text-weight-bold text-primary">
                  {{ statistics.totalPoints }}
                </div>
                <div class="stat-label text-body2 text-grey-6">
                  Puntos Totales
                </div>
              </div>
              
              <div class="stat-item">
                <div class="stat-number text-h4 text-weight-bold text-primary">
                  {{ statistics.lessonsCompleted }}
                </div>
                <div class="stat-label text-body2 text-grey-6">
                  Lecciones Completadas
                </div>
              </div>
              
              <div class="stat-item">
                <div class="stat-number text-h4 text-weight-bold text-orange">
                  {{ statistics.accuracy }}%
                </div>
                <div class="stat-label text-body2 text-grey-6">
                  Precisión
                </div>
              </div>
              
              <div class="stat-item">
                <div class="stat-number text-h4 text-weight-bold text-purple">
                  {{ statistics.totalQuizzes }}
                </div>
                <div class="stat-label text-body2 text-grey-6">
                  Ejercicios Realizados
                </div>
              </div>
            </div>
          </q-card-section>
        </q-card>

        <!-- Recent Activity Card -->
        <q-card class="activity-card q-mt-lg" flat bordered>
          <q-card-section class="bg-grey-1">
            <h6 class="text-h6 text-weight-bold text-grey-8 q-ma-none">
              Actividad Reciente
            </h6>
          </q-card-section>
          
          <q-card-section class="q-pa-none">
            <q-list>
              <q-item
                v-for="(activity, index) in statistics.recentActivity.slice(0, 5)"
                :key="index"
                class="q-pa-md"
              >
                <q-item-section avatar>
                  <q-avatar
                    :color="activity.isCorrect ? 'primary' : 'red'"
                    text-color="white"
                    :icon="activity.isCorrect ? 'check' : 'close'"
                    size="32px"
                  />
                </q-item-section>
                
                <q-item-section>
                  <q-item-label class="text-body2 text-weight-medium">
                    {{ activity.questionText?.substring(0, 50) }}...
                  </q-item-label>
                  <q-item-label caption class="text-grey-6">
                    {{ formatDate(activity.timestamp) }} • {{ activity.subject }}
                  </q-item-label>
                </q-item-section>
                
                <q-item-section side>
                  <q-chip
                    :color="activity.isCorrect ? 'primary' : 'red'"
                    text-color="white"
                    size="sm"
                  >
                    {{ activity.isCorrect ? '+' + activity.pointsEarned : '0' }} pts
                  </q-chip>
                </q-item-section>
              </q-item>
              
              <q-item v-if="statistics.recentActivity.length === 0" class="q-pa-md">
                <q-item-section class="text-center">
                  <div class="text-grey-5">
                    <q-icon name="school" size="48px" class="q-mb-sm" />
                    <div class="text-body2">
                      Aún no hay actividad registrada
                    </div>
                  </div>
                </q-item-section>
              </q-item>
            </q-list>
          </q-card-section>
        </q-card>

        <!-- Recommendations Card -->
        <q-card class="recommendations-card q-mt-lg q-mb-xl" flat bordered>
          <q-card-section class="bg-blue-1">
            <div class="row items-center">
              <div class="col">
                <h6 class="text-h6 text-weight-bold text-grey-8 q-ma-none">
                  Recomendaciones
                </h6>
                <p class="text-body2 text-grey-6 q-ma-none q-mt-xs">
                  Para mejorar el aprendizaje
                </p>
              </div>
              <div class="col-auto">
                <q-icon name="lightbulb" size="32px" color="orange" />
              </div>
            </div>
          </q-card-section>
          
          <q-card-section class="q-pa-lg">
            <div class="recommendations-list">
              <div class="recommendation-item q-mb-md">
                <q-icon name="schedule" color="blue" class="q-mr-sm" />
                <span class="text-body2">
                  Establecer una rutina de estudio de 20-30 minutos diarios
                </span>
              </div>
              
              <div class="recommendation-item q-mb-md">
                <q-icon name="group" color="green" class="q-mr-sm" />
                <span class="text-body2">
                  Participar en actividades de aprendizaje en grupo
                </span>
              </div>
              
              <div class="recommendation-item q-mb-md">
                <q-icon name="star" color="orange" class="q-mr-sm" />
                <span class="text-body2">
                  Celebrar logros y recompensar el esfuerzo
                </span>
              </div>
              
              <div class="recommendation-item">
                <q-icon name="book" color="purple" class="q-mr-sm" />
                <span class="text-body2">
                  Complementar con lectura y actividades prácticas
                </span>
              </div>
            </div>
          </q-card-section>
            <q-card-section class="q-pa-lg text-center">
            <q-btn
              label="🎯 ¡Ayúdanos con una encuesta súper rápida!"
              color="orange"
              size="lg"
              unelevated
              class="action-button q-mt-md survey-button"
              no-caps
              icon="star"
              @click="goToSurvey"
            >
              <q-tooltip class="bg-orange text-white">
              ¡Solo 2 minutos! 🚀
              </q-tooltip>
            </q-btn>
          </q-card-section>
        </q-card>
      </div>
    </div>
  </q-page>
</template>

<script setup>
import { computed, onMounted } from 'vue'
import { store } from 'src/store.js'

// Get statistics from the store
const statistics = computed(() => store.getStatisticsForParents())

function getCurrentChildName() {
  return store.currentUser?.username || 'Tu hijo'
}

function formatDate(timestamp) {
  if (!timestamp) return ''
  
  const date = new Date(timestamp)
  const now = new Date()
  const diffInHours = Math.abs(now - date) / (1000 * 60 * 60)
  
  if (diffInHours < 24) {
    return `Hace ${Math.floor(diffInHours)} horas`
  } else {
    const diffInDays = Math.floor(diffInHours / 24)
    return `Hace ${diffInDays} día${diffInDays > 1 ? 's' : ''}`
  }
}

onMounted(() => {
  // Ensure we have the latest statistics
  if (!store.isAuthenticated) {
    // Redirect to login if not authenticated
    router.push('/login')
  }
})

function goToSurvey() {
  window.open('https://forms.gle/eCs5VKBe7XZDjHkVA', '_blank')
}
</script>

<style scoped>
.parent-notifications-page {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  min-height: 100vh;
}

.parent-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
}

.notifications-container {
  margin-top: 60px; /* Account for fixed header */
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  padding-bottom: 100px; /* Account for bottom navigation */
}

.notification-card {
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

.notification-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.12);
}

.excellent-progress {
  border-left: 4px solid #1976d2;
}

.support-needed {
  border-left: 4px solid #ff9800;
}

.good-progress {
  border-left: 4px solid #2196f3;
}

.statistics-card,
.activity-card,
.recommendations-card {
  border-radius: 16px;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.08);
}

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1.5rem;
}

.stat-item {
  text-align: center;
  padding: 1rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
}

.stat-number {
  margin-bottom: 0.5rem;
}

.recommendation-item {
  display: flex;
  align-items: center;
}

.notification-header {
  margin-bottom: 0.5rem;
}

.notification-content {
  line-height: 1.6;
}

/* Mobile responsiveness */
@media (max-width: 600px) {
  .notifications-container {
    padding: 1rem;
    margin-top: 60px;
  }
  
  .stats-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 1rem;
  }
  
  .stat-item {
    padding: 0.75rem;
  }
  
  .notification-card .q-card-section {
    padding: 1rem;
  }
}

/* Animation for cards */
.notification-card {
  animation: slideInUp 0.6s ease-out;
}

.notification-card:nth-child(2) {
  animation-delay: 0.1s;
}

.notification-card:nth-child(3) {
  animation-delay: 0.2s;
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
