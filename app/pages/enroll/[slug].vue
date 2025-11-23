<script setup>
const route = useRoute();
const slug = route.params.slug;
const course = await useApi(`/course/${slug}`);
console.log(course);
</script>


<template>
    <h1>Course Page {{ $route.params.slug }}</h1>
    <div>
        <p>Enroll page for course: {{ course.title }}</p>
        
    </div>
</template>