import { useEffect, useState } from 'react';

function BackToTop({ className = '' }) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > window.innerHeight);
    };

    window.addEventListener('scroll', handleScroll);

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Only render button when visible
  return (
    isVisible && (
      <button id="back-top" className={`back-to-top ${className}`} onClick={scrollToTop}><i className="fa-regular fa-arrow-up"></i></button>
    )
  );
}

export default BackToTop;