const DEFAULT_WIDGET_IMAGE = "https://www.ligastavok.ru/files/file/16326/Marketing_widgetProgressBar_Bg.webp";
const DEFAULT_TERM_IMAGE = "https://www.ligastavok.ru/files/file/11160/Freebet_3x.webp";
const DEFAULT_LEGACY_IMAGE_URL = "https://www.ligastavok.ru/files/file/16316/MarketingImg_reBrand.webp";
const DEFAULT_MARKETING1_IMAGE_URL =
  "https://www.ligastavok.ru/files/file/19310/b6565f47-bc3d-40a7-8233-fe473381fc2df.webp";
const LEGACY_MARKETING1_IMAGE_URLS = [
  DEFAULT_LEGACY_IMAGE_URL,
  "https://www.ligastavok.ru/files/file/14559/freebetVsem_marketingPromoImg.webp"
];
const DEFAULT_BANNER_BACKGROUND_URL = "https://www.ligastavok.ru/files/file/18198/BG_Patern.webp";
const DEFAULT_BANNER_OVERLAY_IMAGE_URL = "https://www.ligastavok.ru/files/file/18185/Image_2x.webp";
const DEFAULT_RIVE_ANIMATION_URL = "https://www.ligastavok.ru/files/file/18736/compainanimation.riv";
const LEGACY_BANNER_OVERLAY_IMAGE_URLS = [
  "https://www.ligastavok.ru/files/file/14559/freebetVsem_marketingPromoImg.webp",
  DEFAULT_LEGACY_IMAGE_URL
];
const LEGACY_SECONDARY_BUTTON_URL = "https://www.ligastavok.ru/files/file/16671/FREEBETVSEM.pdf";
const DEFAULT_WIDGET_SUBTITLE = "Учитываются только рассчитанные ставки";
const DEFAULT_WIDGET_PROGRESS_LABEL = "Ставок сделано на сумму:";
const DEFAULT_PROMO_TITLE = "Акция";
const TOURNAMENT_SECONDARY_BUTTON_TEXT = "Полные правила";
const DEFAULT_HEADER_TYPE = "marketing2";
const DEFAULT_REMAINING_TIME = { dateLabel: "Осталось дней", timeLabel: "Осталось" };
const CUSTOM_TEMPLATES_STORAGE_KEY = "promo-json-generator-custom-templates";
const BUILTIN_TEMPLATE_OPTIONS = [
  { value: "offer", label: "Оффер" },
  { value: "tasks", label: "Задания" },
  { value: "bigGame", label: "Очень большая игра" },
  { value: "json", label: "Заполнить через JSON" },
  { value: "blank", label: "Пустой шаблон" }
];

function makePromoHeader({
  header = "",
  imageUrl = "",
  backgroundUrl = DEFAULT_BANNER_BACKGROUND_URL,
  animationType = "none",
  animationUrl = ""
} = {}) {
  const promoHeader = {
    backgroundUrl,
    animationType: "none",
    title: header
  };
  const trimmedImageUrl = String(imageUrl || "").trim();
  if (trimmedImageUrl) {
    promoHeader.imageUrl = trimmedImageUrl;
  }

  const trimmedAnimationUrl = String(animationUrl || "").trim();
  if (animationType === "rive" && trimmedAnimationUrl) {
    promoHeader.animationType = "rive";
    promoHeader.animationUrl = trimmedAnimationUrl;
  }

  return promoHeader;
}

const templates = {
  offer: {
    switcherByPromoId: ["S_FBV_VGD500_2305", "TESTDV"],
    common: {
      title: "Акция",
      headerType: DEFAULT_HEADER_TYPE,
      imageUrl: DEFAULT_MARKETING1_IMAGE_URL,
      header: "Фрибет 500",
      promoHeader: makePromoHeader({
        header: "Фрибет 500",
        imageUrl: DEFAULT_BANNER_OVERLAY_IMAGE_URL
      }),
      content: "",
      rules: [
        {
          header: "Основная информация",
          content: "Пополни счёт от 500 ₽, затем сделай одну или несколько ставок с кэфом от 1,3 на 500 ₽ и получи фрибет 500",
          widgets: [
            {
              type: "progressBar",
              position: "bottom",
              enabled: true,
              campaignId: "S_FBV_VGD500_2305",
              title: "Твой прогресс",
              progressText: DEFAULT_WIDGET_PROGRESS_LABEL,
              imageUrl: DEFAULT_WIDGET_IMAGE,
              remainingTime: { ...DEFAULT_REMAINING_TIME }
            }
          ]
        },
        {
          header: "Какие ставки учитываются",
          content: "Учитываются все рассчитанные пари с кэфом от 1,3, кроме «систем», ставок на фрибет и на быстрые игры, а также ставок со статусом «Отмена», «Выкуп» и «Возврат»"
        },
        {
          header: "Успей до 6 июня",
          content: "Пополни счёт, сделай ставки и дождись их расчёта до 6 июня 12:00 МСК"
        },
        {
          header: "Когда начислят фрибет",
          content: "Фрибет будет начислен после расчёта всех ставок. Фрибет действует 7 дней с момента начисления для пари вида «одинар»"
        }
      ],
      primaryButtonText: "За фрибетом",
      primaryButtonUrl: "https://www.ligastavok.ru/PersonalFolder/Accounts/Deposit",
      secondaryButtonText: "Полные правила акции",
      secondaryButtonUrl: ""
    }
  },
  tasks: {
    switcherByPromoId: ["TEST_REACT_TASK1", "TESTDV", "S_FBV_ZAD1000_2305"],
    common: {
      title: "Акция",
      headerType: DEFAULT_HEADER_TYPE,
      imageUrl: "https://www.ligastavok.ru/files/file/16685/marketingimg_rebrand_2.webp",
      header: "Фрибет 1000",
      promoHeader: makePromoHeader({
        header: "Фрибет 1000",
        imageUrl: "https://www.ligastavok.ru/files/file/16685/marketingimg_rebrand_2.webp"
      }),
      content: "",
      rules: [
        {
          header: "Основная информация",
          content: "Выполни все задания, получи фрибет 1000 и переходи к следующему этапу с бонусом 1500\n\nЗадания могут выполняться параллельно и в любом порядке. Учитываются рассчитанные пари, кроме «систем», ставок на фрибет и на быстрые игры, а также ставок со статусом «Отмена», «Выкуп» и «Возврат»\n\nПрогресс выполнения может обновляться до 5 минут"
        },
        makeWidgetRule("Задание №1", "Единоразово пополни счёт от 1000 ₽", "S_FBV_ZAD1000_2305_DEP", "Депозитов внесено:"),
        makeWidgetRule("Задание №2", "Заключи выигрышный «одинар» от 500 ₽ с кэфом от 1,7 в Live", "S_FBV_ZAD1000_2305_WIN_LIVE_BET", "Выигранных одинаров:"),
        makeWidgetRule("Задание №3", "Поставь «одинар» от 500 ₽ с кэфом от 1,5 в прематче", "S_FBV_ZAD1000_2305_PRE_BET", "Одинаров рассчитано:"),
        makeWidgetRule("Задание №4", "Поставь «экспресс» от 500 ₽ из 3+ событий с общим кэфом от 2,5", "S_FBV_ZAD1000_2305_EXP_BET", "Экспрессов рассчитано:"),
        {
          header: "Успей до 6 июня",
          content: "Выполни задания до 6 июня 12:00 МСК.\n\nПосле выполнения всех заданий тебе будет начислен фрибет 1000 и откроется третий этап с фрибетом 1500. Пройди все этапы и получи максимум бонусов:",
          terms: [
            { header: "ЭТАП 2", content: "1000", imageUrl: DEFAULT_TERM_IMAGE },
            { header: "ЭТАП 3", content: "1500", imageUrl: DEFAULT_TERM_IMAGE },
            { header: "ЭТАП 4", content: "2000", imageUrl: DEFAULT_TERM_IMAGE },
            { header: "ЭТАП 5", content: "10 000", imageUrl: DEFAULT_TERM_IMAGE }
          ]
        }
      ],
      primaryButtonText: "За фрибетом",
      primaryButtonUrl: "https://www.ligastavok.ru/home",
      secondaryButtonText: "Полные правила акции",
      secondaryButtonUrl: ""
    }
  },
  bigGame: {
    switcherByPromoId: ["VERYVIPGRAND1"],
    common: {
      title: "Очень большая игра",
      headerType: DEFAULT_HEADER_TYPE,
      imageUrl: "https://www.ligastavok.ru/files/file/17495/mail_1080_500.webp",
      header: "До 350 000 фрибетами",
      promoHeader: makePromoHeader({
        header: "До 350 000 фрибетами",
        imageUrl: "https://www.ligastavok.ru/files/file/17495/mail_1080_500.webp"
      }),
      content:
        "Получи 35 фрибетов по 10 000, последовательно выполняя шаги в течение 30 дней. <br>После выполнения очередного шага заходи в раздел, чтобы отслеживать свой прогресс.<br>Подробности в правилах акции или в сторис. ",
      rules: [
        {
          header: "Шаг второй",
          content: "Заключи пари на общую сумму от 500 000 ₽ и получи 3 фрибета по 10 000.",
          widgets: [
            {
              type: "progressBar",
              position: "bottom",
              enabled: true,
              campaignId: "VERYVIPGRAND1",
              title: "Твой прогресс",
              progressText: DEFAULT_WIDGET_PROGRESS_LABEL,
              imageUrl: DEFAULT_WIDGET_IMAGE,
              remainingTime: { ...DEFAULT_REMAINING_TIME }
            }
          ]
        },
        {
          header: "Какие ставки учитываются",
          content: "Учитываются все рассчитанные пари, кроме «систем», ставок на фрибет, а также ставок со статусом «Отмена», «Выкуп» и «Возврат»."
        }
      ],
      primaryButtonText: "Заключить пари",
      primaryButtonUrl: "https://www.ligastavok.ru/home",
      secondaryButtonText: "Полные правила акции",
      secondaryButtonUrl: ""
    }
  },
  blank: {
    switcherByPromoId: [""],
    common: {
      title: "Акция",
      headerType: DEFAULT_HEADER_TYPE,
      imageUrl: "",
      header: "",
      promoHeader: makePromoHeader(),
      content: "",
      rules: [{ header: "Основная информация", content: "" }],
      primaryButtonText: "Участвовать",
      primaryButtonUrl: "https://www.ligastavok.ru/home",
      secondaryButtonText: "Полные правила акции",
      secondaryButtonUrl: ""
    }
  }
};

const form = document.querySelector("#promoForm");
const guestSection = document.querySelector("#guestSection");
const guestEditor = document.querySelector("#guestEditor");
const guestEditorFields = document.querySelector("#guestEditorFields");
const guestSectionHint = document.querySelector("#guestSectionHint");
form.querySelectorAll("[data-promo-section]").forEach((section) => {
  const copy = section.cloneNode(true);
  copy.removeAttribute("data-promo-section");
  if (copy.id) copy.id = `guest${copy.id[0].toUpperCase()}${copy.id.slice(1)}`;
  copy.querySelector("#promoIds")?.closest("label")?.remove();
  copy.querySelector("#guestEnabled")?.closest("label")?.remove();
  copy.querySelector("#guestModeFields")?.remove();
  copy.querySelectorAll("[id]").forEach((element) => {
    element.id = `guest${element.id[0].toUpperCase()}${element.id.slice(1)}`;
  });
  copy.querySelectorAll('[name="headerType"]').forEach((element) => {
    element.name = "guestHeaderType";
  });
  guestEditor.append(copy);
});
const marketing1IntroFields = document.querySelector("#marketing1IntroFields");
const promoBannerPanel = document.querySelector("#promoBannerPanel");
const fields = {
  promoIds: document.querySelector("#promoIds"),
  headerTypeMarketing1: document.querySelector("#headerTypeMarketing1"),
  headerTypeMarketing2: document.querySelector("#headerTypeMarketing2"),
  header: document.querySelector("#header"),
  imageUrl: document.querySelector("#imageUrl"),
  content: document.querySelector("#content"),
  promoHeaderTitle: document.querySelector("#promoHeaderTitle"),
  promoHeaderBackgroundUrl: document.querySelector("#promoHeaderBackgroundUrl"),
  promoHeaderImageUrl: document.querySelector("#promoHeaderImageUrl"),
  promoHeaderAnimationType: document.querySelector("#promoHeaderAnimationType"),
  promoHeaderAnimationUrl: document.querySelector("#promoHeaderAnimationUrl"),
  primaryButtonText: document.querySelector("#primaryButtonText"),
  primaryButtonAppUrl: document.querySelector("#primaryButtonAppUrl"),
  primaryButtonWebUrl: document.querySelector("#primaryButtonWebUrl"),
  secondaryButtonText: document.querySelector("#secondaryButtonText"),
  secondaryButtonUrl: document.querySelector("#secondaryButtonUrl"),
  guestEnabled: document.querySelector("#guestEnabled"),
  guestContentMode: document.querySelector("#guestContentMode")
};
const guestFields = Object.fromEntries(
  Object.keys(fields)
    .filter((key) => !["promoIds", "guestEnabled", "guestContentMode"].includes(key))
    .map((key) => [key, document.querySelector(`#guest${key[0].toUpperCase()}${key.slice(1)}`)])
);
const promoHeaderAnimationFields = document.querySelector("#promoHeaderAnimationFields");
const rulesList = document.querySelector("#rulesList");
const guestRulesList = document.querySelector("#guestRulesList");
const guestModeFields = document.querySelector("#guestModeFields");
const ruleTemplate = document.querySelector("#ruleTemplate");
const widgetTemplate = document.querySelector("#widgetTemplate");
const termTemplate = document.querySelector("#termTemplate");
const jsonOutput = document.querySelector("#jsonOutput");
const templatePicker = document.querySelector("#templatePicker");
const templatePickerTrigger = document.querySelector("#templatePickerTrigger");
const templatePickerLabel = document.querySelector("#templatePickerLabel");
const templatePickerMenu = document.querySelector("#templatePickerMenu");
const saveTemplateButton = document.querySelector("#saveTemplateButton");
let selectedTemplateValue = "offer";
const saveTemplateDialog = document.querySelector("#saveTemplateDialog");
const saveTemplateNameInput = document.querySelector("#saveTemplateName");
const saveTemplateStatus = document.querySelector("#saveTemplateStatus");
const jsonImportPanel = document.querySelector("#jsonImportPanel");
const jsonImportInput = document.querySelector("#jsonImportInput");
const jsonImportStatus = document.querySelector("#jsonImportStatus");
const jsonFileInput = document.querySelector("#jsonFileInput");
const preview = document.querySelector("#preview");
const previewTitle = document.querySelector("#previewTitle");
const statusBadge = document.querySelector("#statusBadge");
let jsonImportTimer = 0;
let tournamentJsonImportTimer = 0;
let activeView = "promo";
let lastPromoHeaderAnimationType = "none";
let lastGuestAnimationType = "none";
let guestCustomInitialized = false;

