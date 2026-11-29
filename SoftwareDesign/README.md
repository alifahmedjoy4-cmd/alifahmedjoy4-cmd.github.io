<div align="center">

# 📐 Software Modeling – UML Visualizer

**An interactive study website for the main UML diagrams**
*A tutorial and three diagrams for every topic*

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Mermaid](https://img.shields.io/badge/Mermaid-10.9.1-FF3670?style=for-the-badge&logo=mermaid&logoColor=white)

![Topics](https://img.shields.io/badge/Topics-7-2f6fe4?style=flat-square)
![Diagrams](https://img.shields.io/badge/Diagrams-21-14b8a6?style=flat-square)
![Theme](https://img.shields.io/badge/Light%20%2F%20Dark-supported-6f42c1?style=flat-square)
![Purpose](https://img.shields.io/badge/Purpose-Educational-orange?style=flat-square)

**Software Engineering and Project Management**
Department of ICT · Mawlana Bhashani Science and Technology University (MBSTU)

</div>

---

## 👨‍🎓 Author & Supervisor

<table>
<tr>
<td width="50%" valign="top">

### Submitted By
**Alif Ahmed Joy**

🆔 ID: `IT24015`
📅 Session: `2023-24`
🏫 Department of ICT, MBSTU

</td>
<td width="50%" valign="top">

### Supervised By
**Dr. Ziaur Rahman**

🎓 Professor
🏫 Department of ICT, MBSTU

</td>
</tr>
</table>

---

## ✨ Features

- 📖 **Tutorial tab** with collapsible explanations for every topic
- 🔬 **Diagrams tab** with 3 diagrams per topic
- 🗂️ **Tabbed layout**, one tab per UML diagram type
- 🌗 **Automatic light and dark mode**
- 📱 **Responsive**, works on phone and desktop
- 📦 **Single file**: HTML, CSS and JavaScript in one page, no build step

---

# Website Link

https://alifahmedjoy4-cmd.github.io/SoftwareDesign/

---

## 🗺️ Topics Covered

```mermaid
flowchart LR
R(("UML")) --> A["Use Case"]
R --> B["Package"]
R --> C["Class"]
R --> D["Sequence"]
R --> E["Adv. Use Case"]
R --> F["State"]
R --> G["Activity"]
```

| # | Topic | Diagrams included |
|:-:|---|---|
| 1 | **Use Case Diagrams** | Mail order system · DisplayBasket flow · PayVAT |
| 2 | **Package Diagrams** | AddressBook subsystems · Packages grouping classes · Meaning of a dependency |
| 3 | **Class Diagrams** | Associations & multiplicity · Aggregation & composition · Generalization & interface |
| 4 | **Sequence Diagrams** | `opt` · `loop` · `alt` |
| 5 | **Use Cases – Advanced** | Specialization · `«extend»` (UC2) · `«include»` (UC4) |
| 6 | **State Diagrams** | Tic-tac-toe · Traffic light · Entry / exit / do |
| 7 | **Activity Diagrams** | Swimlanes · Concurrency without swimlanes · Fork / join / rendezvous |

---

## 📁 Project Structure

```text
.
├── uml-visualizer.html    # the whole website
└── README.md
```

> 💡 To publish it as the main page of a site, rename `uml-visualizer.html` to `index.html`.

---

## 🚀 Getting Started

### Run locally

1. Download `uml-visualizer.html`.
2. Open it in any modern browser.

### Deploy on GitHub Pages

1. Create a repository and add the file as `index.html`.
2. Go to **Settings → Pages**.
3. Select the `main` branch and the `/ (root)` folder, then **Save**.
4. Open the URL GitHub gives you.

> ⚠️ An internet connection is required, because the diagram library loads from a CDN.

---

## 🛠️ Built With

| Technology | Use |
|---|---|
| HTML, CSS, vanilla JavaScript | Page, styling, tabs |
| [Mermaid](https://mermaid.js.org/) `10.9.1` | Drawing the diagrams (via jsDelivr) |

---

## 🩺 Troubleshooting

<details>
<summary><b>Diagrams show as plain text (e.g. <code>flowchart LR ...</code>)</b></summary>

The Mermaid library did not load. Check your internet connection, make sure `cdn.jsdelivr.net` is not blocked, and reload the page.

</details>

---

## 📚 Source Material

Based on the course slides *Software Modeling – UML*:

- Lethbridge and Laganière, *Object-Oriented Software Engineering: Practical Software Development using UML and Java*, 2005
- Course page: <http://www.cs.uoi.gr/~zarras/se.htm>

The diagram "Packages group classes (illustrative)" is an added example and is not from the slides. The layout is inspired by the *ICT 4105 – Classical Cipher Visualizer* by Prof. Dr. Ziaur Rahman.

---

<div align="center">

Made with ❤️ by **Alif Ahmed Joy** · Department of ICT, MBSTU
*Built for educational purposes only*

</div>
