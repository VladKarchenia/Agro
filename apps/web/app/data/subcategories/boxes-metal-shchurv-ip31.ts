import {
  BOX_PRICE_FAQ,
  EMBEDDED_SIZE_NOTE,
  GROUP_METERING,
  IP31_NOTE,
  METAL_BOX_CATEGORY,
  METERING_USE,
  MODULE_NOTE,
  metalBoxProduct,
  modulesText,
} from '../metal-box-builders'
import type { SubcategoryData } from '../types'

// Факты о корпусах: страницы elswi.by (см. sourceUrl). Производитель, бренд и страна источником названы,
// на сайте скрыты по решению заказчика. В каталог взяты типоразмеры до 3/24 включительно (решение заказчика).
const subcategory: SubcategoryData['subcategory'] = {
  slug: 'korpusa-shchurv-ip31',
  categorySlug: METAL_BOX_CATEGORY,
  group: GROUP_METERING,
  title: 'Корпуса ЩУРв IP31',
  description: 'Встраиваемые металлические корпуса учёта ЩУРв на 12 и 24 модуля, IP31',
  seoTitle: 'Корпуса учёта ЩУРв IP31 в Беларуси: встраиваемые, 1/12–3/24',
  seoDescription:
    'Встраиваемые металлические учётно-распределительные корпуса ЩУРв 1/12, 3/12 и 3/24 под однофазные и трёхфазные счётчики, IP31: размеры, характеристики. Цена по запросу.',
  intro: [
    'ЩУРв — встраиваемые металлические учётно-распределительные корпуса (щиты учёта): в них размещают счётчик электроэнергии и модульную аппаратуру защиты. Корпус монтируется в стену, снаружи остаётся лицевая часть с дверью. Покрытие — полиэфирная порошковая краска RAL 7035, степень защиты IP31 — для установки в помещениях, предусмотрено место под пломбу.',
    'В каталоге три типоразмера: 1/12, 3/12 и 3/24. Ниже — расшифровка обозначений, параметры, советы по выбору и список моделей для заказа.',
  ],
  sections: [
    {
      heading: 'Расшифровка обозначений',
      items: [
        '«Щ» — щит;',
        '«У» — учётный; «Р» — распределительный;',
        '«в» — встраиваемый;',
        'первая цифра типоразмера — тип счётчика: «1» — однофазный, «3» — трёхфазный;',
        'вторая цифра типоразмера — номинальное количество модулей: «12» или «24»;',
        '«IP31» — степень защиты.',
      ],
    },
    {
      heading: 'Где применяют корпуса ЩУРв',
      paragraphs: [
        'По описанию каталога, щиты предназначены для сборки щитков распределения и учёта электроэнергии при напряжении 380/220 В частотой 50–60 Гц с использованием одно- и трёхфазных счётчиков прямого включения и модульной аппаратуры защиты от токов перегрузки и короткого замыкания. Их применяют в осветительных и силовых установках производственных, общественных, административных и других зданий.',
        'Встраиваемый корпус выбирают, когда нужен аккуратный щит без выступающей коробки: основная часть корпуса скрыта в стене.',
        IP31_NOTE,
      ],
    },
    {
      heading: 'Основные параметры',
      paragraphs: ['Значения указаны по данным каталога.'],
      items: [
        'типоразмеры: 1/12 (однофазный счётчик, 12 модулей), 3/12 (трёхфазный, 12 модулей), 3/24 (трёхфазный, 24 модуля);',
        'монтаж: встраиваемый; DIN-реек одна у 12-модульных и две у 24-модульных корпусов;',
        'покрытие: полиэфирная порошковая краска RAL 7035; толщина металла 0,8 мм;',
        'замок: защёлка 20 мм 90°; дверь открывается вправо;',
        'под пломбу предусмотрено 2 модуля у типоразмера 1/12 и 3 модуля у 3/12 и 3/24;',
        'размеры встраиваемой части (высота × ширина × глубина): 400×300×140 мм (1/12), 500×300×160 мм (3/12), 500×400×160 мм (3/24).',
      ],
    },
    {
      heading: 'Как выбрать корпус ЩУРв',
      paragraphs: [
        'Если не уверены в выборе, оформите заявку: менеджер свяжется с вами и уточнит детали. Основные критерии выбора:',
        MODULE_NOTE,
      ],
      items: [
        'Счётчик. Для однофазного счётчика подходит типоразмер 1/12, для трёхфазного — 3/12 и 3/24.',
        'Число модулей. Сложите модули всех устройств, которые будут стоять рядом со счётчиком, и добавьте запас на расширение: 12 или 24 модуля.',
        `Размер ниши. Сверьте размеры встраиваемой части с местом в стене. ${EMBEDDED_SIZE_NOTE}`,
      ],
    },
  ],
  faq: [
    {
      question: 'Какой счётчик можно установить в корпус ЩУРв?',
      answer:
        'По данным каталога, типоразмер 1/12 рассчитан на однофазный счётчик (панель 160×170 мм), а 3/12 и 3/24 — на трёхфазный (панель 250×170 мм).',
    },
    {
      question: 'Можно ли опломбировать корпус?',
      answer:
        'Да, у всех моделей раздела предусмотрены модули под пломбу: 2 у типоразмера 1/12 и 3 у типоразмеров 3/12 и 3/24.',
    },
    {
      question: 'Что означают размеры «встраиваемой части»?',
      answer: EMBEDDED_SIZE_NOTE,
    },
    BOX_PRICE_FAQ,
  ],
  sources: [
    'https://elswi.by/korpusa-metallicheskie/korpusa-ucheta/shchurv-ip31/',
    'https://elswi.by/korpusa-metallicheskie/korpusa-ucheta/shchurv-ip31/schit-uchetno-raspredelitelnyy-schurv-1-12-vstraivaemaya-chast-400h300h140-ip31-drogol/',
  ],
}

