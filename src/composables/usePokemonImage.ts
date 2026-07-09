import { ref, watch, type Ref } from 'vue'
import { getPokemonGifByName, getPokemonImage } from '@/utils/pokemon'

export function usePokemonImage(name: Ref<string>, id: Ref<number>) {
  const image = ref('')
  const isLoading = ref(true)

  let usingFallback = false

  function updateImage() {
    usingFallback = false
    isLoading.value = true
    image.value = getPokemonGifByName(name.value)
  }

  function handleError() {
    if (usingFallback) {
      isLoading.value = false
      return
    }

    usingFallback = true
    image.value = getPokemonImage(id.value)
  }

  function handleLoad() {
    isLoading.value = false
  }

  watch([name, id], updateImage, {
    immediate: true,
  })

  return {
    image,
    isLoading,
    handleError,
    handleLoad,
  }
}
