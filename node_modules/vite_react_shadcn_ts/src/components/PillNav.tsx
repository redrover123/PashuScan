import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';

interface PillNavItem {
  label: string;
  href: string;
  ariaLabel?: string;
}

interface PillNavProps {
  logo?: string;
  logoAlt?: string;
  items: PillNavItem[];
  activeHref: string;
  className?: string;
  ease?: string;
  baseColor?: string;
  pillColor?: string;
  hoveredPillTextColor?: string;
  pillTextColor?: string;
  onMobileMenuClick?: () => void;
  initialLoadAnimation?: boolean;
}

const PillNav = ({
  logo,
  logoAlt = '',
  items,
  activeHref,
  className = '',
  ease = 'power2.easeOut',
  baseColor = '#000000',
  pillColor = '#ffffff',
  hoveredPillTextColor = '#ffffff',
  pillTextColor = '#000000',
  onMobileMenuClick,
  initialLoadAnimation = false,
}: PillNavProps) => {
  const navRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!navRef.current || !pillRef.current) return;

    const nav = navRef.current;
    const pill = pillRef.current;
    const links = nav.querySelectorAll('a');
    const activeLink = nav.querySelector(`a[href="${activeHref}"]`);

    if (!activeLink) return;

    // Set initial pill position
    const updatePillPosition = () => {
      const linkRect = activeLink.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();

      gsap.to(pill, {
        x: linkRect.left - navRect.left,
        width: linkRect.width,
        duration: 0.3,
        ease,
        scale: 1,
        opacity: 1,
        onComplete: () => {
          gsap.set(pill, { clearProps: "transform" });
        }
      });
    };

    // Initial animation
    if (initialLoadAnimation) {
      gsap.from(logo ? '.nav-logo' : null, {
        scale: 0.9,
        opacity: 0,
        duration: 0.4,
        ease,
        delay: 0.1
      });

      gsap.from(links, {
        y: -10,
        opacity: 0,
        duration: 0.3,
        stagger: 0.05,
        ease,
        scale: 0.95
      });
    }

    // Update pill position on resize
    window.addEventListener('resize', updatePillPosition);
    updatePillPosition();

    // Hover animations
    links.forEach((link) => {
      link.addEventListener('mouseenter', () => {
        const linkRect = link.getBoundingClientRect();
        const navRect = nav.getBoundingClientRect();

        gsap.to(pill, {
          x: linkRect.left - navRect.left,
          width: linkRect.width,
          duration: 0.4,
          ease: 'power2.out',
          scale: 1.05,
          opacity: 1
        });
      });

      link.addEventListener('mouseleave', () => {
        updatePillPosition();
      });
    });

    return () => {
      window.removeEventListener('resize', updatePillPosition);
      links.forEach((link) => {
        link.removeEventListener('mouseenter', () => {});
        link.removeEventListener('mouseleave', updatePillPosition);
      });
    };
  }, [activeHref, ease, initialLoadAnimation, logo]);

  return (
    <nav
      ref={navRef}
      className={`relative flex items-center ${className}`}
      style={{ backgroundColor: baseColor }}
    >
      {logo && (
        <img src={logo} alt={logoAlt} className="nav-logo h-8 w-auto mr-4" />
      )}
      
      <div className="relative flex items-center space-x-1">
        <div
          ref={pillRef}
          className="absolute h-full rounded-full transition-all duration-300 ease-out z-0"
          style={{ 
            backgroundColor: pillColor,
            willChange: 'transform, width',
            transform: 'translateZ(0)',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
            opacity: 0
          }}
        />
        {items.map((item) => (
          <Link
            key={item.href}
            to={item.href}
            aria-label={item.ariaLabel}
            className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 hover:scale-105 z-10 ${activeHref === item.href ? 'text-primary-foreground' : 'text-foreground hover:text-primary'}`}
            style={{
              transform: `translateZ(0)`,
              willChange: 'transform'
            }}
          >
            {item.label}
          </Link>
        ))}
      </div>
    </nav>
  );
};

export default PillNav;