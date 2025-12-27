<script setup lang="ts">
interface Repo {
  id: number
  name: string
  owner: { login: string }
  private: boolean
  description: string | null
  stargazers_count: number
  updated_at: string
}

const { data: session } = useAuth()

const { data: repos, pending, error } = await useFetch<Repo[]>('https://api.github.com/user/repos', {
  headers: {
    Authorization: `token ${(session.value as any)?.accessToken}`
  },
  query: {
    sort: 'updated',
    per_page: 100
  },
  lazy: true
})
</script>

<template>
  <div class="repo-list">
    <div v-if="pending" class="loading">Loading repositories...</div>
    <div v-else-if="error" class="error">Failed to load repositories: {{ error.message }}</div>
    <div v-else class="grid">
      <NuxtLink 
        v-for="repo in repos" 
        :key="repo.id" 
        :to="`/repo/${repo.owner.login}/${repo.name}`"
        class="repo-card"
      >
        <div class="repo-header">
          <h3>{{ repo.name }}</h3>
          <span v-if="repo.private" class="badge private">Private</span>
          <span v-else class="badge public">Public</span>
        </div>
        <p class="repo-desc">{{ repo.description || 'No description' }}</p>
        <div class="repo-footer">
          <span>⭐ {{ repo.stargazers_count }}</span>
          <span>Updated {{ new Date(repo.updated_at).toLocaleDateString() }}</span>
        </div>
      </NuxtLink>
    </div>
  </div>
</template>

<style scoped>
.repo-list {
  padding: 20px 0;
}

.loading, .error {
  color: #c9d1d9;
  text-align: center;
  font-size: 1.2rem;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.repo-card {
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 6px;
  padding: 16px;
  text-decoration: none;
  color: #c9d1d9;
  transition: transform 0.2s, border-color 0.2s;
  display: flex;
  flex-direction: column;
}

.repo-card:hover {
  transform: translateY(-2px);
  border-color: #58a6ff;
}

.repo-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

h3 {
  margin: 0;
  color: #58a6ff;
  font-size: 1.1rem;
  word-break: break-all;
}

.badge {
  font-size: 0.75rem;
  padding: 2px 8px;
  border-radius: 12px;
  border: 1px solid;
}

.badge.private {
  border-color: #f0883e;
  color: #f0883e;
}

.badge.public {
  border-color: #3fb950;
  color: #3fb950;
}

.repo-desc {
  font-size: 0.9rem;
  color: #8b949e;
  margin-bottom: 16px;
  flex-grow: 1;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.repo-footer {
  font-size: 0.8rem;
  color: #8b949e;
  display: flex;
  gap: 16px;
}
</style>
