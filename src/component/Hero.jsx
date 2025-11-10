import React from 'react'
import ImageHero from "../assets/img/hero.jpg"

function Hero() {
  return (
    <div style={{backgroundImage : `url(${ImageHero})`}}
    className='w-full h-[130vh] bg-cover bg-no-repeat relative flex justify-center items-center'>

        <div className='absolute backdrop-blur-sm top-2 lg:top-40 lg:backdrop-blur-0 -m-32'>


            <div>
                <h2 className='text-cream text-4xl my-10'>Lotus cofeeShope</h2>
            </div>
            <div>
                <p className='text-xl text-gray-200 my-10 lg:text-sm lg:backdrop-blur-none'>
                    <h3>Our café is more than just a cup of coffee</h3>
                     It’s a moment of calm in the middle of the chaos. With its warm and cozy atmosphere,
                     <br /> every corner invites you to stay, smile, and soak in the simple joy of being present.
                </p>
            </div>

            <div>
                <button className='mx-2 bg-cream px-4 rounded-3xl text-gray-950 py-2 shadow-sm shadow-cream border-none' >
                    Order Now
                </button>
            </div>

        </div>

    </div>
  )
}

export default Hero