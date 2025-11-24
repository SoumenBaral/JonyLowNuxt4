<script setup>
import Cart from '~/components/Cart.vue';


    const homeData = await useApi("/home");

    const banners = homeData?.banners || [];
    console.log(banners);

    const courses = homeData.courses
    // console.log(courses[0].description);
  console.log(courses);
  
    const show = ref(false)
    

</script>

<template>
    <Banner/>
    <Cart/> 
   
</template>