import { readdirSync, readFileSync } from 'node:fs'
import { join, relative, sep } from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  categoryPath,
  getAllProducts,
  getAllSubcategories,
  getCartEntry,
  getCategories,
  getCategory,
  getOtherSubcategories,
  getProduct,
  getProductImages,
  getProducts,
  getRelatedProducts,
  getSubcategories,
  getSubcategory,
  photoKeys,
  productPath,
  subcategoryPath,
} from '../../app/data/catalog'
import { PHOTO_FILES } from '../../app/data/photo-files'
import { getCatalogPaths } from '../../app/seo/entries'

const SLUG = /^[a-z0-9]+(?:-[a-z0-9]+)*$/
const products = getAllProducts()

describe('каталог', () => {
  it('slug товаров и их исполнений уникальны и пригодны для URL', () => {
    const slugs = products.flatMap((product) => [
      product.slug,
      ...(product.variants?.options.map((option) => option.slug) ?? []),
    ])
    expect(new Set(slugs).size).toBe(slugs.length)
    for (const slug of slugs) expect(slug).toMatch(SLUG)
  })

  it('у каждого товара существующие категория и подкатегория', () => {
    for (const product of products) {
      expect(getCategory(product.categorySlug), product.slug).toBeDefined()
      expect(
        getSubcategory(product.categorySlug, product.subcategorySlug),
        product.slug,
      ).toBeDefined()
    }
  })

  it('в каждой категории есть подкатегории, а в каждой подкатегории товары', () => {
    for (const category of getCategories()) {
      const subcategories = getSubcategories(category.slug)
      expect(subcategories.length, category.slug).toBeGreaterThan(0)
      for (const subcategory of subcategories) {
        expect(
          getProducts(category.slug, subcategory.slug).length,
          subcategory.slug,
        ).toBeGreaterThan(0)
      }
    }
  })

  it('getProduct находит товар по slug и возвращает undefined для неизвестного', () => {
    const [first] = products
    expect(first && getProduct(first.slug)).toEqual(first)
    expect(getProduct('net-takogo')).toBeUndefined()
  })

  it('адреса без завершающего слеша и без повторов', () => {
    const paths = getCatalogPaths()
    expect(new Set(paths).size).toBe(paths.length)
    for (const path of paths) expect(path).not.toMatch(/\/$/)
    expect(categoryPath({ slug: 'a' })).toBe('/catalog/a')
    expect(subcategoryPath({ categorySlug: 'a', slug: 'b' })).toBe('/catalog/a/b')
    expect(productPath({ categorySlug: 'a', subcategorySlug: 'b', slug: 'c' })).toBe(
      '/catalog/a/b/c',
    )
  })
})

describe('перелинковка на карточке товара', () => {
  it('другие типоразмеры: только из той же подкатегории, без самого товара и без повторов', () => {
    for (const product of products) {
      const related = getRelatedProducts(product)
      const siblings = getProducts(product.categorySlug, product.subcategorySlug)
      expect(related.length, product.slug).toBe(Math.min(8, siblings.length - 1))
      expect(
        related.map((item) => item.slug),
        product.slug,
      ).not.toContain(product.slug)
      expect(new Set(related.map((item) => item.slug)).size, product.slug).toBe(related.length)
      for (const item of related) {
        expect(item.subcategorySlug, product.slug).toBe(product.subcategorySlug)
      }
    }
  })

  it('соседи идут по кругу, начиная со следующего за текущим', () => {
    const siblings = getProducts('kabel-provod', 'kabel-avbbshv')
    const [first, second, third, fourth] = siblings
    expect(first && getRelatedProducts(first).map((item) => item.slug)).toEqual(
      siblings.slice(1).map((item) => item.slug),
    )
    expect(fourth && getRelatedProducts(fourth).map((item) => item.slug)).toEqual(
      [first, second, third].map((item) => item?.slug),
    )
  })

  it('число соседей ограничено лимитом', () => {
    const big = getSubcategories('kabel-provod')
      .map((subcategory) => getProducts('kabel-provod', subcategory.slug))
      .find((list) => list.length > 3)
    const first = big?.[0]
    expect(first && getRelatedProducts(first, 2)).toHaveLength(2)
  })

  it('другие подкатегории: все остальные той же категории', () => {
    const [first] = getSubcategories('kabel-provod')
    const others = first ? getOtherSubcategories(first) : []
    expect(others.map((item) => item.slug)).not.toContain(first?.slug)
    expect(others).toHaveLength(getSubcategories('kabel-provod').length - 1)
  })
})

