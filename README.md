# 🎄 Multilingual Christmas Postcard

An interactive Christmas greeting postcard with support for 12 languages, automatic language detection and animated snowfall. Share the warmth, joy and magic of Christmas with friends around the world!

## ✨ Features

- 🌍 **12 Languages**: Russian, Belarusian, English, German, Ukrainian, Lithuanian, Latvian, Georgian, Kazakh, Spanish, Polish and Bulgarian.
- 🎯 **Automatic Language Detection**: Detects the visitor's language based on URL settings, IP geolocation and browser preferences.
- ❄️ **Animated Snowfall**: 38 snowflakes with unique trajectories.
- 📱 **Responsive Design**: Adapts to mobile devices, tablets and desktops.
- 🎨 **Christmas Atmosphere**: Snowdrifts, winter scenery and smooth animations.
- 🔄 **Language Switching**: Instantly switch between available languages.

## 🚀 Technologies

- HTML5
- CSS3 (CSS Grid, Flexbox, Custom Properties, Animations)
- Vanilla JavaScript (ES6+)
- [Google Fonts](https://fonts.google.com/) (Marck Script)
- [ipapi.co](https://ipapi.co/) API for IP-based geolocation

## 📁 Project Structure

```text
new-year-card/
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Styles and animations
├── js/
│   └── wishes.js       # Translations and language detection
├── img/
│   └── favicon.ico     # Site favicon
└── README.md
```

## 🎨 Preview

![Christmas Postcard Preview](./img/update_preview.png) 


## 🌍 Supported Languages

Each greeting is adapted to the language and local Christmas traditions rather than translated word for word.

| Language | Code | Christmas Greeting |
|---|---|---|
| Russian | `ru` | Друзья! С Рождеством! |
| Belarusian | `by` | Сябры! З Калядамі! |
| English | `en` | Dear friends! Merry Christmas! |
| German | `de` | Liebe Freunde! Frohe Weihnachten! |
| Spanish | `es` | ¡Queridos amigos! ¡Feliz Navidad! |
| Ukrainian | `ua` | Дорогі друзі! З Різдвом Христовим! |
| Bulgarian | `bg` | Скъпи приятели! Весела Коледа! |
| Polish | `pl` | Kochani! Wesołych Świąt Bożego Narodzenia! |
| Lithuanian | `lt` | Mieli draugai! Linksmų Kalėdų! |
| Latvian | `lv` | Mīļie draugi! Priecīgus Ziemassvētkus! |
| Georgian | `ka` | ძვირფასო მეგობრებო! გილოცავთ შობას! |
| Kazakh | `kz` | Қымбатты достар! Рождество мерекесі құтты болсын! |

## ⚙️ Usage

### Quick Start

1. Clone the repository:

```bash
git clone https://github.com/AlexVit93/new_year_ip_postcard.git
```

2. Open `index.html` in your browser.

### Language Detection

The system determines the language in the following order:

1. **URL hash**: `#lang=ua`
2. **URL path**: `/ua`
3. **URL query parameter**: `?lang=ua`
4. **IP geolocation**: Country-based language detection via ipapi.co
5. **Browser language**: Browser language preferences
6. **Default language**: Russian (`ru`)

Explicit language settings in the URL take priority over automatic detection.

### Manual Language Switching

Click one of the language buttons to instantly display the postcard in the selected language.

## 🔧 Customization

### Adding a New Language

1. Add a new translation to `wishes.js`:

```javascript
const translations = {
  es: {
    friends: "¡Queridos amigos!",
    christmas: "¡Feliz Navidad!",
    wish: "Que esta Navidad llene vuestros hogares de alegría y cariño, vuestros corazones de paz y esperanza, y os regale momentos inolvidables junto a vuestros seres queridos.",
    author: "",
  },
};
```

2. Add a language button to `index.html`:

```html
<button data-lang="es">ES</button>
```

3. Add the corresponding country code to `countryToLang` in `wishes.js`:

```javascript
this.countryToLang = {
  ES: "es", // Spain
  MX: "es", // Mexico
  AR: "es", // Argentina
};
```

### Modifying Animations

All animations are defined in `style.css`.

You can customize:

- **Snowfall speed**: Change `animation-duration` in `.snow::before`.
- **Snowflake count**: Add or remove elements with the `.snow` class in `index.html`.
- **Colors**: Modify CSS variables in `:root`.

## 📱 Responsive Design

- **Mobile** (< 480px): Vertical layout and centered text.
- **Tablet** (480px–1200px): Adjusted greeting layout.
- **Desktop** (> 1200px): Larger fonts and optimized snowdrifts.

## 🐛 Known Issues

- IP-based language detection may be inaccurate when using VPN services.
- Some CSS animations may not work in older browsers.
- Ad blockers or network restrictions may interfere with the geolocation API.

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.
2. Create a feature branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'Add AmazingFeature'`).
4. Push to the branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

## 📧 Contact

Alex — [@alexvit93](https://github.com/AlexVit93)

Project Link: [https://github.com/AlexVit93/new_year_ip_postcard](https://github.com/AlexVit93/new_year_ip_postcard)

---

_Made with ❤️ and Christmas spirit! 🎄❄️_
