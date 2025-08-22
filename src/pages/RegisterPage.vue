<template>
  <div class="register-container">
    <q-card class="register-card">
      <q-card-section>
        <div class="text-h5 text-weight-bold text-center q-mb-lg">
          Configurar Perfil
        </div>
        
        <!-- Progress indicator -->
        <div class="progress-container q-mb-xl">
          <q-linear-progress
            :value="progress"
            color="primary"
            size="8px"
            rounded
            class="q-mb-sm"
          />
          <div class="text-center text-caption text-grey-6">
            Paso {{ currentStep }} de {{ totalSteps }}
          </div>
        </div>

        <q-carousel
          v-model="slide"
          animated
          control-color="primary"
          height="auto"
          class="register-carousel"
          :navigation="false"
          :arrows="false"
          swipeable
        >
          <!-- Step 1: User Registration -->
          <q-carousel-slide name="user-data" class=" q-pa-md">
            <div class="text-h6 text-center q-mb-lg">Datos del Padre/Tutor</div>
            
            <q-form @submit.prevent="nextStep" class="q-gutter-md">
              <q-input
                v-model="userData.username"
                label="Nombre completo"
                outlined
                :rules="[val => !!val || 'El nombre es requerido']"
                color="primary"
              />
              
              <q-input
                v-model="userData.email"
                type="email"
                label="Email"
                outlined
                :rules="[
                  val => !!val || 'El email es requerido',
                  val => /.+@.+\..+/.test(val) || 'Email inválido'
                ]"
                color="primary"
              />
              
              <q-input
                v-model="userData.password"
                type="password"
                label="Contraseña"
                outlined
                :rules="[
                  val => !!val || 'La contraseña es requerida',
                  val => val.length >= 6 || 'Mínimo 6 caracteres'
                ]"
                color="primary"
              />
              
              <q-input
                v-model="userData.confirmPassword"
                type="password"
                label="Confirmar contraseña"
                outlined
                :rules="[
                  val => !!val || 'Confirma tu contraseña',
                  val => val === userData.password || 'Las contraseñas no coinciden'
                ]"
                color="primary"
              />
              
              <div class="row q-mt-lg">
                <q-space />
                <q-btn
                  type="submit"
                  label="Siguiente"
                  color="primary"
                  icon-right="arrow_forward"
                  no-caps
                />
              </div>
            </q-form>
          </q-carousel-slide>

          <!-- Step 2: Child Data -->
          <q-carousel-slide name="child-data" class="column q-pa-md">
            <div class="text-small text-center q-mb-lg">Datos de tu Hijo/a</div>
            
            <q-form @submit.prevent="nextStep" class="q-gutter-md">
              <q-input
                v-model="childData.name"
                label="Nombre del niño/a"
                outlined
                :rules="[val => !!val || 'El nombre es requerido']"
                color="primary"
              />
              
              <q-input
                v-model.number="childData.age"
                type="number"
                label="Edad"
                outlined
                :rules="[
                  val => !!val || 'La edad es requerida',
                  val => val >= 3 && val <= 12 || 'Edad debe estar entre 3 y 12 años'
                ]"
                color="primary"
              />
              
              <q-select
                v-model="childData.grade"
                :options="gradeOptions"
                label="Grado escolar"
                outlined
                color="primary"
                :rules="[val => !!val || 'Selecciona un grado']"
              />
              
              <q-select
                v-model="childData.interests"
                :options="interestOptions"
                label="Intereses principales"
                outlined
                multiple
                color="primary"
                :rules="[val => val && val.length > 0 || 'Selecciona al menos un interés']"
              />
              
              <div class="row q-mt-lg">
                <q-btn
                  label="Anterior"
                  color="grey"
                  flat
                  icon="arrow_back"
                  @click="prevStep"
                  no-caps
                />
                <q-space />
                <q-btn
                  type="submit"
                  label="Siguiente"
                  color="primary"
                  icon-right="arrow_forward"
                  no-caps
                />
              </div>
            </q-form>
          </q-carousel-slide>

          <!-- Step 3: Curriculum Selection -->
          <q-carousel-slide name="curriculum" class=" q-pa-md">
            <div class="text-h6 text-center q-mb-lg">Selecciona el tipo de malla curricular</div>
            
            <div class="curriculum-selection-container">
              <q-card
                v-for="option in curriculumOptions"
                :key="option.value"
                class="curriculum-option-card cursor-pointer q-mb-md"
                :class="{ 'selected': selectedCurriculum === option.value }"
                @click="selectedCurriculum = option.value"
                flat
                bordered
              >
                <q-card-section class="row items-center q-pa-lg">
                  <div class="col-auto q-mr-lg">
                    <q-icon 
                      :name="option.icon" 
                      size="40px" 
                      :color="selectedCurriculum === option.value ? 'primary' : 'grey-6'" 
                    />
                  </div>
                  <div class="col">
                    <div class="text-h6 q-mb-xs">{{ option.label }}</div>
                    <div class="text-body2 text-grey-7">{{ option.description }}</div>
                  </div>
                  <div class="col-auto">
                    <q-icon 
                      v-if="selectedCurriculum === option.value"
                      name="check_circle" 
                      size="24px" 
                      color="primary" 
                    />
                    <q-icon 
                      v-else
                      name="radio_button_unchecked" 
                      size="24px" 
                      color="grey-4" 
                    />
                  </div>
                </q-card-section>
              </q-card>
            </div>
            
            <div class="row q-mt-lg">
              <q-btn
                label="Anterior"
                color="grey"
                flat
                icon="arrow_back"
                @click="prevStep"
                no-caps
              />
              <q-space />
              <q-btn
                label="Siguiente"
                color="primary"
                icon-right="arrow_forward"
                @click="nextStep"
                :disable="!selectedCurriculum"
                no-caps
              />
            </div>
          </q-carousel-slide>

          <!-- Step 4: Demo Quiz -->
          <q-carousel-slide name="demo-quiz" class="quiz-slide">
            <div class="quiz-content">
              <div class="text-h6 text-center q-mb-lg">¡Vamos a probar la app con un quiz!</div>
              <div class="text-center text-body2 text-grey-7 q-mb-lg">
                Esta es una pequeña demostración de cómo funcionan los quizzes en DuoKids
              </div>
              
              <div class="quiz-container">
                <q-card class="quiz-card">
                  <q-card-section>
                    <div class="question-container text-center q-mb-lg">
                      <div class="text-h6 q-mb-lg">{{ quizQuestions[0].question }}</div>
                      <div class="question-image q-mb-xl">
                        <q-icon :name="quizQuestions[0].image" size="120px" color="primary" />
                      </div>
                    </div>
                    
                    <div class="answers-container">
                      <q-btn
                        v-for="(answer, index) in quizQuestions[0].answers"
                        :key="index"
                        :label="answer"
                        :color="getAnswerColor(index)"
                        :outline="!quizAnswers[0] || quizAnswers[0] !== index"
                        :unelevated="quizAnswers[0] === index"
                        size="lg"
                        class="full-width q-mb-sm answer-btn"
                        @click="selectAnswer(index)"
                        no-caps
                      />
                    </div>
                    
                    <div v-if="quizAnswers[0] !== undefined" class="feedback-container q-mt-lg">
                      <q-banner 
                        :class="isCorrectAnswer() ? 'bg-blue-1 text-blue-8' : 'bg-orange-1 text-orange-8'"
                        rounded
                      >
                        <template v-slot:avatar>
                          <q-icon 
                            :name="isCorrectAnswer() ? 'check_circle' : 'lightbulb'"
                            :color="isCorrectAnswer() ? 'primary' : 'orange'"
                          />
                        </template>
                        {{ quizQuestions[0].feedback  + " " + childData.name}}
                      </q-banner>
                    </div>
                  </q-card-section>
                </q-card>
              </div>
              
              <div class="quiz-navigation q-mt-lg">
                <q-btn
                  label="Anterior"
                  color="grey"
                  flat
                  icon="arrow_back"
                  @click="prevStep"
                  no-caps
                />
                <q-space />
                <q-btn
                  style="font-size: 10px;"
                  label="Recomendaciones según respuesta de tu hijo"
                  color="primary"
                  icon-right="arrow_forward"
                  @click="nextStep"
                  :disable="quizAnswers[0] === undefined"
                  no-caps
                />
              </div>
            </div>
          </q-carousel-slide>

          <!-- Step 5: Recommendations -->
          <q-carousel-slide name="recommendations" class="recommendations-slide">
            <div class="recommendations-content">
              <div class="text-h6 text-primary text-center q-mb-lg">¡Excelente! Basado en las respuestas de {{ childData.name }}, aquí tienes recomendaciones personalizadas</div>
              
              <div class="recommendations-container">
                <div class="recommendation-card q-mb-md" style="border-left: 4px solid #1976d2;">
                  <div class="recommendation-row">
                    <q-avatar size="40px" class="recommendation-avatar">
                      <img src="https://cdn.quasar.dev/img/boy-avatar.png" />
                    </q-avatar>
                    <div class="recommendation-text">
                      <div class="text-weight-bold text-primary">El progreso de tu hijo es excelente</div>
                      <div class="text-caption text-grey-6">Matemáticas</div>
                      <div class="text-body2 q-mt-sm">
                        Tu hijo ha mostrado un progreso excepcional en matemáticas, superando las 
                        expectativas en álgebra y geometría. Su capacidad para resolver problemas 
                        complejos y aplicar conceptos matemáticos es notable. ¡Sigue así!
                      </div>
                    </div>
                  </div>
                </div>

                <div class="recommendation-card q-mb-md" style="border-left: 4px solid #FF9800;">
                  <div class="recommendation-row">
                    <q-avatar size="40px" class="recommendation-avatar">
                      <img src="https://cdn.quasar.dev/img/avatar.png" />
                    </q-avatar>
                    <div class="recommendation-text">
                      <div class="text-weight-bold text-orange">Tu hijo necesita apoyo adicional</div>
                      <div class="text-caption text-grey-6">Ciencias</div>
                      <div class="text-body2 q-mt-sm">
                        En ciencias, tu hijo podría beneficiarse de actividades prácticas y 
                        se recomienda revisar los conceptos básicos de biología y química.
                      </div>
                    </div>
                  </div>
                </div>

                <div class="recommendation-card" style="border-left: 4px solid #2196F3;">
                  <div class="recommendation-row">
                    <q-avatar size="40px" class="recommendation-avatar">
                      <img src="https://cdn.quasar.dev/img/avatar2.jpg" />
                    </q-avatar>
                    <div class="recommendation-text">
                      <div class="text-weight-bold text-blue">Tu hijo está progresando bien</div>
                      <div class="text-caption text-grey-6">Lenguaje</div>
                      <div class="text-body2 q-mt-sm">
                        En lenguaje muestra un desarrollo apropiado para su edad.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div class="recommendations-navigation q-mt-lg">
                <q-btn
                  label="Anterior"
                  color="grey"
                  flat
                  icon="arrow_back"
                  @click="prevStep"
                  no-caps
                />
                <q-space />
                <q-btn
                  style="font-size: 14px;"
                    :label="`Ahora veamos la parte de ${childData.name}` "
                  color="primary"
                  icon-right="check"
                  @click="completeRegistration"
                  :loading="loading"
                  no-caps
                />
              </div>
            </div>
          </q-carousel-slide>
        </q-carousel>

        <!-- Sponsor/Advertisement Section -->
        <div class="sponsor-section q-mt-lg">
          <div class="sponsor-container">
            <q-card class="sponsor-card" flat>
              <q-img
                src="/auspicia.jpg"
                class="sponsor-image"
                ratio="16/9"
              >
                <div class="sponsor-overlay">
                  <div class="sponsor-text">
                    <div class="text-caption text-white">Auspiciado por</div>
                  </div>
                </div>
              </q-img>
            </q-card>
          </div>
        </div>

        <q-banner
          v-if="errorMessage"
          class="text-white bg-negative q-mt-md"
          rounded
        >
          {{ errorMessage }}
        </q-banner>
        
        <div class="text-center q-mt-lg">
          <p class="text-body2 text-grey-7">
            ¿Ya tienes una cuenta?
            <router-link to="/login" class="text-primary text-weight-bold">
              Inicia sesión
            </router-link>
          </p>
        </div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { store } from 'src/store.js'

