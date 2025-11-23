export const s3Endpoint = (path: string) => {
  const runtimeConfig = useRuntimeConfig()

  return `https://${runtimeConfig.public.s3Bucket}.${runtimeConfig.public.s3Region}.digitaloceanspaces.com/${path}`
}

export const randomString = (length: number = 32): string => {
  let result = ''
  const characters =
    'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'
  const charactersLength = characters.length

  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength))
  }

  return result
}
