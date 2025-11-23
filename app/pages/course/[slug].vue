<script setup>
const route = useRoute();
const slug = route.params.slug;
const course = await useApi(`/course/${slug}`);
console.log(course);

console.log('Course slug:', slug);
</script>
<!-- 
<template>
    <div class="max-w-4xl mx-auto mt-10 bg-white p-6 rounded-lg shadow-lg border border-gray-200 mb-10">
        <img class="w-3/4 h-3/4 mx-auto object-cover rounded-lg mb-6" :src="s3Endpoint(course.photo)" :alt="course.title" />
        <h1 class="text-3xl font-bold mb-4">{{ course.title }}</h1>
        <p class="text-gray-700 mb-4">{{ course.description }}</p>
        <p class="text-gray-600"><strong>Duration:</strong> {{ course.duration }}</p>
        
        <NuxtLink >
            <button class="mt-6 bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                Enroll Now
            </button>
        </NuxtLink>
    </div>
</template> -->

<template>
    <div class="flex justify-center mt-10">
        <div class="max-w-sm  overflow-hidden shadow-lg bg-blue-50 border border-blue-200 rounded-4xl" >
            <img class="w-full p-3 rounded-4xl" :src="s3Endpoint(course.photo)" alt="Sunset in the mountains">
            <div class="px-6 p-4">
                <div class="font-bold text-xl mb-2">{{ course?.title }}</div>
                <p class="text-gray-700 text-base">
                    {{ course?.description }}
                </p>
                <p><strong>Price:</strong> {{ course.price }}</p>
                <p class="text-base"> <strong>Course Duration :</strong> {{ course?.duration }}</p>
            </div>
            <div class="px-6 mb-4 pb-2">
                <NuxtLink :to="`/enroll/${course.slug}`"><button
                        class="inline-block bg-blue-500 rounded-full px-3 py-1 text-sm font-semibold text-white mr-2 mb-2">Enroll Now</button>
                </NuxtLink>
            </div>
        </div>
    </div>

</template>