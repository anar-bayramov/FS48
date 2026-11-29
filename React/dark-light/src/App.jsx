import { useState,useEffect } from "react"

export default function App() {

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("theme") || "light"
  })

  useEffect(() => {
    localStorage.setItem("theme", theme)
  }, [theme]);
  

  const mode = () => {
    setTheme(theme === "light" ? "dark" : "light");
  }

  return (
    <div
      className={
        theme === "light" ? "container dark-mode" : "container light-mode"
      }
    >
      <div className={theme === "light" ? "content-dark" : "content-light"}>
        <h1 className="title">
          {theme === "light" ? "Dark Mode" : "Light Mode"}
        </h1>
        <p className="text">
          Lorem ipsum dolor sit amet consectetur, adipisicing elit. Rerum
          pariatur reiciendis voluptas esse, ipsam perspiciatis dolorem incidunt
          praesentium deleniti, aliquid minima eum dicta nobis. Quas quam
          dolores autem temporibus consequatur! Error minima facilis recusandae
          laborum, qui assumenda excepturi ullam sapiente soluta nulla fugit
          mollitia, nemo eveniet quis in. Mollitia exercitationem delectus in
          sapiente quam alias illo consequuntur assumenda unde veniam. Quam
          doloribus, aliquid vel soluta in maiores quisquam aspernatur dicta
          mollitia numquam quas, est nesciunt facere incidunt beatae fugit odio
          modi, eligendi blanditiis quo rem nisi! Aut pariatur eos illo.
        </p>

        <button
          onClick={mode}
          className={theme === "light" ? "btn-dark" : "btn-light"}
        >
          {theme === "light" ? "Light mode" : "Dark mode"}
        </button>
      </div>
    </div>
  );
}
