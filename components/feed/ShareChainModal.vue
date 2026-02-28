<template>
  <div class="modal-overlay" @click.self="$emit('close')">
    <div class="modal-content">
      <div class="modal-header">
        <h2>Kette teilen</h2>
        <button class="close-btn" @click="$emit('close')">
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" class="bi bi-x" viewBox="0 0 16 16">
            <path d="M4.646 4.646a.5.5 0 0 1 .708 0L8 7.293l2.646-2.647a.5.5 0 0 1 .708.708L8.707 8l2.647 2.646a.5.5 0 0 1-.708.708L8 8.707l-2.646 2.647a.5.5 0 0 1-.708-.708L7.293 8 4.646 5.354a.5.5 0 0 1 0-.708z"/>
          </svg>
        </button>
      </div>

      <div class="modal-body">
        <!-- Image Selection -->
        <div class="image-upload-section">
          <div v-if="previewUrl" class="image-preview-container">
            <img :src="previewUrl" alt="Vorschau" class="image-preview" />
            <button class="change-image-btn" @click="triggerFileInput">Anderes Foto</button>
          </div>
          <div v-else class="image-placeholder" @click="triggerFileInput">
            <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" fill="currentColor" class="bi bi-image" viewBox="0 0 16 16">
              <path d="M14.002 2h-12a1 1 0 0 0-1 1v9l2.646-2.354a.5.5 0 0 1 .63-.062l2.66 1.773 3.71-3.71a.5.5 0 0 1 .577-.094L15.002 9.5V3a1 1 0 0 0-1-1zm-12-1a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V3a2 2 0 0 0-2-2h-12zm4 4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/>
            </svg>
            <span>Foto auswählen</span>
          </div>
          <input 
            type="file" 
            ref="fileInput" 
            accept="image/*" 
            style="display: none;" 
            @change="handleFileChange" 
          />
        </div>

        <!-- Caption Input -->
        <div class="caption-section">
          <label for="caption">Beschreibung</label>
          <textarea 
            id="caption" 
            v-model="caption" 
            placeholder="Erzähle etwas über deine Kette..." 
            rows="3"
            class="caption-input"
          ></textarea>
        </div>

        <!-- Chain Preview -->
        <div class="chain-preview-section">
          <h4>Kette: Personalisierte Kette</h4>
          <div class="chain-dots-scroll">
            <div class="dots-container">
              <div v-for="(dot, index) in chainDots" :key="index" class="dot-item">
                <img 
                  :src="`/images/perlen/${dot.image}`" 
                  alt="Perle" 
                  :style="{
                    width: `${dot.sizeX * 25}px`,
                    height: `${dot.sizeY * 25}px`
                  }"
                />
              </div>
            </div>
          </div>
          <p class="hint">Diese Perlen werden im Post gespeichert. Andere können sie im Editor öffnen!</p>
        </div>

        <!-- Error Message -->
        <div v-if="errorMessage" class="error-message">
          {{ errorMessage }}
        </div>
      </div>

      <div class="modal-footer">
        <button 
          class="action-button primary flex-center" 
          @click="upload" 
          :disabled="!selectedFile || isUploading"
        >
          <span v-if="!isUploading">Post teilen</span>
          <span v-else>Wird hochgeladen...</span>
        </button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue';
import { useFeedStore, type SavedChainDot } from '~/stores/feed';
import { getAuth } from 'firebase/auth';

const props = defineProps<{
  chainDots: SavedChainDot[];
  closureType: string;
  username: string | null;
}>();

const emit = defineEmits(['close', 'success']);

const feedStore = useFeedStore();
const auth = getAuth();

const fileInput = ref<HTMLInputElement | null>(null);
const selectedFile = ref<File | null>(null);
const previewUrl = ref<string | null>(null);
const caption = ref('');
const isUploading = ref(false);
const errorMessage = ref('');

const triggerFileInput = () => {
  fileInput.value?.click();
};

const handleFileChange = (event: Event) => {
  const target = event.target as HTMLInputElement;
  if (target.files && target.files.length > 0) {
    const file = target.files[0];
    selectedFile.value = file;
    previewUrl.value = URL.createObjectURL(file);
    errorMessage.value = '';
  }
};

