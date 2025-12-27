<script setup lang="ts">
const { status, data, signOut } = useAuth()

definePageMeta({
  // @ts-ignore
  middleware: 'sidebase-auth'
})
</script>

<template>
  <div class="dashboard-page">
    <header class="main-header glass">
      <div class="header-inner">
        <div class="logo">
          <span class="logo-icon">📂</span>
          <span class="logo-text">GitEdit</span>
        </div>

        <div class="user-profile">
          <div class="user-info">
            <img :src="data?.user?.image || ''" class="avatar" alt="User Avatar" />
            <span class="username">{{ data?.user?.name }}</span>
          </div>
          <button class="logout-btn" @click="signOut()">Logout</button>
        </div>
      </div>
    </header>

    <main class="dashboard-content">
      <div class="welcome-section">
        <h2>Your Repositories</h2>
        <p class="subtitle">Select a project to browse and edit files.</p>
      </div>

      <RepoList />
    </main>
  </div>
</template>

<style scoped>
.dashboard-page {
  min-height: 100vh;
  background-color: var(--bg-color);
}

.main-header {
  position: sticky;
  top: 0;
  z-index: 100;
  padding: 12px 0;
  border-bottom: 1px solid var(--border-color);
}

.header-inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.logo {
  display: flex;
  align-items: center;
  gap: 8px;
}

.logo-icon {
  font-size: 1.5rem;
}

.logo-text {
  font-weight: 700;
  font-size: 1.2rem;
  letter-spacing: -0.01em;
}

.user-profile {
  display: flex;
  align-items: center;
  gap: 20px;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 10px;
}

.avatar {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  border: 1px solid var(--border-color);
}

.username {
  font-weight: 500;
  font-size: 0.95rem;
}

.logout-btn {
  padding: 6px 14px;
  font-size: 0.85rem;
  font-weight: 600;
  color: var(--text-secondary);
  background: transparent;
  border: 1px solid var(--border-color);
  border-radius: 8px;
  cursor: pointer;
}

.logout-btn:hover {
  color: var(--text-primary);
  border-color: var(--text-secondary);
  background: var(--bg-tertiary);
}

.dashboard-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.welcome-section {
  margin-bottom: 32px;
}

h2 {
  font-size: 1.75rem;
  margin: 0 0 8px 0;
  font-weight: 700;
}

.subtitle {
  color: var(--text-secondary);
  font-size: 1.1rem;
  margin: 0;
}
</style>
