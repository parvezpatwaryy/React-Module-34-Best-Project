import React from 'react';
import Link from './Link';



const navigationData = [
  {
    name: "Home",
    path: "/home",
    id: 1
  },
  {
    name: "About Us",
    path: "/about",
    id: 2
  },
  {
    name: "Services",
    path: "/services",
    id: 3
  },
  {
    name: "Contact",
    path: "/contact",
    id: 4
  },
  {
    name: "Blog",
    path: "/blog",
    id: 5
  }
];
const NavBar = () => {
  return (
    <nav>

    <ul className='flex'>
      {
     navigationData.map(route => <Link key={route.id} route={route}></Link>) 
    }

    </ul>

      {/* <ul className='flex'>
        {
        navigationData.map(route =><li className='mr-10'><a href={route.path}></a>{route.name}</li>)
      }
      </ul> */}
      <nav>

      </nav>

      {/* niom number =1 */}
      {/* <ul className='flex'>
      <li className='mr-10'><a href="/"></a>Home</li>
      <li className='mr-10'><a href="/About">About</a></li>
      <li className='mr-10'><a href="/blog">Blog</a></li>
     </ul>  */}
    </nav>
  );
};

export default NavBar;