import {
  BOX_CATEGORY,
  BOX_PRICE_FAQ,
  boxProduct,
  boxSize,
  IP41_NOTE,
  MODULE_NOTE,
  modulesText,
} from '../box-builders'
import type { SubcategoryData } from '../types'

// Факты о корпусах: страницы ankron.by и elos-by.com (см. sourceUrl). Бренды источниками названы, на сайте
// скрыты по решению заказчика. Степень защиты — как в названии подкатегории (IP41): у ankron в таблице
// степень защиты пуста, а в названиях IP51 (см. docs/specs/content.md).
const subcategory: SubcategoryData['subcategory'] = {
  slug: 'korpusa-shchrn-p-ip41',
  categorySlug: BOX_CATEGORY,
  title: 'Корпуса ЩРН-П IP41',
  description: 'Навесные пластиковые корпуса ЩРН-П на 4–36 модулей для модульных устройств',
  seoTitle: 'Корпуса ЩРН-П IP41 в Беларуси: навесные на 4–36 модулей',
  seoDescription:
    'Навесные пластиковые корпуса ЩРН-П на 4, 6, 8, 10, 12, 15, 18, 24 и 36 модулей, IP41: размеры, характеристики, советы по выбору. Цена по запросу.',
  intro: [
    'ЩРН-П — навесные пластиковые корпуса (щитки) для модульных устройств: автоматических выключателей, УЗО, дифференциальных автоматов. Корпус крепится на поверхность стены, степень защиты IP41 — для установки в помещениях. В каталоге 14 моделей на 4–36 модулей: пять с чёрной прозрачной дверью и девять из АБС-пластика с рабочим диапазоном температур от −15 до +60 °С.',
    'Ниже — расшифровка обозначений, параметры, советы по выбору и список моделей для заказа.',
  ],
  sections: [
    {
      heading: 'Расшифровка обозначений',
      items: [
        '«ЩРН-П» — щиток распределительный навесной пластиковый;',
        'число после обозначения (4, 6, 8, …, 36) — количество модулей;',
        '«без шин» в названии — корпус без шин в комплекте;',
        '«с чёрной прозрачной дверью» — дверь из тонированного прозрачного пластика: аппараты под ней видны, не открывая корпус;',
        '«IP41» — степень защиты от пыли и воды.',
      ],
    },
    {
      heading: 'Где применяют корпуса ЩРН-П',
      paragraphs: [
        'По данным каталогов, корпуса предназначены для размещения модульных устройств и защиты сетей до 400 В от перегрузки и короткого замыкания, а людей от поражения электрическим током. Их применяют в гражданском строительстве, частных домах, на промышленных, инфраструктурных и спортивных объектах.',
        'Корпус крепится на поверхность, кабели вводятся через отверстия в корпусе. Пластик не поддерживает горение.',
        IP41_NOTE,
      ],
    },
    {
      heading: 'Основные параметры',
      paragraphs: ['Значения указаны по данным каталогов.'],
      items: [
        'количество модулей: 4, 6, 8, 10, 12, 15, 18, 24 и 36;',
        'монтаж: навесной;',
        'степень защиты: IP41;',
        'модели из АБС-пластика (на 4–36 модулей без указания двери): рабочая температура от −15 до +60 °С;',
        'DIN-рейка: съёмная (у модели на 24 модуля без шин не указана);',
        'модели с дверью: корпус белый, дверь прозрачная чёрная, гарантия 5 лет, срок службы 10 лет;',
        'габаритные размеры (ширина × высота × глубина): от 113×199×95 мм (4 модуля) до 326×271×99 мм (24 модуля) и до 270×460×100 мм (36 модулей с дверью).',
      ],
    },
    {
      heading: 'Как выбрать корпус ЩРН-П',
      paragraphs: [
        'Если не уверены в выборе, оформите заявку: менеджер свяжется с вами и уточнит детали. Основные критерии выбора:',
        MODULE_NOTE,
      ],
      items: [
        'Число модулей. Сложите модули всех устройств и добавьте запас на расширение: корпуса выпускаются на 4, 6, 8, 10, 12, 15, 18, 24 и 36 модулей.',
        'Дверь. Для наблюдения за устройствами без открывания выбирайте модели с чёрной прозрачной дверью.',
        'Размеры. Сверьте габариты с местом установки: у моделей из АБС-пластика на 4–15 модулей высота 199 мм, у остальных больше.',
        'Условия. Степень защиты IP41 рассчитана на помещения; для сырых и пыльных мест выбирайте корпуса с более высокой степенью защиты.',
      ],
    },
  ],
  faq: [
    {
      question: 'Чем навесной корпус ЩРН-П отличается от встраиваемого ЩРВ-П?',
      answer:
        'ЩРН-П крепится на поверхность стены, ЩРВ-П устанавливается в нишу. Количество модулей и принцип работы одинаковые, различается способ монтажа.',
    },
    {
      question: 'Что значит «без шин»?',
      answer:
        'Так названа модель ЩРН-П-24: она поставляется без шин. Если нужны шины, уточняйте комплектацию у менеджера.',
    },
    {
      question: 'Подходят ли корпуса для влажных помещений?',
      answer: IP41_NOTE,
    },
    {
      question: 'Как подобрать корпус по числу автоматов?',
      answer:
        'Один автоматический выключатель занимает один модуль на DIN-рейке (однополюсный) или несколько (многополюсный, УЗО). Сложите модули всех устройств и добавьте запас.',
    },
    BOX_PRICE_FAQ,
  ],
  sources: [
    'https://ankron.by/catalog/korpusa-plastikovye/korpusa-nakladnye/',
    'https://elos-by.com/catalog/shchitki-i-boksy/plastikovye-korpusa/boks-shchrn-p-04-simple-ip41-era/',
  ],
}

