import Navbar from './components/navbar';
import Head from 'next/head';
export default function Home() {
  return (
   <>
   <Navbar/>

    <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
      <header className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800">Welcome to our website</h1>
      </header>
      <section className="flex flex-wrap justify-center mb-12">
        <div className="w-full md:w-1/2 xl:w-1/3 p-6">
          <div className="bg-white rounded shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Feature 1</h2>
            <p className="text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
        <div className="w-full md:w-1/2 xl:w-1/3 p-6">
          <div className="bg-white rounded shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Feature 2</h2>
            <p className="text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
        <div className="w-full md:w-1/2 xl:w-1/3 p-6">
          <div className="bg-white rounded shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Feature 3</h2>
            <p className="text-gray-600">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
          </div>
        </div>
      </section>
      <footer className="text-center text-gray-600">
        <p>&copy; 2024 Our Website</p>
      </footer>
    </div>
    </>
  );
}
