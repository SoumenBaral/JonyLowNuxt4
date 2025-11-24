<script setup>
    const route = useRoute()
    const id = route.params.id
    console.log("User id : ",id);


    const groceryList = ref([
        { id: 0, text: 'Vegetables' },
        { id: 1, text: 'Cheese' },
        { id: 2, text: 'Whatever else humans are supposed to eat' }
    ])
</script>
<template>
    <h1>Welcome Page {{id }}</h1>
    <p class="m-2 text-2xl text-blue-600">Grocery List </p>
    <ol>
        <li v-for="list in groceryList" :key="list.id" class="m-2">{{ list.id+1 }}. {{ list.text }}</li>
    </ol>

    <div>
        <h2 class="text-center text-2xl text-blue-400 font-bold">7 GUI Example by Vue 3 Practice</h2>
    </div>

</template>