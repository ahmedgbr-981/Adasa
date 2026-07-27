import React, { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useOutletContext,
  useOutlet,
} from "react-router-dom";

export default function Blog() {
  const [activeCat, setActiveCat] = useState(1);
  const [view, setView] = useState("grid");
  const { posts } = useOutletContext();

  useEffect(() => {
  window.scrollTo(0, 0);
}, []);

  const categories = [
    { id: 1, name: "جميع المقالات" },
    { id: 2, name: "إضاءة" },
    { id: 3, name: "بورتريه" },
    { id: 4, name: "مناظر طبيعية" },
    { id: 5, name: "تقنيات" },
    { id: 6, name: "معدات" },
  ];

  const fPosts =
    activeCat === 1
      ? posts
      : posts.filter(
          (post) =>
            post.category === categories.find((c) => c.id === activeCat).name,
        );

  
  return (
    <>
      {/* hero */}
      <section
        className="
      bg-black
      py-15
      bg-[linear-gradient(to_right,#151516_1px,transparent_1px),linear-gradient(to_bottom,#151516_1px,transparent_1px)]
      bg-size-[60px_60px]
      pt-34
      text-center
      "
      >
        <div className="absolute inset-0 bg-[linear-gradient(rgba(38,38,38,0.5)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,38,0.5)_1px,transparent_1px)] bg-size[60px_60px]" />
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/15 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="section-label inline-flex items-center gap-2 mb-6 text-[#f78534] border p-2 rounded-2xl bg-[#f56a1321]">
            <i className="fa-solid fa-newspaper w-4 h-4"></i>
            مدونتنا
          </span>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
            استكشف <span className="text-amber-400">مقالاتنا</span>
          </h1>
          <p className="text-xl text-neutral-400 max-w-2xl mx-auto">
            اكتشف الدروس والرؤى وأفضل الممارسات للتطوير الحديث
          </p>
        </div>
      </section>

      <section className="bg-[#0A0A0A] z-10 relative">
        <nav className="border-b border-b-neutral-700 p-10  flex flex-col md:flex-row justify-around items-center">
          {/* search */}
          <div className="relative md:w-fit w-full">
            <i className="fa-solid fa-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"></i>

            <input
              type="search"
              name=""
              id=""
              placeholder="ابحث في المقالات..."
              className="bg-[#161616] py-2 px-5 text-neutral-400 border border-neutral-600 rounded-xl focus:outline-1 focus:outline-orange-500 w-full md:w-75 mb-4 md:mb-0"
            />
          </div>
          {/* btns */}
          <div>
            {categories.map((cat) => {
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCat(cat.id);
                  }}
                  className={
                    activeCat === cat.id
                      ? "active"
                      : "text-neutral-400 text-[14px] bg-[#161616] p-3 mx-1 rounded-[20px] hover:ring hover:cursor-pointer hover:ring-[#FD5A00]"
                  }
                >
                  {cat.name}
                </button>
              );
            })}
          </div>
        </nav>

        <div className="mb-8 flex items-center justify-between w-[90%] mx-auto pt-7">
          <p className="text-neutral-400">
            عرض <span className="font-bold text-white">{fPosts.length}</span>{" "}
            مقالات
          </p>
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-[#161616] border border-[#262626] rounded-xl p-1">
              <button
                onClick={() => setView("grid")}
                className={`p-2 rounded-lg transition-all duration-300 hover:cursor-pointer ${
                  view === "grid"
                    ? "bg-orange-500 text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
                title="عرض شبكي"
              >
                <i className="fa-solid fa-table-cells-large w-5 h-5"></i>
              </button>

              <button
                onClick={() => setView("list")}
                className={`p-2 rounded-lg transition-all duration-300 hover:cursor-pointer ${
                  view === "list"
                    ? "bg-orange-500 text-white"
                    : "text-neutral-400 hover:text-white"
                }`}
                title="عرض قائمة"
              >
                <i className="fa-solid fa-bars w-5 h-5"></i>
              </button>
            </div>
          </div>
        </div>

        <div className="w-[80%] mx-auto">
          <div
            className={
              view === "grid" ? "flex flex-wrap" : "flex flex-col gap-4"
            }
          >
            {fPosts.map((post) => {
              return (
                <div
                  key={post.id}
                  className={view === "grid" ? "w-4/12 p-2" : "w-full my-2"}
                >
                  <div className="p-3">
                    <div
                      className="group card overflow-hidden"
                      style={{ animationDelay: "0ms" }}
                    >
                      <Link
                        to={post.slug}
                        data-discover="true"
                      >
                        <div className="relative h-52 overflow-hidden">
                          <img
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                            src={post.image}
                          />
                          <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                          <div className="absolute top-4 right-4">
                            <span className="px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]">
                              {post.category}
                            </span>
                          </div>
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
                            <span className="flex items-center gap-1">
                              <i className="fa-regular fa-clock w-4 h-4"></i>
                              {post.readTime}
                            </span>
                            <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                            <span>{post.date}</span>
                          </div>
                          <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight">
                            {post.excerpt}
                          </h3>
                          <p className="text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed">
                            {post.content}
                          </p>
                          <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
                            <div className="flex items-center gap-3">
                              <img
                                alt="سالم أحمد"
                                className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]"
                                src={post.author.avatar}
                              />
                              <div>
                                <p className="text-sm font-medium text-white">
                                  {post.author.name}
                                </p>
                                <p className="text-xs text-neutral-500">
                                  {post.author.role}
                                </p>
                              </div>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                              <i className="fa-solid fa-chevron-left text-orange-500 group-hover:text-white transition-colors duration-300"></i>
                            </div>
                          </div>
                        </div>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
