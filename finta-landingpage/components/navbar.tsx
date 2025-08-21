import React from 'react'

export const Navbar = () => {
  const links  =[
    {
        title: "Founders",
        href: "/#"
    },
     {
        title: "Guide",
        href: "/#"
     },
     {
        title: "Pricing",
        href: "/#"
     },
     {
        title: "login",
        href: "/#"
     }
  ]
  return (
    <div className="navbar-root">
         <div className="logo">
            Fintech
         </div>
        <div className="navbar-links">
            {
            links.map((link,idx) => (
                <a href={link.href} key={idx} className='navbar-link'>{link.title}</a>
            ))
         }

        <button className="button">
            Get Started
        </button>
        </div>

       
        
    </div>
  )
}

