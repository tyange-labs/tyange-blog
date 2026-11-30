// 빌드 때 만든 데이터로 먼저 그리고, 화면이 뜬 뒤 CMS에서 다시 받아 바꾼다.
// 글을 고치거나 새로 올려도 블로그를 다시 빌드하지 않고 바로 보이게 하려는 것이다.
// 브라우저에서 이미 새로 받은 경우(빌드 뒤에 올린 글을 SPA 대체 페이지로 열 때 등)는 다시 받지 않는다.
export async function useLiveData<T>(key: string, fetcher: () => Promise<T>) {
  let fetchedInBrowser = false

  const result = useAsyncData<T>(key, async () => {
    const value = await fetcher()
    if (import.meta.client)
      fetchedInBrowser = true
    return value
  })

  // await 전에 등록해야 컴포넌트에 붙는다.
  onMounted(async () => {
    await result
    if (fetchedInBrowser)
      return
    try {
      result.data.value = await fetcher()
    }
    catch (error) {
      // 받아 오지 못하면 빌드 때 내용을 그대로 둔다.
      console.error(`refresh ${key} failed`, error)
    }
  })

  return await result
}
