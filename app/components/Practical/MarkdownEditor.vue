
<!-- A simple markdown Editor  -->

<script setup>

    import { ref } from 'vue';
    import { marked } from 'marked'

    const input = ref('#hello')
    const output = computed(()=>marked(input.value))
    const update = debounce((e)=>{
        input.value = e.target.value 
    },100)
</script>

<template>
    <div>
        <textarea>

        </textarea>
        <div>

        </div>
    </div>

</template>

<style>

</style>
