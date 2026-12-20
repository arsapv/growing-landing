import { requestJSON } from "./api.js";

const BASE_URL = "https://jsonplaceholder.typicode.com";
const PAGE_SIZE = 6;

let posts = [];
let users = [];
let query = "";
let authorId = "all";
let limit = PAGE_SIZE;
let loading = false;

const blogSearch = document.querySelector("#blog-search");
const blogAuthor = document.querySelector("#blog-author");
const blogStatus = document.querySelector("#blog-status");
const blogRetry = document.querySelector("#blog-retry");
const blogList = document.querySelector("#blog-list");
const blogMore = document.querySelector("#blog-more");

function showBlogStatus(text, isError = false) {
    blogStatus.textContent = text;
    blogStatus.hidden = text === "";
    blogRetry.hidden = !isError;
}

function fillAuthors() {
    blogAuthor.replaceChildren();

    const allOption = document.createElement("option");
    allOption.value = "all";
    allOption.textContent = "Все авторы";
    blogAuthor.appendChild(allOption);

    users.forEach((user) => {
        const option = document.createElement("option");
        option.value = String(user.id);
        option.textContent = user.name;
        blogAuthor.appendChild(option);
    });

    blogAuthor.value = authorId;
}

function filterPosts(list, q, selectedAuthor) {
    const normalized = q.trim().toLowerCase();
    return list.filter(
        (post) =>
            post.title.toLowerCase().includes(normalized) &&
            (selectedAuthor === "all" || post.userId === Number(selectedAuthor))
    );
}

async function loadComments(postId) {
    return requestJSON(`${BASE_URL}/posts/${postId}/comments`);
}

function createBlogCard(post, author) {
    const card = document.createElement("article");
    card.classList.add("blog-card");

    const title = document.createElement("h3");
    title.textContent = post.title;

    const body = document.createElement("p");
    body.classList.add("blog-body");
    body.textContent = post.body;

    const name = document.createElement("p");
    name.classList.add("blog-author");
    name.textContent = author?.name ?? "Неизвестный автор";

    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.classList.add("blog-toggle-btn");
    toggleBtn.textContent = "Читать подробнее";

    const commentsBox = document.createElement("div");
    commentsBox.classList.add("blog-comments");
    commentsBox.hidden = true;

    let commentsLoaded = false;
    let commentsLoading = false;

    toggleBtn.addEventListener("click", async () => {
        if (!commentsBox.hidden) {
            commentsBox.hidden = true;
            toggleBtn.textContent = "Читать подробнее";
            return;
        }

        commentsBox.hidden = false;
        toggleBtn.textContent = "Скрыть комментарии";

        if (commentsLoaded || commentsLoading) return;

        commentsLoading = true;
        toggleBtn.disabled = true;
        commentsBox.replaceChildren();

        const status = document.createElement("p");
        status.classList.add("blog-comments-status");
        status.textContent = "Загрузка комментариев...";
        commentsBox.appendChild(status);

        try {
            const comments = await loadComments(post.id);
            commentsBox.replaceChildren();

            if (comments.length === 0) {
                status.textContent = "Комментариев пока нет.";
                commentsBox.appendChild(status);
            } else {
                comments.forEach((comment) => {
                    const item = document.createElement("div");
                    item.classList.add("blog-comment");

                    const cName = document.createElement("strong");
                    cName.textContent = comment.name;

                    const cBody = document.createElement("p");
                    cBody.textContent = comment.body;

                    item.appendChild(cName);
                    item.appendChild(cBody);
                    commentsBox.appendChild(item);
                });
            }

            commentsLoaded = true;
        } catch (err) {
            status.textContent = "Не удалось загрузить комментарии: " + err.message;
        } finally {
            commentsLoading = false;
            toggleBtn.disabled = false;
        }
    });

    card.appendChild(title);
    card.appendChild(body);
    card.appendChild(name);
    card.appendChild(toggleBtn);
    card.appendChild(commentsBox);

    return card;
}

function renderBlog() {
    const filtered = filterPosts(posts, query, authorId);
    blogList.replaceChildren();

    if (posts.length === 0) {
        showBlogStatus("Публикаций пока нет.");
        blogList.hidden = true;
        blogMore.hidden = true;
        return;
    }

    if (filtered.length === 0) {
        showBlogStatus("По вашему запросу статьи не найдены.");
        blogList.hidden = true;
        blogMore.hidden = true;
        return;
    }

    showBlogStatus("");
    blogList.hidden = false;

    filtered.slice(0, limit).forEach((post) => {
        const author = users.find((u) => u.id === post.userId);
        blogList.appendChild(createBlogCard(post, author));
    });

    blogMore.hidden = limit >= filtered.length;
}

export async function loadBlog() {
    if (loading) return;
    loading = true;
    blogRetry.disabled = true;
    blogList.hidden = true;
    blogMore.hidden = true;
    showBlogStatus("Загрузка статей...");

    try {
        const [loadedPosts, loadedUsers] = await Promise.all([
            requestJSON(`${BASE_URL}/posts`),
            requestJSON(`${BASE_URL}/users`)
        ]);

        posts = Array.isArray(loadedPosts) ? loadedPosts : [];
        users = Array.isArray(loadedUsers) ? loadedUsers : [];
        fillAuthors();
        renderBlog();
    } catch (err) {
        console.error("Ошибка загрузки Blog:", err.message);
        blogList.hidden = true;
        blogMore.hidden = true;
        showBlogStatus("Не удалось загрузить статьи: " + err.message, true);
    } finally {
        loading = false;
        blogRetry.disabled = false;
    }
}

blogSearch.addEventListener("input", () => {
    query = blogSearch.value;
    limit = PAGE_SIZE;
    renderBlog();
});

blogAuthor.addEventListener("change", () => {
    authorId = blogAuthor.value;
    limit = PAGE_SIZE;
    renderBlog();
});

blogMore.addEventListener("click", () => {
    limit += PAGE_SIZE;
    renderBlog();
});

blogRetry.addEventListener("click", loadBlog);