const viewTabs = document.querySelectorAll(".view-tab");
const topbarEyebrow = document.querySelector("#topbarEyebrow");
const topbarTitle = document.querySelector("#topbarTitle");
const promoTemplateActions = document.querySelector("#promoTemplateActions");
const tournamentForm = document.querySelector("#tournamentForm");
const tournamentList = document.querySelector("#tournamentList");
const tournamentTemplate = document.querySelector("#tournamentTemplate");
const tournamentJsonImportInput = document.querySelector("#tournamentJsonImportInput");
const tournamentJsonImportStatus = document.querySelector("#tournamentJsonImportStatus");
const tournamentJsonFileInput = document.querySelector("#tournamentJsonFileInput");
const tournamentTemplateSelect = document.querySelector("#tournamentTemplateSelect");
let baseTournamentData = {
  secondaryButtonText: TOURNAMENT_SECONDARY_BUTTON_TEXT,
  tournamentParameters: []
};

const currentTournamentTemplates = window.TOURNAMENT_TEMPLATES || [
  {
    label: "ID 402 — ЧМ-2026, лайв",
    data: {
      id: 402,
      events: { values: { d: "Чемпионат мира по Футболу 2026, сделанные в лайве." } },
      bets: { values: { d: "одинар и экспресс", c: "1,25", b: "100" } },
      score: {
        values: {
          d: "чистому выигрышу игрока, то есть сумме выигрыша за минусом суммы ставки.<br>Пример:<br>зашла ставка на 1000 рублей с коэффициентом 1,8. Игрок получит 1000*1,8-1000 = 800 очков"
        }
      },
      boosters: {
        values: {
          d: "&bull; бустер 1,25 при коэффициенте от 3 <br> &bull; бустер 1,5 при коэффициенте от 5 <br> &bull; бустер 2 при коэффициенте от 7 <br> &bull; бустер 2,5 при коэффициенте от 10 "
        }
      },
      places: {
        values: {
          d: "&bull; 1 место - 150 000<br> &bull; 2 место - 120 000<br> &bull; 3 место - 90 000<br> &bull; 4 место - 75 000<br> &bull; 5 место - 60 000<br> &bull; 6 место - 50 000<br> &bull; 7 место - 30 000<br> &bull; 8 место - 20 000<br> &bull; 9 место - 10 000<br> &bull; 10 место - 5 000<br> &bull; 11-25 места - 3 500<br> &bull; 26-50 места - 2 000<br> &bull; 51-100 места - 1 000<br> &bull; 101-250 места - 750<br> &bull; 251-500 места - 500"
        }
      },
      dates: { values: { d: "12:00 28.06.2026", c: "12:00 07.07.2026" } },
      fullRulesUrl: "https://www.ligastavok.ru/files/file/14296/Правила турниры .pdf",
      appMakeBetUrl: "https://www.ligastavok.ru/championships/chm-2026-ssha-kanada-meksika-id-30659",
      webMakeBetUrl: "https://www.ligastavok.ru/championships/chm-2026-ssha-kanada-meksika-id-30659"
    }
  },
  {
    label: "ID 403 — ЧМ-2026, прематч",
    data: {
      id: 403,
      events: { values: { d: "Чемпионат мира по Футболу 2026, сделанные в прематче." } },
      bets: { values: { d: "одинар и экспресс", c: "1,25", b: "100" } },
      score: {
        values: {
          d: "чистому выигрышу игрока, то есть сумме выигрыша за минусом суммы ставки.<br>Пример:<br>зашла ставка на 1000 рублей с коэффициентом 1,8. Игрок получит 1000*1,8-1000 = 800 очков"
        }
      },
      boosters: {
        values: {
          d: "&bull; бустер 1,25 при коэффициенте от 3 <br> &bull; бустер 1,5 при коэффициенте от 5 <br> &bull; бустер 2 при коэффициенте от 7 <br> &bull; бустер 2,5 при коэффициенте от 10 "
        }
      },
      places: {
        values: {
          d: "&bull; 1 место - 150 000<br> &bull; 2 место - 120 000<br> &bull; 3 место - 90 000<br> &bull; 4 место - 75 000<br> &bull; 5 место - 60 000<br> &bull; 6 место - 50 000<br> &bull; 7 место - 30 000<br> &bull; 8 место - 20 000<br> &bull; 9 место - 10 000<br> &bull; 10 место - 5 000<br> &bull; 11-25 места - 3 500<br> &bull; 26-50 места - 2 000<br> &bull; 51-100 места - 1 000<br> &bull; 101-250 места - 750<br> &bull; 251-500 места - 500"
        }
      },
      dates: { values: { d: "12:00 28.06.2026", c: "12:00 07.07.2026" } },
      fullRulesUrl: "https://www.ligastavok.ru/files/file/14296/Правила турниры .pdf",
      appMakeBetUrl: "https://www.ligastavok.ru/championships/chm-2026-ssha-kanada-meksika-id-30659",
      webMakeBetUrl: "https://www.ligastavok.ru/championships/chm-2026-ssha-kanada-meksika-id-30659"
    }
  },
  {
    label: "ID 404 — ЧМ-2026, турбо",
    data: {
      id: 404,
      events: { values: { d: "турбо на Чемпионат мира по Футболу 2026 только в мобильном приложении." } },
      bets: { values: { d: "одинар и экспресс", c: "1", b: "100" } },
      score: {
        values: {
          d: "сумме ставки.<br>Пример:<br>ставка на 1000 рублей дает 1000 очков."
        }
      },
      boosters: { values: { d: "&bull; по данному турниру бустеры не предусмотрены" } },
      places: {
        values: {
          d: "&bull; 1 место - 20 000<br> &bull; 2 место - 15 000<br> &bull; 3 место - 12 000<br> &bull; 4 место - 10 000<br> &bull; 5 место - 8 000<br> &bull; 6 место - 7 000<br> &bull; 7 место - 6 000<br> &bull; 8 место - 5 000<br> &bull; 9 место - 4 000<br> &bull; 10 место - 3 000<br> &bull; 11-20 места - 2 000<br> &bull; 21-40 места - 1 500<br> &bull; 41-60 места - 1 300<br> &bull; 61-80 места - 1 000<br> &bull; 81-100 места - 700"
        }
      },
      dates: { values: { d: "16:00 28.06.2026", c: "12:00 07.07.2026" } },
      fullRulesUrl: "https://www.ligastavok.ru/files/file/14296/Правила турниры .pdf",
      appMakeBetUrl: "https://www.ligastavok.ru/microbetting/soccer",
      webMakeBetUrl: "https://www.ligastavok.ru/promos/37"
    }
  },
  {
    label: "ID 405 — экспрессы",
    data: {
      id: 405,
      events: { values: { d: "экспрессы с любыми видами спорта и чемпионатами." } },
      bets: { values: { d: "экспресс", c: "1,25", b: "100" } },
      score: {
        values: {
          d: "чистому выигрышу игрока, то есть сумме выигрыша за минусом суммы ставки.<br>Пример:<br>зашла ставка на 1000 рублей с коэффициентом 1,8. Игрок получит 1000*1,8-1000 = 800 очков"
        }
      },
      boosters: {
        values: {
          d: "&bull; бустер 1,25 при коэффициенте от 3 <br> &bull; бустер 1,5 при коэффициенте от 5 <br> &bull; бустер 2 при коэффициенте от 7 <br> &bull; бустер 2,5 при коэффициенте от 10 "
        }
      },
      places: {
        values: {
          d: "&bull; 1 место - 150 000<br> &bull; 2 место - 120 000<br> &bull; 3 место - 90 000<br> &bull; 4 место - 75 000<br> &bull; 5 место - 60 000<br> &bull; 6 место - 50 000<br> &bull; 7 место - 30 000<br> &bull; 8 место - 20 000<br> &bull; 9 место - 10 000<br> &bull; 10 место - 5 000<br> &bull; 11-25 места - 3 500<br> &bull; 26-50 места - 2 000<br> &bull; 51-100 места - 1 000<br> &bull; 101-250 места - 750<br> &bull; 251-500 места - 500"
        }
      },
      dates: { values: { d: "12:00 28.06.2026", c: "12:00 07.07.2026" } },
      fullRulesUrl: "https://www.ligastavok.ru/files/file/14296/Правила турниры .pdf",
      appMakeBetUrl: "https://ligastavok.ru/bets/my-line",
      webMakeBetUrl: ""
    }
  },
  {
    label: "ID 412 — Уимблдон",
    data: {
      id: 412,
      events: { values: { d: "Уимблдон." } },
      bets: { values: { d: "одинар и экспресс", c: "1,25", b: "100" } },
      score: {
        values: {
          d: "чистому выигрышу игрока, то есть сумме выигрыша за минусом суммы ставки.<br>Пример:<br>зашла ставка на 1000 рублей с коэффициентом 1,8. Игрок получит 1000*1,8-1000 = 800 очков"
        }
      },
      boosters: {
        values: {
          d: "&bull; бустер 1,25 при коэффициенте от 3 <br> &bull; бустер 1,5 при коэффициенте от 5 <br> &bull; бустер 2 при коэффициенте от 7 <br> &bull; бустер 2,5 при коэффициенте от 10 "
        }
      },
      places: {
        values: {
          d: "&bull; 1 место - 150 000<br> &bull; 2 место - 120 000<br> &bull; 3 место - 90 000<br> &bull; 4 место - 75 000<br> &bull; 5 место - 60 000<br> &bull; 6 место - 50 000<br> &bull; 7 место - 30 000<br> &bull; 8 место - 20 000<br> &bull; 9 место - 10 000<br> &bull; 10 место - 5 000<br> &bull; 11-25 места - 3 500<br> &bull; 26-50 места - 2 000<br> &bull; 51-100 места - 1 000<br> &bull; 101-250 места - 750<br> &bull; 251-500 места - 500"
        }
      },
      dates: { values: { d: "12:00 28.06.2026", c: "12:00 12.07.2026" } },
      fullRulesUrl: "https://www.ligastavok.ru/files/file/14296/Правила турниры .pdf",
      appMakeBetUrl: "https://www.ligastavok.ru/wimbledon-2026",
      webMakeBetUrl: "https://www.ligastavok.ru/wimbledon-2026"
    }
  }
];

const tournamentTemplateData = {
  secondaryButtonText: "Полные правила",
  tournamentParameters: [
    {
      id: 24,
      events: { values: { d: "матчи Чемпионата мира по футболу 2026, сделанные в лайве." } },
      bets: { values: { d: "одинар и экспресс", c: "1,25", b: "100" } },
      score: {
        values: {
          d: "сумме выигрыша за минусом суммы ставки.<br>Пример:<br>зашла ставка на 1000 рублей с коэффициентом 1,8. Игрок получит 1000*1,8-1000 = 800 очков"
        }
      },
      boosters: {
        values: {
          d: "&bull; бустер 1,25 при коэффициенте от 3<br>&bull; бустер 1,5 при коэффициенте от 5<br>&bull; бустер 2 при коэффициенте от 7<br>&bull; бустер 2,5 при коэффициенте от 10"
        }
      },
      places: {
        values: {
          d: "&bull; 1 место - 150 000<br>&bull; 2 место - 120 000<br>&bull; 3 место - 90 000<br>&bull; 4 место - 75 000<br>&bull; 5 место - 60 000<br>&bull; 6 место - 50 000<br>&bull; 7 место - 30 000<br>&bull; 8 место - 20 000<br>&bull; 9 место - 10 000<br>&bull; 10 место - 5 000<br>&bull; 11-25 места - 3 500<br>&bull; 26-50 места - 2 000<br>&bull; 51-100 места - 1 000<br>&bull; 101-250 места - 750<br>&bull; 251-500 места - 500"
        }
      },
      dates: { values: { d: "12:00 28.06.2026", c: "12:00 07.07.2026" } },
      fullRulesUrl: "",
      makeBetUrl: ""
    }
  ]
};

function makeWidgetRule(header, content, campaignId, progressText = DEFAULT_WIDGET_PROGRESS_LABEL, title = "Твой прогресс", imageUrl = DEFAULT_WIDGET_IMAGE) {
  return {
    header,
    content,
    widgets: [
      {
        type: "progressBar",
        position: "bottom",
        enabled: true,
        campaignId,
        title,
        progressText,
        subtitle: DEFAULT_WIDGET_SUBTITLE,
        imageUrl,
        progress: { type: "continuous", label: progressText },
        remainingTime: { ...DEFAULT_REMAINING_TIME }
      }
    ]
  };
}

function cloneData(value) {
  return JSON.parse(JSON.stringify(value));
}

