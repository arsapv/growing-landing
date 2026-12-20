import { reload } from "./content.js";
import { loadBlog } from "./blog.js";

Promise.allSettled([reload(), loadBlog()]).catch(console.error);