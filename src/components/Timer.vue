<template>
  <div class="timer-container">
    <div class="timer-display">{{ formattedTime }}</div>
    <div class="timer-controls">
      <button class="timer-btn start-btn" @click="startTimer" :disabled="isRunning">开始</button>
      <button class="timer-btn pause-btn" @click="pauseTimer" :disabled="!isRunning">暂停</button>
      <button class="timer-btn reset-btn" @click="resetTimer" :disabled="isRunning || elapsedTime === 0">重置</button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';

// 状态管理
const isRunning = ref(false);
const startTime = ref(0);
const elapsedTime = ref(0);
let timerInterval: number | null = null;

// 格式化时间
const formattedTime = computed(() => {
  const hours = Math.floor(elapsedTime.value / 3600000).toString().padStart(2, '0');
  const minutes = Math.floor((elapsedTime.value % 3600000) / 60000).toString().padStart(2, '0');
  const seconds = Math.floor((elapsedTime.value % 60000) / 1000).toString().padStart(2, '0');
  const milliseconds = Math.floor((elapsedTime.value % 1000) / 10).toString().padStart(2, '0');
  return `${hours}:${minutes}:${seconds}:${milliseconds}`;
});

// 开始计时
const startTimer = () => {
  if (!isRunning.value) {
    startTime.value = Date.now() - elapsedTime.value;
    timerInterval = window.setInterval(() => {
      elapsedTime.value = Date.now() - startTime.value;
    }, 10);
    isRunning.value = true;
  }
};

// 暂停计时
const pauseTimer = () => {
  if (isRunning.value && timerInterval !== null) {
    clearInterval(timerInterval);
    elapsedTime.value = Date.now() - startTime.value;
    isRunning.value = false;
  }
};

// 重置计时
const resetTimer = () => {
  if (!isRunning.value) {
    if (timerInterval !== null) {
      clearInterval(timerInterval);
    }
    elapsedTime.value = 0;
    isRunning.value = false;
  }
};

// 组件卸载时清除定时器
onUnmounted(() => {
  if (timerInterval !== null) {
    clearInterval(timerInterval);
  }
});
</script>

<style scoped>
.timer-container {
  background-color: #667eea;
  border-radius: 20px;
  padding: 40px 60px;
  text-align: center;
}

.timer-display {
  font-size: 6rem;
  margin-bottom: 20px;
  font-weight: bold;
  letter-spacing: 2px;
}

.timer-controls {
  display: flex;
  gap: 20px;
  justify-content: center;
  flex-wrap: wrap;
}

.timer-btn {
  padding: 15px 30px;
  border-radius: 50px;
  font-size: 1.2rem;
  border: none;
  cursor: pointer;
  font-weight: 600;
  color: white;
}

.start-btn {
  background-color: green;
}

.start-btn:hover:not(:disabled) {
  background-color: rgb(68, 141, 68);
}

.pause-btn {
  background-color: red;
}

.pause-btn:hover:not(:disabled) {
  background-color: rgb(214, 82, 82);
}

.reset-btn {
  background-color: rgba(240, 240, 16, 0.936);
}

.reset-btn:hover:not(:disabled) {
  background-color: rgba(232, 232, 107, 0.936);
}

.timer-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
</style>