describe('позиции корзины и исполнения (цвета)', () => {
  const withColors = products.find((product) => product.variants)
  const cables = products.filter((product) => product.categorySlug === 'kabel-provod')

  it('цвета на выбор: ПуВ пять, ПуГВ семь, ПВС два, у остальных товаров цветов нет', () => {
    const counts: Record<string, number> = {}
    for (const product of cables) {
      const count = product.variants?.options.length ?? 0
      counts[product.subcategorySlug] ??= count
      expect(count, product.slug).toBe(counts[product.subcategorySlug])
    }
    expect(counts).toMatchObject({
      'kabel-avbbshv': 0,
      'kabel-avvg': 0,
      'kabel-vvgng-ls': 0,
      'provod-pv-1-puv': 5,
      'provod-pv-3-pugv': 7,
      'provod-pvs': 2,
      'provod-sip': 0,
    })
  })

  it('у ПВС цвета белый и чёрный, а цвет не входит в название и адрес товара', () => {
    const pvs = getProducts('kabel-provod', 'provod-pvs')
    for (const product of pvs) {
      expect(
        product.variants?.options.map((option) => option.label),
        product.slug,
      ).toEqual(['белый', 'чёрный'])
      expect(product.name.toLowerCase(), product.slug).not.toMatch(/белый|чёрный/)
      expect(product.slug, product.slug).not.toMatch(/belyi|chernyi/)
    }
  })

  it('исполнение находится по своему slug и получает название с цветом', () => {
    const option = withColors?.variants?.options[1]
    expect(option).toBeDefined()
    const entry = option && getCartEntry(option.slug)
    expect(entry?.name).toBe(`${withColors?.name} ${option?.label}`)
    expect(entry?.product).toBe(withColors)
  })

  it('товар с исполнениями без выбранного цвета позицией корзины не считается', () => {
    expect(withColors && getCartEntry(withColors.slug)).toBeUndefined()
  })

  it('обычный товар находится по своему slug, неизвестный slug даёт undefined', () => {
    const plain = products.find((product) => !product.variants)
    expect(plain && getCartEntry(plain.slug)?.name).toBe(plain?.name)
    expect(getCartEntry('net-takogo')).toBeUndefined()
  })
})

