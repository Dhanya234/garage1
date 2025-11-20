'use client';
import { useState, useEffect } from 'react'


export default function CarServiceSite(){
  const [isDark, setIsDark] = useState(false)
  const [mounted, setMounted] = useState(false)
  const [activeSection, setActiveSection] = useState('home') 

  useEffect(() => {
    setMounted(true)
  
    const theme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    if (theme === 'dark' || (!theme && prefersDark)) {
      setIsDark(true)
      document.documentElement.classList.add('dark')
    } else {
      setIsDark(false)
      document.documentElement.classList.remove('dark')
    }
  }, [])

  const toggleTheme = () => {
    if (!mounted) return
    const newTheme = !isDark
    if (newTheme) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
    setIsDark(newTheme)
  }

  return (
    <div className="bg-white dark:bg-gray-900 min-h-screen w-full relative">
 
      <div className="bg-black dark:bg-gray-800 h-[700px] mx-[50px] rounded-[80px] flex flex-col items-center pt-[20px]">
        
      
        <div className="h-[80px] w-full md:w-[1400px] flex flex-row justify-center items-center py-2 px-4">
         
          <div className="flex items-center gap-3">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/resources/logo-1.png" className="h-10" alt="Crank Logo"/>
           
          </div>
        
          {['Home', 'About', 'Services', 'Pages', 'Blog', 'Gallery', 'Contact'].map((item) => (
            <div 
              key={item}
              className="hidden md:block font-bold text-white ml-[40px] text-sm cursor-pointer hover:text-red-500 transition-colors duration-300"
              onClick={() => setActiveSection(item.toLowerCase())}
            >
              {item}
            </div>
          ))}
          
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-600 dark:bg-gray-700 text-white hover:bg-gray-500 dark:hover:bg-gray-600 transition-colors duration-300 ml-[20px] mr-[10px]"
            suppressHydrationWarning
          >
            {mounted && isDark ? (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 2a1 1 0 011 1v1a1 1 0 11-2 0V3a1 1 0 011-1zm4 8a4 4 0 11-8 0 4 4 0 018 0zm-.464 4.95l.707.707a1 1 0 001.414-1.414l-.707-.707a1 1 0 00-1.414 1.414zm2.12-10.607a1 1 0 010 1.414l-.706.707a1 1 0 11-1.414-1.414l.707-.707a1 1 0 011.414 0zM17 11a1 1 0 100-2h-1a1 1 0 100 2h1zm-7 4a1 1 0 011 1v1a1 1 0 11-2 0v-1a1 1 0 011-1zM5.05 6.464A1 1 0 106.465 5.05l-.708-.707a1 1 0 00-1.414 1.414l.707.707zm1.414 8.486l-.707.707a1 1 0 01-1.414-1.414l.707-.707a1 1 0 011.414 1.414zM4 11a1 1 0 100-2H3a1 1 0 000 2h1z" clipRule="evenodd" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z" />
              </svg>
            )}
          </button>
          <div className="w-10 h-10 bg-gray-600 text-white ml-[10px] mr-[10px] rounded-full flex items-center justify-center text-sm font-semibold cursor-pointer hover:bg-gray-500 transition-colors duration-300"></div>
          <div className="w-10 h-10 bg-gray-600 text-white ml-[10px] mr-[30px] rounded-full flex items-center justify-center text-sm font-semibold cursor-pointer hover:bg-gray-500 transition-colors duration-300"></div>
        </div>

      
        <div className="flex flex-row h-[60%] w-full justify-between items-center px-[20px] md:px-[50px] mt-[20px]">
        
          <div className="flex flex-col w-full md:w-[50%]">
          
            <div className="text-white font-bold text-4xl md:text-6xl">
              Where quality <br/> service meets the <br/><span className="text-red-500">open road</span>
            </div>

         
            <div className="text-gray-300 text-sm md:text-lg mt-[20px] md:mt-[30px]">
              Car service is essential for maintaining the performance and <br className="hidden md:block"/>
              longevity of your vehicle. From oil changes Car service
            </div>
            
          
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4 mt-[20px] md:mt-[30px]">
              <button className="border-2 border-red-500 text-white px-6 md:px-8 py-2 md:py-3 text-sm md:text-lg font-semibold rounded-full hover:bg-red-500 hover:border-white transition-all duration-300" suppressHydrationWarning>
              Get Started
              </button>
              <div className="w-8 md:w-10 h-8 md:h-10 bg-gray-600 text-white rounded-full flex items-center justify-center text-sm font-semibold cursor-pointer hover:bg-gray-500 transition-colors duration-300"></div>
            </div>
          </div>
          
      
          <div className="hidden md:block w-[45%]">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/resources/main-slider-img-1.jpg" className="w-full h-[400px] object-cover rounded-lg" alt="Car Service"/>
          </div>
        </div>
      </div>
      
  
      <div className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-600 w-[90%] md:w-[1000px] h-auto md:h-[100px] rounded-md shadow-lg border flex flex-col md:flex-row justify-evenly gap-4 md:gap-0 mx-auto absolute -mt-[50px] left-0 right-0 z-10 p-4 md:p-0">
        <div className="font-extrabold text-2xl md:text-4xl flex flex-col items-center justify-center">
          <div className="text-gray-700 dark:text-gray-300">600+</div>
          <div className="text-gray-700 dark:text-gray-300 text-sm md:text-lg">Team member</div>
        </div>
        <div className="font-extrabold text-2xl md:text-4xl flex flex-col items-center justify-center">
          <div className="text-gray-700 dark:text-gray-300">2k+</div>
          <div className="text-gray-700 dark:text-gray-300 text-sm md:text-lg">Service Complete</div>
        </div>
        <div className="font-extrabold text-2xl md:text-4xl flex flex-col items-center justify-center">
          <div className="text-gray-700 dark:text-gray-300">53+</div>
          <div className="text-gray-700 dark:text-gray-300 text-sm md:text-lg">Winning award</div>
        </div>
        <div className="font-extrabold text-2xl md:text-4xl flex flex-col items-center justify-center">
          <div className="text-gray-700 dark:text-gray-300">3k+</div>
          <div className="text-gray-700 dark:text-gray-300 text-sm md:text-lg">Client Review</div>
        </div>
      </div>
      
      <div className="bg-gray-200 dark:bg-gray-700 py-[80px]"></div>
      
      <div className="bg-white dark:bg-gray-900 py-[50px] md:py-[100px] px-[20px] md:px-[100px]">
        <div className="text-center mb-[60px]">
          <h2 className="text-red-500 font-bold text-xl mb-2">OUR SERVICES</h2>
          <h3 className="text-black dark:text-white font-bold text-4xl">We Provide Best Services<br/>
For Your Car</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px]">
          <div className="group bg-white dark:bg-gray-800 border-black dark:border-gray-600 border-2 hover:border-transparent hover:bg-gradient-to-br hover:from-gray-900 hover:via-gray-800 hover:to-blue-600 rounded-[20px] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer p-8 text-center transform hover:scale-105 hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-gray-900 via-gray-800 to-blue-600 group-hover:bg-white group-hover:bg-none rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300">
              <span className="text-white group-hover:text-purple-500 text-2xl font-bold transition-colors duration-300">🔧</span>
            </div>
            <h4 className="text-xl font-bold text-black dark:text-white group-hover:text-white mb-3 transition-colors duration-300">Transformation Advising</h4>
            <p className="text-gray-600 dark:text-gray-300 group-hover:text-white transition-colors duration-300">Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes Car service</p>
          </div>
          
          <div className="group bg-white dark:bg-gray-800 border-black dark:border-gray-600 border-2 hover:border-transparent hover:bg-gradient-to-br hover:from-gray-900 hover:via-gray-800 hover:to-blue-600 rounded-[20px] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer p-8 text-center transform hover:scale-105 hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-gray-900 via-gray-800 to-blue-600 group-hover:bg-white group-hover:bg-none rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300">
              <span className="text-white group-hover:text-purple-500 text-2xl font-bold transition-colors duration-300">🛡</span>
            </div>
            <h4 className="text-xl font-bold text-black dark:text-white group-hover:text-white mb-3 transition-colors duration-300">Easy Drive Maintenance</h4>
            <p className="text-gray-600 dark:text-gray-300 group-hover:text-white transition-colors duration-300">Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes Car service</p>
          </div>
          
          <div className="group bg-white dark:bg-gray-800 border-black dark:border-gray-600 border-2 hover:border-transparent hover:bg-gradient-to-br hover:from-gray-900 hover:via-gray-800 hover:to-blue-600 rounded-[20px] shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer p-8 text-center transform hover:scale-105 hover:-translate-y-2">
            <div className="w-16 h-16 bg-gradient-to-br from-gray-900 via-gray-800 to-blue-600 group-hover:bg-white group-hover:bg-none rounded-full flex items-center justify-center mx-auto mb-6 transition-all duration-300">
              <span className="text-white group-hover:text-purple-500 text-2xl font-bold transition-colors duration-300">🛢</span>
            </div>
            <h4 className="text-xl font-bold text-black dark:text-white group-hover:text-white mb-3 transition-colors duration-300">Elite Auto Services</h4>
            <p className="text-gray-600 dark:text-gray-300 group-hover:text-white transition-colors duration-300">Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes Car service</p>
          </div>
        </div>
      </div>

      <div className="bg-gray-100 dark:bg-gray-800 py-[50px] md:py-[100px] px-[20px] md:px-[100px]">
        <div className="flex flex-col md:flex-row items-center gap-[60px]">
          <div className="w-full md:w-[50%]">
            <h2 className="text-red-500 font-bold text-xl mb-4">ABOUT US</h2>
            <h3 className="text-black dark:text-white font-bold text-4xl mb-6">Fast and Reliable Car<br/>
Care Your Car Our Priority</h3>
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-6">Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes</p>
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">✓</span>
              </div>
              <span className="text-black dark:text-white font-semibold">Fast and Reliable Car Care Your Car Our Priority</span>
            </div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">✓</span>
              </div>
              <span className="text-black dark:text-white font-semibold">Free with Our Services Care for Your Car</span>
            </div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">✓</span>
              </div>
              <span className="text-black dark:text-white font-semibold">Top-notch Care for Your Vehicle Your Vehicle</span>
            </div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">✓</span>
              </div>
              <span className="text-black dark:text-white font-semibold">Expert Service for Your Vehicle Drive Stress</span>
            </div>
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                <span className="text-white text-xl">✓</span>
              </div>
              <span className="text-black dark:text-white font-semibold">Your Trusted Car Service Provider Keeping</span>
            </div>
          </div>
          <div className="w-full md:w-[50%]">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/resources/about-one-img-1.jpg" className="w-full h-[500px] object-cover rounded-lg" alt="About Us"/>
          </div>
        </div>
        
       
        <div className="bg-black dark:bg-gray-700 w-[90%] md:w-[800px] h-[80px] rounded-md shadow-lg border border-gray-200 dark:border-gray-600 flex flex-row mx-auto mt-[60px] overflow-x-auto">
          <div className="font-extrabold flex flex-col items-center justify-center min-w-full md:min-w-0 md:flex-1">
            <div className="text-white text-sm">Spotify</div>
          </div>
          <div className="font-extrabold flex flex-col items-center justify-center min-w-full md:min-w-0 md:flex-1 hidden md:flex">
            <div className="text-white text-sm">Apple Music</div>
          </div>
          <div className="font-extrabold flex flex-col items-center justify-center min-w-full md:min-w-0 md:flex-1 hidden md:flex">
            <div className="text-white text-sm">YouTube</div>
          </div>
          <div className="font-extrabold flex flex-col items-center justify-center min-w-full md:min-w-0 md:flex-1 hidden md:flex">
            <div className="text-white text-sm">SoundCloud</div>
          </div>
        </div>
      </div>
      
   
      <div className="bg-white dark:bg-gray-900 py-[50px] md:py-[100px] px-[20px] md:px-[100px]">
        <div className="flex flex-col md:flex-row items-start justify-between mb-[60px]">
          <div className="w-full md:w-[60%]">
            <h2 className="text-red-500 font-bold text-xl mb-2">LATEST GALLERY</h2>
            <h3 className="text-black dark:text-white font-bold text-4xl">Quality Service, Every Time<br/>
Drive Safe Stay Secure</h3>
          </div>
          <div className="w-full md:w-[35%] mt-4 md:mt-0">
            <p className="text-black dark:text-gray-300 text-lg">Car service is essential for maintaining the performance and longevity of your vehicle. From oil changes</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px]">
          <div className="overflow-hidden rounded-lg">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-1.jpg" className="w-full h-[250px] object-cover hover:scale-110 transition-transform duration-300 cursor-pointer" alt="Gallery Image"/>
          </div>
          <div className="overflow-hidden rounded-lg">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-2.jpg" className="w-full h-[250px] object-cover hover:scale-110 transition-transform duration-300 cursor-pointer" alt="Gallery Image"/>
          </div>
          <div className="overflow-hidden rounded-lg">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-3.jpg" className="w-full h-[250px] object-cover hover:scale-110 transition-transform duration-300 cursor-pointer" alt="Gallery Image"/>
          </div>
          <div className="overflow-hidden rounded-lg">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-4.jpg" className="w-full h-[250px] object-cover hover:scale-110 transition-transform duration-300 cursor-pointer" alt="Gallery Image"/>
          </div>
          <div className="overflow-hidden rounded-lg">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-5.jpg" className="w-full h-[250px] object-cover hover:scale-110 transition-transform duration-300 cursor-pointer" alt="Gallery Image"/>
          </div>
          <div className="overflow-hidden rounded-lg">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/gallery/gallery-1-6.jpg" className="w-full h-[250px] object-cover hover:scale-110 transition-transform duration-300 cursor-pointer" alt="Gallery Image"/>
          </div>
        </div>
      </div>
      
      <div className="bg-gray-100 dark:bg-gray-800 py-[50px] md:py-[100px] px-[20px] md:px-[100px]">
        <div className="text-center mb-[60px]">
          <h2 className="text-red-500 font-bold text-xl mb-2">ASK QUESTION</h2>
          <h3 className="text-black dark:text-white font-bold text-4xl">Got Questions? We've<br/>