const ANKRON = 'https://ankron.by/catalog/korpusa-plastikovye/korpusa-nakladnye'
const ELOS = 'https://elos-by.com/catalog/shchitki-i-boksy/plastikovye-korpusa'

interface DoorModel {
  modules: number
  /** Ширина, высота, глубина, мм */
  size: [number, number, number]
  sourceId: string
}

const DOOR_MODELS: DoorModel[] = [
  { modules: 8, size: [184, 200, 95], sourceId: '965600' },
  { modules: 12, size: [256, 200, 95], sourceId: '872208' },
  { modules: 18, size: [360, 220, 100], sourceId: '873587' },
  { modules: 24, size: [270, 328, 100], sourceId: '965780' },
  { modules: 36, size: [270, 460, 100], sourceId: '848177' },
]

interface PlainModel {
  modules: number
  /** Ширина, высота, глубина, мм; у модели на 36 модулей источник размеров не называет */
  size?: [number, number, number]
  /** Часть адреса источника */
  sourcePath: string
  withoutBuses?: boolean
}

const PLAIN_MODELS: PlainModel[] = [
  { modules: 4, size: [113, 199, 95], sourcePath: 'boks-shchrn-p-04-simple-ip41-era' },
  { modules: 6, size: [148, 199, 95], sourcePath: 'boks-shchrn-p-06-simple-ip41-era' },
  { modules: 8, size: [185, 199, 95], sourcePath: 'boks-shchrn-p-08-simple-ip41-era' },
  { modules: 10, size: [219, 199, 95], sourcePath: 'boks-shchrn-p-10-simple-ip41-era' },
  { modules: 12, size: [255, 199, 95], sourcePath: 'boks-shchrn-p-12-simple-ip41-era' },
  { modules: 15, size: [310, 199, 95], sourcePath: 'boks-shchrn-p-15-simple-ip41-era' },
  { modules: 18, size: [361, 220, 99], sourcePath: 'boks-shchrn-p-18-simple-ip41-era' },
  {
    modules: 24,
    size: [326, 271, 99],
    sourcePath: 'boks-shchrn-p-24-simple-ip41-bez-shin-era',
    withoutBuses: true,
  },
  { modules: 36, sourcePath: 'boks-shchrn-p-36-simple-ip41-era' },
]

const USE =
  'Корпус предназначен для размещения модульных устройств и защиты сетей до 400 В от перегрузки и короткого замыкания; применяется в гражданском строительстве, частных домах, на промышленных, инфраструктурных и спортивных объектах.'

export const boxesShchrnPData: SubcategoryData = {
  subcategory,
  products: [
    ...PLAIN_MODELS.map((model) => {
      const name = `Корпус ЩРН-П-${model.modules}${model.withoutBuses ? ' без шин' : ''}`
      const size = model.size ? boxSize(...model.size) : undefined
      return boxProduct({
        subcategory,
        slug: `korpus-shchrn-p-${model.modules}-ip41`,
        name,
        summary: `Навесной корпус на ${modulesText(model.modules)}, IP41${size ? `, ${size}` : ''}.`,
        description: [
          `${name} — навесной пластиковый корпус для модульных устройств на ${modulesText(model.modules)} из АБС-пластика. Степень защиты — IP41, рабочая температура — от −15 до +60 °С.${size ? ` Габаритные размеры (ширина × высота × глубина) — ${size}.` : ''}`,
          USE,
          `Кабели вводятся через отверстия в корпусе, пластик не поддерживает горение.${model.withoutBuses ? ' Модель поставляется без шин.' : model.modules === 36 ? '' : ' DIN-рейка съёмная, крепится винтами.'}`,
        ],
        specs: {
          kind: 'Навесной распределительный корпус',
          modules: model.modules,
          ip: 41,
          mounting: 'Навесной',
          material: 'АБС-пластик',
          dinRail: model.withoutBuses || model.modules === 36 ? undefined : 'Съёмная',
          operatingTemperature: model.modules === 36 ? undefined : 'от −15 до +60 °С',
          size,
        },
        sourceUrl: `${ELOS}/${model.sourcePath}/`,
      })
    }),
    ...DOOR_MODELS.map((model) => {
      const name = `Корпус ЩРН-П-${model.modules} с чёрной прозрачной дверью`
      const size = boxSize(...model.size)
      return boxProduct({
        subcategory,
        slug: `korpus-shchrn-p-${model.modules}-s-dveryu`,
        name,
        summary: `Навесной корпус на ${modulesText(model.modules)} с дверью, IP41, ${size}.`,
        description: [
          `${name} — навесной пластиковый корпус для модульных устройств на ${modulesText(model.modules)}. Корпус белый, дверь прозрачная чёрная, степень защиты — IP41. Габаритные размеры (ширина × высота × глубина) — ${size}.`,
          'По данным каталога, корпус используют в осветительных сетях для установки модульных устройств: автоматических выключателей, УЗО, дифференциальных автоматов, таймеров и устройств управления освещением.',
          'Гарантийный срок эксплуатации — 5 лет, срок службы — 10 лет.',
        ],
        specs: {
          kind: 'Навесной распределительный корпус',
          modules: model.modules,
          ip: 41,
          mounting: 'Навесной',
          bodyColor: 'Белый',
          door: 'Прозрачная чёрная',
          warranty: '5 лет',
          lifetime: '10 лет',
          size,
        },
        sourceUrl: `${ANKRON}/${model.sourceId}/`,
      })
    }),
  ],
}
