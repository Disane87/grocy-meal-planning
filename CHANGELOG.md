## [0.9.2](https://github.com/Disane87/grocy-meal-planning/compare/v0.9.1...v0.9.2) (2026-12-28)

### Bug Fixes

* **deps:** resolve all npm audit findings ([bea5ce2](https://github.com/Disane87/grocy-meal-planning/commit/bea5ce21fb7210b2e5eac47e98aaf4c10633fe9b))
## [0.9.1](https://github.com/Disane87/grocy-meal-planning/compare/v0.9.0...v0.9.1) (2026-12-28)

### Bug Fixes

* **import:** stop recipe import from hanging and losing data ([76baa4e](https://github.com/Disane87/grocy-meal-planning/commit/76baa4e4ef73410533f4a6119810d9106eb35364))
## [0.9.0](https://github.com/Disane87/grocy-meal-planning/compare/v0.8.0...v0.9.0) (2026-11-27)

### Features

* **plan:** show previous, current and next week and hide meal plan sections ([2436d06](https://github.com/Disane87/grocy-meal-planning/commit/2436d0631b78a8777c55ae394bb0f808e16d52f1))
## [0.8.0](https://github.com/Disane87/grocy-meal-planning/compare/v0.7.6...v0.8.0) (2026-11-25)

### Features

* **card:** redesign recipe card with visible actions ([22dc89b](https://github.com/Disane87/grocy-meal-planning/commit/22dc89b031ef41b35c515898c352f73123b601bb))
* **desktop:** single-week grid grouped by meal plan section ([785da9a](https://github.com/Disane87/grocy-meal-planning/commit/785da9abd732775b01c5308df0e2bb855f980061))
* **mobile:** app shell with day strip, day detail and bottom navigation ([ae2df68](https://github.com/Disane87/grocy-meal-planning/commit/ae2df68d035a86b0b7c5607fe3635e6481a88115))
* **plan:** add pure meal plan view helpers ([94f72e7](https://github.com/Disane87/grocy-meal-planning/commit/94f72e76a6b5f3a6685bd016102ff580dda952eb))
* **plan:** plan meals into sections from sheets and drag and drop ([ef26201](https://github.com/Disane87/grocy-meal-planning/commit/ef262012e93214541460da7ac885c432766d36cf))
* **settings:** settings tab and desktop settings panel ([5ae0027](https://github.com/Disane87/grocy-meal-planning/commit/5ae00271445e2cc69953ef957bd88c42754d4e1c))

### Bug Fixes

* **card:** touch fallback for compact actions, dim whole done card ([965ac1c](https://github.com/Disane87/grocy-meal-planning/commit/965ac1cd2db78b16b29b2024e5ce5c719c687ffd))
* **desktop:** keep day columns scrollable inside fixed grid row ([9393293](https://github.com/Disane87/grocy-meal-planning/commit/939329329ea8cdd05a4d3bb4c70259e846f1c045))
* **plan:** compare recipe ids numerically in visibleMeals ([55d7bee](https://github.com/Disane87/grocy-meal-planning/commit/55d7bee5a379a8c8454b3cc99695d227bb4db5d8))
* **plan:** fall back to a visible section chip in sheets and share section load ([748a699](https://github.com/Disane87/grocy-meal-planning/commit/748a69975f5344bf2a926845be34d56fd888e972))
* **plan:** reload meal plan sections after reconfiguration ([01005a0](https://github.com/Disane87/grocy-meal-planning/commit/01005a08ce97c8e0b71aa940693a63a818d7bee9))
* **settings:** shared share service, header share, release notes toast, dialog style ([744b655](https://github.com/Disane87/grocy-meal-planning/commit/744b6557ad4f16973863a6a1e98f7de0ca02d344))
* **ui:** address final review findings ([e3823fd](https://github.com/Disane87/grocy-meal-planning/commit/e3823fddbdd55df4f3812db919cb6fec1ca06cc3))
* **ui:** polish after final review ([b66e252](https://github.com/Disane87/grocy-meal-planning/commit/b66e252e78bf538191811198c73570ebe720e7d0))
* **ui:** use primary text for active segment label ([581a54d](https://github.com/Disane87/grocy-meal-planning/commit/581a54dc16c77e52aebffb556fea25b15bf15acb))
## [0.7.6](https://github.com/Disane87/grocy-meal-planning/compare/v0.7.5...v0.7.6) (2026-11-25)

### Bug Fixes

* **images:** request resized recipe pictures from Grocy ([0909e0f](https://github.com/Disane87/grocy-meal-planning/commit/0909e0f3fa8eb0a94f8d3263fc88ec588333a28a))
## [0.7.5](https://github.com/Disane87/grocy-meal-planning/compare/v0.7.4...v0.7.5) (2026-10-09)
## [0.7.4](https://github.com/Disane87/grocy-meal-planning/compare/v0.7.3...v0.7.4) (2026-09-02)

### Bug Fixes

* **grocy:** route API calls through server proxy when CORS blocks them ([3743642](https://github.com/Disane87/grocy-meal-planning/commit/37436423a4bd148f3b1f7b3f035c01061fba3db1))
## [0.7.3](https://github.com/Disane87/grocy-meal-planning/compare/v0.7.2...v0.7.3) (2026-05-10)
## [0.7.2](https://github.com/Disane87/grocy-meal-planning/compare/v0.7.1...v0.7.2) (2026-05-10)
## [0.7.1](https://github.com/Disane87/grocy-meal-planning/compare/v0.7.0...v0.7.1) (2026-05-10)
## [0.7.0](https://github.com/Disane87/grocy-meal-planning/compare/v0.6.2...v0.7.0) (2026-05-10)

### Features

* **deploy:** add Coolify deploy scripts and SPA fallback ([f2a3068](https://github.com/Disane87/grocy-meal-planning/commit/f2a3068ec7b084a92cbdcc42f10bfb1eb1d5dba9))
## [0.6.2](https://github.com/Disane87/grocy-meal-planning/compare/v0.6.1...v0.6.2) (2026-03-22)

### Bug Fixes

* whitelist meal_plan fields in updateMeal to avoid Grocy 400 errors ([9fccf3d](https://github.com/Disane87/grocy-meal-planning/commit/9fccf3d7c70710543f9a1b2caa04ffced2f45f9e))
## [0.6.1](https://github.com/Disane87/grocy-meal-planning/compare/v0.6.0...v0.6.1) (2026-03-22)

### Bug Fixes

* subscribe to updateMeal observable and consume recipe stock on done ([56fc338](https://github.com/Disane87/grocy-meal-planning/commit/56fc338a55f18a8530f8078fb2cdc48dad7b1c2e))
## [0.6.0](https://github.com/Disane87/grocy-meal-planning/compare/v0.5.1...v0.6.0) (2026-02-24)

### Features

* add recipe import from Chefkoch and Picnic URLs ([bd69625](https://github.com/Disane87/grocy-meal-planning/commit/bd696253aafbab11c2c98a84d5c973056862186a))
* **api:** add image fetching endpoint with CORS support ([9c992c9](https://github.com/Disane87/grocy-meal-planning/commit/9c992c965224b0cabe4b04bc388b312410e99e5c))
* enable additional plugins in settings.json ([7b52aa5](https://github.com/Disane87/grocy-meal-planning/commit/7b52aa521d039736e2ed0bfd43a3eaa188d5e9ba))
* enhance UI components and improve recipe import functionality ([529a344](https://github.com/Disane87/grocy-meal-planning/commit/529a3449ce6aca53155f9d11e4b03a2f327eb469))
* **server:** add meal planning server with image and recipe fetching APIs ([0237de3](https://github.com/Disane87/grocy-meal-planning/commit/0237de33e355c77dd000da2c7f9858cd4763dc9e))
## [0.5.1](https://github.com/Disane87/grocy-meal-planning/compare/v0.5.0...v0.5.1) (2026-02-17)

### Bug Fixes

* set background-color on html element for iOS safe zone in dark mode ([67764b4](https://github.com/Disane87/grocy-meal-planning/commit/67764b4b7268931b44ec50895611c3426bd6b83a))
## [0.5.0](https://github.com/Disane87/grocy-meal-planning/compare/v0.4.3...v0.5.0) (2026-02-16)

### Features

* add initial Product Requirements Document and settings configuration ([660d84f](https://github.com/Disane87/grocy-meal-planning/commit/660d84fde237adbb961624379e678482fb77b346))
## [0.4.3](https://github.com/Disane87/grocy-meal-planning/compare/v0.4.2...v0.4.3) (2026-02-16)

### Bug Fixes

* restore mobile scrolling broken by safe area insets ([9408b90](https://github.com/Disane87/grocy-meal-planning/commit/9408b90842d884d718cc78df053cc3b99059a7af))
## [0.4.2](https://github.com/Disane87/grocy-meal-planning/compare/v0.4.1...v0.4.2) (2026-02-16)

### Bug Fixes

* move safe area insets from root container to inner elements to restore mobile scrolling ([22ea77f](https://github.com/Disane87/grocy-meal-planning/commit/22ea77f22b3486caecdc938a83154bab06d420c9))
## [0.4.1](https://github.com/Disane87/grocy-meal-planning/compare/v0.4.0...v0.4.1) (2026-02-16)

### Bug Fixes

* add iOS Safari safe area support for notch/Dynamic Island/home indicator ([5416f74](https://github.com/Disane87/grocy-meal-planning/commit/5416f74179cd544b7c97fcff788f5a6760adbc3e))
## [0.4.0](https://github.com/Disane87/grocy-meal-planning/compare/v0.3.0...v0.4.0) (2026-02-16)

### Features

* enhance recipe picker and sidebar with refresh functionality and UI improvements ([5044e6e](https://github.com/Disane87/grocy-meal-planning/commit/5044e6e27c412d707aee4b480ba4745b456b1b03))
## [0.3.0](https://github.com/Disane87/grocy-meal-planning/compare/v0.2.2...v0.3.0) (2026-02-16)

### Features

* add recipe picker sheet component with search functionality ([52ed182](https://github.com/Disane87/grocy-meal-planning/commit/52ed1822100a82e118ba2f8e4bf7e97b13345afe))
## [0.2.2](https://github.com/Disane87/grocy-meal-planning/compare/v0.2.1...v0.2.2) (2025-12-28)
## [0.2.1](https://github.com/Disane87/grocy-meal-planning/compare/v0.2.0...v0.2.1) (2025-12-28)

### Bug Fixes

* disable automatic deployments in Vercel workflow and add .npmrc for legacy peer dependencies ([1800c5c](https://github.com/Disane87/grocy-meal-planning/commit/1800c5cdcc4e519513b5cd40dac00f18579b593e))
## 0.2.0 (2025-12-28)

### Features

* :sparkles: Multi week view ([e622be9](https://github.com/Disane87/grocy-meal-planning/commit/e622be9d084a04b8c12223a21ac6953efe96ea15))
* :sparkles: Open recipe in grocy from recipe card ([1035c9e](https://github.com/Disane87/grocy-meal-planning/commit/1035c9e4007b98e13fa9c6225b92958fcd8d4529))
* add recipe sidebar and scheduler components; refactor meal handling in recipe card ([910567e](https://github.com/Disane87/grocy-meal-planning/commit/910567ea276afad19e5b12ffd3c38859bf3fb9f4))
* add Tailwind CSS configuration files for styling ([17b2e59](https://github.com/Disane87/grocy-meal-planning/commit/17b2e5999186c6dd03294858789e0bb38d2e3734))
* almost finished 🎉 ([2988469](https://github.com/Disane87/grocy-meal-planning/commit/2988469888f38eded31c5ecf88a75c0d903b7262))
* almost there 🎉 ([81c26dc](https://github.com/Disane87/grocy-meal-planning/commit/81c26dc2a7858a96538b97212d47777e03a3c424))
* enhance Grocy Config component styling for improved UI and dark mode support ([b87c326](https://github.com/Disane87/grocy-meal-planning/commit/b87c3263c03f36958c7d71b018d34b74e0e88781))
* Enhance recipe card with AI planning indicator and update meal interface ([aed4402](https://github.com/Disane87/grocy-meal-planning/commit/aed4402e1a74a52f6d449cf07ab0cfc1bfe2d230))
* enhance recipe sidebar and scheduler components with improved styling and layout ([8d49dc8](https://github.com/Disane87/grocy-meal-planning/commit/8d49dc8cbb93c7bd5c69a8ddcc6feee9afeacb95))
* enhance Vercel build script to use environment variables for commit info fallback ([91a3f2e](https://github.com/Disane87/grocy-meal-planning/commit/91a3f2ec06116458a7f74a2080399f1ebde42d62))
* first release ✨ ([36d8d51](https://github.com/Disane87/grocy-meal-planning/commit/36d8d51eeaff34b7553201b473c06b5198bd9583))
* Implement complete Release Notes system with automated generation and display ([813992c](https://github.com/Disane87/grocy-meal-planning/commit/813992cd5270a8fc6f48c766e490adaefe5ab5c6))
* Implement dark mode toggle and theme selection ([1d94df5](https://github.com/Disane87/grocy-meal-planning/commit/1d94df512dda799e39a9d0a40f99cbcb080c24de))
* init ([d7436e4](https://github.com/Disane87/grocy-meal-planning/commit/d7436e48a2a3dd4437d46b2eabdba8345185aeb1))
* pwa ready ([5512e68](https://github.com/Disane87/grocy-meal-planning/commit/5512e68fb7c9d903c3d2d7ab70ed37e1f1a342fe))
* Update German translation for "WEEK" in i18n files ([ccaa67f](https://github.com/Disane87/grocy-meal-planning/commit/ccaa67f9b829ef35a41b9d5fd8bd5cc3ff99fb15))
* Update week view layout ([e3e96e0](https://github.com/Disane87/grocy-meal-planning/commit/e3e96e0cf5806aa96945dd8f82f33935f48d2231))

### Bug Fixes

* added some fixes and enhancements ([851cb57](https://github.com/Disane87/grocy-meal-planning/commit/851cb57ede517a4f969c5b963f0444260f1f01c9)), closes [#3](https://github.com/Disane87/grocy-meal-planning/issues/3)
* added some fixes and enhancements ([3ceec4d](https://github.com/Disane87/grocy-meal-planning/commit/3ceec4dd278ad27dc777081a8a39cdc0110ea4f8)), closes [#3](https://github.com/Disane87/grocy-meal-planning/issues/3)
* aspect ration for recipe images to 16:9 ([fbd070e](https://github.com/Disane87/grocy-meal-planning/commit/fbd070efc058f2739da0317803aba0769319c9b4))
* og image ([1a83802](https://github.com/Disane87/grocy-meal-planning/commit/1a83802327cd2cdc6dceb17838c1c2d8391729d0))
* remove unnecessary whitespace in release notes generation scripts ([ee943ae](https://github.com/Disane87/grocy-meal-planning/commit/ee943aed08b82cc801ebc73e6829b7ee1c385baa))
* update Node.js version to 22 in release workflows ([12131c0](https://github.com/Disane87/grocy-meal-planning/commit/12131c00a944749e787958a53309532d0e624d12))
* update outputDirectory in vercel.json to correct path ([67496cd](https://github.com/Disane87/grocy-meal-planning/commit/67496cdd2cb7513b56562769306d756d85da7db0))
* update outputDirectory in vercel.json to correct path ([f9e5909](https://github.com/Disane87/grocy-meal-planning/commit/f9e5909df0592efb1859538ef62edd1f288fb07a))
* use --legacy-peer-deps flag for npm ci in release and Vercel deploy workflows ([6dcad92](https://github.com/Disane87/grocy-meal-planning/commit/6dcad92a821dc2d3549acf0796dd5daa0f20e8b1))
