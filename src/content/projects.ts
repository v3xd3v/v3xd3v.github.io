import type { Project } from "@/lib/types";

/**
 * Все проекты сайта. Чтобы добавить работу, скопируйте один объект,
 * измените поля и положите картинки в public/images/projects/<slug>/.
 * Порядок в массиве = порядок на сайте.
 *
 * Для настоящей работы уберите isDemo.
 * type: "client" ставьте только для реального заказа.
 */
export const projects: Project[] = [
  {
    id: "demo-1",
    slug: "coffee-shop-website",
    title: {
      ru: "Сайт кофейни",
      en: "Coffee shop website",
    },
    summary: {
      ru: "Пример кейса: сайт для вымышленной кофейни.",
      en: "Sample case study: a website for a fictional coffee shop.",
    },
    description: {
      ru: "Пример кейса: сайт для вымышленной кофейни. Реальной работы и клиента за ним нет. Замените этот текст описанием своего проекта: что это, для кого и какова была ваша роль.",
      en: "Sample case study: a website for a fictional coffee shop. There is no real work or client behind it. Replace this text with your own project: what it is, who it is for and what your role was.",
    },
    category: "websites",
    year: 2026,
    type: "concept",
    isDemo: true,
    featured: true,
    tools: {
      ru: ["ИИ-инструменты для разработки"],
      en: ["AI development tools"],
    },
    cover: {
      src: "/images/projects/coffee-shop-website/cover.jpg",
      width: 1600,
      height: 1200,
      alt: {
        ru: "Абстрактная демонстрационная обложка: сайт кофейни",
        en: "Abstract demo cover: coffee shop website",
      },
    },
    gallery: [
      {
        src: "/images/projects/coffee-shop-website/1.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Сайт кофейни: демонстрационное изображение 1",
          en: "Coffee shop website: demo image 1",
        },
      },
      {
        src: "/images/projects/coffee-shop-website/2.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Сайт кофейни: демонстрационное изображение 2",
          en: "Coffee shop website: demo image 2",
        },
      },
      {
        src: "/images/projects/coffee-shop-website/3.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Сайт кофейни: демонстрационное изображение 3",
          en: "Coffee shop website: demo image 3",
        },
      },
    ],
    challenge: {
      ru: "Пример задачи: показать меню, адрес и часы работы так, чтобы их было легко найти с телефона.",
      en: "Example challenge: make the menu, address and opening hours easy to find on a phone.",
    },
    approach: {
      ru: "Пример раздела. Опишите здесь, какие решения вы приняли и почему.",
      en: "Sample section. Describe the decisions you made and why.",
    },
    process: [
      {
        ru: "Составить список того, что посетителю нужно найти в первую очередь.",
        en: "List what a visitor needs to find first.",
      },
      {
        ru: "Набросать структуру страниц для телефона и компьютера.",
        en: "Sketch the page structure for phone and desktop.",
      },
      {
        ru: "Собрать сайт с помощью ИИ-инструментов и вручную проверить результат.",
        en: "Build the site with AI tools and check the output by hand.",
      },
    ],
    result: {
      ru: "Пример раздела. Опишите, что получилось в итоге, и приложите финальные материалы. Не указывайте цифры и отзывы, которых не было.",
      en: "Sample section. Describe the finished work and add the final assets. Do not list numbers or feedback that do not exist.",
    },
  },
  {
    id: "demo-2",
    slug: "city-walk-video",
    title: {
      ru: "Ролик о прогулке по городу",
      en: "City walk video",
    },
    summary: {
      ru: "Пример кейса: короткое видео о городской прогулке.",
      en: "Sample case study: a short video about a walk through a city.",
    },
    description: {
      ru: "Пример кейса: короткое видео о городской прогулке. Реальной работы и клиента за ним нет. Замените этот текст описанием своего проекта: что это, для кого и какова была ваша роль.",
      en: "Sample case study: a short video about a walk through a city. There is no real work or client behind it. Replace this text with your own project: what it is, who it is for and what your role was.",
    },
    category: "video",
    year: 2026,
    type: "concept",
    isDemo: true,
    featured: true,
    tools: {
      ru: ["CapCut"],
      en: ["CapCut"],
    },
    cover: {
      src: "/images/projects/city-walk-video/cover.jpg",
      width: 1600,
      height: 1200,
      alt: {
        ru: "Абстрактная демонстрационная обложка: ролик о прогулке по городу",
        en: "Abstract demo cover: city walk video",
      },
    },
    gallery: [
      {
        src: "/images/projects/city-walk-video/1.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Ролик о прогулке по городу: демонстрационное изображение 1",
          en: "City walk video: demo image 1",
        },
      },
      {
        src: "/images/projects/city-walk-video/2.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Ролик о прогулке по городу: демонстрационное изображение 2",
          en: "City walk video: demo image 2",
        },
      },
      {
        src: "/images/projects/city-walk-video/3.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Ролик о прогулке по городу: демонстрационное изображение 3",
          en: "City walk video: demo image 3",
        },
      },
    ],
    challenge: {
      ru: "Пример задачи: собрать разрозненные кадры в цельную историю с понятным ритмом.",
      en: "Example challenge: turn separate shots into one story with a clear rhythm.",
    },
    approach: {
      ru: "Пример раздела. Опишите здесь, какие решения вы приняли и почему.",
      en: "Sample section. Describe the decisions you made and why.",
    },
    process: [
      {
        ru: "Отобрать материал и определить главную мысль.",
        en: "Select footage and define the main idea.",
      },
      {
        ru: "Собрать черновой монтаж и выстроить ритм.",
        en: "Assemble a rough cut and set the pacing.",
      },
      {
        ru: "Доработать звук, цвет и титры.",
        en: "Refine sound, colour and titles.",
      },
    ],
    result: {
      ru: "Пример раздела. Опишите, что получилось в итоге, и приложите финальные материалы. Не указывайте цифры и отзывы, которых не было.",
      en: "Sample section. Describe the finished work and add the final assets. Do not list numbers or feedback that do not exist.",
    },
  },
  {
    id: "demo-3",
    slug: "video-thumbnails",
    title: {
      ru: "Серия превью для видео",
      en: "Video thumbnail series",
    },
    summary: {
      ru: "Пример кейса: набор превью в одном стиле.",
      en: "Sample case study: a set of thumbnails in one style.",
    },
    description: {
      ru: "Пример кейса: набор превью в одном стиле. Реальной работы и клиента за ним нет. Замените этот текст описанием своего проекта: что это, для кого и какова была ваша роль.",
      en: "Sample case study: a set of thumbnails in one style. There is no real work or client behind it. Replace this text with your own project: what it is, who it is for and what your role was.",
    },
    category: "design",
    year: 2026,
    type: "concept",
    isDemo: true,
    featured: true,
    tools: {
      ru: ["Adobe"],
      en: ["Adobe"],
    },
    cover: {
      src: "/images/projects/video-thumbnails/cover.jpg",
      width: 1600,
      height: 1200,
      alt: {
        ru: "Абстрактная демонстрационная обложка: серия превью для видео",
        en: "Abstract demo cover: video thumbnail series",
      },
    },
    gallery: [
      {
        src: "/images/projects/video-thumbnails/1.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Серия превью для видео: демонстрационное изображение 1",
          en: "Video thumbnail series: demo image 1",
        },
      },
      {
        src: "/images/projects/video-thumbnails/2.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Серия превью для видео: демонстрационное изображение 2",
          en: "Video thumbnail series: demo image 2",
        },
      },
      {
        src: "/images/projects/video-thumbnails/3.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Серия превью для видео: демонстрационное изображение 3",
          en: "Video thumbnail series: demo image 3",
        },
      },
    ],
    challenge: {
      ru: "Пример задачи: сделать превью узнаваемыми и читаемыми в маленьком размере.",
      en: "Example challenge: keep thumbnails recognisable and readable at small sizes.",
    },
    approach: {
      ru: "Пример раздела. Опишите здесь, какие решения вы приняли и почему.",
      en: "Sample section. Describe the decisions you made and why.",
    },
    process: [
      {
        ru: "Определить форматы и главный текст.",
        en: "Define the formats and the key text.",
      },
      {
        ru: "Выбрать сетку, шрифты и палитру.",
        en: "Choose a grid, typefaces and palette.",
      },
      {
        ru: "Адаптировать макет под каждый формат и проверить читаемость.",
        en: "Adapt the layout to each format and check readability.",
      },
    ],
    result: {
      ru: "Пример раздела. Опишите, что получилось в итоге, и приложите финальные материалы. Не указывайте цифры и отзывы, которых не было.",
      en: "Sample section. Describe the finished work and add the final assets. Do not list numbers or feedback that do not exist.",
    },
  },
  {
    id: "demo-4",
    slug: "photographer-website",
    title: {
      ru: "Сайт фотографа",
      en: "Photographer website",
    },
    summary: {
      ru: "Пример кейса: галерея для вымышленного фотографа.",
      en: "Sample case study: a gallery site for a fictional photographer.",
    },
    description: {
      ru: "Пример кейса: галерея для вымышленного фотографа. Реальной работы и клиента за ним нет. Замените этот текст описанием своего проекта: что это, для кого и какова была ваша роль.",
      en: "Sample case study: a gallery site for a fictional photographer. There is no real work or client behind it. Replace this text with your own project: what it is, who it is for and what your role was.",
    },
    category: "websites",
    year: 2026,
    type: "concept",
    isDemo: true,
    featured: true,
    tools: {
      ru: ["ИИ-инструменты для разработки"],
      en: ["AI development tools"],
    },
    cover: {
      src: "/images/projects/photographer-website/cover.jpg",
      width: 1600,
      height: 1200,
      alt: {
        ru: "Абстрактная демонстрационная обложка: сайт фотографа",
        en: "Abstract demo cover: photographer website",
      },
    },
    gallery: [
      {
        src: "/images/projects/photographer-website/1.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Сайт фотографа: демонстрационное изображение 1",
          en: "Photographer website: demo image 1",
        },
      },
      {
        src: "/images/projects/photographer-website/2.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Сайт фотографа: демонстрационное изображение 2",
          en: "Photographer website: demo image 2",
        },
      },
      {
        src: "/images/projects/photographer-website/3.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Сайт фотографа: демонстрационное изображение 3",
          en: "Photographer website: demo image 3",
        },
      },
    ],
    challenge: {
      ru: "Пример задачи: дать снимкам главное место и не мешать им интерфейсом.",
      en: "Example challenge: give the photographs priority and keep the interface out of the way.",
    },
    approach: {
      ru: "Пример раздела. Опишите здесь, какие решения вы приняли и почему.",
      en: "Sample section. Describe the decisions you made and why.",
    },
    process: [
      {
        ru: "Составить список того, что посетителю нужно найти в первую очередь.",
        en: "List what a visitor needs to find first.",
      },
      {
        ru: "Набросать структуру страниц для телефона и компьютера.",
        en: "Sketch the page structure for phone and desktop.",
      },
      {
        ru: "Собрать сайт с помощью ИИ-инструментов и вручную проверить результат.",
        en: "Build the site with AI tools and check the output by hand.",
      },
    ],
    result: {
      ru: "Пример раздела. Опишите, что получилось в итоге, и приложите финальные материалы. Не указывайте цифры и отзывы, которых не было.",
      en: "Sample section. Describe the finished work and add the final assets. Do not list numbers or feedback that do not exist.",
    },
  },
  {
    id: "demo-5",
    slug: "vertical-promo-video",
    title: {
      ru: "Вертикальный промо-ролик",
      en: "Vertical promo video",
    },
    summary: {
      ru: "Пример кейса: вертикальное видео для соцсетей.",
      en: "Sample case study: a vertical video for social media.",
    },
    description: {
      ru: "Пример кейса: вертикальное видео для соцсетей. Реальной работы и клиента за ним нет. Замените этот текст описанием своего проекта: что это, для кого и какова была ваша роль.",
      en: "Sample case study: a vertical video for social media. There is no real work or client behind it. Replace this text with your own project: what it is, who it is for and what your role was.",
    },
    category: "video",
    year: 2026,
    type: "concept",
    isDemo: true,
    featured: true,
    tools: {
      ru: ["Adobe", "CapCut"],
      en: ["Adobe", "CapCut"],
    },
    cover: {
      src: "/images/projects/vertical-promo-video/cover.jpg",
      width: 1600,
      height: 1200,
      alt: {
        ru: "Абстрактная демонстрационная обложка: вертикальный промо-ролик",
        en: "Abstract demo cover: vertical promo video",
      },
    },
    gallery: [
      {
        src: "/images/projects/vertical-promo-video/1.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Вертикальный промо-ролик: демонстрационное изображение 1",
          en: "Vertical promo video: demo image 1",
        },
      },
      {
        src: "/images/projects/vertical-promo-video/2.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Вертикальный промо-ролик: демонстрационное изображение 2",
          en: "Vertical promo video: demo image 2",
        },
      },
      {
        src: "/images/projects/vertical-promo-video/3.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Вертикальный промо-ролик: демонстрационное изображение 3",
          en: "Vertical promo video: demo image 3",
        },
      },
    ],
    challenge: {
      ru: "Пример задачи: донести одну мысль за несколько секунд, в том числе без звука.",
      en: "Example challenge: get one idea across in a few seconds, including without sound.",
    },
    approach: {
      ru: "Пример раздела. Опишите здесь, какие решения вы приняли и почему.",
      en: "Sample section. Describe the decisions you made and why.",
    },
    process: [
      {
        ru: "Отобрать материал и определить главную мысль.",
        en: "Select footage and define the main idea.",
      },
      {
        ru: "Собрать черновой монтаж и выстроить ритм.",
        en: "Assemble a rough cut and set the pacing.",
      },
      {
        ru: "Доработать звук, цвет и титры.",
        en: "Refine sound, colour and titles.",
      },
    ],
    result: {
      ru: "Пример раздела. Опишите, что получилось в итоге, и приложите финальные материалы. Не указывайте цифры и отзывы, которых не было.",
      en: "Sample section. Describe the finished work and add the final assets. Do not list numbers or feedback that do not exist.",
    },
  },
  {
    id: "demo-6",
    slug: "event-banners",
    title: {
      ru: "Баннеры для мероприятия",
      en: "Event banners",
    },
    summary: {
      ru: "Пример кейса: баннеры для вымышленного мероприятия.",
      en: "Sample case study: banners for a fictional event.",
    },
    description: {
      ru: "Пример кейса: баннеры для вымышленного мероприятия. Реальной работы и клиента за ним нет. Замените этот текст описанием своего проекта: что это, для кого и какова была ваша роль.",
      en: "Sample case study: banners for a fictional event. There is no real work or client behind it. Replace this text with your own project: what it is, who it is for and what your role was.",
    },
    category: "design",
    year: 2026,
    type: "concept",
    isDemo: true,
    featured: true,
    tools: {
      ru: ["Adobe"],
      en: ["Adobe"],
    },
    cover: {
      src: "/images/projects/event-banners/cover.jpg",
      width: 1600,
      height: 1200,
      alt: {
        ru: "Абстрактная демонстрационная обложка: баннеры для мероприятия",
        en: "Abstract demo cover: event banners",
      },
    },
    gallery: [
      {
        src: "/images/projects/event-banners/1.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Баннеры для мероприятия: демонстрационное изображение 1",
          en: "Event banners: demo image 1",
        },
      },
      {
        src: "/images/projects/event-banners/2.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Баннеры для мероприятия: демонстрационное изображение 2",
          en: "Event banners: demo image 2",
        },
      },
      {
        src: "/images/projects/event-banners/3.jpg",
        width: 1600,
        height: 1200,
        alt: {
          ru: "Баннеры для мероприятия: демонстрационное изображение 3",
          en: "Event banners: demo image 3",
        },
      },
    ],
    challenge: {
      ru: "Пример задачи: сохранить один стиль в форматах с разными пропорциями.",
      en: "Example challenge: keep one visual style across formats with different proportions.",
    },
    approach: {
      ru: "Пример раздела. Опишите здесь, какие решения вы приняли и почему.",
      en: "Sample section. Describe the decisions you made and why.",
    },
    process: [
      {
        ru: "Определить форматы и главный текст.",
        en: "Define the formats and the key text.",
      },
      {
        ru: "Выбрать сетку, шрифты и палитру.",
        en: "Choose a grid, typefaces and palette.",
      },
      {
        ru: "Адаптировать макет под каждый формат и проверить читаемость.",
        en: "Adapt the layout to each format and check readability.",
      },
    ],
    result: {
      ru: "Пример раздела. Опишите, что получилось в итоге, и приложите финальные материалы. Не указывайте цифры и отзывы, которых не было.",
      en: "Sample section. Describe the finished work and add the final assets. Do not list numbers or feedback that do not exist.",
    },
  },
];
