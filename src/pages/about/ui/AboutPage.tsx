import { SectionTitle } from '@/shared/ui'

export function AboutPage() {
  return (
    <section className="about" aria-label="О магазине">
      <SectionTitle>О магазине</SectionTitle>
      <p>
        Mini Shop — демо-приложение для Task 3. Каталог и корзина живут в
        Zustand-сторе, тема — в React Context. Корзина сохраняется в
        localStorage и не сбрасывается при переходах между разделами.
      </p>
    </section>
  )
}
