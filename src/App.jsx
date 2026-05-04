import { useEffect, useState } from "react";
import Navbar from "./components/Navbar.jsx";
import FoodCard from "./components/FoodCard.jsx";
import Loader from "./components/Loader.jsx";
import lanche1 from "./assets/images/lanche1.jpeg";
import lanche2 from "./assets/images/lanche2.jpeg";
import lanche3 from "./assets/images/lanche3.jpeg";
import lanche4 from "./assets/images/lanche4.jpeg";
import lanche5 from "./assets/images/lanche5.jpeg";
import lanche6 from "./assets/images/lanche6.jpeg";
import lanche7 from "./assets/images/lanche7.jpeg";
import lanche8 from "./assets/images/lanche8.jpeg";

import "./App.css";

function App() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  // 🍔 nomes dos lanches
  function getFoodName(id) {
    const foodsList = [
      "Brutamontes🍔",
      "Ignorante🍔",
      "Agressivo🍔",
      "Pancadão🍔",
      "Creme Insano🥤",
      "Trator🍔",
      "Sem Freio🍔",
      "Explosão de Respeito🍔",
    ];

    return foodsList[id % foodsList.length];
  }

  // 📝 descrição dos lanches
  function getImgBurger(id) {
    // 🗺️ Mapeamento direto: id -> caminho local da imagem
    const imagePaths = {
      1: lanche1,
      2: lanche2,
      3: lanche3,
      4: lanche4,
      5: lanche5,
      6: lanche6,
      7: lanche7,
      8: lanche8,
    };
    // adicione quantos forem necessários

    return imagePaths[id] || "/assets/images/default.jpeg";
  }

  // 📝 descrição dos lanches
  function getDescription(id) {
    const descriptions = [
      "Duas carnes esmagadas na chapa, cheddar derretido e bacon crocante. Grande, suculento e sem firula.",
      "3 carnes, queijo duplo e molho escorrendo sem dó. Aqui é exagero com orgulho.",
      "Carne suculenta, calabresa na chapa, bacon e ovo. Bagunça boa que vale cada mordida.",
      "Carne alta, cheddar pesado e molho cremoso descendo pelo pão. Intenso do começo ao fim.",
      "Milk shake cremoso e gelado no ponto. Doce na medida pra acompanhar o estrago.🥤",
      "Hambúrguer parrudo, queijo, salada e molho marcante. Passa por cima da fome sem piedade.",
      "Carne, bacon, cheddar e cebola no shoyu. Um clássico desgovernado.",
      "Carne suculenta, queijo derretido e crocância na medida. Sabor que chega chegando.",
    ];

    return descriptions[id % descriptions.length];
  }

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=8")
      .then((res) => res.json())
      .then((data) => {
        setFoods(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-4">
        <h1 className="text-center mb-4">🍔 Cardápio Veiga Buger</h1>

        {loading ? (
          <Loader />
        ) : (
          <div className="row">
            {foods.map((item) => (
              <div key={item.id} className="col-12 col-md-6 col-lg-4 mb-4">
                <FoodCard
                  food={{
                    ...item,
                    name: getFoodName(item.id),
                    foto: getImgBurger(item.id),
                    description: getDescription(item.id),
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default App;
