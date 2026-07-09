import React from "react";

const UserProfile = () => {
  return (
    <div className="min-h-screen bg-gray-100 font-sans pb-12">
      {/* HEADER SECTION (Cover & Profile Pic) */}
      <div className="w-full bg-white shadow">
        <div className="max-w-6xl mx-auto uppercase">
          {/* Cover Photo */}
          <div className="relative h-64 md:h-96 w-full bg-gradient-to-r from-blue-400 to-purple-500 rounded-b-lg overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1719937206168-f4c829152b91?w=1200&auto=format&fit=crop&q=80"
              alt="Cover"
              className="w-full h-full object-cover"
            />
            <button className="absolute bottom-4 right-4 bg-black bg-opacity-60 text-white px-3 py-1.5 rounded-md text-sm font-semibold hover:bg-opacity-70 transition">
              📷 Edit cover photo
            </button>
          </div>

          {/* Profile Info Bar */}
          <div className="px-8 pb-4 md:flex items-end justify-between relative -mt-16 md:-mt-8 border-b border-gray-200">
            <div className="flex flex-col md:flex-row items-center md:items-end space-y-4 md:space-y-0 md:space-x-6 text-center md:text-left">
              {/* Profile Picture */}
              <div className="relative w-40 h-40 md:w-44 md:h-44 rounded-full border-4 border-white overflow-hidden shadow-lg bg-gray-300">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
                <button className="absolute bottom-2 right-2 bg-gray-200 p-2 rounded-full shadow hover:bg-gray-300">
                  📷
                </button>
              </div>

              {/* Name & Friends Count */}
              <div className="mb-4">
                <h1 className="text-3xl font-bold text-gray-900 normal-case">
                  Shahariar Sumon
                </h1>
                <p className="text-gray-500 font-semibold normal-case">
                  1.2K friends • 15 mutual
                </p>
                {/* Friend Avatars */}
                <div className="flex justify-center md:justify-start -space-x-2 mt-2">
                  <div className="w-8 h-8 rounded-full bg-red-400 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-blue-400 border-2 border-white"></div>
                  <div className="w-8 h-8 rounded-full bg-green-400 border-2 border-white"></div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 justify-center mt-4 md:mt-0">
              <button className="bg-blue-600 text-white font-semibold px-4 py-2 rounded-md hover:bg-blue-700 shadow transition">
                + Add to story
              </button>
              <button className="bg-gray-200 text-black font-semibold px-4 py-2 rounded-md hover:bg-gray-300 transition">
                ✏️ Edit profile
              </button>
            </div>
          </div>

          {/* Navigation Tabs (Timeline, About, Friends...) */}
          <div className="flex space-x-2 px-4 py-1 text-gray-600 font-semibold text-sm md:text-base overflow-x-auto whitespace-nowrap">
            <button className="text-blue-600 border-b-4 border-blue-600 px-4 py-3">
              Posts
            </button>
            <button className="hover:bg-gray-100 px-4 py-3 rounded-md transition">
              About
            </button>
            <button className="hover:bg-gray-100 px-4 py-3 rounded-md transition">
              Friends
            </button>
            <button className="hover:bg-gray-100 px-4 py-3 rounded-md transition">
              Photos
            </button>
            <button className="hover:bg-gray-100 px-4 py-3 rounded-md transition">
              Videos
            </button>
          </div>
        </div>
      </div>

      {/* MAIN CONTENT SECTION (Intro & Posts) */}
      <div className="max-w-6xl mx-auto px-4 mt-6 grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* LEFT COLUMN: Intro & Photos (Takes 2 columns on large screens) */}
        <div className="lg:col-span-2 space-y-6">
          {/* Intro Box */}
          <div className="bg-white p-4 rounded-lg shadow">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Intro</h2>
            <div className="text-center mb-4">
              <p className="text-gray-700 text-sm">
                ✨ Frontend Developer | UI/UX Enthusiast 💻 | Coffee Lover ☕
              </p>
              <button className="w-full mt-3 bg-gray-100 font-semibold py-1.5 text-sm rounded-md hover:bg-gray-200 transition">
                Edit bio
              </button>
            </div>

            <div className="space-y-3 text-sm text-gray-600">
              <div className="flex items-center space-x-3">
                <span>💼</span>{" "}
                <p>
                  Works at{" "}
                  <span className="font-semibold text-gray-800">
                    Tech Solutions Ltd.
                  </span>
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <span>🎓</span>{" "}
                <p>
                  Studied Computer Science at{" "}
                  <span className="font-semibold text-gray-800">DU</span>
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <span>🏠</span>{" "}
                <p>
                  Lives in{" "}
                  <span className="font-semibold text-gray-800">
                    Dhaka, Bangladesh
                  </span>
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <span>📍</span>{" "}
                <p>
                  From{" "}
                  <span className="font-semibold text-gray-800">
                    Chittagong
                  </span>
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <span>🔗</span>{" "}
                <a href="#" className="text-blue-600 hover:underline">
                  github.com/tamanna
                </a>
              </div>
            </div>

            <button className="w-full mt-4 bg-gray-100 font-semibold py-1.5 text-sm rounded-md hover:bg-gray-200 transition">
              Edit details
            </button>
          </div>

          {/* Photos Box */}
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-bold text-gray-900">Photos</h2>
              <button className="text-blue-600 hover:bg-blue-50 px-2 py-1 rounded text-sm">
                See all photos
              </button>
            </div>
            <div className="grid grid-cols-3 gap-2 rounded-lg overflow-hidden">
              <div className="h-24 bg-gray-200">
                <img
                  src="https://picsum.photos/200"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-24 bg-gray-200">
                <img
                  src="https://picsum.photos/201"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-24 bg-gray-200">
                <img
                  src="https://picsum.photos/202"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-24 bg-gray-200">
                <img
                  src="https://picsum.photos/203"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-24 bg-gray-200">
                <img
                  src="https://picsum.photos/204"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="h-24 bg-gray-200">
                <img
                  src="https://picsum.photos/205"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Create Post & Timeline Feed (Takes 3 columns) */}
        <div className="lg:col-span-3 space-y-6">
          {/* Create Post Box */}
          <div className="bg-white p-4 rounded-lg shadow">
            <div className="flex items-center space-x-2 border-b border-gray-200 pb-3">
              <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                  className="w-full h-full object-cover"
                />
              </div>
              <input
                type="text"
                placeholder="What's on your mind, Tamanna?"
                className="w-full bg-gray-100 hover:bg-gray-200 transition rounded-full py-2.5 px-4 text-sm focus:outline-none cursor-pointer"
              />
            </div>
            <div className="flex justify-between pt-3 text-xs md:text-sm text-gray-600 font-semibold">
              <button className="flex items-center space-x-2 hover:bg-gray-100 p-2 rounded-md w-full justify-center transition">
                <span className="text-red-500 text-lg">📹</span>{" "}
                <span>Live video</span>
              </button>
              <button className="flex items-center space-x-2 hover:bg-gray-100 p-2 rounded-md w-full justify-center transition">
                <span className="text-green-500 text-lg">🖼️</span>{" "}
                <span>Photo/video</span>
              </button>
              <button className="flex items-center space-x-2 hover:bg-gray-100 p-2 rounded-md w-full justify-center transition">
                <span className="text-yellow-500 text-lg">😊</span>{" "}
                <span>Feeling/activity</span>
              </button>
            </div>
          </div>

          {/* Sample Timeline Post */}
          <div className="bg-white rounded-lg shadow">
            {/* Post Header */}
            <div className="flex items-center justify-between p-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-full bg-gray-300 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="font-bold text-gray-900 text-sm">
                    Tamanna Rahman
                  </h3>
                  <p className="text-gray-500 text-xs flex items-center space-x-1">
                    <span>2 hrs ago</span> <span>•</span> <span>🌐</span>
                  </p>
                </div>
              </div>
              <button className="text-gray-500 hover:bg-gray-100 px-2 py-1 rounded-full text-xl font-bold">
                •••
              </button>
            </div>

            {/* Post Text */}
            <p className="px-4 pb-3 text-gray-800 text-sm">
              Excited to share that I just completed building a Facebook profile
              UI clone using React and Tailwind CSS! 🚀💻 #coding
              #webdevelopment #react
            </p>

            {/* Post Image */}
            <div className="w-full bg-gray-200 max-h-96 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Like/Comment Counts */}
            <div className="flex justify-between items-center px-4 py-2 text-xs text-gray-500 border-b border-gray-100">
              <div className="flex items-center space-x-1">
                <span className="bg-blue-500 text-white p-1 rounded-full text-[10px]">
                  👍
                </span>
                <span className="bg-red-500 text-white p-1 rounded-full text-[10px]">
                  ❤️
                </span>
                <span className="pl-1">Anik and 42 others</span>
              </div>
              <div>
                <span>8 comments • 2 shares</span>
              </div>
            </div>

            {/* Like/Comment Action Buttons */}
            <div className="flex justify-between px-2 py-1 text-sm text-gray-600 font-semibold">
              <button className="flex items-center justify-center space-x-2 hover:bg-gray-100 py-2 w-full rounded-md transition">
                <span>👍</span> <span>Like</span>
              </button>
              <button className="flex items-center justify-center space-x-2 hover:bg-gray-100 py-2 w-full rounded-md transition">
                <span>💬</span> <span>Comment</span>
              </button>
              <button className="flex items-center justify-center space-x-2 hover:bg-gray-100 py-2 w-full rounded-md transition">
                <span>↩️</span> <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