function getDefaultWidgetSeed() {
  return {
    subtitle: DEFAULT_WIDGET_SUBTITLE,
    progressText: DEFAULT_WIDGET_PROGRESS_LABEL,
    progress: { type: "continuous", label: DEFAULT_WIDGET_PROGRESS_LABEL },
    imageUrl: DEFAULT_WIDGET_IMAGE,
    appCardUrl: "",
    webCardUrl: ""
  };
}

function getLastWidgetEditor(targetRulesList = rulesList) {
  const editors = targetRulesList.querySelectorAll(".widget-editor");
  return editors.length ? editors[editors.length - 1] : null;
}

function getNextWidgetSeed(targetRulesList = rulesList) {
  const previous = getLastWidgetEditor(targetRulesList);
  if (!previous) {
    return getDefaultWidgetSeed();
  }

  return {
    ...collectWidgetFromNode(previous),
    appCardUrl: previous.querySelector(".widget-app-card-url").value.trim(),
    webCardUrl: previous.querySelector(".widget-web-card-url").value.trim()
  };
}

function getTermFromNode(termNode) {
  return {
    header: termNode.querySelector(".term-header").value.trim(),
    content: termNode.querySelector(".term-content").value.trim(),
    imageUrl: termNode.querySelector(".term-image-url").value.trim()
  };
}

function getLastTermEditor(termsList) {
  const editors = termsList.querySelectorAll(".term-editor");
  return editors.length ? editors[editors.length - 1] : null;
}

function getNextTermSeed(termsList) {
  const previous = getLastTermEditor(termsList);
  return previous ? { ...getTermFromNode(previous) } : { header: "", content: "" };
}

function resolveSecondaryButtonUrl(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed || trimmed === LEGACY_SECONDARY_BUTTON_URL) {
    return "";
  }
  return trimmed;
}

function isLegacyMarketing1ImageUrl(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) {
    return true;
  }
  if (LEGACY_MARKETING1_IMAGE_URLS.some((legacyUrl) => legacyUrl.toLowerCase() === trimmed.toLowerCase())) {
    return true;
  }
  try {
    const { pathname } = new URL(trimmed);
    const normalizedPath = pathname.toLowerCase();
    return normalizedPath.includes("/file/14559/") || normalizedPath.includes("/file/16316/");
  } catch {
    return false;
  }
}

function resolveMarketing1ImageUrl(value) {
  return isLegacyMarketing1ImageUrl(value) ? DEFAULT_MARKETING1_IMAGE_URL : String(value || "").trim();
}

function resolveBannerOverlayUrl(value) {
  const trimmed = String(value || "").trim();
  if (!trimmed) {
    return "";
  }
  if (LEGACY_BANNER_OVERLAY_IMAGE_URLS.includes(trimmed)) {
    return DEFAULT_BANNER_OVERLAY_IMAGE_URL;
  }
  return trimmed;
}

function applyPromoFormDefaults() {
  fields.imageUrl.value = resolveMarketing1ImageUrl(fields.imageUrl.value);
  if (!fields.promoHeaderBackgroundUrl.value.trim()) {
    fields.promoHeaderBackgroundUrl.value = DEFAULT_BANNER_BACKGROUND_URL;
  }
  fields.promoHeaderImageUrl.value = resolveBannerOverlayUrl(fields.promoHeaderImageUrl.value);
  if (fields.promoHeaderAnimationType.value === "rive" && !fields.promoHeaderAnimationUrl.value.trim()) {
    fields.promoHeaderAnimationUrl.value = DEFAULT_RIVE_ANIMATION_URL;
  }
  fields.secondaryButtonUrl.value = resolveSecondaryButtonUrl(fields.secondaryButtonUrl.value);
}

function applyPromoWebUrls(block, editorFields = fields, targetRulesList = rulesList) {
  if (!block) {
    return;
  }

  const webPrimaryUrl = editorFields.primaryButtonWebUrl.value.trim();
  if (webPrimaryUrl) {
    block.primaryButtonUrl = webPrimaryUrl;
  }

  const ruleNodes = [...targetRulesList.children];
  ruleNodes.forEach((ruleNode, ruleIndex) => {
    const rule = block.rules?.[ruleIndex];
    if (!rule?.widgets) {
      return;
    }

    const widgetNodes = [...ruleNode.querySelectorAll(".widgets-list .widget-editor")];
    widgetNodes.forEach((widgetNode, widgetIndex) => {
      const webCardUrl = widgetNode.querySelector(".widget-web-card-url").value.trim();
      if (rule.widgets[widgetIndex] && webCardUrl) {
        rule.widgets[widgetIndex].cardUrl = webCardUrl;
      }
    });
  });
}

function createEmptyData() {
  return {
    switcherByPromoId: [],
    guestEnabled: false,
    common: {
      title: DEFAULT_PROMO_TITLE,
      headerType: DEFAULT_HEADER_TYPE,
      imageUrl: DEFAULT_MARKETING1_IMAGE_URL,
      header: "",
      promoHeader: makePromoHeader({
        backgroundUrl: DEFAULT_BANNER_BACKGROUND_URL
      }),
      content: "",
      rules: [],
      primaryButtonText: "",
      primaryButtonAppUrl: "",
      primaryButtonWebUrl: "",
      secondaryButtonText: "Полные правила акции",
      secondaryButtonUrl: ""
    }
  };
}

function isCustomTemplateId(name) {
  return String(name || "").startsWith("custom:");
}

