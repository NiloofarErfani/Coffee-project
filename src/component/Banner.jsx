import React from 'react';
import coffeeImg from "../assets/img/banner.png"
import coffeeBlast from "../assets/img/coffee_blast.png"



const Banner = () => {
    return (
        <div className='relative  mt-[15vh] flex flex-col items-center  md:flex-row  ' >
            {/*Img Section */}
            <div className='flex justify-center md:w-1/2 '  >
                <img
                    className='w-[60%] h-[auto] object-contain'
                    src={coffeeImg}
                />
            </div>
            {/*Content Section */}
            <div className='text-center ml-5 md:text-left p-4 md:w-1/2' >
                <h2 className='text-2xl md:3xl lg:text-4xl text-amber-950 mb-5' >Look for the best coffee</h2>
                <p className='text-sm md:text-base ml-60px lg:text-lg text-gray-600 mb-6'>Coffee is one of the most popular beverages in the world, made from the beans of the coffee plant. With its unique aroma and flavor, this drink has been an inseparable part of daily life for people across the globe for centuries. In addition to its energizing effects, coffee is rich in antioxidants, which may offer benefits for heart and brain health. There are various methods of preparing coffee—from strong and invigorating espresso to brewed coffee and Turkish coffee—each with its own distinct taste and characteristics. This beverage is not only a way to start the day, but also an opportunity to enjoy and relax.</p>
                     <button  className='mx-2 bg-cream px-4 py-2 rounded-3xl text-gray-950  shadow-sm shadow-cream border-none' >
                            Order Now
                    </button>
            </div>
            {/*blast Section */}
            <div className='absolute left-0 bottom-[-50px] md:bottom-[-100px] ' >
                <img className='w-[30vh] lg:w-[50vh] '  src={coffeeBlast} />
            </div>

        </div>
    );
}

export default Banner;
