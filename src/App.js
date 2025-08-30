export default function App() {
  const myName = "ілля";

  const favoriteSite = {
    назва_сайту: "Google",
    url: "https://www.google.com/"
  };

  const num1 = 7;
  const num2 = 13;
  const sum = num1 + num2;


  const colors = ["червоний", "синій", "зелений"];

  return (
    <div className="App">
      <h1>{myName}</h1>
      <p>ласкаво просимо до нашого сайту!</p>

      <img 
        src={"https://upload.wikimedia.org/wikipedia/commons/3/3a/Cat03.jpg"} 
        alt={"кіт"} 
        width="300"
      />

      <p>
        Улюблений сайт:{" "}
        <a href={favoriteSite.url} target="_blank" rel="noreferrer">
          {favoriteSite.назва_сайту}
        </a>
      </p>

      <p>Сума чисел: {sum}</p>

      <ul>
        {colors.map((color, index) => (
          <li key={index}>{color}</li>
        ))}
      </ul>
    </div>
  );
}