const router = useRouter()

// Carousel control
const slide = ref('user-data')
const currentStep = ref(1)
const totalSteps = 5

// Form data
const userData = ref({
  username: 'Pedro Pérez',
  email: `pedro.perez${Math.floor(Math.random() * 100000)}@email.com`,
  password: 'password123',
  confirmPassword: 'password123'
})

const childData = ref({
  name: 'Nicolas',
  age: 7,
  grade: '2° Básico',
  interests: ['Seguimiento del Aprendizaje Escolar']
})

const selectedCurriculum = ref('')

// Quiz data
const currentQuizQuestion = ref(0)
const quizAnswers = ref([])

const quizQuestions = [
  {
    question: "¿Qué animal ves en la imagen?",
    answers: ["Gato", "Perro", "Conejo", "Pájaro"],
    correct: 1,
    feedback: "¡Excelente! Es un perro. Sigue así esforzándote ",
    image: "pets"
  }
]

// Form options
const gradeOptions = [
  'Preescolar (3-5 años)',
  '1° Básico',
  '2° Básico',
  '3° Básico',
  '4° Básico',
  '5° Básico',
  '6° Básico'
]

const interestOptions = [
  'Seguimiento del Aprendizaje Escolar', 'Desarrollo Artístico', 'Desarrollo Físico', 'Habilidades Sociales', 'Bienestar Emocional', 'Otros'
]

