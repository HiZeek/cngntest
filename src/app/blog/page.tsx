import BlogGrid from "@/components/blogPage/BlogGrid";
import BlogHero from "@/components/blogPage/BlogHero";
import BlogPosts from "@/components/blogPage/BlogPosts";
import NewsletterSignup from "@/components/landingPage/NewsletterSignup";
import React from "react";

const BlogPage = () => {
  return (
    <div>
      <BlogHero />

      <BlogPosts/>

      <BlogGrid/>

      <NewsletterSignup/>
    </div>
  );
};

export default BlogPage;
