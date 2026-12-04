import {
  BOX_PRICE_FAQ,
  DISTRIBUTION_USE,
  EMBEDDED_SIZE_NOTE,
  GROUP_DISTRIBUTION,
  IP31_NOTE,
  METAL_BOX_CATEGORY,
  MODULE_NOTE,
  metalBoxProduct,
  modulesText,
} from '../metal-box-builders'
import type { SubcategoryData } from '../types'

// Факты о корпусах: страницы elswi.by (см. sourceUrl). Производитель, бренд и страна источником названы,
// на сайте скрыты по решению заказчика.
// У ЩРв-48 и ЩРв-54 в таблице продавца нет числа DIN-реек и одного из лицевых габаритов: эти значения не указаны.
const subcategory: SubcategoryData['subcategory'] = {
  slug: 'korpusa-shchrv-ip31',
  categorySlug: METAL_BOX_CATEGORY,
  group: GROUP_DISTRIBUTION,
  title: 'Корпуса ЩРв IP31',
  description: 'Встраиваемые металлические распределительные корпуса ЩРв на 12–54 модуля, IP31',
  seoTitle: 'Корпуса ЩРв IP31 в Беларуси: встраиваемые на 12–54 модуля',
  seoDescription:
    'Встраиваемые металлические распределительные корпуса ЩРв на 12, 18, 24, 36, 48 и 54 модуля, IP31: размеры встраиваемой части, характеристики. Цена по запросу.',
  intro: [
    'ЩРв — встраиваемые металлические распределительные корпуса (щиты) для модульных устройств: автоматических выключателей, УЗО и другой аппаратуры. Корпус монтируется в стену, снаружи остаётся лицевая часть с дверью. Покрытие — полиэфирная порошковая краска RAL 7035, степень защиты IP31 — для установки в помещениях.',
    'В каталоге шесть типоразмеров на 12, 18, 24, 36, 48 и 54 модуля. Ниже — расшифровка обозначений, параметры, советы по выбору и список моделей для заказа.',
  ],
  sections: [
    {
      heading: 'Расшифровка обозначений',
      items: [
        '«Щ» — щит;',
        '«Р» — распределительный;',
        '«в» — встраиваемый;',
        'число после обозначения (12, 18, 24, 36, 48, 54) — номинальное количество модулей устанавливаемой аппаратуры;',
        '«IP31» — степень защиты.',
      ],
    },
    {
      heading: 'Где применяют корпуса ЩРв',
      paragraphs: [
        'По описанию каталога, щиты применяют в осветительных и силовых установках производственных, общественных, административных и других подобных зданий для приёма и распределения электроэнергии и защиты линий от перегрузок и коротких замыканий.',
        'Встраиваемый корпус выбирают, когда нужен аккуратный щит без выступающей коробки: основная часть корпуса скрыта в стене.',
        IP31_NOTE,
      ],
    },
    {
      heading: 'Основные параметры',
      paragraphs: ['Значения указаны по данным каталога.'],
      items: [
        'количество модулей: 12, 18, 24, 36, 48 и 54;',
        'монтаж: встраиваемый; DIN-реек: одна на 12 модулей, две на 18 и 24, три на 36 (для 48 и 54 модулей в каталоге не указано);',
        'покрытие: полиэфирная порошковая краска RAL 7035; толщина металла 0,8 мм;',
        'замок: защёлка 20 мм 90°; дверь открывается вправо, её можно перевесить;',
        'нулевая шина и DIN-рейка: оцинкованные;',
        'климатическое исполнение: УХЛ3;',
        'размеры встраиваемой части (высота × ширина × глубина): от 220×300×120 мм (12 модулей) до 610×300×120 мм (48 модулей), у корпуса на 54 модуля — 480×400×120 мм.',
      ],
    },
    {
      heading: 'Как выбрать корпус ЩРв',
      paragraphs: [
        'Если не уверены в выборе, оформите заявку: менеджер свяжется с вами и уточнит детали. Основные критерии выбора:',
        MODULE_NOTE,
      ],
      items: [
        'Число модулей. Сложите модули всех устройств и добавьте запас на расширение: в каталоге корпуса на 12, 18, 24, 36, 48 и 54 модуля.',
        `Размер ниши. Сверьте размеры встраиваемой части с местом в стене. ${EMBEDDED_SIZE_NOTE}`,
      ],
    },
  ],
  faq: [
    {
      question: 'Чем встраиваемый корпус ЩРв отличается от навесного ЩРн?',
      answer:
        'ЩРв монтируют в стену, а ЩРн крепят на её поверхность. Назначение у корпусов одинаковое: размещение модульной аппаратуры.',
    },
    {
      question: 'Что означают размеры в названии каталога?',
      answer: EMBEDDED_SIZE_NOTE,
    },
    {
      question: 'Подходит ли корпус для влажных помещений?',
      answer: `${IP31_NOTE} Для влажных и запылённых помещений выбирайте корпуса с более высокой степенью защиты, например IP54.`,
    },
    BOX_PRICE_FAQ,
  ],
  sources: [
    'https://elswi.by/korpusa-metallicheskie/korpusa-raspredelitelnye/shchrv-ip31/',
    'https://elswi.by/korpusa-metallicheskie/korpusa-raspredelitelnye/shchrv-ip31/schit-raspredelitelnyy-vstroennyy-schrv-54-vstraivaemaya-chast-480h400h120-ip31-drogol/',
  ],
}