function getCustomTemplates() {
  try {
    const stored = localStorage.getItem(CUSTOM_TEMPLATES_STORAGE_KEY);
    const parsed = stored ? JSON.parse(stored) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function setCustomTemplates(value) {
  localStorage.setItem(CUSTOM_TEMPLATES_STORAGE_KEY, JSON.stringify(value));
}

function makeCustomTemplateId(label) {
  const slug = String(label || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9а-яё-]/gi, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
  return `custom:${slug || `template-${Date.now()}`}`;
}

function capturePromoBlockState(common, editorFields, targetRulesList) {
  common.primaryButtonAppUrl = editorFields.primaryButtonAppUrl.value.trim();
  common.primaryButtonWebUrl = editorFields.primaryButtonWebUrl.value.trim();

  const ruleNodes = [...targetRulesList.children];
  ruleNodes.forEach((ruleNode, ruleIndex) => {
    const rule = common.rules?.[ruleIndex];
    if (!rule?.widgets) {
      return;
    }

    const widgetNodes = [...ruleNode.querySelectorAll(".widgets-list .widget-editor")];
    widgetNodes.forEach((widgetNode, widgetIndex) => {
      const widget = rule.widgets[widgetIndex];
      if (!widget) {
        return;
      }
      widget.appCardUrl = widgetNode.querySelector(".widget-app-card-url").value.trim();
      widget.webCardUrl = widgetNode.querySelector(".widget-web-card-url").value.trim();
    });
  });
  return common;
}

function capturePromoFormState() {
  const data = cloneData(buildJson());
  capturePromoBlockState(data.common, fields, rulesList);
  if (data.guest && data.guestContentMode === "custom") {
    capturePromoBlockState(data.guest, guestFields, guestRulesList);
  }
  return data;
}

function getTemplateLabel(value) {
  if (isCustomTemplateId(value)) {
    return getCustomTemplates()[value]?.label || value;
  }

  const builtin = BUILTIN_TEMPLATE_OPTIONS.find((option) => option.value === value);
  return builtin?.label || value;
}

function getSelectedTemplateValue() {
  return selectedTemplateValue;
}

function setSelectedTemplateValue(value) {
  selectedTemplateValue = value;
  templatePickerLabel.textContent = getTemplateLabel(value);
  renderTemplatePickerMenu();
}

function closeTemplatePickerMenu() {
  templatePickerMenu.classList.add("hidden");
  templatePickerTrigger.setAttribute("aria-expanded", "false");
}

function openTemplatePickerMenu() {
  renderTemplatePickerMenu();
  templatePickerMenu.classList.remove("hidden");
  templatePickerTrigger.setAttribute("aria-expanded", "true");
}

function toggleTemplatePickerMenu() {
  if (templatePickerMenu.classList.contains("hidden")) {
    openTemplatePickerMenu();
  } else {
    closeTemplatePickerMenu();
  }
}

function createTemplatePickerOption(value, label, { deletable = false } = {}) {
  const item = document.createElement("div");
  item.className = `template-picker-option${value === selectedTemplateValue ? " is-active" : ""}`;
  item.setAttribute("role", "option");
  item.setAttribute("aria-selected", String(value === selectedTemplateValue));

  const selectButton = document.createElement("button");
  selectButton.type = "button";
  selectButton.className = "template-picker-option-button";
  selectButton.textContent = label;
  selectButton.addEventListener("click", () => {
    setSelectedTemplateValue(value);
    closeTemplatePickerMenu();
    if (value === "json") {
      loadTemplate("json");
    }
  });
  item.append(selectButton);

  if (deletable) {
    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "template-picker-delete";
    deleteButton.setAttribute("aria-label", `Удалить шаблон ${label}`);
    deleteButton.title = "Удалить шаблон";
    deleteButton.textContent = "×";
    deleteButton.addEventListener("click", (event) => {
      event.stopPropagation();
      deleteCustomTemplate(value, { keepMenuOpen: true });
    });
    item.append(deleteButton);
  }

  return item;
}

function renderTemplatePickerMenu() {
  const customTemplates = getCustomTemplates();
  const customIds = Object.keys(customTemplates).sort((left, right) =>
    customTemplates[left].label.localeCompare(customTemplates[right].label, "ru")
  );
  templatePickerMenu.innerHTML = "";

  BUILTIN_TEMPLATE_OPTIONS.filter(({ value }) => !["json", "blank"].includes(value)).forEach(({ value, label }) => {
    templatePickerMenu.append(createTemplatePickerOption(value, label));
  });

  if (customIds.length) {
    const divider = document.createElement("div");
    divider.className = "template-picker-divider";
    divider.textContent = "Сохранённые";
    templatePickerMenu.append(divider);
    customIds.forEach((id) => {
      templatePickerMenu.append(createTemplatePickerOption(id, customTemplates[id].label, { deletable: true }));
    });
  }

  BUILTIN_TEMPLATE_OPTIONS.filter(({ value }) => ["json", "blank"].includes(value)).forEach(({ value, label }) => {
    templatePickerMenu.append(createTemplatePickerOption(value, label));
  });
}

function renderTemplateSelectOptions(selectedValue = selectedTemplateValue) {
  const customTemplates = getCustomTemplates();
  const isKnownValue =
    BUILTIN_TEMPLATE_OPTIONS.some((option) => option.value === selectedValue) || Boolean(customTemplates[selectedValue]);
  setSelectedTemplateValue(isKnownValue ? selectedValue : "offer");
}

function deleteCustomTemplate(id, options = {}) {
  if (!isCustomTemplateId(id)) {
    return;
  }

  const customTemplates = getCustomTemplates();
  const label = customTemplates[id]?.label || "шаблон";
  if (!window.confirm(`Удалить сохранённый шаблон «${label}»?`)) {
    return;
  }

  delete customTemplates[id];
  setCustomTemplates(customTemplates);
  renderTemplateSelectOptions(selectedTemplateValue === id ? "offer" : selectedTemplateValue);
  if (options.keepMenuOpen) {
    openTemplatePickerMenu();
  }
}

function saveCurrentTemplate(label) {
  const trimmedLabel = String(label || "").trim();
  if (!trimmedLabel) {
    return { ok: false, message: "Введите название шаблона" };
  }

  try {
    const id = makeCustomTemplateId(trimmedLabel);
    const customTemplates = getCustomTemplates();
    customTemplates[id] = {
      label: trimmedLabel,
      data: capturePromoFormState(),
      savedAt: Date.now()
    };
    setCustomTemplates(customTemplates);
    renderTemplateSelectOptions(id);
    return { ok: true, id, label: trimmedLabel };
  } catch (error) {
    return { ok: false, message: "Не удалось сохранить шаблон" };
  }
}

function openSaveTemplateDialog() {
  saveTemplateStatus.textContent = "";
  saveTemplateStatus.classList.remove("is-success");
  saveTemplateNameInput.value = "";
  saveTemplateDialog.showModal();
  window.setTimeout(() => {
    saveTemplateNameInput.focus();
  }, 0);
}

function handleSaveTemplate() {
  const result = saveCurrentTemplate(saveTemplateNameInput.value);
  if (!result.ok) {
    saveTemplateStatus.textContent = result.message;
    saveTemplateStatus.classList.remove("is-success");
    return;
  }

  saveTemplateStatus.textContent = `Шаблон «${result.label}» сохранён`;
  saveTemplateStatus.classList.add("is-success");
  window.setTimeout(() => {
    saveTemplateDialog.close();
  }, 450);
}

function loadTemplate(name) {
  if (name === "json") {
    applyDataToForm(createEmptyData());
    jsonImportPanel.classList.remove("hidden");
    jsonImportStatus.textContent = "";
    jsonImportStatus.classList.remove("error");
    jsonImportInput.value = "";
    jsonFileInput.value = "";
    jsonImportInput.focus();
    return;
  }

  jsonImportPanel.classList.add("hidden");

  if (isCustomTemplateId(name)) {
    const customTemplate = getCustomTemplates()[name];
    if (!customTemplate?.data) {
      window.alert("Сохранённый шаблон не найден");
      return;
    }
    applyDataToForm(cloneData(customTemplate.data));
    return;
  }

  const data = name === "blank" ? createEmptyData() : cloneData(templates[name]);
  applyDataToForm(data, { clearPromoIds: true });
}

function applyDataToForm(data, options = {}) {
  const common = data.common || {};
  const promoIds = Array.isArray(data.switcherByPromoId) ? data.switcherByPromoId : [];
  fields.promoIds.value = options.clearPromoIds ? "" : promoIds.join(", ");
  fillPromoEditor(fields, rulesList, common);
  fields.guestEnabled.checked = Boolean(data.guestEnabled);
  fields.guestContentMode.value = data.guestContentMode === "custom" ? "custom" : "duplicate";
  guestCustomInitialized = fields.guestEnabled.checked && fields.guestContentMode.value === "custom";
  fillPromoEditor(guestFields, guestRulesList, guestCustomInitialized ? data.guest || common : common);
  syncPromoChromeFields();
  applyPromoFormDefaults();
  updateAll();
}

function fillPromoEditor(editorFields, targetRulesList, common) {
  const promoHeader = common.promoHeader && typeof common.promoHeader === "object" ? common.promoHeader : {};
  setHeaderTypeInForm(common.headerType === "marketing1" ? "marketing1" : "marketing2", editorFields);
  editorFields.header.value = common.header || "";
  editorFields.imageUrl.value = resolveMarketing1ImageUrl(common.imageUrl);
  editorFields.content.value = htmlBreaksToText(common.content || "");
  editorFields.promoHeaderTitle.value = promoHeader.title || common.header || "";
  editorFields.promoHeaderBackgroundUrl.value = promoHeader.backgroundUrl || "";
  editorFields.promoHeaderImageUrl.value = resolveBannerOverlayUrl(promoHeader.imageUrl);
  editorFields.promoHeaderAnimationType.value = promoHeader.animationType === "rive" ? "rive" : "none";
  editorFields.promoHeaderAnimationUrl.value = promoHeader.animationUrl || "";
  editorFields.primaryButtonText.value = common.primaryButtonText || "";
  editorFields.primaryButtonAppUrl.value = common.primaryButtonAppUrl || common.primaryButtonUrl || "";
  editorFields.primaryButtonWebUrl.value = common.primaryButtonWebUrl || common.primaryButtonUrl || "";
  editorFields.secondaryButtonText.value = common.secondaryButtonText || "";
  editorFields.secondaryButtonUrl.value = resolveSecondaryButtonUrl(common.secondaryButtonUrl);
  targetRulesList.innerHTML = "";
  (Array.isArray(common.rules) ? common.rules : []).forEach((rule) => {
    const safeRule = rule && typeof rule === "object" ? rule : {};
    addRule({
      ...safeRule,
      content: htmlBreaksToText(safeRule.content || "")
    }, targetRulesList);
  });
}

function syncPromoChromeFields() {
  syncPromoEditorChrome(fields, marketing1IntroFields, promoBannerPanel, promoHeaderAnimationFields, false);
  syncPromoEditorChrome(guestFields, document.querySelector("#guestMarketing1IntroFields"), document.querySelector("#guestPromoBannerPanel"), document.querySelector("#guestPromoHeaderAnimationFields"), true);
  const enabled = fields.guestEnabled.checked;
  guestModeFields.classList.toggle("hidden", !enabled);
  guestSection.classList.toggle("hidden", !enabled);
  if (enabled && fields.guestContentMode.value === "custom" && !guestCustomInitialized) {
    fillPromoEditor(guestFields, guestRulesList, capturePromoBlockState(cloneData(buildPromoBlock(fields, rulesList)), fields, rulesList));
    guestCustomInitialized = true;
    syncPromoEditorChrome(guestFields, document.querySelector("#guestMarketing1IntroFields"), document.querySelector("#guestPromoBannerPanel"), document.querySelector("#guestPromoHeaderAnimationFields"), true);
  }
  const duplicate = fields.guestContentMode.value === "duplicate";
  guestEditorFields.disabled = duplicate;
  guestSectionHint.textContent = duplicate ? "Поля повторяют основной раздел." : "Настройте поля для гостевого раздела.";
  if (enabled && duplicate) {
    fillPromoEditor(guestFields, guestRulesList, capturePromoBlockState(cloneData(buildPromoBlock(fields, rulesList)), fields, rulesList));
    syncPromoEditorChrome(guestFields, document.querySelector("#guestMarketing1IntroFields"), document.querySelector("#guestPromoBannerPanel"), document.querySelector("#guestPromoHeaderAnimationFields"), true);
  }
}

function syncPromoEditorChrome(editorFields, introFields, bannerPanel, animationFields, isGuest) {
  const isMarketing2 = getHeaderTypeFromForm(editorFields) === "marketing2";
  const animationType = editorFields.promoHeaderAnimationType.value === "rive" ? "rive" : "none";
  const isRive = animationType === "rive";
  const lastType = isGuest ? lastGuestAnimationType : lastPromoHeaderAnimationType;
  if (isRive && lastType !== "rive" && !editorFields.promoHeaderAnimationUrl.value.trim()) {
    editorFields.promoHeaderAnimationUrl.value = DEFAULT_RIVE_ANIMATION_URL;
  }
  if (isGuest) lastGuestAnimationType = animationType;
  else lastPromoHeaderAnimationType = animationType;
  editorFields.imageUrl.value = resolveMarketing1ImageUrl(editorFields.imageUrl.value);
  introFields.classList.toggle("hidden", isMarketing2);
  bannerPanel.classList.toggle("hidden", !isMarketing2);
  animationFields.classList.toggle("hidden", !isRive);
}

function getHeaderTypeFromForm(editorFields = fields) {
  return editorFields.headerTypeMarketing1.checked ? "marketing1" : "marketing2";
}

function setHeaderTypeInForm(headerType, editorFields = fields) {
  const isMarketing1 = headerType === "marketing1";
  editorFields.headerTypeMarketing1.checked = isMarketing1;
  editorFields.headerTypeMarketing2.checked = !isMarketing1;
}

function addRule(rule = { header: "", content: "" }, targetRulesList = rulesList) {
  const node = ruleTemplate.content.firstElementChild.cloneNode(true);
  const index = targetRulesList.children.length + 1;
  node.querySelector("h3").textContent = `Раздел ${index}`;
  node.querySelector(".rule-header").value = rule.header || "";
  node.querySelector(".rule-content").value = rule.content || "";

  const widgets = Array.isArray(rule.widgets) ? rule.widgets : [];
  const widgetEnabled = node.querySelector(".rule-widget-enabled");
  const widgetFields = node.querySelector(".widget-fields");
  const widgetsList = node.querySelector(".widgets-list");
  widgetEnabled.checked = widgets.length > 0;
  widgetFields.classList.toggle("hidden", !widgets.length);
  widgets.forEach((widget) => addWidgetCard(widgetsList, widget));

  const termsEnabled = node.querySelector(".rule-terms-enabled");
  const termsFields = node.querySelector(".terms-fields");
  const termsList = node.querySelector(".terms-list");
  enableTermReordering(termsList);
  termsEnabled.checked = Array.isArray(rule.terms);
  termsFields.classList.toggle("hidden", !Array.isArray(rule.terms));
  (rule.terms || []).forEach((term) => addTermCard(termsList, term));

  widgetEnabled.addEventListener("change", () => {
    widgetFields.classList.toggle("hidden", !widgetEnabled.checked);
    if (widgetEnabled.checked && !widgetsList.children.length) {
      addWidgetCard(widgetsList, getNextWidgetSeed(targetRulesList));
    }
    updateAll();
  });
  node.querySelector(".add-widget").addEventListener("click", () => {
    addWidgetCard(widgetsList, getNextWidgetSeed(targetRulesList));
    widgetEnabled.checked = true;
    widgetFields.classList.remove("hidden");
    updateAll();
  });
  termsEnabled.addEventListener("change", () => {
    termsFields.classList.toggle("hidden", !termsEnabled.checked);
    if (termsEnabled.checked && !termsList.children.length) {
      addTermCard(termsList);
    }
    updateAll();
  });
  node.querySelector(".add-term").addEventListener("click", () => {
    addTermCard(termsList, getNextTermSeed(termsList));
    termsEnabled.checked = true;
    termsFields.classList.remove("hidden");
    updateAll();
  });
  node.querySelector(".remove-rule").addEventListener("click", () => {
    animateRuleRemoval(node, () => {
      node.remove();
      renumberRules(targetRulesList);
      updateAll();
    });
  });

  targetRulesList.append(node);
  renumberRules(targetRulesList);
}

function getWidgetProgressType(value) {
  if (value === "steps" || value === "none") {
    return value;
  }
  return "continuous";
}

function syncWidgetScaleFields(node) {
  const scaleFields = node.querySelector(".widget-scale-fields");
  if (!scaleFields) {
    return;
  }
  scaleFields.classList.toggle("hidden", getWidgetProgressType(node.querySelector(".widget-progress-type").value) === "none");
}

function addWidgetCard(widgetsList, widget = {}) {
  const node = widgetTemplate.content.firstElementChild.cloneNode(true);
  const progress = widget.progress && typeof widget.progress === "object" ? widget.progress : {};
  const reward = widget.reward && typeof widget.reward === "object" ? widget.reward : {};
  const defaults = getDefaultWidgetSeed();

  node.querySelector(".widget-campaign-id").value = widget.campaignId || "";
  node.querySelector(".widget-title").value = widget.title || "";
  const progressLabel = progress.label || widget.progressText;
  node.querySelector(".widget-progress-text").value = progressLabel
    ? normalizeProgressLabel(progressLabel)
    : DEFAULT_WIDGET_PROGRESS_LABEL;
  node.querySelector(".widget-subtitle").value = Object.hasOwn(widget, "subtitle")
    ? widget.subtitle
    : DEFAULT_WIDGET_SUBTITLE;
  node.querySelector(".widget-progress-type").value = getWidgetProgressType(progress.type);
  node.querySelector(".widget-image-url").value = widget.imageUrl || DEFAULT_WIDGET_IMAGE;
  node.querySelector(".widget-card-image-url").value = widget.cardImageUrl || "";
  node.querySelector(".widget-reward-text").value = reward.text || "";
  node.querySelector(".widget-reward-image-url").value = reward.imageUrl || "";
  node.querySelector(".widget-completed-text").value = widget.completedText || "";
  node.querySelector(".widget-app-card-url").value = widget.appCardUrl || widget.cardUrl || "";
  node.querySelector(".widget-web-card-url").value = widget.webCardUrl || widget.cardUrl || "";
  node.querySelector(".widget-rule-text").value = widget.ruleText || "";
  syncWidgetScaleFields(node);

  node.querySelector(".widget-progress-type").addEventListener("change", () => {
    syncWidgetScaleFields(node);
    updateAll();
  });
  node.querySelector(".remove-widget").addEventListener("click", () => {
    const ruleNode = widgetsList.closest(".rule-card");
    node.remove();
    renumberWidgets(widgetsList);
    if (ruleNode && !widgetsList.children.length) {
      ruleNode.querySelector(".rule-widget-enabled").checked = false;
      ruleNode.querySelector(".widget-fields").classList.add("hidden");
    }
    updateAll();
  });

  widgetsList.append(node);
  renumberWidgets(widgetsList);
}

function addTermCard(termsList, term = { header: "", content: "", imageUrl: DEFAULT_TERM_IMAGE }) {
  const node = termTemplate.content.firstElementChild.cloneNode(true);
  node.querySelector(".term-header").value = term.header || "";
  node.querySelector(".term-content").value = term.content || "";
  node.querySelector(".term-image-url").value = Object.hasOwn(term, "imageUrl")
    ? term.imageUrl
    : DEFAULT_TERM_IMAGE;
  node.querySelector(".remove-term").addEventListener("click", () => {
    node.remove();
    renumberTerms(termsList);
    updateAll();
  });
  termsList.append(node);
  renumberTerms(termsList);
}

function enableTermReordering(termsList) {
  let draggedTerm = null;
  let dropTarget = null;
  let dropAfter = false;

  function clearDropIndicator() {
    dropTarget?.classList.remove("drop-before", "drop-after");
    dropTarget = null;
  }

  termsList.addEventListener("dragstart", (event) => {
    const handle = event.target.closest(".term-drag-handle");
    if (!handle || !termsList.contains(handle)) return;
    draggedTerm = handle.closest(".term-editor");
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain", "term-tile");
    requestAnimationFrame(() => draggedTerm?.classList.add("is-dragging"));
  });

  termsList.addEventListener("dragover", (event) => {
    if (!draggedTerm) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
    const target = event.target.closest(".term-editor");
    clearDropIndicator();
    if (!target || target === draggedTerm || target.parentElement !== termsList) return;
    dropTarget = target;
    dropAfter = event.clientY > target.getBoundingClientRect().top + target.offsetHeight / 2;
    target.classList.add(dropAfter ? "drop-after" : "drop-before");
  });

  termsList.addEventListener("drop", (event) => {
    if (!draggedTerm) return;
    event.preventDefault();
    const originalIndex = [...termsList.children].indexOf(draggedTerm);
    if (dropTarget) {
      termsList.insertBefore(draggedTerm, dropAfter ? dropTarget.nextSibling : dropTarget);
    }
    clearDropIndicator();
    draggedTerm.classList.remove("is-dragging");
    if ([...termsList.children].indexOf(draggedTerm) !== originalIndex) {
      renumberTerms(termsList);
      updateAll();
    }
    draggedTerm = null;
  });

  termsList.addEventListener("dragend", () => {
    clearDropIndicator();
    draggedTerm?.classList.remove("is-dragging");
    draggedTerm = null;
  });

  termsList.addEventListener("keydown", (event) => {
    if (event.key !== "ArrowUp" && event.key !== "ArrowDown") return;
    const handle = event.target.closest(".term-drag-handle");
    if (!handle || !termsList.contains(handle)) return;
    const term = handle.closest(".term-editor");
    const sibling = event.key === "ArrowUp" ? term.previousElementSibling : term.nextElementSibling;
    if (!sibling) return;
    event.preventDefault();
    termsList.insertBefore(term, event.key === "ArrowUp" ? sibling : sibling.nextSibling);
    renumberTerms(termsList);
    handle.focus();
    updateAll();
  });
}

function addTournamentCard(tournament = {}) {
  const node = tournamentTemplate.content.firstElementChild.cloneNode(true);
  const events = getNestedValue(tournament, "events");
  const bets = getNestedValue(tournament, "bets");
  const score = getNestedValue(tournament, "score");
  const boosters = getNestedValue(tournament, "boosters");
  const places = getNestedValue(tournament, "places");
  const dates = getNestedValue(tournament, "dates");

  node.querySelector(".tournament-id").value = tournament.id ?? "";
  node.querySelector(".tournament-events").value = htmlListTextToEditor(events.d || "");
  node.querySelector(".tournament-bet-types").value = bets.d || "";
  node.querySelector(".tournament-min-coef").value = bets.c || "";
  node.querySelector(".tournament-min-bet").value = bets.b || "";
  node.querySelector(".tournament-score").value = htmlListTextToEditor(score.d || "");
  node.querySelector(".tournament-boosters").value = htmlListTextToEditor(boosters.d || "");
  node.querySelector(".tournament-places").value = htmlListTextToEditor(places.d || "");
  node.querySelector(".tournament-start-date").value = dates.d || "";
  node.querySelector(".tournament-end-date").value = dates.c || "";
  node.querySelector(".tournament-full-rules-url").value = tournament.fullRulesUrl || "";
  node.querySelector(".tournament-app-bet-url").value =
    tournament.appMakeBetUrl || makeAppBetUrl(tournament.webMakeBetUrl || tournament.makeBetUrl || "");
  node.querySelector(".tournament-web-bet-url").value = tournament.webMakeBetUrl
    ? makeWebBetUrl(tournament.webMakeBetUrl)
    : makeWebBetUrl(tournament.appMakeBetUrl || tournament.makeBetUrl || "");
  node.querySelector(".remove-tournament").addEventListener("click", () => {
    node.remove();
    renumberTournaments();
    updateAll();
  });

  tournamentList.append(node);
  renumberTournaments();
}

function renumberWidgets(widgetsList) {
  [...widgetsList.children].forEach((node, index) => {
    node.querySelector(".term-editor-head strong").textContent = `Прогресс-бар ${index + 1}`;
  });
}

function renumberTerms(termsList) {
  [...termsList.children].forEach((node, index) => {
    node.querySelector(".term-editor-head strong").textContent = `Плитка ${index + 1}`;
    node.querySelector(".term-drag-handle").setAttribute("aria-label", `Переместить плитку ${index + 1}: перетащите или используйте стрелки вверх и вниз`);
  });
}

function renumberRules(targetRulesList = rulesList) {
  [...targetRulesList.children].forEach((node, index) => {
    node.querySelector("h3").textContent = `Раздел ${index + 1}`;
  });
}

function renumberTournaments() {
  [...tournamentList.children].forEach((node, index) => {
    const id = node.querySelector(".tournament-id").value.trim();
    node.querySelector("h3").textContent = id ? `Турнир ID ${id}` : `Турнир ${index + 1}`;
  });
}

function parsePromoIds(value) {
  return value
    .split(/[\n,]+/)
    .map((item) => item.trim())
    .filter(Boolean);
}

function htmlBreaksToText(value) {
  return String(value ?? "")
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/\u00a0/g, " ");
}

function htmlListTextToEditor(value) {
  return htmlBreaksToText(value)
    .replace(/&bull;/gi, "•")
    .replace(/&nbsp;/gi, " ")
    .replace(/^\s+/gm, "");
}

function textToTournamentHtml(value) {
  return String(value ?? "")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n")
    .split("\n")
    .map((line) => line.trimStart().replace(/^•\s*/, "&bull; "))
    .join("<br>");
}

function getNestedValue(source, key) {
  return source?.[key]?.values || {};
}

const WEB_SPORT_BY_APP = {
  football: "soccer"
};
const APP_SPORT_BY_WEB = {
  soccer: "football"
};
const MY_LINE_SPORTS = new Set([
  "tennis",
  "soccer",
  "football",
  "basketball",
  "ice-hockey",
  "table-tennis",
  "cybersport",
  "e-sport",
  "short-hockey"
]);

function mapAppSportToWeb(sport) {
  return WEB_SPORT_BY_APP[sport] || sport;
}

function mapWebSportToApp(sport) {
  return APP_SPORT_BY_WEB[sport] || sport;
}

function withLeadingSlash(value) {
  const path = String(value || "").trim();
  if (!path) {
    return "";
  }

  return path.startsWith("/") ? path : `/${path}`;
}

function parseBetUrl(value) {
  const raw = String(value || "").trim();
  if (!raw) {
    return { kind: "empty", raw: "" };
  }

  const ligaMatch = raw.match(/^https?:\/\/(?:www\.)?ligastavok\.ru(\/[^#]*)?(?:#.*)?$/i);
  if (ligaMatch) {
    return { kind: "liga", raw, path: withLeadingSlash(ligaMatch[1] || "/") };
  }

  if (/^https?:\/\//i.test(raw)) {
    return { kind: "absolute", raw };
  }

  return { kind: "path", raw, path: withLeadingSlash(raw) };
}

function makeAppBetUrl(value) {
  const parsed = parseBetUrl(value);
  if (parsed.kind === "empty") {
    return "";
  }

  if (parsed.kind === "absolute" || parsed.kind === "liga") {
    return parsed.raw;
  }

  const path = parsed.path.replace(/^\/+/, "");
  if (!path) {
    return "";
  }

  if (path === "quick-games") {
    return "https://www.ligastavok.ru/quick-games";
  }

  const prematchMatch = path.match(/^prematch\/(.+)$/);
  const sport = prematchMatch?.[1] || (MY_LINE_SPORTS.has(path) ? path : "");
  if (sport) {
    return `https://ligastavok.ru/bets/my-line/${mapWebSportToApp(sport)}`;
  }

  return `https://www.ligastavok.ru/${path}`;
}

function makeWebBetUrl(value) {
  const parsed = parseBetUrl(value);
  if (parsed.kind === "empty") {
    return "";
  }

  if (parsed.kind === "absolute") {
    return parsed.raw;
  }

  const path = parsed.path || withLeadingSlash(parsed.raw);
  const pathname = path.split("?")[0];
  const myLineMatch = pathname.match(/^\/bets\/my-line(?:\/(.*))?$/);

  if (myLineMatch) {
    const sport = (myLineMatch[1] || "").replace(/\/+$/, "");
    return sport ? `/prematch/${mapAppSportToWeb(sport)}` : "";
  }

  if (pathname === "/quick-games") {
    return "/quick-games";
  }

  if (/^\/(?:championships|super-championships)\//.test(pathname)) {
    return path;
  }

  if (parsed.kind === "path") {
    const prematchMatch = pathname.match(/^\/prematch\/(.+)$/);
    if (prematchMatch?.[1]) {
      return `/prematch/${mapAppSportToWeb(prematchMatch[1])}`;
    }

    return path;
  }

  return parsed.raw;
}

function pickMakeBetUrl(appUrl, webUrl, target) {
  if (target === "web") {
    return webUrl ? makeWebBetUrl(webUrl) : makeWebBetUrl(appUrl);
  }

  return appUrl ? makeAppBetUrl(appUrl) : makeAppBetUrl(webUrl);
}

function normalizeTournamentData(value) {
  const source = value && typeof value === "object" ? value : {};
  const tournaments = Array.isArray(source.tournamentParameters) ? source.tournamentParameters : [];

  return {
    secondaryButtonText: TOURNAMENT_SECONDARY_BUTTON_TEXT,
    tournamentParameters: tournaments.map((item) => {
      const makeBetUrl = item.makeBetUrl || "";
      return {
        id: item.id ?? "",
        events: { values: { d: getNestedValue(item, "events").d || "" } },
        bets: {
          values: {
            d: getNestedValue(item, "bets").d || "",
            c: getNestedValue(item, "bets").c || "",
            b: getNestedValue(item, "bets").b || ""
          }
        },
        score: { values: { d: getNestedValue(item, "score").d || "" } },
        boosters: { values: { d: getNestedValue(item, "boosters").d || "" } },
        places: { values: { d: getNestedValue(item, "places").d || "" } },
        dates: {
          values: {
            d: getNestedValue(item, "dates").d || "",
            c: getNestedValue(item, "dates").c || ""
          }
        },
        fullRulesUrl: item.fullRulesUrl || "",
        appMakeBetUrl: item.appMakeBetUrl || makeAppBetUrl(makeBetUrl),
        webMakeBetUrl: item.webMakeBetUrl || makeWebBetUrl(makeBetUrl)
      };
    })
  };
}

function mergeTournamentWebLinks(appData, webData) {
  const merged = normalizeTournamentData(appData);
  const web = normalizeTournamentData(webData);
  const webLinksById = new Map(
    web.tournamentParameters.map((item) => [String(item.id), item.webMakeBetUrl || item.appMakeBetUrl || ""])
  );

  merged.tournamentParameters = merged.tournamentParameters.map((item) => ({
    ...item,
    webMakeBetUrl: webLinksById.get(String(item.id)) || item.webMakeBetUrl
  }));

  return merged;
}

function applyTournamentDataToForm(data) {
  const normalized = normalizeTournamentData(data);
  tournamentList.innerHTML = "";
  normalized.tournamentParameters.forEach(addTournamentCard);
  if (!tournamentList.children.length) {
    addTournamentCard(tournamentTemplateData.tournamentParameters[0]);
  }
  updateAll();
}

function applyTournamentBaseData(data) {
  const normalized = normalizeTournamentData(data);
  baseTournamentData = normalized;
  tournamentJsonImportStatus.textContent = `Основа принята: ${normalized.tournamentParameters.length} турниров`;
  tournamentJsonImportStatus.classList.remove("error");
  updateAll();
}

function getSelectedTournamentTemplate() {
  if (tournamentTemplateSelect.value === "__blank") {
    return { data: {} };
  }

  return currentTournamentTemplates.find((template) => template.data.id === Number(tournamentTemplateSelect.value));
}

function fillTournamentTemplateSelect() {
  tournamentTemplateSelect.innerHTML = [
    `<option value="__blank">Пустой турнир</option>`,
    ...currentTournamentTemplates.map((template) => `<option value="${template.data.id}">${escapeHtml(template.label)}</option>`)
  ]
    .join("");
}

function getNextTournamentId() {
  const baseIds = baseTournamentData.tournamentParameters.map((item) => Number(item.id));
  const newIds = collectTournamentCards().map((item) => Number(item.id));
  const maxId = [...baseIds, ...newIds]
    .filter((id) => Number.isFinite(id))
    .reduce((max, id) => Math.max(max, id), 0);

  return maxId + 1;
}

function addSelectedTournamentTemplate() {
  const template = getSelectedTournamentTemplate();
  if (!template) {
    return;
  }

  const tournament = cloneData(template.data);
  tournament.id = getNextTournamentId();
  addTournamentCard(tournament);
  updateAll();
}

function importTournamentJsonText(value) {
  if (!value.trim()) {
    baseTournamentData = {
      secondaryButtonText: TOURNAMENT_SECONDARY_BUTTON_TEXT,
      tournamentParameters: []
    };
    tournamentJsonImportStatus.textContent = "";
    tournamentJsonImportStatus.classList.remove("error");
    updateAll();
    return;
  }

  try {
    const appData = JSON.parse(value);
    applyTournamentBaseData(appData);
  } catch (error) {
    tournamentJsonImportStatus.textContent = "Не удалось прочитать JSON";
    tournamentJsonImportStatus.classList.add("error");
  }
}

function scheduleTournamentJsonImport() {
  window.clearTimeout(tournamentJsonImportTimer);
  tournamentJsonImportTimer = window.setTimeout(() => {
    importTournamentJsonText(tournamentJsonImportInput.value);
  }, 250);
}

function withExplicitWidgetSubtitles(rules) {
  if (!Array.isArray(rules)) {
    return rules;
  }

  return rules.map((rule) => {
    if (!rule || typeof rule !== "object" || !Array.isArray(rule.widgets)) {
      return rule;
    }

    return {
      ...rule,
      widgets: rule.widgets.map((widget) => {
        if (!widget || typeof widget !== "object") {
          return widget;
        }

        return {
          ...widget,
          subtitle: String(widget.subtitle || "").trim()
        };
      })
    };
  });
}

function normalizeImportedJsonData(value) {
  const source = value && typeof value === "object" ? value : {};
  const common = source.common && typeof source.common === "object" ? source.common : source;
  const switcherByPromoId = Array.isArray(source.switcherByPromoId)
    ? source.switcherByPromoId.map(String).filter(Boolean)
    : typeof source.switcherByPromoId === "string"
      ? parsePromoIds(source.switcherByPromoId)
      : [];
  const promoHeader = common.promoHeader && typeof common.promoHeader === "object" ? common.promoHeader : {};
  const headerType = common.headerType === "marketing1" ? "marketing1" : "marketing2";
  const normalizedCommon = {
    title: common.title || "",
    headerType,
    imageUrl: resolveMarketing1ImageUrl(common.imageUrl),
    header: common.header || "",
    rules: withExplicitWidgetSubtitles(Array.isArray(common.rules) ? common.rules : []),
    primaryButtonText: common.primaryButtonText || "",
    primaryButtonUrl: common.primaryButtonUrl || "",
    primaryButtonAppUrl: common.primaryButtonAppUrl || common.primaryButtonUrl || "",
    primaryButtonWebUrl: common.primaryButtonWebUrl || common.primaryButtonUrl || "",
    secondaryButtonText: common.secondaryButtonText || "",
    secondaryButtonUrl: common.secondaryButtonUrl || ""
  };

  if (headerType === "marketing1" && common.content) {
    normalizedCommon.content = common.content;
  }

  if (headerType === "marketing2") {
    normalizedCommon.promoHeader = {
      backgroundUrl: promoHeader.backgroundUrl || "",
      animationType: promoHeader.animationType === "rive" ? "rive" : "none",
      animationUrl: promoHeader.animationUrl || "",
      title: promoHeader.title || ""
    };
    const normalizedBannerImageUrl = resolveBannerOverlayUrl(promoHeader.imageUrl);
    if (normalizedBannerImageUrl) {
      normalizedCommon.promoHeader.imageUrl = normalizedBannerImageUrl;
    }
  }

  return {
    switcherByPromoId,
    guestEnabled: Boolean(source.guestEnabled),
    ...(source.guestEnabled ? { guestContentMode: source.guestContentMode === "custom" || (!source.guestContentMode && source.guest) ? "custom" : "duplicate" } : {}),
    common: normalizedCommon,
    ...(source.guestEnabled && source.guest
      ? {
          guest: {
            ...cloneData(source.guest),
            ...(Array.isArray(source.guest.rules)
              ? { rules: withExplicitWidgetSubtitles(source.guest.rules) }
              : {})
          }
        }
      : {})
  };
}

function importJsonText(value) {
  if (!value.trim()) {
    jsonImportStatus.textContent = "";
    jsonImportStatus.classList.remove("error");
    return;
  }

  try {
    const data = normalizeImportedJsonData(JSON.parse(value));
    applyDataToForm(data);
    jsonImportStatus.textContent = "Поля заполнены из JSON";
    jsonImportStatus.classList.remove("error");
  } catch (error) {
    jsonImportStatus.textContent = "Не удалось прочитать JSON";
    jsonImportStatus.classList.add("error");
  }
}

function scheduleJsonImport() {
  window.clearTimeout(jsonImportTimer);
  jsonImportTimer = window.setTimeout(() => {
    importJsonText(jsonImportInput.value);
  }, 250);
}

function normalizeNumericSpaces(value) {
  return value.replace(/(\d)[ \u00a0](?=\d)/g, "$1\u00a0");
}

function normalizeJsonText(value) {
  if (typeof value === "string") {
    return normalizeNumericSpaces(value);
  }

  if (Array.isArray(value)) {
    return value.map(normalizeJsonText);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, normalizeJsonText(item)]));
  }

  return value;
}

function collectTerms(node) {
  return [...node.querySelectorAll(".term-editor")]
    .map((termNode) => {
      const header = termNode.querySelector(".term-header").value.trim();
      const content = termNode.querySelector(".term-content").value.trim();
      const imageUrl = termNode.querySelector(".term-image-url").value.trim();
      const term = { header, content };
      if (imageUrl) {
        term.imageUrl = imageUrl;
      }
      return term;
    })
    .filter((term) => term.header || term.content || term.imageUrl);
}

function normalizeProgressLabel(value) {
  return String(value || "")
    .replace(/,?\s*₽:?\s*$/u, "")
    .trim();
}

function collectWidgetFromNode(node) {
  const progressText = normalizeProgressLabel(node.querySelector(".widget-progress-text").value);
  const progressType = getWidgetProgressType(node.querySelector(".widget-progress-type").value);
  const subtitle = node.querySelector(".widget-subtitle").value.trim();
  const rewardText = node.querySelector(".widget-reward-text").value.trim();
  const rewardImageUrl = node.querySelector(".widget-reward-image-url").value.trim();
  const ruleText = node.querySelector(".widget-rule-text").value.trim();
  const widget = {
    type: "progressBar",
    position: "bottom",
    enabled: true,
    campaignId: node.querySelector(".widget-campaign-id").value.trim(),
    title: node.querySelector(".widget-title").value.trim(),
    progressText,
    imageUrl: node.querySelector(".widget-image-url").value.trim() || DEFAULT_WIDGET_IMAGE,
    cardImageUrl: node.querySelector(".widget-card-image-url").value.trim(),
    progress: {
      type: progressType,
      label: progressText
    }
  };

  if (subtitle) {
    widget.subtitle = subtitle;
  }

  if (ruleText) {
    widget.ruleText = ruleText;
  }

  if (rewardText || rewardImageUrl) {
    widget.reward = {
      text: rewardText,
      imageUrl: rewardImageUrl
    };
  }

  widget.remainingTime = { ...DEFAULT_REMAINING_TIME };
  widget.completedText = node.querySelector(".widget-completed-text").value.trim();
  widget.cardUrl = node.querySelector(".widget-app-card-url").value.trim();
  return widget;
}

function collectWidgets(node) {
  return [...node.querySelectorAll(".widgets-list .widget-editor")].map(collectWidgetFromNode);
}

function collectRules(targetRulesList = rulesList) {
  return [...targetRulesList.children].map((node) => {
    const rule = {
      header: node.querySelector(".rule-header").value.trim(),
      content: node.querySelector(".rule-content").value
    };

    if (node.querySelector(".rule-widget-enabled").checked) {
      const widgets = collectWidgets(node);
      if (widgets.length) {
        rule.widgets = widgets;
      }
    }

    if (node.querySelector(".rule-terms-enabled").checked) {
      rule.terms = collectTerms(node);
    }

    return rule;
  });
}

function stripCommonByHeaderType(common, headerType) {
  if (!common || typeof common !== "object") {
    return;
  }

  if (headerType === "marketing1") {
    delete common.promoHeader;
  } else {
    delete common.content;
  }
}

function buildPromoHeaderFromForm(editorFields = fields) {
  return makePromoHeader({
    header: editorFields.promoHeaderTitle.value.trim() || editorFields.header.value.trim(),
    imageUrl: resolveBannerOverlayUrl(editorFields.promoHeaderImageUrl.value),
    backgroundUrl: editorFields.promoHeaderBackgroundUrl.value.trim(),
    animationType: editorFields.promoHeaderAnimationType.value,
    animationUrl: editorFields.promoHeaderAnimationUrl.value.trim()
  });
}

function buildPromoBlock(editorFields, targetRulesList) {
  const headerType = getHeaderTypeFromForm(editorFields);
  const common = {
    headerType,
    title: DEFAULT_PROMO_TITLE,
    imageUrl: resolveMarketing1ImageUrl(editorFields.imageUrl.value.trim()),
    header: editorFields.header.value.trim()
  };

  if (headerType === "marketing2") {
    common.promoHeader = buildPromoHeaderFromForm(editorFields);
  }

  if (headerType === "marketing1" && editorFields.content.value.trim()) {
    common.content = editorFields.content.value;
  }

  common.rules = collectRules(targetRulesList);
  common.primaryButtonText = editorFields.primaryButtonText.value.trim();
  common.primaryButtonUrl = editorFields.primaryButtonAppUrl.value.trim();
  common.secondaryButtonText = editorFields.secondaryButtonText.value.trim();
  common.secondaryButtonUrl = resolveSecondaryButtonUrl(editorFields.secondaryButtonUrl.value);
  stripCommonByHeaderType(common, headerType);
  return common;
}

function buildJson() {
  const enabled = fields.guestEnabled.checked;
  const common = buildPromoBlock(fields, rulesList);
  const data = {
    switcherByPromoId: parsePromoIds(fields.promoIds.value),
    guestEnabled: enabled
  };
  if (enabled) data.guestContentMode = fields.guestContentMode.value;
  data.common = common;
  if (enabled) data.guest = fields.guestContentMode.value === "custom"
    ? buildPromoBlock(guestFields, guestRulesList)
    : cloneData(common);

  return normalizeJsonText(data);
}

function toWebLineBreaks(value) {
  return String(value).replace(/\r\n/g, "\n").replace(/\r/g, "\n").replace(/\n/g, "<br>");
}

function applyWebLineBreaksToPromoBlock(block) {
  if (!block || typeof block !== "object") {
    return;
  }

  if (typeof block.content === "string") {
    block.content = toWebLineBreaks(block.content);
  }

  if (Array.isArray(block.rules)) {
    block.rules = block.rules.map((rule) => ({
      ...rule,
      content: toWebLineBreaks(rule.content || "")
    }));
  }
}

function buildWebJson() {
  const data = cloneData(buildJson());
  applyWebLineBreaksToPromoBlock(data.common);
  applyPromoWebUrls(data.common, fields, rulesList);
  if (data.guest) {
    if (data.guestContentMode === "duplicate") data.guest = cloneData(data.common);
    else {
      applyWebLineBreaksToPromoBlock(data.guest);
      applyPromoWebUrls(data.guest, guestFields, guestRulesList);
    }
  }
  return data;
}

function collectTournamentCards() {
  return [...tournamentList.children].map((node) => ({
    id: node.querySelector(".tournament-id").value.trim(),
    events: node.querySelector(".tournament-events").value,
    betTypes: node.querySelector(".tournament-bet-types").value.trim(),
    minCoef: node.querySelector(".tournament-min-coef").value.trim(),
    minBet: node.querySelector(".tournament-min-bet").value.trim(),
    score: node.querySelector(".tournament-score").value,
    boosters: node.querySelector(".tournament-boosters").value,
    places: node.querySelector(".tournament-places").value,
    startDate: node.querySelector(".tournament-start-date").value.trim(),
    endDate: node.querySelector(".tournament-end-date").value.trim(),
    fullRulesUrl: node.querySelector(".tournament-full-rules-url").value.trim(),
    appMakeBetUrl: node.querySelector(".tournament-app-bet-url").value.trim(),
    webMakeBetUrl: node.querySelector(".tournament-web-bet-url").value.trim()
  }));
}

function buildTournamentParameter(card, target) {
  const idNumber = Number(card.id);
  return {
    id: Number.isFinite(idNumber) && card.id !== "" ? idNumber : card.id,
    events: { values: { d: textToTournamentHtml(card.events) } },
    bets: { values: { d: card.betTypes, c: card.minCoef, b: card.minBet } },
    score: { values: { d: textToTournamentHtml(card.score) } },
    boosters: { values: { d: textToTournamentHtml(card.boosters) } },
    places: { values: { d: textToTournamentHtml(card.places) } },
    dates: { values: { d: card.startDate, c: card.endDate } },
    fullRulesUrl: card.fullRulesUrl,
    makeBetUrl: pickMakeBetUrl(card.appMakeBetUrl, card.webMakeBetUrl, target)
  };
}

function buildStoredTournamentParameter(tournament, target) {
  return {
    id: tournament.id,
    events: cloneData(tournament.events || { values: { d: "" } }),
    bets: cloneData(tournament.bets || { values: { d: "", c: "", b: "" } }),
    score: cloneData(tournament.score || { values: { d: "" } }),
    boosters: cloneData(tournament.boosters || { values: { d: "" } }),
    places: cloneData(tournament.places || { values: { d: "" } }),
    dates: cloneData(tournament.dates || { values: { d: "", c: "" } }),
    fullRulesUrl: tournament.fullRulesUrl || "",
    makeBetUrl: pickMakeBetUrl(tournament.appMakeBetUrl || "", tournament.webMakeBetUrl || "", target)
  };
}

function buildTournamentJson(target = "app") {
  const baseTournaments = baseTournamentData.tournamentParameters.map((tournament) =>
    buildStoredTournamentParameter(tournament, target)
  );
  const newTournaments = collectTournamentCards().map((card) => buildTournamentParameter(card, target));

  return normalizeJsonText({
    secondaryButtonText: TOURNAMENT_SECONDARY_BUTTON_TEXT,
    tournamentParameters: [...baseTournaments, ...newTournaments]
  });
}

function getJsonText(data) {
  return JSON.stringify(data, null, 2);
}

const crcTable = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i += 1) {
    let value = i;
    for (let bit = 0; bit < 8; bit += 1) {
      value = value & 1 ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    }
    table[i] = value >>> 0;
  }
  return table;
})();

