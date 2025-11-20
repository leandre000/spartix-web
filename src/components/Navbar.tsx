'use client';
import { FC, useEffect, useMemo, useState } from 'react';
import MaxWidthWrapper from './MaxWidthWrapper';
import { cn } from '@/lib/utils';
import Logo from './Logo';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger
} from './ui/dropdown-menu';
import { MenuIcon } from 'lucide-react';

interface NavbarProps { }

const routes = [
  { name: 'Home', url: '/' },
  { name: 'About us', url: '/about' },
  { name: 'Our product', url: '/product' },
  { name: 'Blogs', url: '/blogs' }
] as const;

type routeType = (typeof routes)[number]['name'];
const Navbar: FC<NavbarProps> = () => {
  const pathname = usePathname();
  const [active, setActive] = useState<routeType | null>('Home');

  useEffect(() => {
    const path = pathname.split('/')[1];
    if (path === '' || path === '/') {
      setActive('Home');
    } else {
      setActive(routes.find((route) => route.url.split('/')[1] === path)?.name || null);
    }
  }, [pathname]);

  const [scroll, setscroll] = useState(0);

  useEffect(() => {
    let prevScrollPos = window.pageYOffset;

    const handleScroll = () => {
      const currentScrollPos = window.pageYOffset;
      setscroll(currentScrollPos);
      prevScrollPos = currentScrollPos;
    };

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const ss = useMemo(() => {
    return scroll;
  }, [scroll]);

  return (
    <nav
      className={cn(
        'absolute top-0 z-50 w-full py-6 transition-all duration-300',
        {
          'fixed glass backdrop-blur-xl bg-white/80 shadow-lg animate-in slide-in-from-top-2': ss >= 100
        }
      )}
    >
      <MaxWidthWrapper className="flex items-center justify-between">
        <Logo />
        <div className="hidden items-center gap-9 md:flex">
          {routes.map(({ url, name }, i) => (
            <Link
              key={i}
              href={url}
              className={cn(
                'relative font-semibold transition-all duration-300 hover:text-primary-600',
                'after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full',
                'after:origin-bottom-right after:scale-x-0 after:bg-gradient-primary',
                'after:transition-transform after:duration-300 after:ease-out',
                'hover:after:origin-bottom-left hover:after:scale-x-100',
                {
                  'text-primary-600 after:scale-x-100': active == name,
                  'text-gray-700': active !== name
                }
              )}
            >
              {name}
            </Link>
          ))}
        </div>
        <Link
          href={'/products'}
          className="hidden font-semibold md:block px-6 py-2 rounded-lg bg-gradient-primary text-white shadow-glow transition-all duration-300 hover:scale-105 hover:shadow-glow-lg"
        >
          Order now
        </Link>
        <DropdownMenu>
          <DropdownMenuTrigger asChild className="md:hidden">
            <button className="p-2 rounded-lg hover:bg-gray-100 transition-colors">
              <MenuIcon className="text-gray-700" />
            </button>
          </DropdownMenuTrigger>
          <DropdownMenuContent
            align="end"
            className="glass backdrop-blur-xl bg-white/95 space-y-2 px-8 py-6 text-center border-white/20 shadow-glass"
          >
            {routes.map(({ url, name }, i) => (
              <DropdownMenuItem key={i} className="hover:bg-primary-50 rounded-lg transition-colors">
                <Link
                  key={i}
                  href={url}
                  className={cn(
                    'relative mx-auto text-lg transition-colors',
                    {
                      'font-extrabold text-primary-600': active == name,
                      'text-gray-700': active !== name
                    }
                  )}
                >
                  {name}
                </Link>
              </DropdownMenuItem>
            ))}
            <DropdownMenuItem className="!mt-6">
              <Link
                href={'/products'}
                className="mx-auto font-semibold px-6 py-2 rounded-lg bg-gradient-primary text-white shadow-glow"
              >
                Order now
              </Link>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </MaxWidthWrapper>
    </nav>
  );
};

export default Navbar;
