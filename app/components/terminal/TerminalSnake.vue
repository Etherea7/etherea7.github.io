<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

// Game Configuration
const GRID_SIZE = 20
const CELL_SIZE = 15 // px
const INITIAL_SPEED = 150

// Types
type Point = { x: number; y: number }
type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT'

// State
const snake = ref<Point[]>([{ x: 10, y: 10 }])
const food = ref<Point>({ x: 15, y: 10 })
const direction = ref<Direction>('RIGHT')
const score = ref(0)
const highScore = ref(0) // Local state only
const isGameOver = ref(false)
const isPaused = ref(false)
const gameLoop = ref<number | null>(null)

// Game Logic
const spawnFood = () => {
  let newFood: Point
  do {
    newFood = {
      x: Math.floor(Math.random() * GRID_SIZE),
      y: Math.floor(Math.random() * GRID_SIZE),
    }
  } while (snake.value.some(segment => segment.x === newFood.x && segment.y === newFood.y))
  food.value = newFood
}

const resetGame = () => {
  snake.value = [{ x: 10, y: 10 }]
  direction.value = 'RIGHT'
  score.value = 0
  isGameOver.value = false
  isPaused.value = false
  spawnFood()
  startGame()
}

const handleInput = (e: KeyboardEvent) => {
  if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
    e.preventDefault()
  }

  if (e.key === ' ' && isGameOver.value) {
    resetGame()
    return
  }
  
  if (e.key === ' ' && !isGameOver.value) {
     isPaused.value = !isPaused.value
     return
  }

  if (isPaused.value || isGameOver.value) return

  switch (e.key) {
    case 'ArrowUp':
      if (direction.value !== 'DOWN') direction.value = 'UP'
      break
    case 'ArrowDown':
      if (direction.value !== 'UP') direction.value = 'DOWN'
      break
    case 'ArrowLeft':
      if (direction.value !== 'RIGHT') direction.value = 'LEFT'
      break
    case 'ArrowRight':
      if (direction.value !== 'LEFT') direction.value = 'RIGHT'
      break
  }
}

const moveSnake = () => {
  if (isPaused.value || isGameOver.value) return

  const head = { ...snake.value[0] }

  switch (direction.value) {
    case 'UP': head.y--; break
    case 'DOWN': head.y++; break
    case 'LEFT': head.x--; break
    case 'RIGHT': head.x++; break
  }

  // Check Wall Collision
  if (head.x < 0 || head.x >= GRID_SIZE || head.y < 0 || head.y >= GRID_SIZE) {
    gameOver()
    return
  }

  // Check Self Collision
  if (snake.value.some(segment => segment.x === head.x && segment.y === head.y)) {
    gameOver()
    return
  }

  snake.value.unshift(head)

  // Check Food Collision
  if (head.x === food.value.x && head.y === food.value.y) {
    score.value += 10
    spawnFood()
  } else {
    snake.value.pop()
  }
}

const gameOver = () => {
  isGameOver.value = true
  if (score.value > highScore.value) {
    highScore.value = score.value
  }
  if (gameLoop.value) clearInterval(gameLoop.value)
}

const startGame = () => {
  if (gameLoop.value) clearInterval(gameLoop.value)
  gameLoop.value = window.setInterval(moveSnake, INITIAL_SPEED)
}

// Lifecycle
onMounted(() => {
  window.addEventListener('keydown', handleInput)
  startGame()
})

onUnmounted(() => {
  window.removeEventListener('keydown', handleInput)
  if (gameLoop.value) clearInterval(gameLoop.value)
})
</script>

<template>
  <div class="snake-game p-4 border border-terminal-border bg-terminal-bg inline-block rounded">
    <div class="header flex justify-between mb-2 text-terminal-text font-mono text-sm">
      <span>SCORE: {{ score }}</span>
      <span>HIGH: {{ highScore }}</span>
    </div>

    <div 
      class="grid-container relative bg-black border border-terminal-text-muted"
      :style="{ width: `${GRID_SIZE * CELL_SIZE}px`, height: `${GRID_SIZE * CELL_SIZE}px` }"
    >
      <!-- Snake -->
      <div
        v-for="(segment, index) in snake"
        :key="index"
        class="absolute bg-terminal-green"
        :style="{
          width: `${CELL_SIZE - 2}px`,
          height: `${CELL_SIZE - 2}px`,
          left: `${segment.x * CELL_SIZE + 1}px`,
          top: `${segment.y * CELL_SIZE + 1}px`,
          opacity: isGameOver ? 0.5 : 1
        }"
      />

      <!-- Food -->
      <div
        class="absolute bg-terminal-magenta"
        :style="{
          width: `${CELL_SIZE - 2}px`,
          height: `${CELL_SIZE - 2}px`,
          left: `${food.x * CELL_SIZE + 1}px`,
          top: `${food.y * CELL_SIZE + 1}px`
        }"
      />

      <!-- Overlay Messages -->
      <div 
        v-if="isGameOver" 
        class="absolute inset-0 flex flex-col items-center justify-center bg-black/80 text-terminal-red font-bold"
      >
        <span class="text-xl mb-2">GAME OVER</span>
        <span class="text-sm text-terminal-text animate-pulse">Press SPACE to Restart</span>
      </div>

       <div 
        v-if="isPaused && !isGameOver" 
        class="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-terminal-yellow font-bold"
      >
        <span class="text-lg">PAUSED</span>
      </div>
    </div>
    
    <div class="footer mt-2 text-xs text-terminal-text-muted text-center">
      Arrows to move • Space to pause/restart
    </div>
  </div>
</template>
