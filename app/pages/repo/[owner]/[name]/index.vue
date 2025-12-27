<script setup lang="ts">
const { data: session } = useAuth()
const route = useRoute()
const owner = route.params.owner as string
const name = route.params.name as string

definePageMeta({
  // @ts-ignore
  middleware: 'sidebase-auth'
})

interface Branch {
  name: string
  commit: { sha: string, url: string }
  protected: boolean
}

const { data: branches, pending, error } = await useFetch<Branch[]>(`https://api.github.com/repos/${owner}/${name}/branches`, {
  headers: {
    Authorization: `token ${(session.value as any)?.accessToken}`
  },
  lazy: true
})
</script>

<template>
  <div class="branch-page">
    <header>
      <NuxtLink to="/dashboard" class="back-link">← Back to Repositories</NuxtLink>
      <h1>{{ owner }}/{{ name }}</h1>
      <p>Select a branch to browse files.</p>
    </header>

    <div v-if="pending" class="loading">Loading branches...</div>
    <div v-else-if="error" class="error">Failed to load branches: {{ error.message }}</div>
    <div v-else class="branch-list">
      <NuxtLink v-for="branch in branches" :key="branch.name" :to="`/repo/${owner}/${name}/${branch.name}`"
        class="branch-item">
        <span class="branch-icon">Expected Branch Icon</span>
        <span class="branch-name">{{ branch.name }}</span>
        <span v-if="branch.protected" class="badge">Protected</span>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.branch-page {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.back-link {
  display: inline-block;
  margin-bottom: 20px;
  color: #8b949e;
  font-size: 0.9rem;
}

header {
  margin-bottom: 30px;
}

h1 {
  color: #58a6ff;
  margin: 10px 0;
}

.branch-list {
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 6px;
  overflow: hidden;
}

.branch-item {
  display: flex;
  align-items: center;
  padding: 12px 16px;
  border-bottom: 1px solid #30363d;
  color: #c9d1d9;
  transition: background-color 0.2s;
}

.branch-item:last-child {
  border-bottom: none;
}

.branch-item:hover {
  background-color: #21262d;
  color: #58a6ff;
}

.branch-icon {
  margin-right: 10px;
  font-family: monospace;
  /* Placeholder for icon */
}

.branch-name {
  flex-grow: 1;
}

.badge {
  font-size: 0.75rem;
  padding: 2px 8px;
  border-radius: 12px;
  border: 1px solid #30363d;
  color: #8b949e;
}

.loading,
.error {
  text-align: center;
  color: #8b949e;
  margin-top: 40px;
}
</style>
