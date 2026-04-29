"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/data/data";
import { fadeUp, containerVariants, slideLeft, slideUp, fadeDown, bounceIn, zoomInRight } from "@/animations";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu } from "react-icons/fi";
import { IoCloseOutline } from "react-icons/io5";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import { PagePaths } from "@/constants/page-paths"


const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("home");
  const [isSticky, setIsSticky] = useState(false);


    useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");

      sections.forEach((section) => {
        const offset = section.offsetTop - 120;
        const height = section.offsetHeight;
        const id = section.getAttribute("id");

        if (
          id &&
          window.scrollY >= offset &&
          window.scrollY < offset + height
        ) {
          setActiveLink(id);
        }
      });

      setIsSticky(window.scrollY > 100);
      setIsOpen(false); 
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleOpen = () => {
    setIsOpen(!isOpen);
  }

  return (
    <nav className={clsx("fixed top-8 left-1/2 z-50 w-[92%] md:w-[85%] max-w-7xl -translate-x-1/2 rounded-full bg-white shadow",
        isSticky ? "backdrop-blur-2xl" : ""
    )}>
      <div className="flex items-center justify-between px-5 py-3 overflow-hidden">
        {/*============= Logo =============*/}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={bounceIn}
          className="w-fit">
          <a href="#home" className="w-fit">
            <Image src="/svgs/gigledger-logo.svg" 
              width={120}
              height={21}
              alt="Gigledger logo" 
              className="hidden md:block h-auto w-auto"
              priority
            />

            <img 
              src="/svgs/gigledger-logo.svg"  
              alt="Gigledger logo" 
              className="md:hidden w-23 h-auto"
            />
          </a>
        </motion.div>

        {/*============= DESKTOP NAVIGATION =============*/}
        <div className="hidden 2xl:flex">
          <motion.ul 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-row items-center gap-8">
              {navLinks.map((link) => (
                <motion.li 
                  variants={fadeUp}
                  key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={clsx("text-base font-inter leading-tight font-medium tracking-[-0.16px] transition-all duration-500",
                      activeLink === link.id ? "text-primary" : "text-dark-blue1 hover:text-primary"
                    )}
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </motion.ul>
        </div>

        {/*============= SIGN IN AND SIGN UP BUTTON =============*/}
        <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"  
            className="hidden 2xl:flex items-center gap-3">
            <motion.div 
              variants={fadeUp}>
                <Link href={PagePaths.auth.logIn} className="text-dark-blue1 hover:text-primary font-medium font-inter transition-transform duration-300">
                  Sign In
                </Link>
            </motion.div>

            <motion.div 
              variants={slideUp}>
              <Link
                href={PagePaths.auth.signUp}
                className="relative inline-block px-5 py-2.5 text-base font-inter font-medium tracking-[-0.32px] leading-tight text-primary border-2 border-primary rounded-full overflow-hidden transition-all duration-300 ease-in-out before:content-[''] before:absolute before:inset-0 before:bg-primary before:opacity-0 before:scale-x-0 before:transition-all before:duration-500 before:origin-center before:z-[-1] hover:text-white hover:before:opacity-100 hover:before:scale-x-100 active:scale-90"
              >
                Sign Up
              </Link>
            </motion.div>

        </motion.div>

        {/*============= MOBILE MENU =============*/}
        <motion.div 
          initial="hidden"
          animate="visible"
          variants={fadeUp}
          className="2xl:hidden">
          <button type="button"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            className="cursor-pointer w-8 h-8 hover:bg-primary/10 transition-colors duration-300 group rounded-sm flex items-center justify-center"
            onClick={handleOpen}
          >
            {isOpen ? <IoCloseOutline className="text-dark-blue1 text-2xl group-hover:rotate-90 duration-700 transition-transform inline-flex" /> : <FiMenu className="text-dark-blue1 text-2xl inline-flex" />}
          </button>
        </motion.div>

        {/*============= MOBILE NAVIGATION =============*/}
        <AnimatePresence>
          {isOpen && (
            <motion.div 
                key="mobile-nav"
                initial={{ opacity: 0, y: -24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -24 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
              className="absolute top-20 left-0 w-full z-20 2xl:hidden"
            >
              <div className="bg-white/95 backdrop-blur-sm relative z-20 border border-dark-blue1 px-4 py-8 w-full rounded-2xl overflow-hidden">
                <motion.ul 
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"
                  className="flex flex-col items-center gap-4 relative">    
                  {navLinks.map((link) => (
                    <motion.li
                      variants={fadeDown}
                      key={link.id}>
                      <a
                        href={`#${link.id}`}
                        className={clsx("text-base font-inter leading-tight font-medium tracking-[-0.16px] transition-all duration-500",
                          activeLink === link.id ? "text-primary" : "text-dark-blue1 hover:text-primary"
                        )}
                        onClick={handleOpen}
                      >
                         {link.label}
                      </a>
                    </motion.li>     
                  ))}
                </motion.ul>

                {/*============= SIGN IN AND SIGN UP BUTTON =============*/}
                <motion.div 
                  variants={containerVariants}
                  initial="hidden"
                  animate="visible"  
                  className="2xl:hidden overflow-hidden mt-4 flex flex-col items-center gap-4">
                  <motion.div 
                    variants={zoomInRight}>
                      <Link href={PagePaths.auth.logIn} className="text-dark-blue1 hover:text-primary font-medium font-inter transition-transform duration-300">
                        Sign In
                      </Link>
                  </motion.div>

                  <motion.div 
                    variants={slideLeft}>
                    <Link
                      href={PagePaths.auth.signUp}
                      className="relative inline-block px-5 py-2.5 text-base font-inter font-medium tracking-[-0.32px] leading-tight text-primary border-2 border-primary rounded-full overflow-hidden transition-all duration-300 ease-in-out before:content-[''] before:absolute before:inset-0 before:bg-primary before:opacity-0 before:scale-x-0 before:transition-all before:duration-500 before:origin-center before:z-[-1] hover:text-white hover:before:opacity-100 hover:before:scale-x-100 active:scale-90"
                    >
                      Sign Up
                    </Link>
                  </motion.div>
                </motion.div>       
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      
      </div>
    </nav>
  );
};

export default Navbar;