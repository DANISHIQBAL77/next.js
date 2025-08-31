import Navbar from '../../components/navbar';
export default function userpage({params}) {
    const {slug} = params;
  return (
    <>
    <Navbar/>
    <div className="bg-white rounded shadow-md p-6 hover:shadow-lg transition duration-300  ">
 <h1 className = "text-xl font-bold text-gray-800 " >
    Welcome, {slug.charAt(0).toUpperCase() + slug.slice(1)}
 </h1>
 </div>
 </>
  );
}
