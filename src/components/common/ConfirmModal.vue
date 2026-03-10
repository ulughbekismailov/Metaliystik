<template>
  <teleport to="body">
    <transition name="modal">
      <div v-if="show" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-black/50 backdrop-blur-sm" @click="$emit('cancel')"></div>
        <div class="relative card p-6 w-full max-w-sm">
          <div class="text-4xl mb-4">{{ icon }}</div>
          <h3 class="font-display font-bold text-lg mb-2 text-surface-900 dark:text-surface-100">{{ title }}</h3>
          <p class="text-sm text-surface-600 dark:text-surface-400 mb-6">{{ message }}</p>
          <div class="flex gap-3">
            <button @click="$emit('cancel')" class="btn-secondary flex-1">Cancel</button>
            <button @click="$emit('confirm')" :class="['flex-1', danger ? 'btn-danger' : 'btn-primary']">{{ confirmLabel }}</button>
          </div>
        </div>
      </div>
    </transition>
  </teleport>
</template>
<script setup>
defineProps({
  show: Boolean, title: String, message: String,
  icon: { type: String, default: '⚠️' },
  confirmLabel: { type: String, default: 'Confirm' },
  danger: Boolean
})
defineEmits(['confirm', 'cancel'])
</script>
<style scoped>
.modal-enter-active, .modal-leave-active { transition: opacity 0.2s; }
.modal-enter-from, .modal-leave-to { opacity: 0; }
</style>
