<template>
  <div class="app-shell">
    <!-- Header with platform branding -->
    <header class="app-header">
      <div class="header-content">
        <h1 class="platform-title">
          <span class="title-icon">🎮</span>
          Algorithm Games
        </h1>
        <p class="platform-subtitle">
          Learn algorithms through fun, child-friendly games
        </p>
      </div>
    </header>

    <!-- Main content area -->
    <main class="app-main">
      <!-- This will be replaced by actual screens (game list, game runner, settings) -->
      <div class="placeholder-screen">
        <div class="placeholder-content">
          <div class="placeholder-icon">🚀</div>
          <h2 class="placeholder-title">Welcome to Algorithm Games!</h2>
          <p class="placeholder-text">
            Get ready to explore fun games that teach you about algorithms and problem-solving.
          </p>
          <p class="placeholder-hint">
            Game selection screen coming soon...
          </p>
        </div>
      </div>
    </main>

    <!-- Footer with safety information -->
    <footer class="app-footer">
      <div class="footer-content">
        <div class="safety-info">
          <span class="safety-icon">🛡️</span>
          <span class="safety-text">Child-friendly & Safe</span>
        </div>
        <div class="footer-links">
          <button class="footer-link" @click="showSettings">
            Settings
          </button>
          <button class="footer-link" @click="showAbout">
            About
          </button>
        </div>
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue'

// State for modals
const showSettingsModal = ref(false)
const showAboutModal = ref(false)

// Methods
const showSettings = () => {
  console.log('Settings clicked - will open settings modal')
  // TODO: Implement settings modal
}

const showAbout = () => {
  console.log('About clicked - will open about modal')
  // TODO: Implement about modal
}
</script>

<style scoped>
.app-shell {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.app-header {
  background: linear-gradient(90deg, #4facfe 0%, #00f2fe 100%);
  color: white;
  padding: 1.5rem 2rem;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
}

.platform-title {
  font-size: 2.5rem;
  font-weight: 700;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 0.75rem;
}

.title-icon {
  font-size: 2.2rem;
}

.platform-subtitle {
  font-size: 1.2rem;
  margin: 0.5rem 0 0;
  opacity: 0.9;
  font-weight: 300;
}

.app-main {
  flex: 1;
  padding: 2rem;
  max-width: 1200px;
  margin: 0 auto;
  width: 100%;
}

.placeholder-screen {
  background: white;
  border-radius: 24px;
  padding: 4rem 2rem;
  text-align: center;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  margin-top: 2rem;
}

.placeholder-content {
  max-width: 600px;
  margin: 0 auto;
}

.placeholder-icon {
  font-size: 4rem;
  margin-bottom: 1.5rem;
}

.placeholder-title {
  font-size: 2rem;
  color: #333;
  margin-bottom: 1rem;
  font-weight: 600;
}

.placeholder-text {
  font-size: 1.2rem;
  color: #666;
  line-height: 1.6;
  margin-bottom: 1.5rem;
}

.placeholder-hint {
  font-size: 1rem;
  color: #888;
  font-style: italic;
}

.app-footer {
  background: #2c3e50;
  color: white;
  padding: 1.5rem 2rem;
  margin-top: auto;
}

.footer-content {
  max-width: 1200px;
  margin: 0 auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.safety-info {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 1rem;
}

.safety-icon {
  font-size: 1.2rem;
}

.footer-links {
  display: flex;
  gap: 1.5rem;
}

.footer-link {
  background: transparent;
  border: 2px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 0.5rem 1.5rem;
  border-radius: 50px;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  font-weight: 500;
}

.footer-link:hover {
  background: rgba(255, 255, 255, 0.1);
  border-color: rgba(255, 255, 255, 0.5);
  transform: translateY(-2px);
}

.footer-link:active {
  transform: translateY(0);
}

/* Responsive design */
@media (max-width: 768px) {
  .platform-title {
    font-size: 2rem;
  }
  
  .platform-subtitle {
    font-size: 1rem;
  }
  
  .app-main {
    padding: 1rem;
  }
  
  .placeholder-screen {
    padding: 2rem 1rem;
  }
  
  .placeholder-title {
    font-size: 1.5rem;
  }
  
  .footer-content {
    flex-direction: column;
    gap: 1rem;
    text-align: center;
  }
  
  .footer-links {
    gap: 1rem;
  }
}
</style>