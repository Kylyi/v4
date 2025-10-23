<script setup lang="ts">
const { data, close } = useEventSource('/api/_sse')
</script>

<template>
  <div>
    <button @click="close">Close</button>
    <pre>{{ data }}</pre>
  </div>
</template>
