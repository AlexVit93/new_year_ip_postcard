
const translations = {
  ru: {
    friends: "Друзья!",
    christmas: "С Рождеством!",
    wish: "Пусть этот светлый праздник наполнит ваш дом теплом, сердца — радостью, а каждый день принесёт мир, любовь и добрые надежды.",
    author: "",
  },
  by: {
    friends: "Сябры!",
    christmas: "З Калядамі!",
    wish: "Няхай Каляды прынясуць у ваш дом утульнасць і цеплыню, у сэрцы — радасць і спакой, а кожны дзень будзе напоўнены любоўю і дабрынёй.",
    author: "",
  },
  en: {
    friends: "Dear friends!",
    christmas: "Merry Christmas!",
    wish: "May your home be filled with warmth and laughter, your hearts with love and joy, and the Christmas season bring you peace, hope and happiness.",
    author: "",
  },
  pl: {
    friends: "Kochani!",
    christmas: "Wesołych Świąt Bożego Narodzenia!",
    wish: "Niech te Święta będą pełne rodzinnego ciepła, radości i spokoju. Niech w Waszych domach nie zabraknie miłości, życzliwości i pięknych chwil.",
    author: "",
  },
  bg: {
    friends: "Скъпи приятели!",
    christmas: "Весела Коледа!",
    wish: "Нека Коледа донесе в домовете ви топлина и уют, в сърцата ви — радост и обич, а дните ви бъдат изпълнени с мир, здраве и доброта.",
    author: "",
  },
  es: {
    friends: "¡Queridos amigos!",
    christmas: "¡Feliz Navidad!",
    wish: "Que esta Navidad llene vuestros hogares de alegría y cariño, vuestros corazones de paz y esperanza, y os regale momentos inolvidables junto a vuestros seres queridos.",
    author: "",
  },
  de: {
    friends: "Liebe Freunde!",
    christmas: "Frohe Weihnachten!",
    wish: "Möge das Weihnachtsfest euch Wärme, Freude und Geborgenheit schenken. Ich wünsche euch friedliche Feiertage, schöne gemeinsame Stunden und viele glückliche Momente.",
    author: "",
  },
  ua: {
    friends: "Дорогі друзі!",
    christmas: "З Різдвом Христовим!",
    wish: "Нехай це світле свято принесе у ваші домівки тепло й затишок, у серця — радість і спокій, а кожен день буде сповнений любові, добра та надії.",
    author: "",
  },
  lt: {
    friends: "Mieli draugai!",
    christmas: "Linksmų Kalėdų!",
    wish: "Tegul Kalėdos pripildo jūsų namus jaukumo ir šilumos, širdis — džiaugsmo ir ramybės, o kiekviena diena dovanoja meilę, gerumą ir gražias akimirkas.",
    author: "",
  },
  lv: {
    friends: "Mīļie draugi!",
    christmas: "Priecīgus Ziemassvētkus!",
    wish: "Lai Ziemassvētki piepilda jūsu mājas ar siltumu un prieku, sirdis ar mieru un mīlestību, bet ikdienu ar gaišiem brīžiem un labiem notikumiem.",
    author: "",
  },
  ka: {
    friends: "ძვირფასო მეგობრებო!",
    christmas: "გილოცავთ შობას!",
    wish: "შობამ თქვენს ოჯახებში სითბო და სიხარული მოიტანოს, გულებში კი მშვიდობა, სიყვარული და იმედი გააღვიძოს. გისურვებთ ბედნიერ და ნათელ დღეებს!",
    author: "",
  },
  kz: {
    friends: "Қымбатты достар!",
    christmas: "Рождество мерекесі құтты болсын!",
    wish: "Бұл жарқын мереке шаңырақтарыңызға жылулық пен қуаныш, жүректеріңізге тыныштық пен мейірім әкелсін. Әр күндеріңіз махаббат пен ізгілікке толы болсын!",
    author: "",
  },
};

class LanguageResolver {
  constructor(translations, defaultLang = "ru") {
    this.translations = translations;
    this.defaultLang = defaultLang;
    this.supported = Object.keys(translations);

    this.countryToLang = {
      RU: "ru",
      BY: "by",
      UA: "ua",
      LT: "lt",
      LV: "lv",
      DE: "de",
      GE: "ka",
      KZ: "kz",
      ES: "es",
      PL: "pl",
      BG: "bg",
    };
  }

  fromPath() {
    return this.supported.find(
      (lang) => lang === location.pathname.slice(1)
    );
  }

  fromQuery() {
    return this.supported.find(
      (lang) => lang === new URLSearchParams(location.search).get("lang")
    );
  }

  fromHash() {
    const hash = location.hash.slice(1);
    const params = new URLSearchParams(hash);

    return this.supported.find(
      (lang) => lang === params.get("lang")
    );
  }

  fromBrowser() {
    return this.supported.find(
      (lang) => lang === navigator.language.slice(0, 2)
    );
  }

  async fromIP() {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(
        () => controller.abort(),
        3000
      );

      const response = await fetch("https://ipapi.co/json/", {
        signal: controller.signal,
      });

      clearTimeout(timeout);

      if (!response.ok) return null;

      const data = await response.json();
      const countryCode = data.country_code;

      return this.countryToLang[countryCode];
    } catch (error) {
      if (error.name !== "AbortError") {
        console.log("IP определение пропущено");
      }

      return null;
    }
  }

  async resolve() {
    const explicitLang =
      this.fromHash() ||
      this.fromPath() ||
      this.fromQuery();

    if (explicitLang) return explicitLang;

    try {
      const ipLang = await this.fromIP();

      if (ipLang && this.supported.includes(ipLang)) {
        return ipLang;
      }
    } catch (error) {
      console.log(
        "Не удалось определить язык по IP, используем браузерный..."
      );
    }

    return this.fromBrowser() || this.defaultLang;
  }
}

function setLanguage(lang) {
  const dict = translations[lang] ?? translations.ru;

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = dict[el.dataset.i18n] ?? "";
  });

  window.location.hostname.includes("localhost")
    ? null
    : (location.hash = lang === "ru" ? "" : `lang=${lang}`);
}

document.querySelectorAll(".lang-switch button").forEach((btn) => {
  btn.addEventListener("click", () => {
    setLanguage(btn.dataset.lang);
  });
});

async function init() {
  const resolver = new LanguageResolver(translations);
  const lang = await resolver.resolve();

  setLanguage(lang);
}

init();
