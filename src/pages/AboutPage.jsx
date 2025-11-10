import React from "react";
import { CiCoffeeCup } from "react-icons/ci";
import { GiCakeSlice } from "react-icons/gi";
import { GiFlowerPot } from "react-icons/gi";
import { IoMusicalNotes } from "react-icons/io5";
const AboutPage = () => {
  return (
    <div className="p-10">
      <div>

        <h2 className="text-3xl font-bold mb-4">About Us</h2>

      </div>
      <div>
        <p className="text-2xl">
          Lotus CoffeeShop was founded in 2020 with a passion for quality coffee and community vibes.
          At our café, coffee is more than just a drink; it’s an experience of calm, conversation, and cherished moments.
          With a passion for coffee beans and respect for the art of brewing, we strive to turn every cup into a small but
          valuable masterpiece.
        </p>
      </div>
      <br />
      <div>
        <li className="flex  ms-8"><CiCoffeeCup className="text-3xl "/> Using the finest freshly roasted beans </li>
        <li className="flex  ms-8"><GiCakeSlice className="text-3xl" />Pairing coffee with homemade desserts and snacks</li>
        <li className="flex  ms-8"><GiFlowerPot className="text-3xl"/>A warm, friendly space for meeting, studying, or working</li>
        <li className="flex  ms-8"><IoMusicalNotes  className="text-3xl" /> Soft music to create delightful moments</li>
      </div>
      <div>
        <br />
        <p className="text-2xl">
          Our goal is to create an environment where every guest feels like part 
          of the café family. Whether you’re here for an
           energetic morning or a peaceful evening,
           we’re here to make your experience enjoyable.
        </p>
      </div>

    </div>
  );
};

export default AboutPage;
