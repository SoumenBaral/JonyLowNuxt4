<script setup>
    import { ref } from 'vue';
    const text = ref('Edit me')
    const checked = ref(true)
    const checkedName = ref(['Soumen'])
    const picked = ref('One')
    const selected = ref('A')
    const MultiSelected = ref(['A'])
</script>

<template>
    <h1 class=" text-2xl text-center text-blue-700 font-extrabold py-10">Play with Input Type with v-model</h1>
    <h2 class="text-2xl mx-4 my-1 mt-2 text-blue-800">Text Input</h2>
    <input class="border border-blue-700 p-4 rounded-2xl  bg-blue-200 shadow-amber-400 shadow m-4" v-model="text">
    <p class="px-4">Response : {{ text }}</p>
    <hr>
    <h2 class="text-2xl mx-4 my-1 mt-2 text-blue-800">Checkbox</h2>
    <input class="m-4" type="checkbox" v-model="checked" name="" id="">
    <label  for="checkbox">Checked : {{ checked }}</label>
    <hr>
    <h2 class="text-2xl mx-4 my-1 mt-2 text-blue-800">Multiple Checkbox</h2>
    <input class="m-4" type="checkbox" id="Soumen" value="Soumen" v-model="checkedName">
    <label for="Soumen">Soumen</label>
    <input class="m-4" type="checkbox" id="Shuvo" value="Shuvo" v-model="checkedName">
    <label for="Shuvo">Shuvo</label>
    <p>checkedName : {{ checkedName }}</p>
    <hr>
    <h2 class="text-2xl mx-4 my-1 mt-2 text-blue-800">Radio</h2>
    <input class="m-4" type="radio" id="One" value="One" v-model="picked">
    <label for="One">One</label>
    <input class="m-4" type="radio" id="two" value="Two" v-model="picked">
    <label for="two">Two</label>

    <p>Picked : {{ picked }}</p>
    <hr>
    <h2 class="text-2xl mx-4 my-1 mt-2 text-blue-800">Select</h2>
    <select class="m-4 border " v-model="selected" multiple>
        <option disabled>Please Select One</option>
        <option>A</option>
        <option>B</option>
        <option>C</option>
    </select>
    <p>You select : {{ selected }}</p>

    <hr>
    <h2 class="text-2xl mx-4 my-1 mt-2 text-blue-800">Multi Selected </h2>
    <select class="m-4 border " v-model="MultiSelected">
        <option disabled>Please Select Two or more</option>
        <option>A</option>
        <option>B</option>
        <option>C</option>
    </select>
    <p>You select : {{ MultiSelected }}</p>
    
</template>