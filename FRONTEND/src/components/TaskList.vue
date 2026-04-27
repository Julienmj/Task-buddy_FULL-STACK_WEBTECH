<template>
  <div class="container mx-auto p-4">
    <h1 class="text-3xl font-bold mb-4 text-blue-900">TaskBuddy</h1>
    <form  @submit.prevent="addTask" class="mb-4">

      <input v-model="newTaskTitle"
             type="text"
             placeholder="New Task"
             class="border p-2 rounded mr-2"
      />
      <button type="submit" class="text-white p-2 rounded bg-green-700 ">Add Task</button>
    </form>
    <ul>
      <li v-for="task in tasks" :key="task.id" class="border p-2 mb-2 rounded flex justify-between">

        <span :class="{'line-through': task.completed}">{{task.title}}</span>
<!--        <span :class="{'line-through': task.completed}">{{task.id}}</span>-->
        <div>
          <button v-on:click="toggleComplete(task.id)" class="text-green-800  font-medium mr-2">Complete</button>
          <button @click="deleteTask(task.id)" class="text-red-700 font-medium mr-2">Delete</button>
        </div>
      </li>
    </ul>
  </div>
</template>
<script setup>
import {ref} from 'vue'
let nextId = 4
const tasks = ref([
  {id:1, title:'Learn Vue3',completed:false},
  {id:2, title:'Build TaskBuddy',completed:false},
  {id:3, title:'Deploy',completed:false},
])
const newTaskTitle = ref('')
function addTask(){
  if(newTaskTitle.value.trim() === '') return
  tasks.value.push({
    id: nextId++,
    title: newTaskTitle.value,
    completed: false
  })
  newTaskTitle.value = ''
}


function toggleComplete(TaskId) {
  const task = tasks.value.find(t => t.id === TaskId)
  if (task) {
    task.completed = !task.completed
  }
}
function deleteTask(taskId) {
  tasks.value= tasks.value.filter(t => t.id !== taskId)

}
</script>