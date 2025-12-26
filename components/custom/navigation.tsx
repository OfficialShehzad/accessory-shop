'use client';
import { cn } from '@/lib/utils';
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from '../ui/navigation-menu'
import { usePathname } from 'next/navigation';
import { Hamburger, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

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
    const pathname = usePathname();
    const [expanded, setExpanded] = useState<boolean>(false);

  return (
      <div className="flex justify-between flex-col md:flex-row items-center px-6 py-3 mx-auto mt-4 w-[90vw] md:w-[70vw] bg-white/10 backdrop-blur-md shadow-2xl rounded-xl md:rounded-full">
        <div className='flex justify-between w-full'>
          <h1 className='whitespace-nowrap'>Accessory Store</h1>

          <div
              className="flex md:hidden cursor-pointer"
              onClick={() => setExpanded(prev => !prev)}
          >
              <AnimatePresence mode="wait" initial={false}>
                  {expanded ? (
                      <motion.div
                          key="close"
                          initial={{ opacity: 0, rotate: -90, scale: 0.5 }}
                          animate={{ opacity: 1, rotate: 0, scale: 1 }}
                          exit={{ opacity: 0, rotate: 90, scale: 0.5 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                          <X className="w-6 h-6" />
                      </motion.div>
                  ) : (
                      <motion.div
                          key="menu"
                          initial={{ opacity: 0, rotate: 90, scale: 0.5 }}
                          animate={{ opacity: 1, rotate: 0, scale: 1 }}
                          exit={{ opacity: 0, rotate: -90, scale: 0.5 }}
                          transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                          <Menu className="w-6 h-6" />
                      </motion.div>
                  )}
              </AnimatePresence>
          </div>
        </div>


          <NavigationMenu className={cn('hidden md:flex', expanded && 'flex')}>
              <NavigationMenuList className='flex flex-col md:flex-row'>
                  {navItems.map(item => (
                      <NavigationMenuItem key={item.title}>
                          <NavigationMenuLink
                              href={item.href}
                              className={
                                  cn(
                                      'hover:bg-transparent focus:bg-transparent cursor-pointer whitespace-nowrap',
                                      ((pathname === item.href) || pathname.includes(`${item.href}/`)) && 'text-white/55'
                                  )
                              }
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