describe('наполнение товаров', () => {
  it('у товара есть описание, характеристики без повторов и источник данных', () => {
    for (const product of products) {
      expect(product.description.length, product.slug).toBeGreaterThan(0)
      const names = product.specs.map((spec) => spec.name)
      expect(new Set(names).size, product.slug).toBe(names.length)
      for (const spec of product.specs) {
        expect(spec.value.trim(), `${product.slug}: ${spec.name}`).not.toBe('')
      }
      expect(product.sourceUrl, product.slug).toMatch(/^https:\/\//)
    }
  })

  it('названия товаров уникальны', () => {
    const names = products.map((product) => product.name)
    expect(new Set(names).size).toBe(names.length)
  })

  it('цену не выдумываем: пока везде «по запросу»', () => {
    for (const product of products) expect(product.price, product.slug).toBeNull()
  })

  it('мета-описание страницы товара укладывается в 50–170 знаков', () => {
    for (const product of products) {
      const description = `${product.name}. ${product.summary} Цена по запросу, заказ через заявку на сайте.`
      expect(description.length, product.slug).toBeGreaterThanOrEqual(50)
      expect(description.length, product.slug).toBeLessThanOrEqual(170)
    }
  })

  it('мета-описания товаров не повторяются', () => {
    const descriptions = products.map((product) => `${product.name}. ${product.summary}`)
    expect(new Set(descriptions).size).toBe(descriptions.length)
  })

  it('в текстах нет опечаток вроде «5 жилы» и незаполненных значений', () => {
    for (const product of products) {
      const text = [
        product.name,
        product.summary,
        ...product.description,
        ...product.specs.map((spec) => `${spec.name} ${spec.value}`),
      ].join(' ')
      expect(text, product.slug).not.toMatch(/[2-4] жил(?!ы)|[5-9] жилы|__|undefined|NaN/)
    }
  })

  it('если производитель не назван, бренда и страны в товаре нет', () => {
    for (const product of products) {
      const hasManufacturer = product.specs.some((spec) => spec.name === 'Производитель')
      expect(Boolean(product.brand), product.slug).toBe(hasManufacturer)
    }
  })

  it('в текстах подкатегорий нет невставленных подстановок вроде $colorList(...)', () => {
    for (const subcategory of getAllSubcategories()) {
      const text = [
        subcategory.title,
        subcategory.description,
        ...subcategory.intro,
        ...subcategory.sections.flatMap((section) => [
          section.heading,
          ...(section.paragraphs ?? []),
          ...(section.items ?? []),
        ]),
        ...subcategory.faq.flatMap((item) => [item.question, item.answer]),
      ].join(' ')
      expect(text, subcategory.slug).not.toMatch(/\$\w+\(|\$\{|undefined|NaN/)
    }
  })

  it('у подкатегорий заполнены SEO-поля и размер title укладывается в норму', () => {
    const titles = new Set<string>()
    for (const category of getCategories()) {
      for (const subcategory of getSubcategories(category.slug)) {
        expect(subcategory.slug).toMatch(SLUG)
        expect(subcategory.seoTitle.length, subcategory.slug).toBeLessThanOrEqual(70)
        expect(subcategory.seoDescription.length, subcategory.slug).toBeGreaterThanOrEqual(50)
        expect(subcategory.seoDescription.length, subcategory.slug).toBeLessThanOrEqual(170)
        expect(subcategory.intro.length, subcategory.slug).toBeGreaterThan(0)
        expect(subcategory.sources.length, subcategory.slug).toBeGreaterThan(0)
        expect(titles.has(subcategory.seoTitle), subcategory.slug).toBe(false)
        titles.add(subcategory.seoTitle)
      }
    }
  })
})

describe('фото товаров', () => {
  const root = join(__dirname, '..', '..', 'public', 'images', 'products')
  const walk = (dir: string): string[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((entry) =>
      entry.isDirectory() ? walk(join(dir, entry.name)) : [join(dir, entry.name)],
    )
  const onDisk = walk(root)
    .filter((file) => /\.(webp|jpe?g|png)$/i.test(file))
    .map((file) => relative(root, file).split(sep).join('/'))
    .sort()

  it('список фото для сайта совпадает с папкой, лишних форматов и необработанных файлов нет', () => {
    // Если тест упал: запустите pnpm photos
    expect(onDisk).toEqual(Object.keys(PHOTO_FILES).sort())
  })

  it('каждое фото лежит в папке своей подкатегории и называется по товару или его цвету', () => {
    const keys = photoKeys(products)
    for (const file of Object.keys(PHOTO_FILES)) {
      const key = file.replace(/\.webp$/, '')
      const base = key.replace(/-\d+$/, '')
      expect(keys.has(key) || keys.has(base), file).toBe(true)
    }
  })

  it('все фото 4:3 и не шире 1200 px', () => {
    for (const [file, [width, height]] of Object.entries(PHOTO_FILES)) {
      expect(Math.abs(width / height - 4 / 3), file).toBeLessThan(0.01)
      expect(width, file).toBeLessThanOrEqual(1200)
    }
  })

  it('дополнительные кадры идут подряд: после -2 не бывает пропуска перед -3', () => {
    for (const file of Object.keys(PHOTO_FILES)) {
      const match = file.match(/^(.*)-(\d+)\.webp$/)
      const number = match?.[2]
      // адрес товара сам может оканчиваться цифрой (…-2-5), это не номер кадра
      const isProductKey = photoKeys(products).has(file.replace(/.webp$/, ''))
      if (match && number && !isProductKey && Number(number) > 2) {
        expect(PHOTO_FILES[`${match[1]}-${Number(number) - 1}.webp`], file).toBeDefined()
      }
    }
  })

  it('getProductImages: у обычного товара фото по порядку, alt содержит название', () => {
    const withGallery = products.find(
      (product) => !product.variants && getProductImages(product).length > 1,
    )
    expect(withGallery).toBeDefined()
    const images = withGallery ? getProductImages(withGallery) : []
    expect(images[0]?.alt).toBe(withGallery?.name)
    expect(images[1]?.alt).toBe(`${withGallery?.name}, фото 2`)
    expect(images[0]?.src).toMatch(/^\/images\/products\/.+\.webp$/)
  })

  it('getProductImages: у товара с цветами фото берётся по выбранному цвету и не подменяется другим', () => {
    const colored = products.filter((product) => product.variants && !product.variants.sharedPhotos)
    expect(colored.length).toBeGreaterThan(0)
    for (const product of colored) {
      for (const option of product.variants?.options ?? []) {
        const images = getProductImages(product, option.slug)
        const expected = PHOTO_FILES[`${product.subcategorySlug}/${option.slug}.webp`]
        expect(images.length > 0, `${option.slug}`).toBe(Boolean(expected))
        if (images[0]) expect(images[0].alt, option.slug).toBe(`${product.name} ${option.label}`)
      }
    }
  })

  it('у ПВС чёрного цвета в списке нет фото там, где его не прислали: заглушка, а не фото белого', () => {
    const missing = getProducts('kabel-provod', 'provod-pvs').filter(
      (product) => getProductImages(product, `${product.slug}-chernyi`).length === 0,
    )
    for (const product of missing) {
      expect(getProductImages(product, `${product.slug}-chernyi`)).toEqual([])
      // но в списке (без выбранного цвета) показывается фото белого
      expect(getProductImages(product).length, product.slug).toBeGreaterThan(0)
    }
  })
})

describe('лампы промышленные', () => {
  const lampCategory = 'lampy-promyshlennye'
  const counts: Record<string, number> = {
    'lampy-svetodiodnye-std-a60-e27': 4,
    'lampy-svetodiodnye-led-power-e27-e40': 4,
    'lampy-svetodiodnye-t8-g13': 6,
    'lampy-lyuminescentnye-t8-g13': 2,
    'lampy-kompaktnye-lyuminescentnye-kl-11-g23': 1,
  }

  it('в категории пять подкатегорий в заданном порядке и нужное число товаров в каждой', () => {
    expect(getSubcategories(lampCategory).map((item) => item.slug)).toEqual(Object.keys(counts))
    for (const [slug, count] of Object.entries(counts)) {
      expect(getProducts(lampCategory, slug), slug).toHaveLength(count)
    }
  })

  it('у ламп нет бренда, производителя и страны происхождения (скрыты умышленно)', () => {
    for (const subcategory of getSubcategories(lampCategory)) {
      for (const product of getProducts(lampCategory, subcategory.slug)) {
        expect(product.brand, product.slug).toBeUndefined()
        const names = product.specs.map((spec) => spec.name)
        expect(names, product.slug).not.toContain('Производитель')
        expect(names, product.slug).not.toContain('Страна происхождения')
        expect(product.description.join(' '), product.slug).not.toMatch(/Китай|происхождения/)
        expect(names, product.slug).toEqual(expect.arrayContaining(['Цоколь', 'Световой поток']))
      }
    }
  })

  it('в названии и характеристиках мощность и цоколь совпадают', () => {
    for (const subcategory of getSubcategories(lampCategory)) {
      for (const product of getProducts(lampCategory, subcategory.slug)) {
        const spec = (name: string) => product.specs.find((item) => item.name === name)?.value
        expect(product.name, product.slug).toContain(`${spec('Потребляемая мощность')}`)
        expect(product.name.replace(/\s/g, ''), product.slug).toContain(
          (spec('Цоколь') ?? '').replace(/\s/g, ''),
        )
        expect(product.slug, product.slug).toMatch(/^lampa-/)
      }
    }
  })

  it('в обозначениях цоколя и колбы только латинские буквы, незаполненных значений нет', () => {
    for (const subcategory of getSubcategories(lampCategory)) {
      for (const product of getProducts(lampCategory, subcategory.slug)) {
        const text = [product.name, product.summary, ...product.description].join(' ')
        // кириллические «Е27», «Т8», «А60» вместо латинских E27, T8, A60
        expect(text, product.slug).not.toMatch(/[ЕТА]\d|undefined|NaN/)
      }
    }
  })

  it('позиции категории называем моделями, у кабеля остаются типоразмеры', () => {
    expect(getCategory(lampCategory)?.itemsNoun).toBe('модели')
    expect(getCategory('kabel-provod')?.itemsNoun).toBeUndefined()
  })
})

describe('лампы: выбор цветовой температуры', () => {
  const lamps = products.filter((product) => product.categorySlug === 'lampy-promyshlennye')
  const selectable = lamps.filter((product) => product.variants)

  it('выбор 4000 К / 6500 К у десяти моделей, у остальных одна температура 6500 К или 6400 К', () => {
    expect(selectable.map((product) => product.slug)).toEqual([
      'lampa-svetodiodnaya-std-a60-10vt-e27',
      'lampa-svetodiodnaya-std-a60-12vt-e27',
      'lampa-svetodiodnaya-std-a60-15vt-e27',
      'lampa-svetodiodnaya-std-a60-20vt-e27',
      'lampa-svetodiodnaya-led-power-a80-30vt-e27',
      'lampa-svetodiodnaya-led-power-a90-40vt-e27',
      'lampa-svetodiodnaya-t8-10vt-g13-600mm',
      'lampa-svetodiodnaya-t8-18vt-g13-1200mm',
      'lampa-svetodiodnaya-t8-24vt-g13-1500mm',
      'lampa-svetodiodnaya-t8-36vt-g13-1200mm-pro',
    ])
    for (const product of lamps.filter((item) => !item.variants)) {
      const value = product.specs.find((spec) => spec.name === 'Цветовая температура')?.value
      expect(value, product.slug).toMatch(/^6[45]00 К$/)
    }
  })

  it('у исполнения свой slug для корзины, название в корзине с оттенком, фото общее', () => {
    for (const product of selectable) {
      expect(
        product.variants?.options.map((option) => option.label),
        product.slug,
      ).toEqual(['4000 К', '6500 К'])
      expect(product.variants?.sharedPhotos, product.slug).toBe(true)
      const option = product.variants?.options[1]
      expect(option?.slug).toBe(`${product.slug}-6500k`)
      expect(option && getCartEntry(option.slug)?.name).toBe(`${product.name} 6500 К`)
      expect(product.name, product.slug).not.toMatch(/4000|6500/)
      expect(product.specs.find((spec) => spec.name === 'Цветовая температура')?.value).toBe(
        '4000 К и 6500 К (на выбор)',
      )
    }
  })
})

describe('обложки категорий', () => {
  const publicDir = join(__dirname, '..', '..', 'public')
  const withCover = getCategories().filter((category) => category.cover)

  it('обложка обязательна, как только у категории есть хотя бы три фото товаров (pnpm covers)', () => {
    for (const category of getCategories()) {
      const folders = getSubcategories(category.slug).map((subcategory) => subcategory.slug)
      const photos = Object.keys(PHOTO_FILES).filter((file) =>
        folders.includes(file.split('/')[0] ?? ''),
      )
      if (photos.length >= 3) expect(category.cover, category.slug).toBeDefined()
    }
  })

  it('файл обложки лежит в public/images/categories, называется по категории и снят в 4:3', () => {
    expect(withCover.length).toBeGreaterThan(0)
    for (const category of withCover) {
      const src = category.cover?.src ?? ''
      expect(src, category.slug).toBe(`/images/categories/${category.slug}.webp`)
      expect(() => readFileSync(join(publicDir, src)), category.slug).not.toThrow()
      const ratio = (category.cover?.width ?? 0) / (category.cover?.height ?? 1)
      expect(Math.abs(ratio - 4 / 3), category.slug).toBeLessThan(0.01)
    }
  })

  it('в папке обложек нет файлов без категории', () => {
    const files = readdirSync(join(publicDir, 'images', 'categories')).sort()
    expect(files).toEqual(withCover.map((category) => `${category.slug}.webp`).sort())
  })
})

describe('светильники светодиодные', () => {
  const fixtureCategory = 'svetilniki-svetodiodnye'
  const counts: Record<string, number> = {
    'svetilniki-svetodiodnye-lpo': 3,
    'svetilnik-promyshlennyj-svetodiodnyj-ll-spp1': 3,
    'svetilniki-dlya-led-lamp-t8-g13-ip65': 7,
    'universalnye-paneli': 3,
    'svetilniki-konsolnye-dku-led': 6,
    'svetilniki-podvesnye-dsp-ufo-led': 3,
  }

  it('в категории шесть подкатегорий в заданном порядке и нужное число товаров в каждой', () => {
    expect(getSubcategories(fixtureCategory).map((item) => item.slug)).toEqual(Object.keys(counts))
    for (const [slug, count] of Object.entries(counts)) {
      expect(getProducts(fixtureCategory, slug), slug).toHaveLength(count)
    }
  })

  it('у светильников нет бренда, производителя и страны, а цена пустая', () => {
    for (const subcategory of getSubcategories(fixtureCategory)) {
      for (const product of getProducts(fixtureCategory, subcategory.slug)) {
        const names = product.specs.map((spec) => spec.name)
        expect(product.brand, product.slug).toBeUndefined()
        expect(names, product.slug).not.toContain('Производитель')
        expect(names, product.slug).not.toContain('Страна происхождения')
        expect(product.price, product.slug).toBeNull()
        expect(product.slug, product.slug).toMatch(/^svetilnik-/)
      }
    }
  })

  it('у светильников для ламп T8 указано число ламп и монтажная пластина: у LED-GS есть, у остальных нет', () => {
    const t8 = getProducts(fixtureCategory, 'svetilniki-dlya-led-lamp-t8-g13-ip65')
    const spec = (slug: string, name: string) =>
      t8.find((product) => product.slug === slug)?.specs.find((item) => item.name === name)?.value
    for (const product of t8) {
      const plate = product.specs.find((item) => item.name === 'Монтажная пластина')?.value
      expect(plate, product.slug).toBe(product.slug.includes('-led-gs-') ? 'Есть' : 'Нет')
    }
    expect(spec('svetilnik-dlya-led-lamp-t8-g13-led-ts-1x1200-ip65', 'Количество ламп')).toBe(
      '1 × T8, 1200 мм',
    )
    expect(spec('svetilnik-dlya-led-lamp-t8-g13-led-m-2x1200-ip40', 'Степень защиты')).toBe('IP40')
  })

  it('мощность и световой поток в названиях и характеристиках не расходятся', () => {
    for (const product of getProducts(fixtureCategory, 'svetilniki-svetodiodnye-lpo')) {
      const power = product.specs.find((item) => item.name === 'Потребляемая мощность')?.value
      expect(product.name, product.slug).toContain(power ?? '?')
    }
    for (const product of getProducts(fixtureCategory, 'universalnye-paneli')) {
      expect(
        product.specs.find((item) => item.name === 'Световой поток')?.value,
        product.slug,
      ).toBe('3800 лм')
    }
  })

  it('выбор 4000 К / 6500 К у трёх панелей и LL-SPP1 на 36 Вт, у остальных один оттенок или «зависит от лампы»', () => {
    const all = getSubcategories(fixtureCategory).flatMap((subcategory) =>
      getProducts(fixtureCategory, subcategory.slug),
    )
    const selectable = all.filter((product) => product.variants).map((product) => product.slug)
    expect(selectable).toEqual([
      'svetilnik-promyshlennyj-svetodiodnyj-ll-spp1-36vt-ip65',
      'svetilnik-svetodiodnyj-universalnyj-asl-30-036-36vt-prizma',
      'svetilnik-svetodiodnyj-universalnyj-asl33-036-m-36vt-opal',
      'svetilnik-svetodiodnyj-universalnyj-asl-33-040-40vt-opal',
    ])
    for (const product of all.filter((item) => item.variants)) {
      expect(
        product.variants?.options.map((option) => option.label),
        product.slug,
      ).toEqual(['4000 К', '6500 К'])
      expect(product.variants?.sharedPhotos, product.slug).toBe(true)
      expect(product.name, product.slug).not.toMatch(/4000|6500/)
      const temperature = product.specs.find((item) => item.name === 'Цветовая температура')?.value
      expect(temperature, product.slug).toBe('4000 К и 6500 К (на выбор)')
    }
    for (const product of all.filter((item) => !item.variants)) {
      const temperature = product.specs.find((item) => item.name === 'Цветовая температура')?.value
      expect(temperature, product.slug).toMatch(/^(6500 К|5000 К|Зависит от лампы)$/)
    }
  })

  it('позиции называем моделями', () => {
    expect(getCategory(fixtureCategory)?.itemsNoun).toBe('модели')
  })
})

describe('корпуса распределительные пластиковые', () => {
  const boxCategory = 'korpusa-raspredelitelnye-plastikovye'
  const counts: Record<string, number> = {
    'korpusa-kmpn-ip30': 6,
    'korpusa-shchrv-p-ip41': 5,
    'korpusa-shchrn-p-ip41': 14,
    'korpusa-shchrn-pg-ip65': 9,
  }
  const ipBySubcategory: Record<string, string> = {
    'korpusa-kmpn-ip30': 'IP30',
    'korpusa-shchrv-p-ip41': 'IP41',
    'korpusa-shchrn-p-ip41': 'IP41',
    'korpusa-shchrn-pg-ip65': 'IP65',
  }

  it('четыре подкатегории в заданном порядке и нужное число товаров в каждой', () => {
    expect(getSubcategories(boxCategory).map((item) => item.slug)).toEqual(Object.keys(counts))
    for (const [slug, count] of Object.entries(counts)) {
      expect(getProducts(boxCategory, slug), slug).toHaveLength(count)
    }
  })

  it('степень защиты у всех товаров как в названии подкатегории (решение заказчика)', () => {
    for (const [slug, ip] of Object.entries(ipBySubcategory)) {
      expect(getSubcategory(boxCategory, slug)?.title, slug).toContain(ip)
      for (const product of getProducts(boxCategory, slug)) {
        const value = product.specs.find((spec) => spec.name === 'Степень защиты')?.value
        expect(value, product.slug).toBe(ip)
      }
    }
  })

  it('бренд, производитель, страна, цены и названия брендов в текстах не показываем', () => {
    const brands = /ЭРА|ERA|TDM|DEKRON|Jazzway|Рувинил|Анкрон|Ankron|Россия|Китай/i
    for (const subcategory of getSubcategories(boxCategory)) {
      for (const product of getProducts(boxCategory, subcategory.slug)) {
        const names = product.specs.map((spec) => spec.name)
        expect(product.brand, product.slug).toBeUndefined()
        expect(names, product.slug).not.toContain('Производитель')
        expect(names, product.slug).not.toContain('Страна происхождения')
        expect(product.price, product.slug).toBeNull()
        const text = [
          product.name,
          product.summary,
          ...product.description,
          ...product.specs.map((s) => s.value),
        ].join(' ')
        expect(text, product.slug).not.toMatch(brands)
      }
      const subText = [subcategory.title, subcategory.description, ...subcategory.intro].join(' ')
      expect(subText, subcategory.slug).not.toMatch(brands)
    }
  })

  it('число модулей в характеристике совпадает с числом в названии, где оно есть', () => {
    for (const subcategory of getSubcategories(boxCategory)) {
      for (const product of getProducts(boxCategory, subcategory.slug)) {
        const modules = product.specs.find((spec) => spec.name === 'Количество модулей')?.value
        const inName = /(?:ЩРН-ПГ|ЩРН-П|ЩРВ-П|ЩРН)-(\d+)|на (\d+) модуля/.exec(product.name)
        const expected = inName?.[1] ?? inName?.[2]
        if (expected) expect(modules, product.name).toBe(expected)
      }
    }
  })

  it('ЩРН-П: 14 товаров с уникальными названиями, пять с дверью и девять без указания двери', () => {
    const products = getProducts(boxCategory, 'korpusa-shchrn-p-ip41')
    expect(new Set(products.map((product) => product.name)).size).toBe(14)
    expect(
      products.filter((product) => product.name.includes('с чёрной прозрачной дверью')),
    ).toHaveLength(5)
  })
})

describe('корпуса металлические', () => {
  const metalCategory = 'korpusa-metallicheskie'
  const counts: Record<string, number> = {
    'korpusa-shchrv-ip31': 6,
    'korpusa-shchrn-ip31': 6,
    'korpusa-shchrn-ip54': 5,
    'korpusa-shchurv-ip31': 3,
    'korpusa-shchurn-ip31': 3,
    'korpusa-shchurn-ip54': 2,
  }
  const groups: Record<string, string> = {
    'korpusa-shchrv-ip31': 'Корпуса распределительные',
    'korpusa-shchrn-ip31': 'Корпуса распределительные',
    'korpusa-shchrn-ip54': 'Корпуса распределительные',
    'korpusa-shchurv-ip31': 'Корпуса учёта',
    'korpusa-shchurn-ip31': 'Корпуса учёта',
    'korpusa-shchurn-ip54': 'Корпуса учёта',
  }

  it('шесть подкатегорий в заданном порядке и нужное число товаров в каждой', () => {
    expect(getSubcategories(metalCategory).map((item) => item.slug)).toEqual(Object.keys(counts))
    for (const [slug, count] of Object.entries(counts)) {
      expect(getProducts(metalCategory, slug), slug).toHaveLength(count)
    }
  })

  it('подкатегории разложены по двум разделам: распределительные и учёта', () => {
    for (const [slug, group] of Object.entries(groups)) {
      expect(getSubcategory(metalCategory, slug)?.group, slug).toBe(group)
    }
    // Раздел задаётся у всех подкатегорий категории или ни у одной
    for (const category of getCategories()) {
      const set = getSubcategories(category.slug).map((item) => Boolean(item.group))
      expect(new Set(set).size, category.slug).toBe(1)
    }
  })

  it('степень защиты у товара как в названии подкатегории', () => {
    for (const slug of Object.keys(counts)) {
      const ip = /IP\d+/.exec(getSubcategory(metalCategory, slug)?.title ?? '')?.[0]
      expect(ip, slug).toBeDefined()
      for (const product of getProducts(metalCategory, slug)) {
        expect(
          product.specs.find((spec) => spec.name === 'Степень защиты')?.value,
          product.slug,
        ).toBe(ip)
        expect(product.name, product.slug).toContain(ip)
      }
    }
  })

  it('бренд, производитель, страна, цены и название производителя в текстах не показываем', () => {
    const brands = /дрогол|ЧУП|elswi|Элсви|Беларусь|Россия|Китай/i
    for (const subcategory of getSubcategories(metalCategory)) {
      for (const product of getProducts(metalCategory, subcategory.slug)) {
        const names = product.specs.map((spec) => spec.name)
        expect(product.brand, product.slug).toBeUndefined()
        expect(names, product.slug).not.toContain('Производитель')
        expect(names, product.slug).not.toContain('Страна происхождения')
        expect(product.price, product.slug).toBeNull()
        const text = [
          product.name,
          product.summary,
          ...product.description,
          ...product.specs.map((s) => s.value),
        ].join(' ')
        expect(text, product.slug).not.toMatch(brands)
      }
      const subText = [
        subcategory.title,
        subcategory.description,
        subcategory.seoTitle,
        subcategory.seoDescription,
        ...subcategory.intro,
        ...subcategory.sections.flatMap((section) => [
          ...(section.paragraphs ?? []),
          ...(section.items ?? []),
        ]),
        ...subcategory.faq.flatMap((item) => [item.question, item.answer]),
      ].join(' ')
      expect(subText, subcategory.slug).not.toMatch(brands)
    }
  })

  it('число модулей в характеристике совпадает с числом в названии', () => {
    for (const slug of Object.keys(counts)) {
      for (const product of getProducts(metalCategory, slug)) {
        const modules = product.specs.find((spec) => spec.name === 'Количество модулей')?.value
        // ЩРв-12, ЩРн-12 — число модулей; ЩУРв-3/24 — тип счётчика и число модулей
        const expected = /Щ(?:У)?Р[вн]-(?:\d\/)?(\d+)/.exec(product.name)?.[1]
        expect(expected, product.name).toBeDefined()
        expect(modules, product.name).toBe(expected)
      }
    }
  })

  it('названия и адреса товаров уникальны, названия не длиннее 44 знаков', () => {
    const items = Object.keys(counts).flatMap((slug) => getProducts(metalCategory, slug))
    expect(new Set(items.map((product) => product.name)).size).toBe(items.length)
    expect(new Set(items.map((product) => product.slug)).size).toBe(items.length)
    for (const product of items) expect(product.name.length, product.slug).toBeLessThanOrEqual(44)
  })

  it('исполнений «Лайт» в категории нет (финальный список заказчика)', () => {
    for (const slug of Object.keys(counts)) {
      for (const product of getProducts(metalCategory, slug)) {
        expect(`${product.name} ${product.slug} ${product.sourceUrl}`).not.toMatch(/лайт|layt/i)
      }
    }
  })

  it('у щитов учёта указан тип счётчика и размеры, у встраиваемых есть размеры встраиваемой части', () => {
    for (const slug of ['korpusa-shchurv-ip31', 'korpusa-shchurn-ip31', 'korpusa-shchurn-ip54']) {
      for (const product of getProducts(metalCategory, slug)) {
        const names = product.specs.map((spec) => spec.name)
        expect(names, product.slug).toContain('Тип счётчика')
      }
    }
    for (const slug of ['korpusa-shchrv-ip31', 'korpusa-shchurv-ip31']) {
      for (const product of getProducts(metalCategory, slug)) {
        const names = product.specs.map((spec) => spec.name)
        expect(names, product.slug).toContain('Размеры встраиваемой части (В×Ш×Г)')
      }
    }
  })
})

describe('тексты корпусов', () => {
  it('число модулей склоняется правильно: «24 модуля», а не «24 модулей»', () => {
    for (const category of ['korpusa-metallicheskie', 'korpusa-raspredelitelnye-plastikovye']) {
      for (const product of getSubcategories(category).flatMap((s) =>
        getProducts(category, s.slug),
      )) {
        const text = [product.summary, ...product.description].join(' ')
        expect(text, product.slug).not.toMatch(
          /(?<!1)[234] модулей|(?:1[1-4]|[05-9]) модуля(?![а-я])/,
        )
      }
    }
  })
})
