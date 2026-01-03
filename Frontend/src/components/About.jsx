import React from 'react'
import { Link } from 'react-router-dom' 
import{HiOutlineArrowNarrowRight} from 'react-icons/hi'

const About = () => {
  return (
    <section className='about' id='about'>
        <div className="container">
            <div className="banner">
                <div className="top">
                    <h1 className="heading">About Us</h1>
                    <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Maxime incidunt nemo repudiandae, suscipit illum expedita ullam sunt eos iste commodi doloribus laborum ratione. Blanditiis doloribus maxime optio minus, reiciendis asperiores?</p>
                </div>
                <p className='mid'>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laborum repellat, consequuntur quam eos est, dolor quaerat dignissimos amet dicta omnis libero numquam. Reprehenderit ex dolorum odit modi illo, dolor voluptatum veritatis suscipit vel blanditiis repudiandae sed nihil ducimus. Quaerat voluptatibus illum mollitia eos modi fugit molestiae obcaecati minima doloremque ullam.</p>
                <Link to={"/"}>Explore Menu 
                <span>
                    <HiOutlineArrowNarrowRight/>
                </span>
                </Link>
            </div>


            <div className="banner">
                <img src="/about.png" alt="about" />
            </div>
        </div>
        

    </section>
  )
}

export default About