(() => {
  "use strict";

  const STORAGE_KEY = "christmasPostcardWishDraft";
  const PARAM_NAME = "wish";
  const MESSAGE_SELECTOR = ".congrats__message";

  const LABELS = {
    ru: ["Добавить своё пожелание", "Ваше пожелание", "Напишите несколько тёплых слов. Они появятся вместо стандартного текста открытки.", "Напишите пожелание…", "Сохранить и создать ссылку", "Закрыть", "Ссылка скопирована!", "Копировать ссылку", "Вернуть стандартное пожелание", "Слишком длинный текст для ссылки. Сократите пожелание."],
    by: ["Дадаць сваё пажаданне", "Ваша пажаданне", "Напішыце некалькі цёплых слоў. Яны з'явяцца замест стандартнага тэксту паштоўкі.", "Напішыце пажаданне…", "Захаваць і стварыць спасылку", "Закрыць", "Спасылка скапіявана!", "Скапіраваць спасылку", "Вярнуць стандартнае пажаданне", "Тэкст занадта доўгі. Скароціце пажаданне."],
    en: ["Add your own wish", "Your personal wish", "Write a few warm words. They will replace the postcard's standard greeting.", "Write your wish…", "Save and create link", "Close", "Link copied!", "Copy link", "Restore the standard greeting", "This text is too long for a reliable share link. Please shorten it."],
    pl: ["Dodaj własne życzenia", "Twoje życzenia", "Napisz kilka ciepłych słów. Zastąpią standardowy tekst kartki.", "Wpisz życzenia…", "Zapisz i utwórz link", "Zamknij", "Link skopiowany!", "Kopiuj link", "Przywróć standardowe życzenia", "Tekst jest zbyt długi. Skróć życzenia."],
    bg: ["Добави свое пожелание", "Твоето пожелание", "Напиши няколко топли думи. Те ще заменят стандартния текст на картичката.", "Напиши пожелание…", "Запази и създай линк", "Затвори", "Линкът е копиран!", "Копирай линка", "Върни стандартното пожелание", "Текстът е твърде дълъг. Съкрати пожеланието."],
    es: ["Añadir una felicitación", "Tu felicitación", "Escribe unas palabras bonitas. Sustituirán el mensaje original de la tarjeta.", "Escribe tu felicitación…", "Guardar y crear enlace", "Cerrar", "¡Enlace copiado!", "Copiar enlace", "Restaurar el mensaje original", "El texto es demasiado largo. Acorta la felicitación."],
    de: ["Eigenen Weihnachtsgruß hinzufügen", "Dein persönlicher Gruß", "Schreibe ein paar herzliche Worte. Sie ersetzen den Standardtext der Karte.", "Deinen Gruß schreiben…", "Speichern und Link erstellen", "Schließen", "Link kopiert!", "Link kopieren", "Standardgruß wiederherstellen", "Der Text ist zu lang. Bitte kürze deinen Gruß."],
    ua: ["Додати власне побажання", "Ваше побажання", "Напишіть кілька теплих слів. Вони замінять стандартний текст листівки.", "Напишіть побажання…", "Зберегти й створити посилання", "Закрити", "Посилання скопійовано!", "Копіювати посилання", "Повернути стандартне побажання", "Текст задовгий. Скоротіть побажання."],
    lt: ["Pridėti savo sveikinimą", "Jūsų sveikinimas", "Parašykite kelis šiltus žodžius. Jie pakeis įprastą atviruko tekstą.", "Parašykite sveikinimą…", "Išsaugoti ir sukurti nuorodą", "Uždaryti", "Nuoroda nukopijuota!", "Kopijuoti nuorodą", "Grąžinti įprastą sveikinimą", "Tekstas per ilgas. Sutrumpinkite sveikinimą."],
    lv: ["Pievienot savu novēlējumu", "Jūsu novēlējums", "Uzrakstiet dažus sirsnīgus vārdus. Tie aizstās kartītes standarta tekstu.", "Uzrakstiet novēlējumu…", "Saglabāt un izveidot saiti", "Aizvērt", "Saite nokopēta!", "Kopēt saiti", "Atjaunot standarta novēlējumu", "Teksts ir pārāk garš. Saīsiniet novēlējumu."],
    ka: ["საკუთარი სურვილის დამატება", "თქვენი სურვილი", "დაწერეთ რამდენიმე თბილი სიტყვა. ისინი ბარათის ძირითად ტექსტს ჩაანაცვლებს.", "დაწერეთ სურვილი…", "შენახვა და ბმულის შექმნა", "დახურვა", "ბმული დაკოპირდა!", "ბმულის კოპირება", "ძირითადი ტექსტის დაბრუნება", "ტექსტი ძალიან გრძელია. შეამოკლეთ სურვილი."],
    kz: ["Өз тілегіңізді қосу", "Сіздің тілегіңіз", "Бірнеше жылы сөз жазыңыз. Олар ашықхаттағы негізгі мәтіннің орнына көрсетіледі.", "Тілегіңізді жазыңыз…", "Сақтау және сілтеме жасау", "Жабу", "Сілтеме көшірілді!", "Сілтемені көшіру", "Негізгі тілекті қайтару", "Мәтін тым ұзын. Тілегіңізді қысқартыңыз."]
  };

  const getLang = () => {
    const lang = (document.documentElement.lang || "ru").toLowerCase().slice(0, 2);
    return LABELS[lang] ? lang : "ru";
  };

  const message = document.querySelector(MESSAGE_SELECTOR);
  if (!message) {
    console.warn("[wishes-editor] Не найден .congrats__message; редактор не запущен.");
    return;
  }

  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = new URL("../css/wishes-editor.css", document.currentScript.src).href;
  document.head.appendChild(style);

  const root = document.createElement("div");
  root.className = "wish-editor-root";
  (message.closest(".congrats__wish") || message.parentElement).appendChild(root);

  let sharedWish = new URLSearchParams(location.search).get(PARAM_NAME);
  if (sharedWish) message.textContent = sharedWish;

  let currentLang = getLang();
  let labels = LABELS[currentLang];

  root.innerHTML = `
    <button type="button" class="wish-editor-open"></button>
    <div class="wish-editor-overlay" hidden>
      <section class="wish-editor-dialog" role="dialog" aria-modal="true" aria-labelledby="wish-editor-title">
        <button type="button" class="wish-editor-x" aria-label="Close">×</button>
        <h2 id="wish-editor-title"></h2>
        <p class="wish-editor-hint"></p>
        <textarea class="wish-editor-input" maxlength="1200"></textarea>
        <div class="wish-editor-status" aria-live="polite"></div>
        <div class="wish-editor-actions">
          <button type="button" class="wish-editor-save"></button>
          <button type="button" class="wish-editor-close"></button>
        </div>
        <button type="button" class="wish-editor-reset"></button>
      </section>
    </div>
    <div class="wish-editor-share-overlay" hidden>
      <section class="wish-editor-share-card" role="dialog" aria-modal="true">
        <h2 class="wish-editor-share-title"></h2>
        <p class="wish-editor-share-url"></p>
        <div class="wish-editor-actions">
          <button type="button" class="wish-editor-copy"></button>
          <button type="button" class="wish-editor-share-close"></button>
        </div>
      </section>
    </div>`;

  const $ = (selector) => root.querySelector(selector);
  const input = $(".wish-editor-input");
  const overlay = $(".wish-editor-overlay");
  const shareOverlay = $(".wish-editor-share-overlay");
  const status = $(".wish-editor-status");
  let draft = "";

  try { draft = localStorage.getItem(STORAGE_KEY) || ""; } catch (e) {}
  if (sharedWish) draft = sharedWish;
  input.value = draft;

  const applyLabels = () => {
    labels = LABELS[currentLang] || LABELS.ru;
    $(".wish-editor-open").textContent = labels[0];
    $("#wish-editor-title").textContent = labels[1];
    $(".wish-editor-hint").textContent = labels[2];
    input.placeholder = labels[3];
    $(".wish-editor-save").textContent = labels[4];
    $(".wish-editor-close").textContent = labels[5];
    $(".wish-editor-x").setAttribute("aria-label", labels[5]);
    $(".wish-editor-copy").textContent = labels[7];
    $(".wish-editor-share-close").textContent = labels[5];
    $(".wish-editor-reset").textContent = labels[8];
    $(".wish-editor-share-title").textContent = labels[0];
  };

  const applySharedWish = () => {
    if (sharedWish && message.textContent !== sharedWish) {
      message.textContent = sharedWish;
    }
  };

  applyLabels();
  applySharedWish();

  if (sharedWish) {
    const wishObserver = new MutationObserver(() => {
      applySharedWish();
    });
    wishObserver.observe(message, {
      childList: true,
      characterData: true,
      subtree: true,
    });
  }

  document.addEventListener("postcard:languagechange", (event) => {
    currentLang = event.detail?.lang || getLang();
    applyLabels();
    applySharedWish();
  });

  let saveTimer;
  input.addEventListener("input", () => {
    status.textContent = "";
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, input.value);
        status.textContent = "✓";
      } catch (e) {
        status.textContent = "";
      }
    }, 300);
  });

  const open = () => { overlay.hidden = false; input.focus(); };
  const close = () => { overlay.hidden = true; };
  $(".wish-editor-open").addEventListener("click", open);
  $(".wish-editor-x").addEventListener("click", close);
  $(".wish-editor-close").addEventListener("click", close);
  overlay.addEventListener("click", (event) => { if (event.target === overlay) close(); });

  $(".wish-editor-reset").addEventListener("click", () => {
    try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
    const url = new URL(location.href);
    url.searchParams.delete(PARAM_NAME);
    location.href = url.toString();
  });

  $(".wish-editor-save").addEventListener("click", () => {
    const wish = input.value.trim();
    if (!wish) {
      status.textContent = labels[3];
      input.focus();
      return;
    }
    const url = new URL(location.href);
    url.searchParams.delete("lang");
    url.searchParams.set(PARAM_NAME, wish);
    url.hash = "";
    if (url.toString().length > 7000) {
      status.textContent = labels[9];
      return;
    }
    try { localStorage.setItem(STORAGE_KEY, wish); } catch (e) {}
    message.textContent = wish;
    sharedWish = wish;
    close();
    $(".wish-editor-share-url").textContent = url.toString();
    $(".wish-editor-share-title").textContent = labels[0];
    shareOverlay.hidden = false;
  });

  $(".wish-editor-copy").addEventListener("click", async () => {
    const url = $(".wish-editor-share-url").textContent;
    try {
      await navigator.clipboard.writeText(url);
    } catch (e) {
      const temp = document.createElement("textarea");
      temp.value = url;
      temp.style.position = "fixed";
      temp.style.opacity = "0";
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      temp.remove();
    }
    $(".wish-editor-copy").textContent = labels[6];
  });
  $(".wish-editor-share-close").addEventListener("click", () => { shareOverlay.hidden = true; });
  shareOverlay.addEventListener("click", (event) => { if (event.target === shareOverlay) shareOverlay.hidden = true; });
})();