const SOURCE =
  'https://elswi.by/korpusa-metallicheskie/korpusa-raspredelitelnye/shchrv-ip31/schit-raspredelitelnyy-vstroennyy-schrv'

interface Model {
  modules: number
  /** Встраиваемая часть, В×Ш×Г */
  size: [number, number, number]
  /** По лицевой стороне, В×Ш */
  outer?: [number, number]
  dinRails?: number
  /** Хвост адреса на elswi.by после общей части */
  tail: string
}

const MODELS: Model[] = [
  {
    modules: 12,
    size: [220, 300, 120],
    outer: [260, 340],
    dinRails: 1,
    tail: '-12-vstraivaemaya-chast-220h300h120-ip31-drogol/',
  },
  {
    modules: 18,
    size: [350, 245, 120],
    outer: [390, 285],
    dinRails: 2,
    tail: '-18-vstraivaemaya-chast-350h245h120-ip31-drogol/',
  },
  {
    modules: 24,
    size: [350, 300, 120],
    outer: [390, 340],
    dinRails: 2,
    tail: '-24-vstraivaemaya-chast350h300h120-ip31-drogol/',
  },
  {
    modules: 36,
    size: [480, 300, 120],
    outer: [520, 340],
    dinRails: 3,
    tail: '-36-vstraivaemaya-chast-480h300h120-ip31-drogol/',
  },
  {
    modules: 48,
    size: [610, 300, 120],
    tail: '-48-vstraivaemaya-chast-610h300h120-ip31-drogol/',
  },
  {
    modules: 54,
    size: [480, 400, 120],
    tail: '-54-vstraivaemaya-chast-480h400h120-ip31-drogol/',
  },
]

export const boxesMetalShchrvData: SubcategoryData = {
  subcategory,
  products: MODELS.map((model) => {
    const name = `Корпус ЩРв-${model.modules} IP31`
    const sizeText = `${model.size.join('×')} мм`
    const outerText = model.outer ? `, по лицевой стороне — ${model.outer.join('×')} мм` : ''
    const dinText = model.dinRails ? ` DIN-реек — ${model.dinRails},` : ''
    return metalBoxProduct({
      subcategory,
      slug: `korpus-shchrv-${model.modules}-ip31`,
      name,
      summary: `Встраиваемый щит на ${modulesText(model.modules)}, встраиваемая часть ${sizeText}, IP31.`,
      description: [
        `${name} — встраиваемый металлический распределительный щит на ${modulesText(model.modules)}. Покрытие — полиэфирная порошковая краска RAL 7035, степень защиты — IP31.`,
        `Размеры встраиваемой части — ${sizeText}${outerText}. Толщина металла — 0,8 мм,${dinText} дверь открывается вправо, её можно перевесить.`,
        DISTRIBUTION_USE,
      ],
      specs: {
        kind: 'Встраиваемый распределительный щит',
        modules: model.modules,
        ip: 31,
        mounting: 'Встраиваемый',
        thickness: '0,8 мм',
        size: model.size,
        outerSize: model.outer,
        dinRails: model.dinRails ? `${model.dinRails} шт.` : undefined,
        dinRailMaterial: 'Оцинкованная, 1 мм',
        neutralBus: 'Оцинкованная, 1 мм',
        lock: 'Защёлка 20 мм, 90°',
        hinges: 'Заклёпка 5×16, пластиковая втулка',
        doorSide: 'Правая',
        rehangDoor: 'Да',
        cableEntries: 'Прямоугольное, 60×135 мм',
        climate: 'УХЛ3',
        warranty: '12 месяцев',
      },
      sourceUrl: `${SOURCE}${model.tail}`,
    })
  }),
}