Got Answers</h3>
        </div>
        
        <div className="max-w-4xl mx-auto space-y-4">
          <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md border border-black dark:border-gray-600">
            <div className="p-6 border-b border-gray-200 dark:border-gray-600 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600">
              <h4 className="text-lg font-semibold text-black dark:text-white">01.  What types of businesses do you support?</h4>
            </div>
            <div className="p-6">
              <p className="text-gray-600 dark:text-gray-300">Car service is essential for maintaining the performance and Car service is essential for maintaining the performance
and longevity of your vehicle. From oil changes longevity of your vehicle. From oil changes</p>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md border border-black dark:border-gray-600">
            <div className="p-6 border-b border-gray-200 dark:border-gray-600 cursor-pointer hover:bg-purple-500  dark:hover:bg-purple-600">
              <h4 className="text-lg font-semibold text-black dark:text-white">02.  What are the signs of brake wear?</h4>
            </div>
            <div className="p-6">
              <p className="text-gray-600 dark:text-gray-300"> Car service is essential for maintaining the performance and Car service is essential for maintaining the performance
and longevity of your vehicle. From oil changes longevity of your vehicle. From oil changes</p>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md border border-black dark:border-gray-600">
            <div className="p-6 border-b border-gray-200 dark:border-gray-600 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600">
              <h4 className="text-lg font-semibold text-black dark:text-white">03.  Are scheduled service intervals important for my car?</h4>
            </div>
            <div className="p-6">
              <p className="text-gray-600 dark:text-gray-300">Car service is essential for maintaining the performance and Car service is essential for maintaining the performance
