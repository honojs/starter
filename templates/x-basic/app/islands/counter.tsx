import { signal } from 'hono/jsx/signal'

export default function Counter() {
  const count = signal(0)
  return (
    <div>
      <p class="py-2 text-2xl">{count}</p>
      <button
        class="px-4 py-2 bg-orange-400 text-white rounded cursor-pointer"
        onClick={() => count.value++}
      >
        Increment
      </button>
    </div>
  )
}
