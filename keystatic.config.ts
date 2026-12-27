import { collection, config, fields } from "@keystatic/core";

/**
 * Локально адмінка є завжди (без ключів вона пропонує створити GitHub App).
 * На живому сайті — лише коли у Vercel додані ключі GitHub App; без них /keystatic віддає 404, а збірка не падає.
 * Перевіряти тільки на сервері: у браузері цих змінних немає.
 */
export const showAdminUI =
  process.env.NODE_ENV === "development" ||
  Boolean(
    process.env.KEYSTATIC_GITHUB_CLIENT_ID &&
      process.env.KEYSTATIC_GITHUB_CLIENT_SECRET &&
      process.env.KEYSTATIC_SECRET,
  );

/** Репозиторій, у який пише адмінка. */
export const githubRepo = "Anastasi-Design/portfolio-system";

const required = { isRequired: true } as const;
const requiredText = { length: { min: 1 } };

// картинки кейсу лежать у src/assets/works/<slug>/ (cover.webp, ogImage.jpg)
const worksImages = "src/assets/works";

export default config({
  // «Зберегти» в адмінці — це коміт у репозиторій, і локально, і на живому сайті
  storage: { kind: "github", repo: githubRepo },
  locale: "uk-UA",
  ui: { brand: { name: "Anastasi-Design" } },
  collections: {
    work: collection({
      label: "Work",
      path: "src/content/work/*",
      slugField: "title",
      previewUrl: "/preview/start?branch={branch}&to=/work/{slug}",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["title", "order", "year"],
      schema: {
        title: fields.slug({
          name: {
            label: "Назва",
            description: "Заголовок картки і сторінки",
            validation: required,
          },
          slug: {
            label: "Адреса (slug)",
            description: "Частина адреси сторінки: /work/bakery-redesign. Тільки латиниця, цифри й дефіс",
            validation: {
              pattern: {
                regex: /^[a-z0-9]+(-[a-z0-9]+)*$/,
                message: "Тільки малі латинські літери, цифри й дефіс, наприклад bakery-redesign",
              },
            },
          },
        }),
        role: fields.text({
          label: "Роль",
          description: "Що саме ти робила у проєкті",
          validation: requiredText,
        }),
        year: fields.integer({
          label: "Рік",
          description: "Коли зроблено",
          validation: { isRequired: true, min: 2000, max: 2100 },
        }),
        order: fields.integer({
          label: "Порядок",
          description: "Місце кейсу в списку робіт: 1, 2, 3… Числа не повинні повторюватись",
          validation: { isRequired: true, min: 1 },
        }),
        tags: fields.array(fields.text({ label: "Тег", validation: requiredText }), {
          label: "Теги",
          description: "Платформа й індустрія, мітки на картці. Кожен тег — окремий рядок",
          itemLabel: (props) => props.value,
        }),
        summary: fields.text({
          label: "Короткий опис",
          description: "Текст картки і опис для пошуковиків",
          validation: requiredText,
        }),
        cover: fields.image({
          label: "Обкладинка",
          description: "Картинка картки, у WebP",
          directory: worksImages,
          validation: required,
        }),
        coverAlt: fields.text({
          label: "Опис обкладинки (alt)",
          description: "Текст для скрінрідера і на випадок, коли картинка не завантажилась",
          validation: requiredText,
        }),
        content: fields.markdoc({
          label: "Текст кейсу",
          description: "Задача, процес, рішення, результат",
          options: { image: { directory: worksImages } },
        }),
        draft: fields.checkbox({
          label: "Чернетка",
          description: "Увімкнено — кейс не показується на сайті",
          defaultValue: false,
        }),
        ogImage: fields.image({
          label: "Картинка для шерингу (OG)",
          description: "Що бачать у месенджері, коли ділишся посиланням: JPG або PNG, 1200×630",
          directory: worksImages,
        }),
      },
    }),
  },
});
