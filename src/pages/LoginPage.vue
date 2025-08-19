<template>
  <div class="login-container">
    <!-- Header with Sponsor Background -->
    <div class="login-header">
      <div class="sponsor-background">
        <div class="sponsor-overlay">
          <div class="header-content">
            <div class="sponsor-text">
              <p class="text-caption text-white sponsor-label">Auspiciado por</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Login Form -->
    <q-card class="auth-card">
      <q-card-section>
        <div class="text-h5 text-weight-bold text-center q-mb-lg">
          Iniciar Sesión
        </div>
        
        <q-form @submit="handleLogin" class="q-gutter-md">
          <q-input
            v-model="email"
            type="email"
            label="Email"
            outlined
            :rules="[val => !!val || 'El email es requerido']"
            color="primary"
          />
          
          <q-input
            v-model="password"
            type="password"
            label="Contraseña"
            outlined
            :rules="[val => !!val || 'La contraseña es requerida']"
            color="primary"
          />
          
          <q-banner
            v-if="errorMessage"
            class="text-white bg-negative q-mb-md"
            rounded
          >
            {{ errorMessage }}
          </q-banner>
          
          <q-btn
            type="submit"
            label="Ingresar"
            color="primary"
            size="lg"
            class="full-width"
            :loading="loading"
            no-caps
          />
        </q-form>
        
        <div class="text-center q-mt-lg">
          <p class="text-body2 text-grey-7">
            ¿No tienes cuenta?
            <router-link to="/register" class="text-primary text-weight-bold">
              Regístrate
            </router-link>
          </p>
          
          <q-separator class="q-my-md" />
          
          <div class="demo-credentials">
            <p class="text-caption text-grey-6 q-mb-sm">
              Credenciales de demostración:
            </p>
            <p class="text-caption text-grey-7">
              Email: user@test.com<br>
              Contraseña: password123
            </p>
          </div>
        </div>
      </q-card-section>
    </q-card>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { store } from 'src/store.js'

const router = useRouter()

const email = ref('')
const password = ref('')
const loading = ref(false)
const errorMessage = ref('')

async function handleLogin() {
  loading.value = true
  errorMessage.value = ''
  
  try {
    const success = store.login(email.value, password.value)
    
    if (success) {
      router.push('/')
    } else {
      errorMessage.value = 'Email o contraseña incorrectos'
    }
  } catch (error) {
    errorMessage.value = 'Error al iniciar sesión'
  }
  
  loading.value = false
}
</script>

<style scoped>
.login-container {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.login-header {
  width: 100%;
  padding: 0;
}

.sponsor-background {
  background-image: url('/auspicia.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  min-height: 200px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  position: relative;
}

.sponsor-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  background: linear-gradient(transparent, rgba(0, 0, 0, 0.4));
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 1rem;
}

.header-content {
  text-align: center;
  position: relative;
  z-index: 2;
}

.sponsor-text .sponsor-label {
  text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.8);
  background: rgba(0, 0, 0, 0.3);
  padding: 0.25rem 0.75rem;
  border-radius: 12px;
  font-weight: 500;
}

.header-content .q-avatar {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  border: 3px solid rgba(255, 255, 255, 0.9);
}

.header-content h2 {
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  margin-bottom: 0.5rem;
}

.header-content p {
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.3);
}

.auth-card {
  border-radius: 24px 24px 0 0;
  box-shadow: 0 -4px 32px rgba(0, 0, 0, 0.1);
  margin-top: -15px;
  position: relative;
  z-index: 3;
  max-width: 500px;
  margin-left: auto;
  margin-right: auto;
}

.demo-credentials {
  background: rgba(0, 0, 0, 0.05);
  border-radius: 8px;
  padding: 0.5rem;
}

@media (max-width: 600px) {
  .sponsor-background {
    min-height: 150px;
  }
  
  .sponsor-overlay {
    padding: 0.75rem;
  }
  
  .auth-card {
    margin: -15px 1rem 0 1rem;
    border-radius: 20px 20px 0 0;
  }
}
</style>
