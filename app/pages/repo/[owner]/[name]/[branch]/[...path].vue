<script setup lang="ts">
const route = useRoute()
const owner = computed(() => route.params.owner as string)
const name = computed(() => route.params.name as string)
const branch = computed(() => route.params.branch as string)
const path = computed(() => (route.params.path as string[] || []).join('/'))

definePageMeta({
  // @ts-ignore
  middleware: 'sidebase-auth'
})
</script>

<template>
  <div class="explorer-page">
    <header class="page-header">
      <div class="header-content">
        <NuxtLink :to="`/repo/${owner}/${name}`" class="back-link">
          <span class="arrow">←</span> Branches
        </NuxtLink>
        <h1>
          {{ owner }} / {{ name }}
          <span class="branch-tag">{{ branch }}</span>
        </h1>
      </div>
    </header>

    <main class="page-main">
      <FileView :owner="owner" :name="name" :branch="branch" :path="path" />
    </main>
  </div>
</template>

<style scoped>
.explorer-page {
  min-height: 100vh;
  background-color: var(--bg-color);
  color: var(--text-color);
}

.page-header {
  border-bottom: 1px solid var(--border-color);
  padding: 24px 0;
  background-color: #161b22;
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.back-link {
  color: #8b949e;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  gap: 4px;
  margin-bottom: 12px;
  width: fit-content;
}

.back-link:hover {
  color: var(--link-color);
}

h1 {
  font-size: 1.5rem;
  margin: 0;
  display: flex;
  align-items: center;
  gap: 12px;
}

.branch-tag {
  font-size: 0.8rem;
  padding: 2px 8px;
  background-color: #21262d;
  border: 1px solid #30363d;
  border-radius: 12px;
  color: #8b949e;
  font-weight: 400;
}

.page-main {
  max-width: 1200px;
  margin: 0 auto;
}
</style>
