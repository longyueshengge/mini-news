<script setup>
import { ref } from "vue";
import { onMounted } from "vue";
import { useRoute } from 'vue-router'

const todos = ref([]);
const error = ref("");
const route = useRoute()

onMounted(async () => {
  try {
    const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${route.params.id}`);
    if (!res.ok) throw new Error("Network response was not ok");
    todos.value = await res.json();
  } catch (e) {
    error.value = "加载失败：" + e.message;
  }
})
</script>

<template>
  <div>
    <h1>文章详情</h1>
    <p v-if="!todos">加载中...</p>
    <div v-else>
      <h2>{{ todos.title }}</h2>
      <p>{{ todos.body }}</p>
      <router-link to="/">返回列表</router-link>
    </div>
  </div>
</template>