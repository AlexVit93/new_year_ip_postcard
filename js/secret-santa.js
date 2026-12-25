(() => {
  "use strict";

  const base = new URL("../img/secret-santa/", document.currentScript.src);
  const items = [
    { id: "sleigh", image: "santa-sleigh.png", alt: "Santa's sleigh" },
    { id: "reindeer", image: "rudolph.png", alt: "Rudolph the reindeer" },
    { id: "gift", image: "gift.png", alt: "Christmas present" }
  ];

  const messages = {
    ru: ["Впереди тебя ждёт приятная неожиданность. Не пропусти её!", "В новом году рядом окажутся люди, которые подарят тебе тепло.", "Самое доброе чудо уже на пути к тебе.", "Смелее загадывай желание — время чудес настало!", "Тебя ждёт встреча, которая согреет сердце."],
    by: ["Наперадзе цябе чакае прыемная нечаканасць. Не прапусці яе!", "Побач будуць людзі, якія падораць табе цяпло.", "Самае добрае цуд ужо ў дарозе да цябе.", "Загадай жаданне — час цудаў настаў!", "Цябе чакае сустрэча, якая сагрэе сэрца."],
    en: ["A lovely surprise is waiting for you. Keep your eyes open!", "Warm-hearted people will bring extra joy into your days.", "A little Christmas magic is already on its way to you.", "Make a wish — the season of miracles is here!", "A heart-warming encounter is waiting just around the corner."],
    pl: ["Czeka Cię miła niespodzianka. Miej oczy szeroko otwarte!", "Na Twojej drodze pojawią się ludzie, którzy wniosą wiele ciepła.", "Mały świąteczny cud jest już w drodze.", "Pomyśl życzenie — nadszedł czas cudów!", "Czeka Cię spotkanie, które ogrzeje Twoje serce."],
    bg: ["Очаква те приятна изненада. Не я пропускай!", "Ще срещнеш хора, които ще внесат топлина в дните ти.", "Едно малко коледно чудо вече пътува към теб.", "Намисли си желание — време е за чудеса!", "Очаква те среща, която ще стопли сърцето ти."],
    es: ["¡Te espera una bonita sorpresa. No la pierdas de vista!", "Llegarán personas que llenarán tus días de cariño.", "Un pequeño milagro navideño ya está en camino.", "Pide un deseo: ¡ha llegado el momento de los milagros!", "Te espera un encuentro que alegrará tu corazón."],
    de: ["Eine schöne Überraschung wartet auf dich. Halte die Augen offen!", "Herzensmenschen werden deine Tage wärmer machen.", "Ein kleines Weihnachtswunder ist schon unterwegs zu dir.", "Wünsch dir etwas – die Zeit der Wunder ist da!", "Eine Begegnung, die dein Herz erwärmt, steht bevor."],
    ua: ["На тебе чекає приємна несподіванка. Не проґав її!", "Поруч з'являться люди, які подарують тобі тепло.", "Маленьке різдвяне диво вже прямує до тебе.", "Загадай бажання — час чудес настав!", "На тебе чекає зустріч, яка зігріє серце."],
    lt: ["Tavęs laukia maloni staigmena. Nepraleisk jos!", "Sutiksi žmonių, kurie pripildys tavo dienas šilumos.", "Mažas Kalėdų stebuklas jau keliauja pas tave.", "Sugalvok norą – stebuklų metas jau čia!", "Tavęs laukia širdį sušildantis susitikimas."],
    lv: ["Tevi gaida jauks pārsteigums. Nepalaid to garām!", "Tavā dzīvē ienāks cilvēki, kas dāvās siltumu.", "Mazs Ziemassvētku brīnums jau ir ceļā pie tevis.", "Iedomājies vēlēšanos — brīnumu laiks ir klāt!", "Tevi gaida tikšanās, kas sasildīs sirdi."],
    ka: ["სასიამოვნო სიურპრიზი გელოდება — არ გამოგრჩეს!", "შენს დღეებს თბილი ადამიანები გაახალისებენ.", "პატარა საშობაო სასწაული უკვე შენკენ მოდის.", "ჩაიფიქრე სურვილი — სასწაულების დროა!", "გელოდება შეხვედრა, რომელიც გულს გაგითბობს."],
    kz: ["Сені жағымды тосынсый күтіп тұр. Оны жіберіп алма!", "Күндеріңе жылулық сыйлайтын адамдар кездеседі.", "Кішкентай Рождество кереметі саған қарай келе жатыр.", "Тілек тіле — ғажайыптар уақыты келді!", "Жүрегіңді жылытатын кездесу күтіп тұр."]
  };

  const getLang = () => {
    const code = (document.documentElement.lang || navigator.language || "ru").toLowerCase().slice(0,2);
    return messages[code] ? code : "ru";
  };

  const css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = new URL("../css/secret-santa.css", document.currentScript.src).href;
  document.head.appendChild(css);

  const target = document.createElement("button");
  target.type = "button";
  target.className = "secret-santa-target";
  target.setAttribute("aria-label", "Catch a Christmas surprise");
  target.hidden = true;
  const image = document.createElement("img");
  image.alt = "";
  image.draggable = false;
  target.appendChild(image);
  document.body.appendChild(target);

  const popup = document.createElement("div");
  popup.className = "secret-santa-popup";
  popup.hidden = true;
  popup.innerHTML = '<div class="secret-santa-card" role="dialog" aria-modal="true"><button type="button" class="secret-santa-close" aria-label="Close">×</button><div class="secret-santa-sparkle">✦</div><p class="secret-santa-message"></p><div class="secret-santa-footer">🎄 ✨ 🎁</div></div>';
  document.body.appendChild(popup);

  let timer = 0;
  let hideTimer = 0;
  let activeItem = null;
  let lastMessage = -1;

  const schedule = () => {
    clearTimeout(timer);
    timer = setTimeout(showTarget, 6500 + Math.random() * 10500);
  };

  const showTarget = () => {
    activeItem = items[Math.floor(Math.random() * items.length)];
    image.src = new URL(activeItem.image, base).href;
    image.alt = activeItem.alt;
    const maxX = Math.max(12, window.innerWidth - 142);
    const maxY = Math.max(90, window.innerHeight - 150);
    target.style.left = `${12 + Math.random() * (maxX - 12)}px`;
    target.style.top = `${75 + Math.random() * Math.max(10, maxY - 75)}px`;
    target.hidden = false;
    target.classList.remove("is-visible");
    requestAnimationFrame(() => target.classList.add("is-visible"));
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => {
      target.classList.remove("is-visible");
      setTimeout(() => { target.hidden = true; schedule(); }, 350);
    }, 6500);
  };

  const closePopup = () => {
    popup.hidden = true;
    schedule();
  };

  target.addEventListener("click", () => {
    clearTimeout(hideTimer);
    target.hidden = true;
    const pool = messages[getLang()] || messages.ru;
    let index = Math.floor(Math.random() * pool.length);
    if (pool.length > 1 && index === lastMessage) index = (index + 1) % pool.length;
    lastMessage = index;
    popup.querySelector(".secret-santa-message").textContent = pool[index];
    popup.hidden = false;
  });

  popup.querySelector(".secret-santa-close").addEventListener("click", closePopup);
  popup.addEventListener("click", e => { if (e.target === popup) closePopup(); });
  document.addEventListener("postcard:languagechange", () => {
  });

  window.addEventListener("load", () => { timer = setTimeout(showTarget, 4500 + Math.random() * 4500); }, { once: true });
})();