function getCrc32(bytes) {
  let crc = 0xffffffff;
  bytes.forEach((byte) => {
    crc = crcTable[(crc ^ byte) & 0xff] ^ (crc >>> 8);
  });
  return (crc ^ 0xffffffff) >>> 0;
}

function getDosDateTime(date = new Date()) {
  const year = Math.max(date.getFullYear(), 1980);
  const dosTime = (date.getHours() << 11) | (date.getMinutes() << 5) | Math.floor(date.getSeconds() / 2);
  const dosDate = ((year - 1980) << 9) | ((date.getMonth() + 1) << 5) | date.getDate();
  return { dosDate, dosTime };
}

function writeUint16(view, offset, value) {
  view.setUint16(offset, value, true);
}

function writeUint32(view, offset, value) {
  view.setUint32(offset, value, true);
}

function makeZipFile(files) {
  const encoder = new TextEncoder();
  const chunks = [];
  const centralDirectory = [];
  let offset = 0;
  const { dosDate, dosTime } = getDosDateTime();

  files.forEach((file) => {
    const nameBytes = encoder.encode(file.name);
    const contentBytes = encoder.encode(file.content);
    const crc = getCrc32(contentBytes);
    const localHeader = new Uint8Array(30 + nameBytes.length);
    const localView = new DataView(localHeader.buffer);

    writeUint32(localView, 0, 0x04034b50);
    writeUint16(localView, 4, 20);
    writeUint16(localView, 6, 0x0800);
    writeUint16(localView, 8, 0);
    writeUint16(localView, 10, dosTime);
    writeUint16(localView, 12, dosDate);
    writeUint32(localView, 14, crc);
    writeUint32(localView, 18, contentBytes.length);
    writeUint32(localView, 22, contentBytes.length);
    writeUint16(localView, 26, nameBytes.length);
    writeUint16(localView, 28, 0);
    localHeader.set(nameBytes, 30);

    chunks.push(localHeader, contentBytes);

    const centralHeader = new Uint8Array(46 + nameBytes.length);
    const centralView = new DataView(centralHeader.buffer);
    writeUint32(centralView, 0, 0x02014b50);
    writeUint16(centralView, 4, 20);
    writeUint16(centralView, 6, 20);
    writeUint16(centralView, 8, 0x0800);
    writeUint16(centralView, 10, 0);
    writeUint16(centralView, 12, dosTime);
    writeUint16(centralView, 14, dosDate);
    writeUint32(centralView, 16, crc);
    writeUint32(centralView, 20, contentBytes.length);
    writeUint32(centralView, 24, contentBytes.length);
    writeUint16(centralView, 28, nameBytes.length);
    writeUint16(centralView, 30, 0);
    writeUint16(centralView, 32, 0);
    writeUint16(centralView, 34, 0);
    writeUint16(centralView, 36, 0);
    writeUint32(centralView, 38, 0);
    writeUint32(centralView, 42, offset);
    centralHeader.set(nameBytes, 46);
    centralDirectory.push(centralHeader);

    offset += localHeader.length + contentBytes.length;
  });

  const centralOffset = offset;
  const centralSize = centralDirectory.reduce((sum, chunk) => sum + chunk.length, 0);
  const endHeader = new Uint8Array(22);
  const endView = new DataView(endHeader.buffer);
  writeUint32(endView, 0, 0x06054b50);
  writeUint16(endView, 4, 0);
  writeUint16(endView, 6, 0);
  writeUint16(endView, 8, files.length);
  writeUint16(endView, 10, files.length);
  writeUint32(endView, 12, centralSize);
  writeUint32(endView, 16, centralOffset);
  writeUint16(endView, 20, 0);

  return new Blob([...chunks, ...centralDirectory, endHeader], { type: "application/zip" });
}