const curriculumOptions = [
  {
    value: 'personalized',
    label: 'Malla Curricular Personalizada',
    description: 'Sube una foto o carga archivos de la malla curricular de tu hijo.',
    icon: 'upload_file'
  },
  {
    value: 'standard',
    label: 'Seleccionar Malla Estándar',
    description: 'Elige la malla curricular según el año escolar de tu hijo.',
    icon: 'school'
  }
]

// State
const loading = ref(false)
const errorMessage = ref('')

// Computed
const progress = computed(() => currentStep.value / totalSteps)

// Methods
function nextStep() {
  if (currentStep.value === 1) {
    slide.value = 'child-data'
    currentStep.value = 2
  } else if (currentStep.value === 2) {
    slide.value = 'curriculum'
    currentStep.value = 3
  } else if (currentStep.value === 3) {
    slide.value = 'demo-quiz'
    currentStep.value = 4
  } else if (currentStep.value === 4) {
    slide.value = 'recommendations'
    currentStep.value = 5
  }
}

function prevStep() {
  if (currentStep.value === 2) {
    slide.value = 'user-data'
    currentStep.value = 1
  } else if (currentStep.value === 3) {
    slide.value = 'child-data'
    currentStep.value = 2
  } else if (currentStep.value === 4) {
    slide.value = 'curriculum'
    currentStep.value = 3
  } else if (currentStep.value === 5) {
    slide.value = 'demo-quiz'
    currentStep.value = 4
  }
}

