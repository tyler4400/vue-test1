import { ref, onUnmounted, onMounted } from 'vue'

/**
 * $END$
 * @author tylerzzheng
 */
export const useMouse = () => {
  const x = ref<number>()
  const y = ref<number>()

  const update = (ev: MouseEvent) => {
    x.value = ev.pageX
    y.value = ev.pageY
  }

  onMounted(() => window.addEventListener('mousemove', update))
  onUnmounted(() => window.removeEventListener('mousemove', update))

  return { x, y }
}
