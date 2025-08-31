import Navbar from '../components/navbar';
export default function aboutUS() {
  return (
   <>
   <Navbar/>
   <h1 className = 'pagecontent'>About Us</h1>
   <div className = "bg-white rounded shadow-md p-6 hover:shadow-lg transition duration-300">
    <p className = "text-xl font-bold text-gray-800">We are developers with over 5 years of 
    experience building modern web applications.Our passion is crafting 
    clean, efficient and scaleable code to help businesses grow.</p>
   </div>
    </>
  );
}
