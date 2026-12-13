# About

Этот файл описывает ...

## Справка по учебным проектам

```text
learning-projects/
├── main-index.md           <-- Единый файл-справка по всему дереву
├── step-00                 <-- Проект типа "Hello world"
├── step-01
│   └──Ext.Window
│      ├── Gemini-plan.md   <-- Локальная справка раздела
│      ├── 00_first_window
│      ├── autoWidth_autoHeight
│      ├── change_size
│      ├── example_hide
│      ├── max_min_window
│      ├── no_change_size
│      ├── without_change_position_on_the_screen
│      ├── without_size
│      └── xtype_demo
├── step-02
│   ├── Gemini-plan.md      <-- Локальная справка раздела
│   ├── Ext.Button
│       ├── index-button.js
│       └── index-closures.js
│   ├── Ext.form.FormPanel
│   └── Ext.Panel
├── step-03     <-- Локальной справки нет: описание прямо в main-index.md
├── step-04     <-- Локальной справки нет: описание прямо в main-index.md
├── step-05     <-- Локальной справки нет: описание прямо в main-index.md
├── step-06     <-- Локальной справки нет: описание прямо в main-index.md
├── step-07     <-- Локальной справки нет: описание прямо в main-index.md
│   └── js
│       ├── layout-absolute-demo.js
│       ├── layout-accordion-demo.js
│       ├── layout-border-demo.js
│       ├── layout-column-demo.js
│       ├── layout-fit-demo.js
│       ├── layout-form-demo.js
│       ├── layout-hbox-demo.js
│       └── layout-vbox-demo.js
├── step-08     <-- Локальной справки нет: описание прямо в main-index.md
│   ├── ComboBox-ArrayStore
```

Это рекомендации ИИ. 

## 1. Обзор разделов
- `frontend/` — интерфейсы и формы *(есть локальная справка: `frontend/README.md`)*
- `tooling-and-ui/` — сборка, окружение и компоненты *(есть локальная справка: `tooling-and-ui/NOTES.md`)*
- `experiments/` — разовые проверки гипотез *(локальных справок нет, детали ниже)*

## 2. Вложенные справочные файлы
- [frontend/README.md](frontend/README.md) — стек, соглашения и список учебных задач по фронтенду.
- [tooling-and-ui/NOTES.md](tooling-and-ui/NOTES.md) — заметки по конфигурации, запускам и особенностям компонентов.

## 3. Реестр проектов

| Путь | Назначение | Источник деталей | Статус |
| :--- | :--- |:--------------------------| :--- |
| `frontend/01-forms-validation` | Валидация полей и маски ввода | `frontend/README.md`      | Готово |
| `frontend/02-grid-layouts` | Адаптивные и вложенные раскладки | `frontend/README.md`      | В работе |
| `tooling-and-ui/01-vite-sandbox` | Быстрый старт и проверка сборки | `tooling-and-ui/NOTES.md` | Готово |
| `experiments/01-file-api-demo` | Чтение и сохранение локальных файлов | Этот файл (см. п. 4)      | Пауза |
| `experiments/02-mini-parser` | Разбор текстовых структур | Этот файл (см. п. 4)      | Идея |


## 4. Заметки для папок без собственной справки
- `experiments/01-file-api-demo`: проверен базовый сценарий работы с файлами; нужно дописать обработку ошибок при отмене диалога.
- `experiments/02-mini-parser`: черновик правил разбора; входные примеры лежат внутри каталога.