and longevity of your vehicle. From oil changes longevity of your vehicle. From oil changes</p>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-700 rounded-lg shadow-md border border-black dark:border-gray-600">
            <div className="p-6 border-b border-gray-200 dark:border-gray-600 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-600">
              <h4 className="text-lg font-semibold text-black dark:text-white">04.  Can regular maintenance prevent major repairs?</h4>
            </div>
            <div className="p-6">
              <p className="text-gray-600 dark:text-gray-300"> Car service is essential for maintaining the performance and Car service is essential for maintaining the performance
and longevity of your vehicle. From oil changes longevity of your vehicle. From oil changes</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-black dark:bg-gray-900 py-[50px] md:py-[100px] px-[20px] md:px-[100px]">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-[60px]">
          <div>
            <h2 className="text-red-500 font-bold text-xl mb-2">TESTIMONIALS</h2>
            <h3 className="text-white font-bold text-4xl">What Our Customers Say<br/>
About Our Services</h3>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0">
            <button className="bg-red-500 text-white px-6 py-3 rounded-full hover:bg-red-600 transition-colors duration-300" suppressHydrationWarning>‹</button>
            <button className="bg-red-500 text-white px-6 py-3 rounded-full hover:bg-red-600 transition-colors duration-300" suppressHydrationWarning>›</button>
            
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-[40px]">
          <div className="p-8 rounded-lg border border-white">
            <div className="flex items-center mb-4">
              <img src="https://themehealer.com/php-template/crank-php/assets/images/testimonial/testimonial-1-1.jpg" className="w-24 h-24 rounded-lg object-cover mr-4" alt="Customer"/>
              <div>
                <h4 className="text-lg font-bold text-white">Kevin Martin</h4>
                <p className="text-gray-300">Local Teacher</p>
              </div>
            </div>
            <p className="text-gray-300  mb-4">"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words."</p>
          </div>
          
          <div className="p-8 rounded-lg border border-white">
            <div className="flex items-center mb-4">
              <img src="https://themehealer.com/php-template/crank-php/assets/images/testimonial/testimonial-1-2.jpg" className="w-24 h-24 rounded-lg object-cover mr-4" alt="Customer"/>
              <div>
                <h4 className="text-lg font-bold text-white">Christine Eve</h4>
                <p className="text-gray-300">Small Business Owner</p>
              </div>
            </div>
            <p className="text-gray-300  mb-4">"There are many variations of passages of Lorem Ipsum available, but the majority have suffered alteration in some form, by injected humour, or randomised words."</p>
          </div>
        </div>
      </div>
      
   
      <div className="bg-white dark:bg-gray-900 py-[50px] md:py-[100px] px-[20px] md:px-[100px]">
        <div className="text-center mb-[60px]">
          <h2 className="text-red-500 font-bold text-xl mb-2">OUR TEAM</h2>
          <h3 className="text-black dark:text-white font-bold text-4xl">They Our Best Team<br/>
