import React, { useState, useEffect } from "react";
import PulseDot from "../../assets/PulseDot.svg";
import { Link, useOutletContext } from "react-router-dom";
import heroPng from "../../assets/hero.png";
import axios from "axios";

export default function Home() {
  const { posts } = useOutletContext();
useEffect(() => {
  window.scrollTo(0, 0);
}, []);
  return (
    // <h1>home</h1>
    <>
      {/* hero section */}
      <section
        className="
      bg-black
      min-h-screen
      bg-[linear-gradient(to_right,#151516_1px,transparent_1px),linear-gradient(to_bottom,#151516_1px,transparent_1px)]
      bg-size-[60px_60px]
      pt-34
      text-center
      "
      >
        <div>
          <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/15 rounded-full blur-3xl blob" />

          <div
            className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl blob"
            style={{ animationDelay: "-2s" }}
          />

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 bg-orange-500/5 rounded-full blur-3xl" />
        </div>

        <div className="flex justify-center items-center">
          <div className="bg-[rgba(237,103,7,0.2)] flex justify-center items-center w-fit rounded-xl px-2 border border-[#FF6900]">
            <i className="fa-solid fa-circle text-[#FF6900] animate-pulse text-[5px]"></i>
            <img src={PulseDot} className="w-6"></img>
            <span className="text-white">مرحباً بك في عدسة</span>
          </div>
        </div>

        <h1 className="text-white text-[min(5vw,72px)] font-bold ">
          اكتشف
          <span className="text-[#FAA720]"> فن</span>
          <br />
          التصوير الفوتوغرافي
        </h1>
        <p className="text-[min(3vw,24px)] text-[#a1a1a1] mt-4 leading-10">
          انغمس في أسرار المحترفين ونصائح عملية لتطوير مهاراتك في
          <br /> التصوير.
        </p>

        <Link to="blog">
          <button className="text-white text-[min(4vw,16px)] group  rounded-3xl p-2 hover:cursor-pointer hover:-translate-y-1 mt-3.5 transition duration-200  bg-linear-to-l from-[#EB5B0D] to-[#F87015]">
            استكشف المقالات
            <i className="fa-solid fa-arrow-left ms-1 group-hover:-translate-x-1 transition duration-200"></i>
          </button>
        </Link>
        <Link to="about">
          <button className="ms-4 text-white text-[min(4vw,16px)] group  rounded-3xl p-2 hover:cursor-pointer hover:bg-[#ed600e36] hover:border-[#ed600e8d] hover:text-[#ed600e] mt-3.5 transition duration-200  border border-neutral-500">
            <i className="fa-solid fa-circle-info me-2"></i>
            اعرف المزيد
          </button>
        </Link>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto mt-9">
          <div
            className="glass-card p-4 hover:scale-105 transition-transform duration-300 bg-[#16161691] rounded-2xl border border-neutral-700"
            style={{ animationDelay: "0ms" }}
          >
            <i className="fa-solid fa-newspaper text-2xl text-orange-500 mb-1" />
            <p className="text-2xl md:text-3xl font-bold text-transparent bg-linear-to-l from-[#FAA31E] to-[#FA8F1B] bg-clip-text my-2 ">
              +50
            </p>
            <p className="text-neutral-500 text-sm">مقالة</p>
          </div>
          <div
            className="glass-card p-4 hover:scale-105 transition-transform duration-300 bg-[#16161691] rounded-2xl border border-neutral-700"
            style={{ animationDelay: "100ms" }}
          >
            <i className="fa-solid fa-users text-2xl text-orange-500 mb-1" />
            <p className="text-2xl md:text-3xl font-bold text-transparent bg-linear-to-l from-[#FAA31E] to-[#FA8F1B] bg-clip-text my-2">
              +10ألف
            </p>
            <p className="text-neutral-500 text-sm">قارئ</p>
          </div>
          <div
            className="glass-card p-4 hover:scale-105 transition-transform duration-300 bg-[#16161691] rounded-2xl border border-neutral-700"
            style={{ animationDelay: "200ms" }}
          >
            <i className="fa-solid fa-folder-open text-2xl text-orange-500 mb-1" />
            <p className="text-2xl md:text-3xl font-bold text-transparent bg-linear-to-l from-[#FAA31E] to-[#FA8F1B] bg-clip-text my-2">
              4
            </p>
            <p className="text-neutral-500 text-sm">تصنيفات</p>
          </div>
          <div
            className="glass-card p-4 hover:scale-105 transition-transform duration-300 bg-[#16161691] rounded-2xl border border-neutral-700"
            style={{ animationDelay: "300ms" }}
          >
            <i className="fa-solid fa-pen-nib text-2xl text-orange-500 mb-1" />
            <p className="text-2xl md:text-3xl font-bold text-transparent bg-linear-to-l from-[#FAA31E] to-[#FA8F1B] bg-clip-text my-2">
              6
            </p>
            <p className="text-neutral-500 text-sm">كاتب</p>
          </div>
        </div>
      </section>

      {/* distinct section */}
      <section className="bg-linear-to-r from-[#0A0A0A] to-[#160F0A] p-10">
        <div className="flex justify-start p-10 ">
          <div className="bg-[rgba(237,103,7,0.2)] flex justify-center items-center w-fit rounded-xl px-2 border border-[#FF6900]">
            <i className="fa-solid fa-circle text-[#FF6900] animate-pulse text-[5px]"></i>
            <img src={PulseDot} className="w-6"></img>
            <span className="text-white">مميز</span>
          </div>
        </div>
        <div className="px-15">
          <span className="text-white text-[min(5vw,60px)] font-semibold">
            مقالات مختارة
          </span>
          <div className="flex justify-between items-center">
            <span className="text-[18px] text-neutral-500">
              محتوى منتقى لبدء رحلة تعلمك
            </span>
            <Link to="blog">
              <button className="text-white text-[min(4vw,16px)] group  rounded-3xl p-2 hover:cursor-pointer hover:-translate-y-1 mt-3.5 transition duration-200  bg-linear-to-l from-[#EB5B0D] to-[#F87015]">
                عرض الكل
                <i className="fa-solid fa-angle-left fa-xs text-white ms-1 group-hover:-translate-x-1 transition duration-200"></i>
              </button>
            </Link>
          </div>
        </div>
        {/* cards */}
        <div className="w-[80%] mx-auto ">
          {posts.slice(0, 3).map((post) => (
            <Link
              key={post.id}
             to={`/blog/${post.slug}`}
              
            >
              <div className="flex flex-wrap mt-5 border border-neutral-700 rounded-xl group hover:border-orange-500/30 transition duration-200">
                <div className=" md:rounded-tr-xl md:rounded-br-xl relative before:content-['مميز_🌟'] before:absolute before:top-3  before:right-3 before:px-3 before:py-1 before:rounded-full before:text-white before:text-sm before:bg-[linear-gradient(to_left,#F2AB00,#E58E00)] before:z-10 w-full md:w-6/12 overflow-hidden">
                  <img
                    src={post.image}
                    alt=""
                    className="w-full h-full object-cover object-center  transition-transform duration-300 group-hover:scale-105  shadow-amber-600"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-30 bg-linear-to-t from-black/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"></div>
                </div>

                <div className="detalies  w-full md:w-6/12 bg-[#161616]  md:rounded-tl-xl md:rounded-bl-xl rounded-br-xl md:rounded-br-none rounded-bl-xl flex flex-col justify-between p-5">
                  <div className="ps-3 flex my-6 ">
                    <span className="me-2 px-3 py-1 bg-orange-500/10 text-orange-500 text-xs font-semibold rounded-full border border-orange-500/20">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1 text-sm text-neutral-500">
                      <i className="fa-solid fa-clock w-4 h-4"></i>
                      {post.readTime}
                    </span>
                  </div>
                  <div className="">
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 group-hover:text-orange-500 transition-colors duration-300 leading-tight">
                      {post.title}
                    </h2>
                    <p className="text-neutral-400 mb-6 line-clamp-3 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="flex items-center justify-between  ">
                    <div className="flex items-center gap-3">
                      <div className="relative">
                        <img
                          alt={post.author.name}
                          className="w-12 h-12 rounded-full object-cover ring-2 ring-[#262626] shadow-md"
                          src={post.author.avatar}
                        />
                        <div className="absolute -bottom-1 -left-1 w-4 h-4 bg-orange-500 rounded-full border-2 border-[#161616]" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {post.author.name}
                        </p>
                        <p className="text-xs text-neutral-500">{post.date}</p>
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-2 text-orange-500 font-semibold text-sm group-hover:gap-3 transition-all duration-300">
                      اقرأ المقال
                      <i className="fa-solid fa-arrow-left w-5 h-5"></i>
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* catgory */}
      <section className="py-24 bg-[#111111] relative border-y border-[#262626]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex justify-start p-10 ">
              <div className="bg-[rgba(237,103,7,0.2)] flex justify-center items-center w-fit rounded-xl px-2 border border-[#FF6900]">
                <i className="fa-solid fa-circle text-[#FF6900] animate-pulse text-[5px]"></i>
                <img src={PulseDot} className="w-6"></img>
                <span className="text-white">التصنيفات</span>
              </div>
            </div>
            <h2 className="section-title text-white text-[min(4vw,60px)] font-bold">
              استكشف حسب الموضوع
            </h2>
            <p className="section-subtitle max-w-lg mx-auto text-[#a1a1a1]">
              اعثر على محتوى مصمم حسب اهتماماتك
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            <Link
              className="group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1"
              to="blog?category=إضاءة"
              data-discover="true"
              style={{ animationDelay: "0ms" }}
            >
              <div className="absolute inset-0 bg-linear-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                  <i className="fa-solid fa-sun text-xl text-orange-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1">
                  إضاءة
                </h3>
                <p className="text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300">
                  3 مقالة
                </p>
                <div className="absolute top-6 left-6 w-8 h-8 rounded-full bg-[#262626] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-white/20 transition-all duration-300">
                  <i className="fa-solid fa-chevron-left w-4 h-4 text-white"></i>
                </div>
              </div>
            </Link>
            <Link
              className="group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1"
              to="blog?category=بورتريه"
              data-discover="true"
              style={{ animationDelay: "100ms" }}
            >
              <div className="absolute inset-0 bg-linear-to-br from-orange-600 to-orange-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                  <i className="fa-solid fa-user text-xl text-orange-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1">
                  بورتريه
                </h3>
                <p className="text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300">
                  3 مقالة
                </p>
                <div className="absolute top-6 left-6 w-8 h-8 rounded-full bg-[#262626] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-white/20 transition-all duration-300">
                  <i className="fa-solid fa-chevron-left w-4 h-4 text-white"></i>
                </div>
              </div>
            </Link>
            <Link
              className="group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1"
              to="blog?category=مناظر طبيعية"
              data-discover="true"
              style={{ animationDelay: "200ms" }}
            >
              <div className="absolute inset-0 bg-linear-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                  <i className="fa-solid fa-mountain-sun text-xl text-orange-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1">
                  مناظر طبيعية
                </h3>
                <p className="text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300">
                  2 مقالة
                </p>
                <div className="absolute top-6 left-6 w-8 h-8 rounded-full bg-[#262626] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-white/20 transition-all duration-300">
                  <i className="fa-solid fa-chevron-left w-4 h-4 text-white"></i>
                </div>
              </div>
            </Link>
            <Link
              className="group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1"
              to="blog?category=تقنيات"
              data-discover="true"
              style={{ animationDelay: "300ms" }}
            >
              <div className="absolute inset-0 bg-linear-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                  <i className="fa-solid fa-sliders text-xl text-orange-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1">
                  تقنيات
                </h3>
                <p className="text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300">
                  5 مقالة
                </p>
                <div className="absolute top-6 left-6 w-8 h-8 rounded-full bg-[#262626] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-white/20 transition-all duration-300">
                  <i className="fa-solid fa-chevron-left w-4 h-4 text-white"></i>
                </div>
              </div>
            </Link>
            <Link
              className="group relative block p-6 rounded-2xl bg-[#161616] border border-[#262626] overflow-hidden hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-1"
              to="blog?category=معدات"
              data-discover="true"
              style={{ animationDelay: "400ms" }}
            >
              <div className="absolute inset-0 bg-linear-to-br from-orange-500 to-yellow-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative z-10">
                <div className="w-12 h-12 bg-orange-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-white/20 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                  <i className="fa-solid fa-sun text-xl text-orange-500 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-bold text-lg text-white group-hover:text-white transition-colors duration-300 mb-1">
                  معدات
                </h3>
                <p className="text-sm text-neutral-500 group-hover:text-white/80 transition-colors duration-300">
                  3 مقالة
                </p>
                <div className="absolute top-6 left-6 w-8 h-8 rounded-full bg-[#262626] flex items-center justify-center opacity-0 group-hover:opacity-100 group-hover:bg-white/20 transition-all duration-300">
                  <i className="fa-solid fa-chevron-left w-4 h-4 text-white"></i>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* newst */}
      <section className="py-24 bg-[#0a0a0a] relative overflow-hidden">
        <div className="absolute bottom-0 left-0 w-1/3 h-full bg-linear-to-r from-orange-500/5 to-transparent" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-4">
            <div>
              <div className="flex justify-center items-center">
                <div className="bg-[rgba(237,103,7,0.2)] flex justify-center items-center w-fit rounded-xl px-2 border border-[#FF6900]">
                  <i className="fa-solid fa-circle text-[#FF6900] animate-pulse text-[5px]"></i>
                  <img src={PulseDot} className="w-6"></img>
                  <span className="text-white">الاحدث</span>
                </div>
              </div>
              <h2 className="section-title text-white ps-15 my-3 text-[min(4vw,60px)] font-bold">
                أحدث المقالات
              </h2>
              <p className="section-subtitle max-w-lg text-neutral-600 ps-15">
                محتوى جديد طازج من المطبعة
              </p>
            </div>
            <a
              className="group inline-flex items-center gap-2 text-orange-500 font-semibold hover:text-orange-400 transition-colors"
              to="blog"
              data-discover="true"
            >
              عرض جميع المقالات
              <i className="fa-solid fa-arrow-left-long w-5 h-5 group-hover:-translate-x-1 transition-transform"></i>
            </a>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <article
              className="group card overflow-hidden"
              style={{ animationDelay: "0ms" }}
            >
              <Link
                className="block"
                to="blog/camera-settings-basics"
                data-discover="true"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    alt="أساسيات إعدادات الكاميرا: مثلث التعريض الضوئي"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&h=400&fit=crop"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]">
                      تقنيات
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
                    <span className="flex items-center gap-1">
                      <i className="fa-solid fa-clock w-4 h-4"></i>
                      7 دقائق للقراءة
                    </span>
                    <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                    <span>٨ يناير ٢٠٢٦</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight">
                    أساسيات إعدادات الكاميرا: مثلث التعريض الضوئي
                  </h3>
                  <p className="text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed">
                    افهم العلاقة بين فتحة العدسة وسرعة الغالق وحساسية ISO للتحكم
                    الكامل في صورك.
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
                    <div className="flex items-center gap-3">
                      <img
                        alt="داود خالد"
                        className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]"
                        src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=100&h=100&fit=crop&crop=face"
                      />
                      <div>
                        <p className="text-sm font-medium text-white">
                          داود خالد
                        </p>
                        <p className="text-xs text-neutral-500">مدرب تصوير</p>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                     <i className="fa-solid fa-chevron-left w-4 h-4 text-orange-500 group-hover:text-white transition-colors duration-300"></i>
                    </div>
                  </div>
                </div>
              </Link>
            </article>

            <article
              className="group card overflow-hidden"
              style={{ animationDelay: "100ms" }}
            >
              <Link
                className="block"
                to="blog/photo-composition-rules"
                data-discover="true"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    alt="قواعد التكوين الفوتوغرافي: كيف تجعل صورك أكثر جاذبية"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    src="https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=400&fit=crop"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]">
                      تقنيات
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
                    <span className="flex items-center gap-1">
                      <i className="fa-solid fa-clock w-4 h-4"></i>
                      9 دقائق للقراءة
                    </span>
                    <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                    <span>٥ يناير ٢٠٢٦</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight">
                    قواعد التكوين الفوتوغرافي: كيف تجعل صورك أكثر جاذبية
                  </h3>
                  <p className="text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed">
                    تعلم قواعد التكوين الأساسية التي يستخدمها المصورون المحترفون
                    لإنشاء صور مؤثرة بصرياً.
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
                    <div className="flex items-center gap-3">
                      <img
                        alt="ليث محمود"
                        className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]"
                        src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face"
                      />
                      <div>
                        <p className="text-sm font-medium text-white">
                          ليث محمود
                        </p>
                        <p className="text-xs text-neutral-500">فنان بصري</p>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                     <i className="fa-solid fa-chevron-left w-4 h-4 text-orange-500 group-hover:text-white transition-colors duration-300"></i>
                    </div>
                  </div>
                </div>
              </Link>
            </article>

            <article
              className="group card overflow-hidden"
              style={{ animationDelay: "200ms" }}
            >
              <Link
                className="block"
                to="blog/mobile-photography-tips"
                data-discover="true"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    alt="تصوير الهاتف المحمول: كيف تلتقط صوراً احترافية بهاتفك"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=400&fit=crop"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-[#0a0a0a]/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-[#333333]">
                      معدات
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 text-sm text-neutral-500 mb-3">
                    <span className="flex items-center gap-1">
                      <i className="fa-solid fa-clock w-4 h-4"></i>
                      8 دقائق للقراءة
                    </span>
                    <span className="w-1 h-1 bg-neutral-600 rounded-full" />
                    <span>٣ يناير ٢٠٢٦</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-orange-500 transition-colors duration-300 line-clamp-2 leading-tight">
                    تصوير الهاتف المحمول: كيف تلتقط صوراً احترافية بهاتفك
                  </h3>
                  <p className="text-neutral-400 mb-5 line-clamp-2 text-sm leading-relaxed">
                    اكتشف كيف تحول هاتفك الذكي إلى أداة تصوير قوية مع هذه
                    النصائح والتقنيات.
                  </p>
                  <div className="flex items-center justify-between pt-4 border-t border-[#262626]">
                    <div className="flex items-center gap-3">
                      <img
                        alt="جمال عبدالله"
                        className="w-9 h-9 rounded-full object-cover ring-2 ring-[#262626]"
                        src="https://images.unsplash.com/photo-1463453091185-61582044d556?w=100&h=100&fit=crop&crop=face"
                      />
                      <div>
                        <p className="text-sm font-medium text-white">
                          جمال عبدالله
                        </p>
                        <p className="text-xs text-neutral-500">
                          مصور ومراجع تقني
                        </p>
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-orange-500/10 flex items-center justify-center group-hover:bg-orange-500 transition-colors duration-300 border border-orange-500/20 group-hover:border-transparent">
                     <i className="fa-solid fa-chevron-left w-4 h-4 text-orange-500 group-hover:text-white transition-colors duration-300"></i>
                    </div>
                  </div>
                </div>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* subscribe */}
      <section className="py-24 relative overflow-hidden bg-[#0a0a0a]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-150 h-150 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-[#161616] rounded-3xl border border-[#262626] p-8 md:p-12 lg:p-16 text-center">
            <div className="w-16 h-16 bg-linear-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="fa-regular fa-envelope w-8 h-8 text-white"></i>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              اشترك في <span className="gradient-text">نشرتنا الإخبارية</span>
            </h2>
            <p className="text-neutral-400 text-lg mb-8 max-w-xl mx-auto">
              احصل على نصائح التصوير الحصرية ودروس جديدة مباشرة في بريدك
              الإلكتروني
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto mb-6">
              <input
                placeholder="أدخل بريدك الإلكتروني"
                className="flex-1 px-5 py-4 rounded-xl bg-[#0a0a0a] border border-[#262626] focus:outline-none focus:border-orange-500/50 text-white placeholder-neutral-500 transition-colors"
                type="email"
              />
              <button
                type="submit"
                className="px-8 py-4 bg-linear-to-r from-orange-500 to-orange-600 text-white font-semibold rounded-xl hover:from-orange-600 hover:to-orange-700 transition-all duration-300"
              >
                اشترك الآن
              </button>
            </form>
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-neutral-500">
              <div className="flex items-center gap-4">
                <div className="flex -space-x-2 space-x-reverse">
                  <img
                    className="w-8 h-8 rounded-full border-2 border-[#161616]"
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face"
                  />
                  <img
                    className="w-8 h-8 rounded-full border-2 border-[#161616]"
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face"
                  />
                  <img
                    className="w-8 h-8 rounded-full border-2 border-[#161616]"
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face"
                  />
                </div>
                <span>
                  انضم لـ{" "}
                  <span className="text-white font-medium">+10,000</span> مصور
                </span>
              </div>
              <span className="hidden sm:inline text-[#262626]">•</span>
              <span>بدون إزعاج</span>
              <span className="hidden sm:inline text-[#262626]">•</span>
              <span>إلغاء الاشتراك في أي وقت</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
