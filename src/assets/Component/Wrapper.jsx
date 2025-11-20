function Wrapper() {
  return (
    <div className="max-w-xl mx-auto p-8 rounded-xl shadow-lg mt-12">
      <h1 className="text-4xl font-extrabold text-purple-700 mb-4 italic">
        My Favorite Hobbies
      </h1>
      <p className="text-gray-700 mb-6 text-lg">
        I love spending my free time exploring new activities that help me relax, learn, and grow. Here are a few of my favorites:
      </p>
      <ul className="list-disc list-inside space-y-3 text-gray-800 text-lg">
        <li className="hover:text-purple-600 transition-colors duration-300">
          Reading interesting books and articles
        </li>
        <li className="hover:text-purple-600 transition-colors duration-300">
          Building small projects with React and JavaScript
        </li>
        <li className="hover:text-purple-600 transition-colors duration-300">
          Going for walks and enjoying nature
        </li>
      </ul>
    </div>
  );
}
export default Wrapper;