Member Ever</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px]">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/team/team-1-1.jpg" className="w-full h-[300px] object-cover" alt="Team Member"/>
            <div className="p-6 text-right">
              <h4 className="text-xl font-bold text-black dark:text-white mb-2">Mike Johnson</h4>
              <p className="text-red-500 font-semibold mb-4">Car Mechanic</p>
              
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/team/team-1-2.jpg" className="w-full h-[300px] object-cover" alt="Team Member"/>
            <div className="p-6 text-right">
              <h4 className="text-xl font-bold text-black dark:text-white mb-2">Jessica Brown</h4>
              <p className="text-red-500 font-semibold mb-4">Car Mechanic</p>
              
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/team/team-1-3.jpg" className="w-full h-[300px] object-cover" alt="Team Member"/>
            <div className="p-6 text-right">
              <h4 className="text-xl font-bold text-black dark:text-white mb-2">Kevin Martin</h4>
              <p className="text-red-500 font-semibold mb-4">Car Mechanic</p>
              
            </div>
          </div>
        </div>
      </div>

      <div className="bg-gray-100 dark:bg-gray-800 py-[50px] md:py-[100px] px-[20px] md:px-[100px]">
        <div className="text-center mb-[60px]">
          <h2 className="text-red-500 font-bold text-xl mb-2">PRICING PLAN</h2>
          <h3 className="text-black dark:text-white font-bold text-4xl">Our Pricing Plan</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px]">
          <div className="group bg-white dark:bg-gray-700 rounded-lg shadow-lg p-8 text-left hover:shadow-red-500 hover:shadow-xl transition-shadow duration-300">
            <h4 className="text-2xl font-bold text-black dark:text-white mb-4">Easy</h4>
            <p className="text-black dark:text-gray-300 mb-4">Car service is essential for maintaining performance and longevity of vehicle. From oil changes</p>
            <div className="text-4xl font-bold text-black dark:text-white mb-6">$10<span className="text-lg text-black dark:text-gray-300">/month</span></div>
            <ul className="space-y-3 mb-8">
              <li className="text-gray-600 dark:text-gray-400">✓ Mistakes To Avoid</li>
              <li className="text-gray-600 dark:text-gray-400">✓ Winning for Your Startup</li>
              <li className="text-gray-600 dark:text-gray-400">✓ Mistakes To Avoid</li>
              <li className="text-gray-600 dark:text-gray-400">✓ Your Event, Your Memories</li>
            </ul>
            <button className="bg-gray-300 dark:bg-gray-600 text-black dark:text-white px-8 py-3 rounded-full group-hover:bg-red-600 group-hover:text-white transition-colors duration-300" suppressHydrationWarning>
              Get Started
            </button>
          </div>
          
          <div className="group bg-white dark:bg-gray-700 rounded-lg shadow-lg p-8 text-left hover:shadow-red-500 hover:shadow-xl transition-shadow duration-300">
            <h4 className="text-2xl font-bold text-black dark:text-white mb-4">Free</h4>
            <p className="text-black dark:text-gray-300 mb-4">Car service is essential for maintaining performance and longevity of vehicle. From oil changes</p>
            <div className="text-4xl font-bold text-black dark:text-white mb-6">$0<span className="text-lg text-black dark:text-gray-300">/month</span></div>
            <ul className="space-y-3 mb-8">
              <li className="text-gray-600 dark:text-gray-400">✓ Mistakes To Avoid</li>
              <li className="text-gray-600 dark:text-gray-400">✓ Winning for Your Startup</li>
              <li className="text-gray-600 dark:text-gray-400">✓ Mistakes To Avoid</li>
              <li className="text-gray-600 dark:text-gray-400">✓ Your Event, Your Memories</li>
            </ul>
            <button className="bg-gray-300 dark:bg-gray-600 text-black dark:text-white px-8 py-3 rounded-full group-hover:bg-red-600 group-hover:text-white transition-colors duration-300" suppressHydrationWarning>
              Get Started
            </button>
          </div>
          
          <div className="group bg-white dark:bg-gray-700 rounded-lg shadow-lg p-8 text-left hover:shadow-red-500 hover:shadow-xl transition-shadow duration-300">
            <h4 className="text-2xl font-bold text-black dark:text-white mb-4">Premium</h4>
            <p className="text-black dark:text-gray-300 mb-4">Car service is essential for maintaining performance and longevity of vehicle. From oil changes</p>
            <div className="text-4xl font-bold text-black dark:text-white mb-6">$30<span className="text-lg text-black dark:text-gray-300">/month</span></div>
            <ul className="space-y-3 mb-8">
              <li className="text-gray-600 dark:text-gray-400">✓ Mistakes To Avoid</li>
              <li className="text-gray-600 dark:text-gray-400">✓ Winning for Your Startup</li>
              <li className="text-gray-600 dark:text-gray-400">✓ Mistakes To Avoid</li>
              <li className="text-gray-600 dark:text-gray-400">✓ Your Event, Your Memories</li>
            </ul>
            <button className="bg-gray-300 dark:bg-gray-600 text-black dark:text-white px-8 py-3 rounded-full group-hover:bg-red-600 group-hover:text-white transition-colors duration-300" suppressHydrationWarning>
              Get Started
            </button>
          </div>
        </div>
      </div>
      
      <div className="bg-white dark:bg-gray-900 py-[50px] md:py-[100px] px-[20px] md:px-[100px]">
        <div className="text-left mb-[60px]">
          <h2 className="text-red-500 font-bold text-xl mb-2">LATEST BLOG AND NEWS</h2>
          <h3 className="text-black dark:text-white font-bold text-4xl">Our Best Recent Blog And News</h3>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[40px]">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/blog/blog-1-1.jpg" className="w-full h-[250px] object-cover" alt="Blog Post"/>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-red-500 text-sm font-semibold">By Admin</span>
                <span className="text-gray-500 text-sm">Dec 15, 2024</span>
              </div>
              <h4 className="text-xl font-bold text-black dark:text-white mb-3 hover:text-red-500 transition-colors duration-300 cursor-pointer">Your Trusted Car Service Provider Keeping You Moving</h4>
              <div className="text-black dark:text-white font-semibold hover:text-red-500 hover:underline cursor-pointer">READ MORE</div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/blog/blog-1-2.jpg" className="w-full h-[250px] object-cover" alt="Blog Post"/>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-red-500 text-sm font-semibold">By Admin</span>
                <span className="text-gray-500 text-sm">Dec 12, 2024</span>
              </div>
              <h4 className="text-xl font-bold text-black dark:text-white mb-3 hover:text-red-500 transition-colors duration-300 cursor-pointer">Drive Stress-Free Professional Care for Your Car</h4>
              <div className="text-black dark:text-white hover:text-red-500 font-semibold hover:underline cursor-pointer">READ MORE</div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden">
            <img src="https://themehealer.com/php-template/crank-php/assets/images/blog/blog-1-3.jpg" className="w-full h-[250px] object-cover" alt="Blog Post"/>
            <div className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <span className="text-red-500 text-sm font-semibold">By Admin</span>
                <span className="text-gray-500 text-sm">Dec 10, 2024</span>
              </div>
              <h4 className="text-xl font-bold text-black dark:text-white mb-3 hover:text-red-500 transition-colors duration-300 cursor-pointer">Reliable Roadside Assistance SpeedySpark Car Care</h4>
              <div className="text-black dark:text-white hover:text-red-500 font-semibold hover:underline cursor-pointer">READ MORE</div>
            </div>
          </div>
        </div>
      </div>
      
     
      <div className="bg-gradient-to-r from-gray-900 via-black to-red-900 py-[50px] md:py-[100px] px-[20px] md:px-[100px]">
        <div className="max-w-4xl mx-auto border-2 border-white rounded-lg p-8 text-center">
          <h3 className="text-white font-bold text-4xl mb-6">Partnering With You To Transform<br/>
