<div align="center">

# 🎭 Joke Generator (Zarafat Yarat)

**Müasir, sürətli və premium dizaynlı təsadüfi zarafat generatoru.**

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![CSS3](https://img.shields.io/badge/CSS3-Glassmorphism-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JokeAPI](https://img.shields.io/badge/API-JokeAPI-orange?style=for-the-badge)](https://jokeapi.dev/)

</div>

---

## 📖 Layihə Haqqında

Bu layihə istifadəçiyə ingilis dilində təsadüfi zarafatlar təqdim edən **müasir bir React tətbiqidir**. Tətbiq JokeAPI xidmətindən istifadə edərək real vaxtda məlumat çəkir və istifadəçiyə **Glassmorphism (şüşə effekti)**, tünd neon gradientlər və rəvan animasiyalarla zənginləşdirilmiş premium bir interfeys təqdim edir. 

Layihə həm funksionallıq, həm də dizayn baxımından portfolio üçün tam hazırdır.

---

## ✨ Əsas Xüsusiyyətlər

- 🎲 **Təsadüfi Zarafatlar:** JokeAPI vasitəsilə hər klikdə yeni və maraqlı zarafatlar.
- ⚡ **Sürətli və Reaktiv:** Vite və React `useState`/`useEffect` hook-ları ilə ani reaksiya.
- 🎨 **Premium Dizayn:** Tünd rejim, neon bənövşəyi-çəhrayı gradientlər və Glassmorphism effekti.
- 💫 **Rəvan Animasiyalar:** Kartın daxil olması, yüklənmə spinneri və düymə üzərindəki "shine" (işıq) effekti.
- 🛡️ **Xəta İdarəetməsi:** İnternet və ya API problemi olduqda istifadəçiyə xoşagəlməz xəta ekranı əvəzinə gözəl bir bildiriş göstərilir.
- 📱 **Tam Responsive:** Mobil, planşet və kompüter ekranlarına tam uyğunlaşdırılmışdır.
- 🔄 **Race Condition Qorunması:** `ignore` bayrağı (flag) ilə sürətli keçidlərdə köhnə məlumatların gəlməsinin qarşısı alınır.

---

## 🛠️ İstifadə Olunan Texnologiyalar

| Texnologiya | Təsviri |
| :--- | :--- |
| **React.js** | İnterfeysin qurulması və State idarəetməsi |
| **Vite** | Layihənin sürətli yığılması (Build tool) |
| **JavaScript (ES6+)** | Proqramlaşdırma məntiqi (Fetch API, Promises) |
| **CSS3** | Glassmorphism, animasiyalar, Flexbox və CSS dəyişənləri |
| **JokeAPI** | Xarici açıq mənbəli zarafat API-si (REST) |

---

## 🚀 Quraşdırma və İşə Salma

Layihəni öz kompüterində işə salmaq üçün aşağıdakı addımları izlə:

### Tələblər
- [Node.js](https://nodejs.org/) (v16 və ya daha yenisi)
- npm və ya yarn

### Addımlar

**1. Repozitoriyanı klonla:**
```bash
git clone https://github.com/username/joke-generator.git

**2. Layihə qovluğuna keç:**
cd joke-generator

**3. Asılılıqları (dependencies) yüklə:**
npm install

**4. Lokal serveri işə sal:**
npm run dev