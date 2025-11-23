<script setup>
const route = useRoute();
const slug = route.params.slug;
const course = await useApi(`/course/${slug}`);
console.log(course);
</script>


<template>
   <div>
            <div class="max-w-md mx-auto bg-blue-100 shadow-lg rounded-lg p-6 mt-10">
                <p>Course: {{ course.title }}</p>
                <p><strong>Price :</strong> {{ course.price+100 }}</p>
                <p>After 20% Discount Price: {{ (course.price + 100) * 0.8 }}</p>

                <NuxtLink :to="`/checkout/${course.slug}`">
                    <button class="bg-blue-500 text-white shadow-lg px-4 my-4 mx-2 py-2 rounded">
                        Proceed to Checkout
                    </button>
                </NuxtLink>
            </div>
   </div>
</template>