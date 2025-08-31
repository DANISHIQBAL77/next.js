import Link from 'next/link';
import Navbar from '../components/navbar';

const users = ["Usman", "Danish" ,"Bilal" ];

export default function Users() {
  return (
    <>
      <Navbar />
      <div className="container mx-auto p-4 pt-6 md:p-6 lg:p-12 xl:p-24">
        <h1 className="text-3xl font-bold text-gray-800 mb-6">Users</h1>
        <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <li key={user} className="bg-white rounded shadow-md p-6 hover:shadow-lg transition duration-300">
              <Link href={`/users/${user}`}>
                <div className="text-xl font-bold text-gray-800">{user}</div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}