import { useI18n } from '@/shared/i18n'
import { SectionTitle } from '@/shared/ui'

export function AboutPage() {
  const { t } = useI18n()

  return (
    <section className="about" aria-label={t('about.aria')}>
      <SectionTitle>{t('about.title')}</SectionTitle>
      <p>{t('about.text')}</p>
    </section>
  )
}