Your Vision Into Reality<br/>
</h3>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <input type="email" placeholder="Enter your email" className="px-8 py-3 text-lg rounded-full border border-gray-800 dark:border-gray-600 bg-transparent text-white placeholder-gray-300 focus:outline-none focus:border-red-500" suppressHydrationWarning/>
            <button className="bg-red-500 text-white px-8 py-3 text-lg font-semibold rounded-full hover:bg-white hover:text-black transition-all duration-300" suppressHydrationWarning>
              Subscribe
            </button>
          </div>
        </div>
      </div>
      
    
      <footer className="bg-gradient-to-r from-black via-gray-900 to-red-900 text-white py-[40px] md:py-[60px] px-[20px] md:px-[100px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-[40px] mb-[40px]">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <img src="https://themehealer.com/php-template/crank-php/assets/images/resources/logo-1.png" alt="Logo"/>
            </div>
            <div className="space-y-4 mb-6">
              <div className="flex items-start">
                <span className="text-red-500 mr-3 mt-1">📍</span>
                <div>
                  <p className="text-white font-semibold">Address</p>
                  <p className="text-gray-300">88 Broklyn Golden Street<br/>New York, USA</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-red-500 mr-3 mt-1">📞</span>
                <div>
                  <p className="text-white font-semibold">Phone</p>
                  <p className="text-gray-300">+1 (555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start">
                <span className="text-red-500 mr-3 mt-1">✉</span>
                <div>
                  <p className="text-white font-semibold">Email</p>
                  <p className="text-gray-300">needhelp@company.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Pages</h4>
            <div className="space-y-3">
              <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 cursor-pointer">Home</div>
              <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 cursor-pointer">About</div>
              <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 cursor-pointer">Blog</div>
              <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 cursor-pointer">Pages</div>
              <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 cursor-pointer">Contact</div>
            </div>
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Popular Blogs</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <img src="https://themehealer.com/php-template/crank-php/assets/images/blog/blog-1-1.jpg" className="w-12 h-12 object-cover rounded" alt="Blog"/>
                <div>
                  <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 text-sm cursor-pointer">
                    Your Trusted Car Service Provider Keeping You Moving
                  </div>
                  <div className="text-gray-400 text-xs mt-1">Dec 15, 2024</div>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <img src="https://themehealer.com/php-template/crank-php/assets/images/blog/blog-1-2.jpg" className="w-12 h-12 object-cover rounded" alt="Blog"/>
                <div>
                  <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 text-sm cursor-pointer">
                    Drive Stress-Free Professional Care for Your Car
                  </div>
                  <div className="text-gray-400 text-xs mt-1">Dec 12, 2024</div>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h4 className="text-xl font-bold mb-6 text-white">Services</h4>
            <div className="space-y-3">
              <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 cursor-pointer">Transformation Advising</div>
              <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 cursor-pointer">Easy Drive Maintenance</div>
              <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 cursor-pointer">Elite Auto Services</div>
              <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 cursor-pointer">Engine Repair</div>
              <div className="text-gray-300 hover:text-red-500 transition-colors duration-300 cursor-pointer">Brake Service</div>
            </div>
          </div>
          

        </div>
        
        <div className="border-t border-gray-700 pt-6 text-center">
          <div className="text-gray-300">© 2024 Crank Car Repair. All rights reserved.</div>
        </div>
      </footer>
    </div>
  )
}