// Quiz methods
function selectAnswer(answerIndex) {
  quizAnswers.value[0] = answerIndex
}

function isCorrectAnswer() {
  const currentAnswer = quizAnswers.value[0]
  return currentAnswer === quizQuestions[0].correct
}

function getAnswerColor(answerIndex) {
  const selectedAnswer = quizAnswers.value[0]
  const correctAnswer = quizQuestions[0].correct
  
  if (selectedAnswer === undefined) {
    return 'grey-3'
  }
  
  if (answerIndex === selectedAnswer) {
    return answerIndex === correctAnswer ? 'primary' : 'orange'
  }
  
  return 'grey-3'
}

async function completeRegistration() {
  loading.value = true
  errorMessage.value = ''
  
  try {
    // Register user
    const success = store.register(userData.value.username, userData.value.email, userData.value.password, childData.value)
    
    if (success) {
      // Save child data and curriculum selection
      // In a real app, you would send this data to your backend
      const registrationData = {
        user: userData.value,
        child: childData.value,
        curriculum: selectedCurriculum.value
      }
      
      console.log('Registration completed:', registrationData)
      
      // Redirect to main app
      router.push('/')
    } else {
      errorMessage.value = 'Este email ya está registrado'
    }
  } catch (error) {
    errorMessage.value = 'Error al crear la cuenta'
  }
  
  loading.value = false
}
</script>

