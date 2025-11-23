export const useApi = (endpoint) =>{
    const config = useRuntimeConfig()

    console.log(config?.public.baseURL);
    
    return $fetch(config.public.baseURL+endpoint)

}