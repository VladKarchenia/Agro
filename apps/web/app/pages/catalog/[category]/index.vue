<script setup lang="ts">
import { categoryPath, getCategory, getSubcategories, subcategoryPath } from '~/data/catalog'
import { collectionLd } from '~/utils/structured-data'

const route = useRoute()
const category = getCategory(String(route.params.category))

if (!category) {
  throw createError({ statusCode: 404, message: 'Категория не найдена', fatal: true })
}

const subcategories = getSubcategories(category.slug)

// Разделы внутри категории (например, «Корпуса учёта»): без них один безымянный список
const groups = subcategories.some((subcategory) => subcategory.group)
  ? [...new Set(subcategories.map((subcategory) => subcategory.group ?? ''))].map((title) => ({
      title,
      items: subcategories.filter((subcategory) => (subcategory.group ?? '') === title),
    }))
  : [{ title: '', items: subcategories }]

const { siteUrl } = useRuntimeConfig().public
const path = categoryPath(category)
const description = `${category.description}. Каталог в Беларуси, цена по запросу, заказ через заявку на сайте.`

usePageSeo({
  title: `${category.title} в Беларуси: каталог`,
  description,
  breadcrumbs: [
    { name: 'Каталог', path: '/catalog' },
    { name: category.title, path },
  ],
  image: category.cover?.src,
  imageSize: category.cover && { width: category.cover.width, height: category.cover.height },
  imageAlt: category.cover && `${category.title}: фото товаров категории`,
  jsonLd: [
    collectionLd(siteUrl, {
      name: category.title,
      description,
      path,
      items: subcategories.map((subcategory) => ({
        name: subcategory.title,
        path: subcategoryPath(subcategory),
      })),
    }),
  ],
})
</script>

<template>
  <div class="mx-auto max-w-6xl px-5 py-12 md:py-16">
    <AppBreadcrumbs :items="[{ label: 'Каталог', to: '/catalog' }, { label: category.title }]" />
    <h1 class="mt-3 text-3xl font-extrabold md:text-5xl">{{ category.title }}</h1>
    <p class="mt-4 max-w-xl text-ink-muted">{{ category.description }}</p>

    <section v-for="group in groups" :key="group.title" class="mt-8">
      <h2 v-if="group.title" class="text-2xl font-bold">{{ group.title }}</h2>
      <ul class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" :class="{ 'mt-4': group.title }">
        <li v-for="subcategory in group.items" :key="subcategory.slug">
          <NuxtLink
            :to="subcategoryPath(subcategory)"
            class="block h-full rounded-card border border-line bg-surface p-5 transition-colors hover:border-brand"
          >
            <component :is="group.title ? 'h3' : 'h2'" class="text-lg font-bold">
              {{ subcategory.title }}
            </component>
            <p class="mt-1 text-ink-muted">{{ subcategory.description }}</p>
          </NuxtLink>
        </li>
      </ul>
    </section>
  </div>
</template>