async function copyText(value) {
  if (navigator.clipboard?.writeText) {
    await navigator.clipboard.writeText(value);
    return;
  }

  const textarea = document.createElement("textarea");
  textarea.value = value;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.append(textarea);
  textarea.select();
  document.execCommand("copy");
  textarea.remove();
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderSecondaryPreviewButton(common) {
  const text = fields.secondaryButtonText.value.trim() || common.secondaryButtonText?.trim() || "";
  if (!text) {
    return "";
  }

  const url = resolveSecondaryButtonUrl(
    fields.secondaryButtonUrl.value.trim() || common.secondaryButtonUrl || ""
  );
  const href = url || "#";
  const linkClass = url ? "secondary-preview" : "secondary-preview secondary-preview-link";

  return `<a class="${linkClass}" href="${escapeHtml(href)}">${escapeHtml(text)}</a>`;
}

function renderPreview(data) {
  const { common } = data;
  const headerType = common.headerType === "marketing1" ? "marketing1" : "marketing2";
  const promoHeader = common.promoHeader || {};
  previewTitle.textContent = DEFAULT_PROMO_TITLE;
  const bannerTitle = promoHeader.title || common.header || "Заголовок акции";
  const bannerStyle = promoHeader.backgroundUrl
    ? ` style="background-image: url('${escapeHtml(promoHeader.backgroundUrl)}')"`
    : "";
  const bannerImage = promoHeader.imageUrl
    ? `<img class="promo-banner-image" src="${escapeHtml(promoHeader.imageUrl)}" alt="">`
    : "";
  const legacyHeaderImage = common.imageUrl
    ? `<img class="hero-image" src="${escapeHtml(common.imageUrl)}" alt="">`
    : "";
  const legacyHeaderTitle = common.header
    ? `<h2 class="preview-header">${escapeHtml(common.header)}</h2>`
    : "";
  const headerBlock =
    headerType === "marketing1"
      ? `${legacyHeaderImage}${legacyHeaderTitle}`
      : `
    <div class="promo-banner"${bannerStyle}>
      ${bannerImage}
      <div class="promo-banner-copy">
        <h2>${escapeHtml(bannerTitle)}</h2>
      </div>
    </div>
  `;
  const intro =
    headerType === "marketing1" && common.content
      ? `<p class="preview-intro">${escapeHtml(common.content)}</p>`
      : "";
  const rules = common.rules.map(renderRulePreview).join("");
  const primaryButton = common.primaryButtonText
    ? `<a class="primary-preview" href="${escapeHtml(common.primaryButtonUrl || "#")}">${escapeHtml(common.primaryButtonText)}</a>`
    : "";
  const secondaryButton = renderSecondaryPreviewButton(common);
  const footer = [primaryButton, secondaryButton].filter(Boolean).join("");

  preview.innerHTML = `
    ${headerBlock}
    ${intro}
    ${rules}
    ${footer ? `<div class="preview-section-footer">${footer}</div>` : ""}
  `;
}

function renderRulePreview(rule) {
  const widgets = Array.isArray(rule.widgets) && rule.widgets.length
    ? `<div class="widgets-preview">${rule.widgets.map(renderWidget).join("")}</div>`
    : "";
  const terms = Array.isArray(rule.terms) && rule.terms.length ? renderTerms(rule.terms) : "";

  return `
    <section class="rule-preview">
      <h3>${escapeHtml(rule.header || "Раздел")}</h3>
      <p class="rule-content-preview">${escapeHtml(rule.content || "")}</p>
      ${widgets}
      ${terms}
    </section>
  `;
}

function renderWidget(widget) {
  const progressType = getWidgetProgressType(widget.progress?.type);
  const progressLabel = normalizeProgressLabel(widget.progress?.label || widget.progressText || "");
  const cardImage = widget.cardImageUrl
    ? `<img class="progress-card-image" src="${escapeHtml(widget.cardImageUrl)}" alt="">`
    : "";
  const subtitle = widget.subtitle
    ? `<p class="progress-subtitle">${escapeHtml(widget.subtitle)}</p>`
    : "";
  const progressLabelHtml = progressLabel
    ? `<span>${escapeHtml(progressLabel)}</span>`
    : "";
  const scale = progressType === "none"
    ? ""
    : `
      <div class="progress-row">
        ${progressLabelHtml}
        <span>0/1</span>
      </div>
      <div class="bar${progressType === "steps" ? " is-steps" : ""}"><span></span></div>
    `;
  const rewardIcon = widget.reward?.imageUrl
    ? `<img src="${escapeHtml(widget.reward.imageUrl)}" alt="">`
    : "";
  const reward = widget.reward?.text || widget.reward?.imageUrl
    ? `<div class="progress-reward-row"><span>${escapeHtml(widget.reward.text || "")}</span>${rewardIcon}</div>`
    : "";
  const ruleText = widget.ruleText ? `<p class="progress-rule-text">${escapeHtml(widget.ruleText)}</p>` : "";
  const cardUrl = widget.cardUrl || "";
  const clickableClass = cardUrl ? " is-clickable" : "";
  const tag = cardUrl ? "a" : "div";
  const href = cardUrl ? ` href="${escapeHtml(cardUrl)}"` : "";

  return `
    <${tag} class="progress-widget${clickableClass}"${href}>
      <div class="progress-widget-top">
        <div class="progress-widget-copy">
          <strong>${escapeHtml(widget.title || "Твой прогресс")}<span class="progress-chevron" aria-hidden="true">›</span></strong>
          ${subtitle}
        </div>
        ${cardImage}
      </div>
      ${scale}
      ${reward}
      ${ruleText}
    </${tag}>
  `;
}

function renderTerms(terms) {
  return `
    <div class="terms-grid">
      ${terms
        .map(
          (term) => `
          <div class="term-card">
            ${term.imageUrl ? `<img src="${escapeHtml(term.imageUrl)}" alt="">` : `<span class="term-icon-fallback"></span>`}
            <div>
              <small>${escapeHtml(term.header)}</small>
              <strong>${escapeHtml(term.content)}</strong>
            </div>
          </div>
        `
        )
        .join("")}
    </div>
  `;
}

function tournamentHtmlToPreviewText(value) {
  return htmlListTextToEditor(value).trim();
}

function renderTournamentPreview(data) {
  const tournament = data.tournamentParameters[data.tournamentParameters.length - 1];
  previewTitle.textContent = "Основная информация";

  if (!tournament) {
    preview.innerHTML = `<section class="rule-preview"><p class="rule-content-preview">Добавьте турнир, чтобы увидеть превью правил.</p></section>`;
    return;
  }

  const events = tournamentHtmlToPreviewText(tournament.events?.values?.d || "");
  const bets = tournament.bets?.values || {};
  const score = tournamentHtmlToPreviewText(tournament.score?.values?.d || "");
  const boosters = tournamentHtmlToPreviewText(tournament.boosters?.values?.d || "");
  const places = tournamentHtmlToPreviewText(tournament.places?.values?.d || "");
  const dates = tournament.dates?.values || {};

  preview.innerHTML = `
    <section class="tournament-preview">
      <p>Делайте подходящие ставки, увеличивайте количество очков и продвигайтесь в турнирной таблице. Войдите в число лидеров и получите фрибет.</p>
      ${renderTournamentPreviewBlock("Какие ставки учитываются", events)}
      ${renderTournamentPreviewBlock(
        "Как засчитываются ставки",
        `Учитываются только рассчитанные или выкупленные ставки внутри периода проведения турнира после нажатия на кнопку “Участвовать”.\n• ставки типа ${bets.d || "одинар и экспресс"}\n• коэффициент ставки от ${bets.c || "1,25"}\n• сумма минимальной ставки - ${bets.b || "100"} рублей\n\nЕсли ставка типа экспресс включает несколько событий, то очки начисляются, если хотя бы одно из событий соответствует условиям турнира.\n\nПри расчете очков учитывается итоговый коэффициент экспресса.\n\nПри выкупе ставки очки рассчитываются только в случае, если сумма ставки при выкупе больше изначальной суммы ставки.\n\nНе учитываются\n• ставки на фрибет\n• системы\n• ставки, сделанные за рамками проведения турнира.`
      )}
      ${renderTournamentPreviewBlock("Расчет очков", score)}
      ${renderTournamentPreviewBlock("Бустеры", `Бустеры увеличивают количество очков, получаемых за выигранную ставку. Очки, начисленные за ставку, умножаются на значение бустера.\n${boosters}`)}
      ${renderTournamentPreviewBlock("Начисление и распределение призов", `Фрибет начисляется в день завершения турнира до 18:00.\nСрок действия фрибета - 7 дней с момента зачисления.\nФрибет может быть использован для заключения пари только вида «одинар».\n\nВы можете выиграть один из призов, войдя в призовые места:\n${places}`)}
      ${renderTournamentPreviewBlock("Даты проведения турнира", `Начало турнира в ${dates.d || "12:00 28.06.2026"} по МСК.\nОкончание турнира в ${dates.c || "12:00 07.07.2026"} по МСК.`)}
      ${data.secondaryButtonText ? `<a class="primary-preview outline-preview" href="${escapeHtml(tournament.fullRulesUrl || "#")}">${escapeHtml(data.secondaryButtonText)}</a>` : ""}
    </section>
  `;
}

function renderTournamentPreviewBlock(title, content) {
  if (!content.trim()) {
    return "";
  }

  return `
    <section class="tournament-rule-block">
      <h3>${escapeHtml(title)}</h3>
      <p>${escapeHtml(content)}</p>
    </section>
  `;
}

function updateAll() {
  if (activeView === "tournaments") {
    const data = buildTournamentJson("app");
    jsonOutput.textContent = getJsonText(data);
    renderTournamentPreview(data);
    const hasTournament = Boolean(data.tournamentParameters.length);
    statusBadge.textContent = hasTournament ? "JSON готов" : "Добавьте турнир";
    statusBadge.classList.toggle("warning", !hasTournament);
    return;
  }

  syncPromoChromeFields();
  const data = buildJson();
  jsonOutput.textContent = getJsonText(data);
  renderPreview(data);
  const hasPromoId = Boolean(data.switcherByPromoId.length);
  statusBadge.textContent = hasPromoId ? "JSON готов" : "Укажите Promo ID";
  statusBadge.classList.toggle("warning", !hasPromoId);
}

function getSafeFileBaseName(data) {
  if (Array.isArray(data.tournamentParameters)) {
    const firstId = data.tournamentParameters[0]?.id;
    return firstId ? `tournament_${firstId}` : "tournaments";
  }

  const rawName = data.common?.promoHeader?.title || data.common?.header || "promo-action";
  return rawName
    .trim()
    .replace(/\s+/g, "_")
    .replace(/[^\wа-яё-]+/gi, "_")
    .replace(/_+/g, "_")
    .replace(/^_|_$/g, "");
}

function getDownloadFileName(data, suffix = "") {
  const safeName = getSafeFileBaseName(data);
  return `${safeName || "promo-action"}${suffix}.json`;
}

function getZipFileName(data) {
  return `${getSafeFileBaseName(data) || "promo-action"}.zip`;
}

function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.append(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function downloadJsonFile(data, suffix) {
  downloadBlob(new Blob([getJsonText(data)], { type: "application/json;charset=utf-8" }), getDownloadFileName(data, suffix));
}

function downloadZipFile(appData, webData) {
  const blob = makeZipFile([
    { name: getDownloadFileName(appData, "_MOB"), content: getJsonText(appData) },
    { name: getDownloadFileName(webData, "_WEB"), content: getJsonText(webData) }
  ]);
  downloadBlob(blob, getZipFileName(appData));
}

async function copyJsonFromButton(button, data, doneText) {
  const originalHtml = button.innerHTML;
  await copyText(getJsonText(data));
  triggerConfetti(button);
  button.textContent = doneText;
  setTimeout(() => {
    button.innerHTML = originalHtml;
  }, 1200);
}

function setActiveView(view) {
  activeView = view;
  const isTournamentView = view === "tournaments";

  viewTabs.forEach((tab) => {
    const isActive = tab.dataset.view === view;
    tab.classList.toggle("active", isActive);
    tab.setAttribute("aria-pressed", String(isActive));
  });

  form.classList.toggle("hidden", isTournamentView);
  tournamentForm.classList.toggle("hidden", !isTournamentView);
  promoTemplateActions.classList.toggle("hidden", isTournamentView);
  topbarEyebrow.textContent = isTournamentView ? "Турниры" : "Маркетинговые акции";
  topbarTitle.textContent = isTournamentView ? "Генератор JSON турниров" : "Генератор JSON";
  updateAll();
}

function getCurrentAppJson() {
  return activeView === "tournaments" ? buildTournamentJson("app") : buildJson();
}

function getCurrentWebJson() {
  return activeView === "tournaments" ? buildTournamentJson("web") : buildWebJson();
}

function triggerConfetti(sourceElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  const pixelRatio = window.devicePixelRatio || 1;
  const sourceRect = sourceElement.getBoundingClientRect();
  const origin = {
    x: sourceRect.left + sourceRect.width / 2,
    y: sourceRect.top + sourceRect.height / 2
  };
  const colors = ["#25d75a", "#7c5ce5", "#64c8f6", "#ffc107", "#ff5e8a", "#ffffff"];
  const particles = Array.from({ length: 84 }, () => {
    const angle = Math.random() * Math.PI * 2;
    const speed = 5 + Math.random() * 8;
    return {
      x: origin.x,
      y: origin.y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 4,
      size: 5 + Math.random() * 7,
      rotation: Math.random() * Math.PI,
      rotationSpeed: -0.22 + Math.random() * 0.44,
      color: colors[Math.floor(Math.random() * colors.length)],
      shape: Math.random() > 0.45 ? "rect" : "circle"
    };
  });
  let startTime = 0;

  canvas.className = "confetti-canvas";
  document.body.append(canvas);

  function resizeCanvas() {
    canvas.width = Math.floor(window.innerWidth * pixelRatio);
    canvas.height = Math.floor(window.innerHeight * pixelRatio);
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function drawFrame(timestamp) {
    if (!startTime) {
      startTime = timestamp;
    }
    const progress = Math.min((timestamp - startTime) / 1250, 1);
    context.clearRect(0, 0, window.innerWidth, window.innerHeight);

    particles.forEach((particle) => {
      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.vy += 0.24;
      particle.vx *= 0.985;
      particle.rotation += particle.rotationSpeed;

      context.save();
      context.globalAlpha = Math.max(1 - progress, 0);
      context.translate(particle.x, particle.y);
      context.rotate(particle.rotation);
      context.fillStyle = particle.color;

      if (particle.shape === "circle") {
        context.beginPath();
        context.arc(0, 0, particle.size / 2, 0, Math.PI * 2);
        context.fill();
      } else {
        context.fillRect(-particle.size / 2, -particle.size / 3, particle.size, particle.size * 0.66);
      }

      context.restore();
    });

    if (progress < 1) {
      requestAnimationFrame(drawFrame);
    } else {
      canvas.remove();
    }
  }

  resizeCanvas();
  requestAnimationFrame(drawFrame);
}

function animateRuleRemoval(ruleNode, onComplete) {
  if (ruleNode.classList.contains("rule-card-collapsing")) {
    return;
  }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    onComplete();
    return;
  }

  const rect = ruleNode.getBoundingClientRect();
  const computedStyle = window.getComputedStyle(ruleNode);
  const ghost = document.createElement("div");
  const stripCount = Math.max(10, Math.min(18, Math.round(rect.height / 42)));
  const stripHeight = rect.height / stripCount;
  const formControls = ruleNode.querySelectorAll("input, textarea, select");

  ghost.className = "snap-ghost";
  ghost.style.left = `${rect.left}px`;
  ghost.style.top = `${rect.top}px`;
  ghost.style.width = `${rect.width}px`;
  ghost.style.height = `${rect.height}px`;

  Array.from({ length: stripCount }, (_, index) => {
    const strip = document.createElement("div");
    const clone = ruleNode.cloneNode(true);
    const cloneControls = clone.querySelectorAll("input, textarea, select");
    const offset = Math.round(index * stripHeight);
    const direction = index % 2 ? 1 : -1;

    formControls.forEach((control, controlIndex) => {
      const cloneControl = cloneControls[controlIndex];
      if (!cloneControl) {
        return;
      }
      if (control.type === "checkbox") {
        cloneControl.checked = control.checked;
      } else {
        cloneControl.value = control.value;
      }
    });

    strip.className = "snap-strip";
    strip.style.top = `${offset}px`;
    strip.style.height = `${Math.ceil(stripHeight) + 1}px`;
    strip.style.setProperty("--delay", `${index * 13}ms`);
    strip.style.setProperty("--tx", `${26 + Math.random() * 34}px`);
    strip.style.setProperty("--ty", `${direction * (2 + Math.random() * 14)}px`);

    clone.classList.remove("rule-card-collapsing");
    clone.classList.add("snap-strip-inner");
    clone.style.setProperty("--strip-offset", offset);
    clone.style.setProperty("--snap-width", `${rect.width}px`);
    clone.style.margin = "0";

    strip.append(clone);
    ghost.append(strip);
  });

  document.body.append(ghost);

  ruleNode.style.setProperty("--collapse-height", `${rect.height}px`);
  ruleNode.style.setProperty("--collapse-margin", computedStyle.marginBottom);
  ruleNode.style.height = `${rect.height}px`;
  ruleNode.classList.add("rule-card-collapsing");

  window.setTimeout(() => {
    ghost.remove();
  }, 920);
  window.setTimeout(onComplete, 620);
}

form.addEventListener("input", updateAll);
form.addEventListener("change", updateAll);
tournamentForm.addEventListener("input", () => {
  renumberTournaments();
  updateAll();
});
viewTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    setActiveView(tab.dataset.view);
  });
});
document.querySelector("#addRuleButton").addEventListener("click", () => {
  addRule();
  updateAll();
});
document.querySelector("#guestAddRuleButton").addEventListener("click", () => {
  addRule({ header: "", content: "" }, guestRulesList);
  updateAll();
});
document.querySelector("#addTournamentButton").addEventListener("click", () => {
  addSelectedTournamentTemplate();
});
document.querySelector("#loadTemplateButton").addEventListener("click", () => {
  loadTemplate(getSelectedTemplateValue());
});
templatePickerTrigger.addEventListener("click", () => {
  toggleTemplatePickerMenu();
});
document.addEventListener("click", (event) => {
  if (!templatePicker.contains(event.target)) {
    closeTemplatePickerMenu();
  }
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    closeTemplatePickerMenu();
  }
});
saveTemplateButton.addEventListener("click", () => {
  openSaveTemplateDialog();
});
saveTemplateDialog.querySelector(".save-template-form").addEventListener("submit", (event) => {
  const submitter = event.submitter;
  if (!submitter || submitter.value !== "save") {
    saveTemplateStatus.textContent = "";
    saveTemplateStatus.classList.remove("is-success");
    return;
  }

  event.preventDefault();
  handleSaveTemplate();
});
document.querySelector("#applyJsonButton").addEventListener("click", () => {
  importJsonText(jsonImportInput.value);
});
jsonImportInput.addEventListener("input", scheduleJsonImport);
tournamentJsonImportInput.addEventListener("input", scheduleTournamentJsonImport);
jsonFileInput.addEventListener("change", async () => {
  const [file] = jsonFileInput.files;
  if (!file) {
    return;
  }

  jsonImportInput.value = await file.text();
  importJsonText(jsonImportInput.value);
});
tournamentJsonFileInput.addEventListener("change", async () => {
  const [file] = tournamentJsonFileInput.files;
  if (!file) {
    return;
  }

  tournamentJsonImportInput.value = await file.text();
  importTournamentJsonText(tournamentJsonImportInput.value);
});
document.querySelector("#copyAppButton").addEventListener("click", async () => {
  await copyJsonFromButton(document.querySelector("#copyAppButton"), getCurrentAppJson(), "APP скопирован");
});
document.querySelector("#copyWebButton").addEventListener("click", async () => {
  await copyJsonFromButton(document.querySelector("#copyWebButton"), getCurrentWebJson(), "WEB скопирован");
});
document.querySelector("#downloadButton").addEventListener("click", () => {
  const appData = getCurrentAppJson();
  downloadZipFile(appData, getCurrentWebJson());
  triggerConfetti(document.querySelector("#downloadButton"));
});

renderTemplateSelectOptions("offer");
loadTemplate("offer");
fillTournamentTemplateSelect();
updateAll();
setActiveView("promo");

// Attribute picker is delegated so it also works in newly added and guest cards.
(() => {
  const attributes = [
    ["endDateUtc", "Дата окончания оффера пользователя"],
    ["optedInDateUtc", "Дата включения в кампанию"],
    ["campaignTarget", "Цель"],
    ["campaignResult", "Текущий прогресс"],
    ["campaignOutcome", "Награда"]
  ];
  const textFields = 'textarea, input[type="text"], input[type="url"], input[type="search"], input[type="tel"], input:not([type])';
  const popup = document.createElement("div");
  popup.className = "attribute-picker hidden";
  popup.setAttribute("role", "dialog");
  popup.setAttribute("aria-label", "Вставить атрибут кампании");
  popup.innerHTML = `<div class="attribute-picker-heading"><strong>Атрибут кампании</strong><button type="button" class="attribute-close" aria-label="Закрыть">×</button></div>
    <label>Campaign ID<input class="attribute-campaign" type="text" value="CAMPAIGNID" placeholder="CAMPAIGNID" autocomplete="off"></label>
    <div class="attribute-options"></div>
    <p class="attribute-example"></p><p class="attribute-help">↑ ↓ — выбрать · Enter — вставить · Esc — закрыть</p>`;
  document.body.append(popup);
  const campaign = popup.querySelector(".attribute-campaign");
  const options = popup.querySelector(".attribute-options");
  const example = popup.querySelector(".attribute-example");
  let source = null;
  let lastCampaignId = "CAMPAIGNID";
  let start = 0;
  let end = 0;
  let matches = [];
  let selected = 0;

  function close() {
    popup.classList.add("hidden");
    source = null;
  }
  function position() {
    if (!source) return;
    const rect = source.getBoundingClientRect();
    const width = Math.min(390, window.innerWidth - 24);
    popup.style.width = `${width}px`;
    popup.style.left = `${Math.max(12, Math.min(rect.left, window.innerWidth - width - 12))}px`;
    const height = popup.offsetHeight;
    const below = rect.bottom + 8;
    popup.style.top = `${Math.max(12, below + height <= window.innerHeight - 12 ? below : rect.top - height - 8)}px`;
  }
  function refreshSelection() {
    [...options.children].forEach((button, index) => {
      button.classList.toggle("is-selected", index === selected);
      button.setAttribute("aria-pressed", String(index === selected));
    });
    const id = campaign.value.trim();
    const attribute = matches[selected];
    example.textContent = attribute ? `{{${id || "CAMPAIGNID"}.${attribute[0]}}}` : "Нет подходящих атрибутов";
  }
  function insert(index) {
    if (!source || !matches[index]) return;
    const id = campaign.value.trim();
    if (!id || /[\s{}.]/u.test(id)) {
      campaign.setCustomValidity("Укажите Campaign ID без пробелов, точек и фигурных скобок");
      campaign.reportValidity();
      campaign.focus();
      return;
    }
    const target = source;
    const token = `{{${id}.${matches[index][0]}}}`;
    target.focus();
    target.setRangeText(token, start, end, "end");
    close();
    target.dispatchEvent(new Event("input", { bubbles: true }));
  }
  function openFor(target) {
    if (!target.matches?.(textFields) || popup.contains(target) || target.disabled || target.readOnly || target.closest("fieldset:disabled")) return;
    if (target.selectionStart === null) return;
    if (target.selectionStart !== target.selectionEnd) return close();
    const caret = target.selectionStart;
    const match = target.value.slice(0, caret).match(/@([^@\s{}]*)$/u);
    if (!match) return close();
    const query = match[1].toLocaleLowerCase();
    const fresh = source !== target || start !== caret - query.length - 1;
    source = target;
    start = caret - match[1].length - 1;
    end = caret;
    if (fresh) {
      campaign.value = lastCampaignId;
      campaign.setCustomValidity("");
    }
    matches = attributes.filter(item => item.join(" ").toLocaleLowerCase().includes(query));
    selected = 0;
    options.replaceChildren(...matches.map(([key, label], index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "attribute-option";
      const name = document.createElement("strong"); name.textContent = label;
      const code = document.createElement("span"); code.textContent = key;
      button.append(name, code);
      button.addEventListener("click", () => insert(index));
      return button;
    }));
    popup.classList.remove("hidden");
    refreshSelection();
    position();
  }
  document.addEventListener("input", event => openFor(event.target));
  document.addEventListener("keyup", event => {
    if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) openFor(event.target);
  });
  document.addEventListener("click", event => {
    if (event.target.matches?.(textFields)) openFor(event.target);
  });
  campaign.addEventListener("input", () => {
    campaign.setCustomValidity("");
    const id = campaign.value.trim();
    if (id && !/[\s{}.]/u.test(id)) lastCampaignId = id;
    refreshSelection();
  });
  popup.querySelector(".attribute-close").addEventListener("click", close);
  document.addEventListener("keydown", event => {
    if (!source || (event.target !== source && !popup.contains(event.target))) return;
    if (event.key === "Escape") { event.preventDefault(); const target = source; close(); target.focus(); }
    else if (["ArrowDown", "ArrowUp"].includes(event.key) && matches.length) {
      event.preventDefault();
      selected = (selected + (event.key === "ArrowDown" ? 1 : -1) + matches.length) % matches.length;
      refreshSelection();
    } else if (event.key === "Enter" && (event.target === source || event.target === campaign || event.target.matches?.(".attribute-option"))) {
      event.preventDefault(); insert(selected);
    }
  });
  document.addEventListener("pointerdown", event => {
    if (source && event.target !== source && !popup.contains(event.target)) close();
  });
  document.addEventListener("focusin", event => {
    if (source && event.target !== source && !popup.contains(event.target)) close();
  });
  window.addEventListener("resize", position);
  window.addEventListener("scroll", position, true);
})();
