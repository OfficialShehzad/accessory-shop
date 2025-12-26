'use client';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '../ui/navigation-menu'

const navItems = [
    {
        title: 'Home',
        href: '/',
    },
    {
        title: 'All Products',
        href: '/products',
    },
    {
        title: 'About Us',
        href: '/about',
    },
    {
        title: 'Sign In',
        href: '/about',
    },
];

const Navigation = () => {
  return (
      <div className="flex justify-between items-center px-6 py-3 mx-auto mt-4 w-[50vw] bg-white/10 backdrop-blur-md shadow-2xl rounded-full">
          <h1 className='whitespace-nowrap'>Accessory Store</h1>
          <NavigationMenu>
              <NavigationMenuList>
                  {navItems.map(item => (
                      <NavigationMenuItem key={item.title}>
                          <NavigationMenuLink
                              href={item.href}
                              className='hover:bg-transparent focus:bg-transparent cursor-pointer whitespace-nowrap'
                          >
                              {item.title}
                          </NavigationMenuLink>
                      </NavigationMenuItem>
                  ))}
              </NavigationMenuList>
          </NavigationMenu>
      </div>
  )
}

export default Navigation