<script setup lang="ts">

interface GithubContent {
    name: string
    path: string
    sha: string
    type: 'file' | 'dir'
    content?: string
    encoding?: string
}

const props = defineProps<{
    content: GithubContent
    owner: string
    name: string
    branch: string
}>()

const emit = defineEmits(['saved'])
const { data: session } = useAuth()

const fileContent = ref('')
const originalContent = ref('')
const commitMessage = ref(`Update ${props.content.name}`)
const isSaving = ref(false)
const saveError = ref('')

// Decode content
// GitHub API sends 'content' in base64, usually with newlines
const decoded = props.content.content
    ? decodeURIComponent(escape(atob(props.content.content.replace(/\n/g, ''))))
    : ''
fileContent.value = decoded
originalContent.value = decoded

const hasChanges = computed(() => fileContent.value !== originalContent.value)

async function saveFile() {
    if (!hasChanges.value) return

    isSaving.value = true
    saveError.value = ''

    try {
        const encoded = btoa(unescape(encodeURIComponent(fileContent.value)))

        await $fetch(`https://api.github.com/repos/${props.owner}/${props.name}/contents/${props.content.path}`, {
            method: 'PUT',
            headers: {
                Authorization: `token ${(session.value as any)?.accessToken}`
            },
            body: {
                message: commitMessage.value,
                content: encoded,
                sha: props.content.sha,
                branch: props.branch
            }
        })

        emit('saved')
        // Update original content to match new content so "unsaved" state clears
        originalContent.value = fileContent.value
        // Ideally we should refresh the parent to get new SHA, which the parent does via emit('saved') -> refresh
    } catch (e: any) {
        saveError.value = e.message || 'Failed to save'
    } finally {
        isSaving.value = false
    }
}
</script>

<template>
    <div class="editor-container">
        <div class="editor-toolbar">
            <input v-model="commitMessage" class="commit-input" placeholder="Commit message" />
            <button @click="saveFile" :disabled="!hasChanges || isSaving" class="save-btn">
                {{ isSaving ? 'Saving...' : 'Commit Changes' }}
            </button>
        </div>

        <div v-if="saveError" class="flash-error">
            {{ saveError }}
        </div>

        <textarea v-model="fileContent" class="code-editor" spellcheck="false"></textarea>
    </div>
</template>

<style scoped>
.editor-container {
    display: flex;
    flex-direction: column;
    height: calc(100vh - 200px);
    /* fallback height */
    margin-top: 10px;
}

.editor-toolbar {
    display: flex;
    gap: 10px;
    margin-bottom: 10px;
}

.commit-input {
    flex-grow: 1;
    padding: 8px 12px;
    background-color: #0d1117;
    border: 1px solid #30363d;
    color: #c9d1d9;
    border-radius: 6px;
}

.save-btn {
    background-color: #238636;
    color: white;
    border: 1px solid rgba(27, 31, 35, 0.15);
    padding: 8px 16px;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 600;
}

.save-btn:disabled {
    background-color: #238636;
    /* Keep green but maybe lighter or opacity */
    opacity: 0.5;
    cursor: not-allowed;
}

.save-btn:not(:disabled):hover {
    background-color: #2ea043;
}

.flash-error {
    background-color: rgba(255, 0, 0, 0.1);
    color: #ff7b72;
    border: 1px solid rgba(255, 0, 0, 0.2);
    padding: 10px;
    border-radius: 6px;
    margin-bottom: 10px;
}

.code-editor {
    flex-grow: 1;
    background-color: #0d1117;
    color: #c9d1d9;
    border: 1px solid #30363d;
    border-radius: 6px;
    padding: 16px;
    font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
    font-size: 14px;
    line-height: 1.5;
    resize: none;
    width: 100%;
    box-sizing: border-box;
}

.code-editor:focus {
    outline: none;
    border-color: #58a6ff;
}
</style>
