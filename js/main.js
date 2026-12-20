import { initProfile } from "./profile.js";
import { initTheme } from "./theme.js";
import { initFAQ } from "./faq.js";
import { initForm } from "./form.js";
import { reload } from "./content.js";
import { loadBlog } from "./blog.js";

async function init() {
    initProfile();
    initTheme();
    initFAQ();
    initForm();
    await Promise.allSettled([reload(), loadBlog()]);
}

init().catch(console.error);