<style scoped>
.register-container {
  /*min-height: 100vh;*/
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
}

.register-card {
  width: 100%;
  max-width: 600px;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.progress-container {
  padding: 0 1rem;
}

.register-carousel {
  border-radius: 8px;
  overflow: hidden;
  min-height: 500px;
}

.q-carousel-slide {
  min-height: 500px;
  display: flex;
  flex-direction: column;
}

.quiz-slide {
  padding: 1rem;
  min-height: 500px;
  display: flex;
  flex-direction: column;
}

.quiz-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-width: 100%;
}

.quiz-navigation {
  display: flex;
  align-items: center;
  width: 100%;
  margin-top: auto;
}

.recommendations-slide {
  padding: 1rem;
  min-height: 500px;
  display: flex;
  flex-direction: column;
}

.recommendations-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  max-width: 100%;
  overflow: hidden;
  flex: 1;
}

.recommendations-container {
  max-height: 350px;
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 0.5rem;
}

.recommendation-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  width: 100%;
  box-sizing: border-box;
}

.recommendation-row {
  display: flex;
  align-items: flex-start;
  padding: 1rem;
  width: 100%;
  box-sizing: border-box;
}

.recommendation-avatar {
  flex-shrink: 0;
  margin-right: 1rem;
}

.recommendation-text {
  flex: 1;
  min-width: 0;
  word-wrap: break-word;
  overflow-wrap: break-word;
}

.recommendations-navigation {
  display: flex;
  align-items: center;
  width: 100%;
  margin-top: auto;
  flex-shrink: 0;
}

.sponsor-section {
  width: 100%;
  max-width: 100%;
}

.sponsor-container {
  max-width: 400px;
  margin: 0 auto;
}

.sponsor-card {
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.sponsor-image {
  border-radius: 12px;
}

.sponsor-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.6));
  padding: 1rem;
}

.sponsor-text {
  text-align: center;
}

.curriculum-selection-container {
  max-width: 100%;
}

