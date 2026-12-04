import { MODULE_NOTE } from './box-builders'
import type { Product, ProductSpec, SubcategoryData } from './types'

// Общие помощники для металлических корпусов (распределительных и учёта): характеристики в едином порядке,
// сборка товара, повторяющиеся тексты. Бренд, производитель и страна умышленно не указываем (решение
// заказчика, как у ламп, светильников и пластиковых корпусов). Факты взяты со страниц elswi.by.

export const METAL_BOX_CATEGORY = 'korpusa-metallicheskie'

export const GROUP_DISTRIBUTION = 'Корпуса распределительные'
export const GROUP_METERING = 'Корпуса учёта'

export interface MetalSpecInput {
  /** Например «Навесной распределительный щит» */
  kind: string
  modules: number
  ip: 31 | 54
  /** «Навесной», «Встраиваемый» */
  mounting: 'Навесной' | 'Встраиваемый'
  /** «0,8 мм» */
  thickness?: string
  /** Размеры встраиваемой части или корпуса, В×Ш×Г */
  size: [number, number, number]
  /** Габариты встраиваемого щита по лицевой стороне, В×Ш */
  outerSize?: [number, number]
  dinRails?: string
  dinRailMaterial?: string
  neutralBus?: string
  lock?: string
  /** Сторона открывания двери, как в источнике */
  doorSide?: string
  rehangDoor?: 'Да' | 'Нет'
  maxDoorAngle?: string
  cableEntries?: string
  climate?: string
  /** Для щитов учёта: «(1) однофазный», «(3) трёхфазный» */
  meterType?: string
  meterPanel?: string
  sealModules?: string
  hinges?: string
  warranty?: string
}

/** «220×300×120 мм» */
export const metalSize = (...sides: number[]) => `${sides.join('×')} мм`

/** Характеристики корпуса в едином порядке. Незаданные значения в список не попадают */
export function metalBoxSpecs(input: MetalSpecInput): ProductSpec[] {
  const embedded = input.mounting === 'Встраиваемый'
  const specs: (ProductSpec | undefined)[] = [
    { name: 'Тип', value: input.kind },
    { name: 'Количество модулей', value: String(input.modules) },
    { name: 'Степень защиты', value: `IP${input.ip}` },
    { name: 'Способ монтажа', value: input.mounting },
    { name: 'Материал корпуса', value: 'Металл' },
    { name: 'Покрытие', value: 'Полиэфирная порошковая краска, RAL 7035' },
    input.thickness ? { name: 'Толщина металла', value: input.thickness } : undefined,
    input.dinRails ? { name: 'Количество DIN-реек', value: input.dinRails } : undefined,
    input.dinRailMaterial
      ? { name: 'Материал DIN-рейки', value: input.dinRailMaterial }
      : undefined,
    input.neutralBus ? { name: 'Материал нулевой шины', value: input.neutralBus } : undefined,
    input.meterType ? { name: 'Тип счётчика', value: input.meterType } : undefined,
    input.meterPanel ? { name: 'Крепление счётчика', value: input.meterPanel } : undefined,
    input.sealModules ? { name: 'Модулей под пломбу', value: input.sealModules } : undefined,
    input.lock ? { name: 'Замок', value: input.lock } : undefined,
    input.hinges ? { name: 'Петли', value: input.hinges } : undefined,
    input.doorSide ? { name: 'Сторона открывания двери', value: input.doorSide } : undefined,
    input.rehangDoor ? { name: 'Можно перевесить дверь', value: input.rehangDoor } : undefined,
    input.maxDoorAngle
      ? { name: 'Максимальный угол открытия двери', value: input.maxDoorAngle }
      : undefined,
    input.cableEntries ? { name: 'Вводные отверстия', value: input.cableEntries } : undefined,
    input.climate ? { name: 'Климатическое исполнение', value: input.climate } : undefined,
    input.warranty ? { name: 'Гарантийный срок', value: input.warranty } : undefined,
    {
      name: embedded ? 'Размеры встраиваемой части (В×Ш×Г)' : 'Габаритные размеры (В×Ш×Г)',
      value: metalSize(...input.size),
    },
    input.outerSize
      ? { name: 'Габариты по лицевой стороне (В×Ш)', value: metalSize(...input.outerSize) }
      : undefined,
  ]
  return specs.filter((spec): spec is ProductSpec => Boolean(spec))
}

export interface MetalBoxInput {
  subcategory: SubcategoryData['subcategory']
  slug: string
  name: string
  /** До ~70 знаков: название, описание и фраза про цену должны уложиться в мета-описание */
  summary: string
  description: string[]
  specs: MetalSpecInput
  /** Страница, по которой проверены факты */
  sourceUrl: string
}

export function metalBoxProduct(input: MetalBoxInput): Product {
  return {
    slug: input.slug,
    categorySlug: input.subcategory.categorySlug,
    subcategorySlug: input.subcategory.slug,
    name: input.name,
    summary: input.summary,
    description: input.description,
    specs: metalBoxSpecs(input.specs),
    price: null,
    sourceUrl: input.sourceUrl,
  }
}

export { BOX_PRICE_FAQ, modulesText } from './box-builders'
export { MODULE_NOTE }

export const IP31_NOTE =
  'Степень защиты IP31 означает защиту от попадания твёрдых предметов крупнее 2,5 мм и от вертикально падающих капель воды: корпус рассчитан на установку в помещениях.'
export const IP54_NOTE =
  'Степень защиты IP54 означает частичную защиту от пыли и защиту от брызг воды с любого направления: корпус подходит для помещений с повышенной влажностью и запылённостью.'

/** Назначение распределительных щитов, по описанию на странице продавца */
export const DISTRIBUTION_USE =
  'Распределительный щит предназначен для приёма и распределения электрической энергии при напряжении менее 1000 В одно- и трёхфазного переменного тока частотой 50–60 Гц, нечастого включения и отключения линий групповых цепей, а также для их защиты при перегрузках и коротких замыканиях. Применяется в осветительных и силовых установках производственных, общественных, административных и других подобных зданий.'

/** Назначение щитов учёта, по описанию на странице продавца */
export const METERING_USE =
  'Учётно-распределительный щит предназначен для сборки щитков распределения и учёта электрической энергии при напряжении 380/220 В частотой 50–60 Гц с использованием одно- и трёхфазных счётчиков прямого включения и модульной аппаратуры защиты от токов перегрузки и короткого замыкания. Применяется в осветительных и силовых установках производственных, общественных, административных и других зданий.'

export const EMBEDDED_SIZE_NOTE =
  'Размеры встраиваемой части — это размеры той части корпуса, которая монтируется в стену. Там, где в характеристиках названы и габариты по лицевой стороне, они на 40 мм больше по высоте и ширине.'
