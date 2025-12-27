<script setup lang="ts">
const props = defineProps<{
  owner: string
  name: string
  branch: string
  path: string
}>()

interface GithubContent {
  name: string
  path: string
  sha: string
  type: 'file' | 'dir'
  content?: string // base64 encoded
  encoding?: string
}

const { data: session } = useAuth()
const { owner, name, branch, path } = toRefs(props)

// Fetch content
const url = computed(() => `https://api.github.com/repos/${owner.value}/${name.value}/contents/${path.value}?ref=${branch.value}`)
const { data: content, pending, error, refresh } = await useFetch<GithubContent | GithubContent[]>(url, {
  headers: {
    Authorization: `token ${(session.value as any)?.accessToken}`
  }
})

const isDir = computed(() => Array.isArray(content.value))
const isFile = computed(() => !Array.isArray(content.value) && content.value?.type === 'file')
const contentAsFile = computed(() => isFile.value ? content.value as GithubContent : null)
const contentAsDir = computed(() => isDir.value ? content.value as GithubContent[] : [])

const breadcrumbs = computed(() => {
  if (!path.value) return []
  const parts = path.value.split('/')
  return parts.map((part, index) => ({
    name: part,
    path: parts.slice(0, index + 1).join('/')
  }))
})
</script>

<template>
  <div class="file-view">
    <!-- Breadcrumbs -->
    <nav class="breadcrumbs">
      <NuxtLink :to="`/repo/${owner}/${name}/${branch}`" class="crumb root">{{ name }}</NuxtLink>
      <span class="separator">/</span>
      <template v-for="(crumb, index) in breadcrumbs" :key="crumb.path">
        <NuxtLink :to="`/repo/${owner}/${name}/${branch}/${crumb.path}`" class="crumb">{{ crumb.name }}</NuxtLink>
        <span v-if="index < breadcrumbs.length - 1" class="separator">/</span>
      </template>
    </nav>

    <!-- Loading/Error -->
    <div v-if="pending" class="loading">Loading...</div>
    <div v-else-if="error" class="error">Error: {{ error.message }}</div>

    <!-- Directory View -->
    <div v-else-if="isDir" class="file-list">
      <div v-for="item in contentAsDir" :key="item.sha" class="file-item">
        <NuxtLink :to="`/repo/${owner}/${name}/${branch}/${item.path}`" class="file-link">
          <span class="icon">{{ item.type === 'dir' ? '📁' : '📄' }}</span>
          <span class="name">{{ item.name }}</span>
        </NuxtLink>
      </div>
    </div>

    <!-- File Editor View -->
    <FileEditor 
      v-else-if="isFile && contentAsFile" 
      :content="contentAsFile" 
      :owner="owner" 
      :name="name" 
      :branch="branch" 
      @saved="refresh"
    />
  </div>
</template>

<style scoped>
.file-view {
  padding: 20px;
}

.breadcrumbs {
  margin-bottom: 20px;
  font-size: 1.1rem;
  color: #8b949e;
}

.crumb {
  color: #58a6ff;
}

.crumb.root {
  font-weight: bold;
}

.separator {
  margin: 0 8px;
  color: #8b949e;
}

.file-list {
  background-color: #161b22;
  border: 1px solid #30363d;
  border-radius: 6px;
}

.file-item {
  border-bottom: 1px solid #30363d;
}

.file-item:last-child {
  border-bottom: none;
}

.file-link {
  display: flex;
  align-items: center;
  padding: 10px 16px;
  color: #c9d1d9;
  transition: background-color 0.2s;
}

.file-link:hover {
  background-color: #21262d;
  color: #58a6ff;
}

.icon {
  margin-right: 12px;
}

.loading, .error {
  text-align: center;
  margin-top: 40px;
  color: #8b949e;
}
</style>
