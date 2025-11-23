import tailwindcss from '@tailwindcss/vite';

export default defineNuxtConfig({
  css: ['~/assets/css/tailwind.css'],

  vite:{
    plugins:[
      tailwindcss()
    ]
  },

  runtimeConfig: {
    public: {
      baseURL: "https://jonylaw-backend.on-forge.com/api",
      s3Bucket: process.env.S3_BUCKET,
      s3Region: process.env.S3_REGION
    }
  }
})