const SOURCE =
  'https://elswi.by/korpusa-metallicheskie/korpusa-ucheta/shchurv-ip31/schit-uchetno-raspredelitelnyy-schurv'

interface Model {
  /** 1 — однофазный счётчик, 3 — трёхфазный */
  phases: 1 | 3
  modules: 12 | 24
  /** Встраиваемая часть, В×Ш×Г */
  size: [number, number, number]
  /** По лицевой стороне, В×Ш */
  outer: [number, number]
  dinRails: number
  sealModules: number
  panel: string
}

const MODELS: Model[] = [
  {
    phases: 1,
    modules: 12,
    size: [400, 300, 140],
    outer: [440, 340],
    dinRails: 1,
    sealModules: 2,
    panel: 'Панель 160×170 мм',
  },
  {
    phases: 3,
    modules: 12,
    size: [500, 300, 160],
    outer: [540, 340],
    dinRails: 1,
    sealModules: 3,
    panel: 'Панель 250×170 мм',
  },
  {
    phases: 3,
    modules: 24,
    size: [500, 400, 160],
    outer: [540, 440],
    dinRails: 2,
    sealModules: 3,
    panel: 'Панель 250×170 мм',
  },
]

export const boxesMetalShchurvData: SubcategoryData = {
  subcategory,
  products: MODELS.map((model) => {
    const type = `${model.phases}/${model.modules}`
    const name = `Корпус ЩУРв-${type} IP31`
    const sizeText = `${model.size.join('×')} мм`
    const meter = model.phases === 1 ? 'однофазный' : 'трёхфазный'
    return metalBoxProduct({
      subcategory,
      slug: `korpus-shchurv-${model.phases}-${model.modules}-ip31`,
      name,
      summary: `Встраиваемый щит учёта ${type}, встраиваемая часть ${sizeText}, IP31.`,
      description: [
        `${name} — встраиваемый металлический учётно-распределительный щит на ${modulesText(model.modules)} под ${meter} счётчик. Покрытие — полиэфирная порошковая краска RAL 7035, степень защиты — IP31.`,
        `Размеры встраиваемой части — ${sizeText}, по лицевой стороне — ${model.outer.join('×')} мм. Толщина металла — 0,8 мм, DIN-реек — ${model.dinRails}, под пломбу предусмотрено модулей — ${model.sealModules}.`,
        METERING_USE,
      ],
      specs: {
        kind: 'Встраиваемый учётно-распределительный щит',
        modules: model.modules,
        ip: 31,
        mounting: 'Встраиваемый',
        thickness: '0,8 мм',
        size: model.size,
        outerSize: model.outer,
        dinRails: `${model.dinRails} шт.`,
        dinRailMaterial: 'Оцинкованная, 1 мм',
        meterType: `(${model.phases}) ${meter}`,
        meterPanel: model.panel,
        sealModules: `${model.sealModules} шт.`,
        lock: 'Защёлка 20 мм, 90°',
        doorSide: 'Правая',
        cableEntries: 'Прямоугольное, 60×135 мм',
        warranty: '12 месяцев',
      },
      sourceUrl: `${SOURCE}-${model.phases}-${model.modules}-vstraivaemaya-chast-${model.size.join('h')}-ip31-drogol/`,
    })
  }),
}
