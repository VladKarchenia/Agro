import type { Product, ProductSpec, SubcategoryData } from './types'

// Общие помощники для пластиковых распределительных корпусов: характеристики в едином порядке, сборка
// товара, повторяющиеся тексты. Бренд, производитель и страна умышленно не указываем (решение заказчика).
// Степень защиты везде как в названии подкатегории (решение заказчика): у источников есть расхождения.

export const BOX_CATEGORY = 'korpusa-raspredelitelnye-plastikovye'

export interface BoxSpecInput {
  /** Например «Навесной распределительный корпус» */
  kind: string
  /** Количество модулей (мест под модульные устройства) */
  modules?: number
  /** Степень защиты, число после IP */
  ip: number
  /** «Навесной», «Встраиваемый» */
  mounting?: string
  material?: string
  bodyColor?: string
  door?: string
  /** «Встроенная», «Съёмная» */
  dinRail?: string
  /** «от −15 до +60 °С» */
  operatingTemperature?: string
  /** «5 лет» */
  warranty?: string
  /** «10 лет» */
  lifetime?: string
  /** Предельный ток, «до 100 А» */
  ratedCurrent?: string
  /** «208×221×90 мм» */
  size?: string
  /** Подпись размеров, если порядок осей в источнике не подтверждён */
  sizeLabel?: string
}

/** Характеристики корпуса в едином порядке. Незаданные значения в список не попадают */
export function boxSpecs(input: BoxSpecInput): ProductSpec[] {
  const specs: (ProductSpec | undefined)[] = [
    { name: 'Тип', value: input.kind },
    input.modules === undefined
      ? undefined
      : { name: 'Количество модулей', value: String(input.modules) },
    { name: 'Степень защиты', value: `IP${input.ip}` },
    input.mounting ? { name: 'Способ монтажа', value: input.mounting } : undefined,
    input.material ? { name: 'Материал корпуса', value: input.material } : undefined,
    input.bodyColor ? { name: 'Цвет корпуса', value: input.bodyColor } : undefined,
    input.door ? { name: 'Дверь', value: input.door } : undefined,
    input.dinRail ? { name: 'DIN-рейка', value: input.dinRail } : undefined,
    input.ratedCurrent ? { name: 'Номинальный ток', value: input.ratedCurrent } : undefined,
    input.operatingTemperature
      ? { name: 'Температура эксплуатации', value: input.operatingTemperature }
      : undefined,
    input.warranty ? { name: 'Гарантийный срок', value: input.warranty } : undefined,
    input.lifetime ? { name: 'Срок службы', value: input.lifetime } : undefined,
    input.size
      ? { name: input.sizeLabel ?? 'Габаритные размеры (Ш×В×Г)', value: input.size }
      : undefined,
  ]
  return specs.filter((spec): spec is ProductSpec => Boolean(spec))
}

/** «12 модулей», «24 модуля» */
export function modulesText(count: number) {
  const few = [2, 3, 4].includes(count % 10) && ![12, 13, 14].includes(count % 100)
  return `${count} ${few ? 'модуля' : 'модулей'}`
}

/** «208×221×90 мм» */
export const boxSize = (...sides: number[]) => `${sides.join('×')} мм`

export interface BoxInput {
  subcategory: SubcategoryData['subcategory']
  slug: string
  name: string
  /** До ~70 знаков: название, описание и фраза про цену должны уложиться в мета-описание */
  summary: string
  description: string[]
  specs: BoxSpecInput
  /** Страница, по которой проверены факты */
  sourceUrl: string
}

export function boxProduct(input: BoxInput): Product {
  return {
    slug: input.slug,
    categorySlug: input.subcategory.categorySlug,
    subcategorySlug: input.subcategory.slug,
    name: input.name,
    summary: input.summary,
    description: input.description,
    specs: boxSpecs(input.specs),
    price: null,
    sourceUrl: input.sourceUrl,
  }
}

export const BOX_PRICE_FAQ = {
  question: 'Почему на сайте нет цены?',
  answer:
    'Цены на сайте не публикуются, у каждого товара указано «Цена по запросу». Добавьте нужные позиции в корзину и отправьте заявку, менеджер свяжется с вами.',
}

/** Что такое «модуль» корпуса: полезно при выборе размера */
export const MODULE_NOTE =
  'Модуль — ширина одного модульного устройства (автоматического выключателя, УЗО) на DIN-рейке, около 18 мм. Количество модулей корпуса показывает, сколько таких устройств в нём поместится.'

export const IP30_NOTE =
  'Степень защиты IP30 означает защиту от попадания твёрдых предметов крупнее 2,5 мм, но не от воды: корпус рассчитан на установку в сухих помещениях.'
export const IP41_NOTE =
  'Степень защиты IP41 означает защиту от попадания твёрдых предметов крупнее 1 мм и от вертикально падающих капель воды: корпус рассчитан на установку в помещениях.'
export const IP65_NOTE =
  'Степень защиты IP65 означает полную защиту от пыли и от струй воды: корпус подходит для пыльных и влажных помещений.'
