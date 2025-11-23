<script setup>
const homeData = await useApi("/home");
const courses = homeData.courses;
</script>


<template>
    <div class="flex justify-center mt-10">
        <div class="max-w-sm  overflow-hidden shadow-lg bg-blue-50 border border-blue-200 rounded-4xl" v-for="(course, index) in courses"
            :key="index">
            <img class="w-full p-3 rounded-4xl" :src="s3Endpoint(course.photo)" alt="Sunset in the mountains">
            <div class="px-6 p-4">
                <div class="font-bold text-xl mb-2">{{ course?.title }}</div>
                <p class="text-gray-700 text-base">
                    {{ course?.description }}
                </p>
                <p class="text-base"> <strong>Course Duration :</strong> {{ course?.duration }}</p>
            </div>
            <div class="px-6 mb-4 pb-2">
                <NuxtLink :to="`/course/${course.slug}`"><button
                        class="inline-block bg-blue-500 rounded-full px-3 py-1 text-sm font-semibold text-white mr-2 mb-2">Details</button>
                </NuxtLink>
            </div>
        </div>
    </div>

</template>