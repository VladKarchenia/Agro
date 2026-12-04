import type { Category } from './types'

// Категории каталога. Позже данные придут из CMS (см. docs/adr/0002).
// Подкатегории и товары лежат рядом, по файлу на подкатегорию: app/data/subcategories/.
export const categories: Category[] = [
  {
    slug: 'kabel-provod',
    title: 'Кабель и провод',
    description: 'Силовые кабели и провода для электроустановок',
    cover: { src: '/images/categories/kabel-provod.webp', width: 1200, height: 900 },
  },
  {
    slug: 'lampy-promyshlennye',
    title: 'Лампы промышленные',
    description: 'Светодиодные, люминесцентные и компактные лампы для промышленного освещения',
    itemsNoun: 'модели',
    cover: { src: '/images/categories/lampy-promyshlennye.webp', width: 1200, height: 900 },
  },
  {
    slug: 'svetilniki-svetodiodnye',
    title: 'Светильники светодиодные',
    description:
      'Светодиодные светильники для помещений и уличного освещения: линейные, панели, консольные, подвесные',
    itemsNoun: 'модели',
    cover: { src: '/images/categories/svetilniki-svetodiodnye.webp', width: 1200, height: 900 },
  },
  {
    slug: 'korpusa-raspredelitelnye-plastikovye',
    title: 'Корпуса распределительные пластиковые',
    description:
      'Пластиковые распределительные корпуса и щитки для модульных устройств: навесные, встраиваемые, герметичные',
    cover: {
      src: '/images/categories/korpusa-raspredelitelnye-plastikovye.webp',
      width: 1200,
      height: 900,
    },
  },
  {
    slug: 'korpusa-metallicheskie',
    title: 'Корпуса металлические',
    description:
      'Металлические корпуса для электрощитов: распределительные навесные и встраиваемые, корпуса учёта под счётчики',
    cover: { src: '/images/categories/korpusa-metallicheskie.webp', width: 1200, height: 900 },
  },
]