.curriculum-option-card {
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.curriculum-option-card:hover {
  border-color: #1976d2;
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(25, 118, 210, 0.15);
}

.curriculum-option-card.selected {
  border-color: #1976d2;
  background-color: rgba(25, 118, 210, 0.05);
}

.curriculum-options {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.curriculum-card {
  border: 2px solid transparent;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.curriculum-card:hover {
  border-color: #1976d2;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(25, 118, 210, 0.15);
}

.curriculum-card.selected {
  border-color: #1976d2;
  background-color: rgba(25, 118, 210, 0.05);
}

.curriculum-icon {
  display: flex;
  justify-content: center;
}

.quiz-container {
  max-width: 100%;
}

.quiz-card {
  border-radius: 16px;
  box-shadow: 0 4px 16px rgba(0, 0, 0, 0.1);
}

.quiz-header {
  text-align: center;
}

.question-container {
  min-height: 200px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.question-image {
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  background: rgba(25, 118, 210, 0.05);
  border-radius: 16px;
  margin: 0 auto;
  width: fit-content;
}

.answers-container {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.answer-btn {
  font-size: 1.1rem;
  padding: 1rem;
  border-radius: 12px;
  transition: all 0.3s ease;
}

.answer-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

.feedback-container {
  animation: fadeIn 0.5s ease-in;
}

@keyframes fadeIn {
  from { opacity: 0; transform: translateY(10px); }
  to { opacity: 1; transform: translateY(0); }
}

@media (max-width: 600px) {
  .register-container {
    padding: 0.5rem;
  }
  
  .register-card {
    margin: 0;
  }
  
  .sponsor-container {
    max-width: 100%;
    margin: 0 -0.5rem;
  }
  
  .sponsor-card {
    border-radius: 8px;
  }
}

@media (max-width: 400px) {
  .register-container {
    padding: 0.25rem;
    min-height: 100vh;
  }
  
  .register-card {
    margin: 0;
    border-radius: 8px;
    min-height: calc(100vh - 0.5rem);
  }
  
  .register-carousel {
    height: auto !important;
    min-height: 400px;
  }
  
  .progress-container {
    padding: 0 0.5rem;
  }
  
  .text-h5 {
    font-size: 1.25rem;
  }
  
  .text-h6 {
    font-size: 1.1rem;
  }
  
  /* Form adjustments */
  .q-carousel-slide {
    padding: 0.75rem !important;
  }
  
  .q-input {
    margin-bottom: 0.75rem;
  }
  
  .q-gutter-md > * {
    margin-bottom: 0.75rem;
  }
  
  /* Button adjustments */
  .q-btn {
    font-size: 0.875rem;
    padding: 0.5rem 1rem;
  }
  
  /* Curriculum selection adjustments */
  .curriculum-option-card .q-card-section {
    padding: 0.75rem !important;
  }
  
  .curriculum-option-card .col-auto.q-mr-lg {
    margin-right: 0.5rem !important;
  }
  
  .curriculum-option-card .text-h6 {
    font-size: 1rem;
  }
  
  .curriculum-option-card .text-body2 {
    font-size: 0.8rem;
    line-height: 1.3;
  }
  
  /* Quiz adjustments */
  .quiz-slide {
    padding: 0.5rem;
  }
  
  .quiz-content {
    height: auto;
    min-height: 350px;
  }
  
  .quiz-card {
    border-radius: 8px;
  }
  
  .quiz-card .q-card-section {
    padding: 0.75rem;
  }
  
  .question-container {
    min-height: 150px;
  }
  
  .question-image {
    padding: 1rem;
    margin-bottom: 1rem;
  }
  
  .question-image .q-icon {
    font-size: 80px !important;
  }
  
  .answers-container {
    gap: 0.5rem;
  }
  
  .answer-btn {
    font-size: 0.9rem;
    padding: 0.75rem;
  }
  
  /* Recommendations adjustments */
  .recommendations-slide {
    padding: 0.5rem;
  }
  
  .recommendations-content {
    height: auto;
    min-height: 350px;
  }
  
  .recommendations-container {
    max-height: 250px;
    padding-right: 0.25rem;
  }
  
  .recommendation-card {
    margin-bottom: 0.5rem;
  }
  
  .recommendation-row {
    padding: 0.75rem;
    flex-direction: column;
    text-align: center;
  }
  
  .recommendation-avatar {
    margin-right: 0;
    margin-bottom: 0.5rem;
    align-self: center;
  }
  
  .recommendation-text {
    text-align: center;
  }
  
  .recommendation-text .text-body2 {
    font-size: 0.8rem;
    line-height: 1.4;
  }
  
  /* Navigation adjustments */
  .quiz-navigation,
  .recommendations-navigation {
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  .quiz-navigation .q-btn,
  .recommendations-navigation .q-btn {
    min-width: 100px;
    flex: 1;
  }
  
  /* Sponsor section adjustments */
  .sponsor-section {
    margin-top: 0.75rem;
  }
  
  .sponsor-container {
    margin: 0 -0.25rem;
  }
  
  .sponsor-card {
    border-radius: 6px;
  }
  
  .sponsor-overlay {
    padding: 0.5rem;
  }
  
  .sponsor-text .text-caption {
    font-size: 0.7rem;
  }
  
  /* Input and select improvements */
  .q-field__control {
    min-height: 48px;
  }
  
  .q-field__label {
    font-size: 0.875rem;
  }
  
  /* Progress indicator */
  .progress-container .text-caption {
    font-size: 0.75rem;
  }
  
  /* Row adjustments */
  .row.q-mt-lg {
    margin-top: 1rem;
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  .row.q-mt-lg .q-btn {
    flex: 1;
    min-width: 100px;
  }
}

@media (max-width: 350px) {
  .register-container {
    padding: 0.125rem;
    min-height: 100vh;
  }
  
  .register-card {
    margin: 0;
    border-radius: 6px;
    min-height: calc(100vh - 0.25rem);
  }
  
  .progress-container {
    padding: 0 0.25rem;
  }
  
  .text-h5 {
    font-size: 1.1rem;
  }
  
  .text-h6 {
    font-size: 1rem;
  }
  
  /* Form adjustments */
  .q-carousel-slide {
    padding: 0.5rem !important;
  }
  
  /* Fix for row layout that's causing the shift */
  .row {
    flex-direction: column !important;
    align-items: stretch !important;
    gap: 0.5rem;
  }
  
  .row.q-mt-lg {
    margin-top: 0.75rem;
    flex-direction: row !important; /* Keep buttons in a row */
    flex-wrap: wrap;
    gap: 0.5rem;
  }
  
  .row.q-mt-lg .q-btn {
    flex: 1;
    min-width: 80px;
    font-size: 0.8rem;
  }
  
  /* Curriculum selection fixes */
  .curriculum-option-card .q-card-section .row {
    flex-direction: row !important;
    align-items: center !important;
  }
  
  .curriculum-option-card .q-card-section {
    padding: 0.5rem !important;
  }
  
  .curriculum-option-card .col-auto.q-mr-lg {
    margin-right: 0.25rem !important;
  }
  
  .curriculum-option-card .q-icon {
    font-size: 28px !important;
  }
  
  .curriculum-option-card .text-h6 {
    font-size: 0.9rem;
    line-height: 1.2;
  }
  
  .curriculum-option-card .text-body2 {
    font-size: 0.75rem;
    line-height: 1.2;
  }
  
  /* Button adjustments */
  .q-btn {
    font-size: 0.8rem;
    padding: 0.4rem 0.8rem;
    min-height: 40px;
  }
  
  /* Input field adjustments */
  .q-field__control {
    min-height: 44px;
  }
  
  .q-field__label {
    font-size: 0.8rem;
  }
  
  .q-input {
    margin-bottom: 0.5rem;
  }
  
  /* Select field adjustments */
  .q-select {
    margin-bottom: 0.5rem;
  }
  
  /* Quiz adjustments */
  .quiz-slide {
    padding: 0.25rem;
  }
  
  .quiz-card .q-card-section {
    padding: 0.5rem;
  }
  
  .question-image {
    padding: 0.5rem;
    margin-bottom: 0.5rem;
  }
  
  .question-image .q-icon {
    font-size: 60px !important;
  }
  
  .answer-btn {
    font-size: 0.8rem;
    padding: 0.6rem;
    min-height: 44px;
  }
  
  /* Recommendations adjustments */
  .recommendations-slide {
    padding: 0.25rem;
  }
  
  .recommendation-card {
    margin-bottom: 0.25rem;
  }
  
  .recommendation-row {
    padding: 0.5rem;
  }
  
  .recommendation-text .text-body2 {
    font-size: 0.75rem;
    line-height: 1.3;
  }
  
  /* Progress indicator */
  .progress-container .text-caption {
    font-size: 0.7rem;
  }
}
</style>
