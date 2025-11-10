import image1 from "../assets/img/coffee-1.png"
import image2 from "../assets/img/coffee-2.png"
import image3 from "../assets/img/coffee-3.png"
import image4 from "../assets/img/coffee-4.png"


const coffeeMenu = [
    {
      id: 1,
      name: " Cappuccino",
      image: image1,
      price:50,
      ingredients: ["esspereso", "hot milk "],
      description: "A balanced blend of espresso and milk with a thick layer of milk foam."
    },
    {
      id: 2,
      name: "Latte ",
      image: image2,
      price:44,
      ingredients: ["esspereso", "hot milk ", "suger"],
      description: "A soft latte with an artistic design on the milk foam, perfect for mild coffee lovers."
    },
    {
      id: 3,
      name: "Latte Chcolate ",
      image: image3,
      price:66,
      ingredients: ["espereso", "hot chocolate"],
      description: "A combination of espresso and chocolate with delicious cream, a great choice for fans of sweet tastes."
},
    {
      id: 4,
      name: " affogato italy",
      image: image4,
      price:55,
      ingredients: ["espereso", "vanila ice cream ]"],
      description: "A unique combination of hot espresso and cold ice cream, a wonderful brown dessert."
    }
  ];


  export default coffeeMenu