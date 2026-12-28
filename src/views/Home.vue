<script setup>
import { ref } from "vue";
import { onMounted } from "vue";

const todos = ref([]);
const loading = ref(1);
const error = ref("");

onMounted(async () => {
  try {
    const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=10");
    if (!res.ok) throw new Error("Network response was not ok");
    todos.value = await res.json();
  } catch (e) {
    error.value = "加载失败：" + e.message;
  } finally {
    loading.value = 0;
  }
});
</script>

<template>
  <div>
    <h1>迷你新闻站</h1>
    <p v-if="loading">加载中...</p>
    <ul v-else>
      <li v-for="(item,i) in todos" :key="i">
        <router-link :to="`/post/${item.id}`">{{ item.title }}</router-link>
      </li>
    </ul>
  </div>
</template>