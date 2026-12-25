(() => {
  "use strict";

  const labels = {
    ru: ["Гирлянда", "Ёлочки", "Грузовички", "Включить", "Выключить"],
    by: ["Гірлянда", "Ялінкі", "Грузавічкі", "Уключыць", "Выключыць"],
    en: ["Christmas lights", "Christmas trees", "Trucks", "Turn on", "Turn off"],
    pl: ["Girlanda", "Choinki", "Ciężarówki", "Włącz", "Wyłącz"],
    bg: ["Гирлянд", "Елхички", "Камиончета", "Включи", "Изключи"],
    es: ["Luces navideñas", "Arbolitos de Navidad", "Camioncitos", "Activar", "Desactivar"],
    de: ["Lichterkette", "Weihnachtsbäume", "Lastwagen", "Einschalten", "Ausschalten"],
    ua: ["Гірлянда", "Ялинки", "Вантажівки", "Увімкнути", "Вимкнути"],
    lt: ["Girlianda", "Eglutės", "Sunkvežimiai", "Įjungti", "Išjungti"],
    lv: ["Lampu virtene", "Eglītes", "Kravas auto", "Ieslēgt", "Izslēgt"],
    ka: ["გირლანდა", "ნაძვები", "სატვირთოები", "ჩართვა", "გამორთვა"],
    kz: ["Жарық гирляндасы", "Шыршалар", "Жүк көліктері", "Қосу", "Өшіру"]
  };

  const getLang = () => {
    const code = (document.documentElement.lang || "ru").toLowerCase().slice(0, 2);
    return labels[code] ? code : "ru";
  };

  const style = document.createElement("link");
  style.rel = "stylesheet";
  style.href = new URL("../css/christmas-decor.css", document.currentScript.src).href;
  document.head.appendChild(style);

  const host = document.createElement("div");
  host.className = "christmas-decor-controls";
  host.setAttribute("aria-label", "Christmas decorations");

  const makeButton = (key, label) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "christmas-decor-toggle";
    button.dataset.feature = key;
    button.setAttribute("aria-pressed", "true");
    button.textContent = label;
    return button;
  };

  const lang = getLang();
  let text = labels[lang];
  const garlandButton = makeButton("garland", text[0]);
  const treesButton = makeButton("trees", text[1]);
  const trucksButton = makeButton("trucks", text[2]);
  host.append(garlandButton, treesButton, trucksButton);
  document.body.appendChild(host);

  const wishArea = document.querySelector(".congrats__wish") || document.querySelector(".congrats");
  if (wishArea) {
    wishArea.classList.add("christmas-garland-anchor");
    const garland = document.createElement("div");
    garland.className = "christmas-garland";
    garland.setAttribute("aria-hidden", "true");
    garland.innerHTML = `
      <svg viewBox="0 0 640 94" role="presentation" focusable="false">
        <path class="garland-wire" d="M8 12 Q160 105 320 38 Q480 -20 632 12"/>
        ${Array.from({length: 13}, (_, i) => {
          const x = 18 + i * 50.3;
          const y = 17 + 65 * Math.sin((i / 12) * Math.PI);
          return `<g class="garland-bulb bulb-${i % 5}" transform="translate(${x} ${y})"><path d="M0 -7v7" class="bulb-cap"/><ellipse cy="5" rx="5.5" ry="8" class="bulb-glow"/><ellipse cy="5" rx="3.1" ry="5.3" class="bulb-core"/></g>`;
        }).join("")}
      </svg>`;
    wishArea.prepend(garland);
  }

  const trees = document.createElement("div");
  trees.className = "christmas-side-trees";
  trees.setAttribute("aria-hidden", "true");
  trees.innerHTML = `
    <svg class="decor-tree decor-tree-left" viewBox="0 0 150 280">
      <path d="M75 10 25 92h28L12 150h42L5 218h140l-49-68h42L97 92h28z" fill="#174c3d"/>
      <path d="M75 218v42" stroke="#75513a" stroke-width="15"/>
      <path d="M75 34v175" stroke="#2f7657" stroke-width="3" opacity=".55"/>
      <circle cx="75" cy="52" r="6" fill="#f7d56a"/><circle cx="45" cy="120" r="6" fill="#d84b4b"/><circle cx="102" cy="144" r="6" fill="#f7d56a"/><circle cx="58" cy="184" r="6" fill="#d84b4b"/><circle cx="112" cy="198" r="5" fill="#f7d56a"/>
      <path d="M75 0 80 10 92 11 83 19 86 31 75 24 64 31 67 19 58 11 70 10z" fill="#f7d56a"/>
    </svg>
    <svg class="decor-tree decor-tree-right" viewBox="0 0 150 280">
      <path d="M75 10 25 92h28L12 150h42L5 218h140l-49-68h42L97 92h28z" fill="#174c3d"/>
      <path d="M75 218v42" stroke="#75513a" stroke-width="15"/>
      <path d="M75 34v175" stroke="#2f7657" stroke-width="3" opacity=".55"/>
      <circle cx="75" cy="52" r="6" fill="#f7d56a"/><circle cx="45" cy="120" r="6" fill="#d84b4b"/><circle cx="102" cy="144" r="6" fill="#f7d56a"/><circle cx="58" cy="184" r="6" fill="#d84b4b"/><circle cx="112" cy="198" r="5" fill="#f7d56a"/>
      <path d="M75 0 80 10 92 11 83 19 86 31 75 24 64 31 67 19 58 11 70 10z" fill="#f7d56a"/>
    </svg>`;
  document.body.appendChild(trees);

  const trucks = document.createElement("div");
  trucks.className = "christmas-trucks";
  trucks.setAttribute("aria-hidden", "true");
  trucks.innerHTML = `
    <svg class="christmas-truck truck-one" viewBox="0 0 220 100">
      <path d="M12 30h120v48H12z" fill="#b9232e"/><path d="M132 45h42l32 24v9h-74z" fill="#a91f2a"/>
      <path d="M147 50h23l20 17h-43z" fill="#b9e2e8"/><path d="M25 39h93v30H25z" fill="#d43b43" opacity=".7"/>
      <path d="M35 44h73v20H35z" fill="none" stroke="#f6d8b0" stroke-width="2" opacity=".8"/>
      <path d="M16 28h119" stroke="#f4d8b0" stroke-width="4"/><path d="M20 78h185" stroke="#6b2526" stroke-width="4"/>
      <circle cx="48" cy="80" r="13" fill="#242424"/><circle cx="48" cy="80" r="6" fill="#d7d1c5"/>
      <circle cx="173" cy="80" r="13" fill="#242424"/><circle cx="173" cy="80" r="6" fill="#d7d1c5"/>
      <path d="M55 50h42" stroke="#f5d9b8" stroke-width="3" stroke-linecap="round"/>
      <path d="M72 12c-9 10-9 17 0 20 9-3 9-10 0-20zm0 0c0 10 12 11 15 3" fill="none" stroke="#f7d56a" stroke-width="3"/>
      <path d="M12 30h120" stroke="#f7d56a" stroke-width="2"/>
    </svg>
    <svg class="christmas-truck truck-two" viewBox="0 0 220 100">
      <path d="M12 30h120v48H12z" fill="#b9232e"/><path d="M132 45h42l32 24v9h-74z" fill="#a91f2a"/>
      <path d="M147 50h23l20 17h-43z" fill="#b9e2e8"/><path d="M25 39h93v30H25z" fill="#d43b43" opacity=".7"/>
      <path d="M35 44h73v20H35z" fill="none" stroke="#f6d8b0" stroke-width="2" opacity=".8"/>
      <path d="M16 78h189" stroke="#6b2526" stroke-width="4"/>
      <circle cx="48" cy="80" r="13" fill="#242424"/><circle cx="48" cy="80" r="6" fill="#d7d1c5"/>
      <circle cx="173" cy="80" r="13" fill="#242424"/><circle cx="173" cy="80" r="6" fill="#d7d1c5"/>
      <path d="M55 50h42" stroke="#f5d9b8" stroke-width="3" stroke-linecap="round"/>
      <path d="M72 12c-9 10-9 17 0 20 9-3 9-10 0-20z" fill="none" stroke="#f7d56a" stroke-width="3"/>
    </svg>`;
  document.body.appendChild(trucks);

  const setFeature = (key, enabled) => {
    document.body.classList.toggle(`christmas-${key}-off`, !enabled);
    const button = host.querySelector(`[data-feature="${key}"]`);
    button.setAttribute("aria-pressed", String(enabled));
    button.dataset.state = enabled ? "on" : "off";
  };

  [[garlandButton, "garland"], [treesButton, "trees"], [trucksButton, "trucks"]].forEach(([button, key]) => {
    button.addEventListener("click", () => {
      const enabled = button.getAttribute("aria-pressed") !== "true";
      setFeature(key, enabled);
    });
  });
  document.addEventListener("postcard:languagechange", (event) => {
    const code = event.detail?.lang;
    if (!labels[code]) return;
    text = labels[code];
    garlandButton.textContent = text[0];
    treesButton.textContent = text[1];
    trucksButton.textContent = text[2];
  });
})();