const upload = async () => {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    errorMessage.value = 'Bitte melde dich an, um etwas zu posten.';
    return;
  }

  if (!selectedFile.value) {
    errorMessage.value = 'Bitte wähle ein Bild aus.';
    return;
  }

  isUploading.value = true;
  errorMessage.value = '';

  // Use the explicit username from firestore if available, otherwise fallback
  let authorUsername = props.username;
  if (!authorUsername) {
     authorUsername = currentUser.displayName || currentUser.email?.split('@')[0] || 'Unbekannt';
  }

  const success = await feedStore.uploadPost(
    selectedFile.value,
    caption.value,
    currentUser.uid,
    authorUsername,
    props.chainDots,
    props.closureType
  );

  isUploading.value = false;

  if (success) {
    emit('success');
  } else {
    errorMessage.value = 'Fehler beim Hochladen. Bitte versuche es später noch einmal.';
  }
};
onMounted(() => {
  document.body.style.overflow = 'hidden';
});

onUnmounted(() => {
  document.body.style.overflow = '';
});
</script>

<style scoped lang="scss">
@use '~/style.scss' as style;

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 9999; /* Ensure it is above the header */
  padding: 16px;
  box-sizing: border-box;
  overscroll-behavior: contain;
}

.modal-content {
  background: white;
  border-radius: 12px;
  width: 100%;
  max-width: 500px;
  max-height: 100%; /* Important: prevents pushing the header off-screen! */
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  margin: 0 auto; /* Center it */
  box-sizing: border-box;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px; /* Reduced padding */
  border-bottom: 1px solid #f0f0f0;

  h2 {
    margin: 0;
    font-size: 1.15rem; /* Slightly smaller for mobile */
  }
}

.close-btn {
  background: none;
  border: none;
  cursor: pointer;
  color: #666;
  padding: 4px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f0f0f0;
    color: #000;
  }
}

.modal-body {
  flex: 1 1 auto; /* Allow growth and shrinking */
  min-height: 0; /* Crucial for scrolling inside flex containers */
  padding: 16px; /* Reduced padding */
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 20px; /* Reduced gap */
  overscroll-behavior: contain;
}

.image-upload-section {
  width: 100%;
}

.image-placeholder {
  width: 100%;
  min-height: 180px; /* Instead of fixed 200px to allow flex */
  background-color: #f8f9fa;
  border: 2px dashed #ddd;
  border-radius: 8px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  color: #6c757d;
  cursor: pointer;
  transition: all 0.2s;
  box-sizing: border-box; /* Ensure borders don't add to width */

  &:hover {
    background-color: #f1f3f5;
    border-color: #adb5bd;
    color: #495057;
  }

  svg {
    margin-bottom: 8px;
  }
}

.image-preview-container {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.image-preview {
  width: 100%;
  max-width: 100%;
  max-height: 250px; /* slightly smaller max-height for mobile screens */
  object-fit: contain;
  border-radius: 8px;
  background-color: #f8f9fa;
}

.change-image-btn {
  background: none;
  border: 1px solid #ddd;
  padding: 6px 12px;
  border-radius: 6px;
  font-size: 0.9rem;
  cursor: pointer;
  transition: background-color 0.2s;

  &:hover {
    background-color: #f0f0f0;
  }
}

.caption-section {
  display: flex;
  flex-direction: column;
  gap: 8px;

  label {
    font-weight: 600;
    font-size: 0.95rem;
  }
}

.caption-input {
  width: 100%;
  padding: 10px; /* Reduced for mobile */
  border: 1px solid #ddd;
  border-radius: 8px;
  resize: vertical;
  font-family: inherit;
  font-size: 0.95rem;
  box-sizing: border-box; /* Prevent input from spilling out */

  &:focus {
    outline: none;
    border-color: #333;
  }
}

.chain-preview-section {
  background: #f8f9fa;
  padding: 16px;
  border-radius: 8px;

  h4 {
    margin: 0 0 12px 0;
    font-size: 0.95rem;
  }
}

.chain-dots-scroll {
  overflow-x: auto;
  padding-bottom: 8px;
  
  &::-webkit-scrollbar {
    height: 6px;
  }
  &::-webkit-scrollbar-track {
    background: #f1f1f1;
    border-radius: 4px;
  }
  &::-webkit-scrollbar-thumb {
    background: #ccc;
    border-radius: 4px;
  }
}

.dots-container {
  display: flex;
  align-items: center;
  min-width: min-content;
}

.dot-item {
  display: flex;
  align-items: center;
  justify-content: center;
}

.hint {
  font-size: 0.8rem;
  color: #6c757d;
  margin: 12px 0 0 0;
}

.error-message {
  color: #dc3545;
  font-size: 0.9rem;
  background: #f8d7da;
  padding: 10px;
  border-radius: 6px;
  text-align: center;
}

.modal-footer {
  padding: 12px 16px; /* Reduced padding */
  border-top: 1px solid #f0f0f0;
}

.flex-center {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
}
</style>
