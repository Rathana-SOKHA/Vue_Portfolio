<template>
  <div class="detail">
    <h1>Project Detail</h1>

    <p><strong>ID:</strong> {{ $route.params.id }}</p>

    <p>
      This page loads dynamically based on URL:
      <code>/projects/{{ $route.params.id }}</code>

    <router-link to="/projects">← Back to Projects</router-link>
    </p>
  </div>
</template>

<script setup>
// you can also use props if needed
</script>
