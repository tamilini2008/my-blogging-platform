let currentUser = null;

// LOGIN
function login() {
  const username = document.getElementById("username").value;
  if (!username) return alert("Enter username");

  currentUser = username;
  localStorage.setItem("user", username);

  document.getElementById("authBox").classList.add("hidden");
  document.getElementById("postBox").classList.remove("hidden");

  loadPosts();
}

// LOGOUT
function logout() {
  if (!confirm("Do you want to logout? 🚪")) return;

  localStorage.removeItem("user");
  currentUser = null;

  document.getElementById("authBox").classList.remove("hidden");
  document.getElementById("postBox").classList.add("hidden");

  document.getElementById("posts").innerHTML = "";
}

// ADD POST
function addPost() {
  const text = document.getElementById("postText").value;
  if (!text) return;

  let posts = JSON.parse(localStorage.getItem("posts") || "[]");

  posts.push({
    id: Date.now(),
    user: currentUser,
    text: text,
    comments: []
  });

  localStorage.setItem("posts", JSON.stringify(posts));
  document.getElementById("postText").value = "";

  loadPosts();
}

// DELETE POST
function deletePost(postId) {
  let posts = JSON.parse(localStorage.getItem("posts") || "[]");

  posts = posts.filter(p => p.id !== postId);

  localStorage.setItem("posts", JSON.stringify(posts));
  loadPosts();
}

// ADD COMMENT
function addComment(postId) {
  const input = document.getElementById("c-" + postId);
  const comment = input.value;
  if (!comment) return;

  let posts = JSON.parse(localStorage.getItem("posts") || "[]");

  posts = posts.map(p => {
    if (p.id === postId) {
      p.comments.push({ user: currentUser, text: comment });
    }
    return p;
  });

  localStorage.setItem("posts", JSON.stringify(posts));
  loadPosts();
}

// DELETE COMMENT
function deleteComment(postId, index) {
  let posts = JSON.parse(localStorage.getItem("posts") || "[]");

  posts = posts.map(p => {
    if (p.id === postId) {
      p.comments.splice(index, 1);
    }
    return p;
  });

  localStorage.setItem("posts", JSON.stringify(posts));
  loadPosts();
}

// LOAD POSTS
function loadPosts() {
  const postsDiv = document.getElementById("posts");
  postsDiv.innerHTML = "";

  let posts = JSON.parse(localStorage.getItem("posts") || "[]");

  posts.reverse().forEach(p => {
    postsDiv.innerHTML += `
      <div class="post">
        <b>👤 ${p.user}</b>

        <button class="deletePostBtn" onclick="deletePost(${p.id})">
          🗑️ Delete Post
        </button>

        <p>${p.text}</p>

        <input id="c-${p.id}" placeholder="Add comment" />
        <button onclick="addComment(${p.id})">Comment</button>

        <div>
          ${p.comments.map((c, i) => `
            <div class="comment">
              💬 ${c.user}: ${c.text}
              <button onclick="deleteComment(${p.id}, ${i})">❌</button>
            </div>
          `).join("")}
        </div>
      </div>
    `;
  });
}

// AUTO LOGIN
window.onload = () => {
  currentUser = localStorage.getItem("user");

  if (currentUser) {
    document.getElementById("authBox").classList.add("hidden");
    document.getElementById("postBox").classList.remove("hidden");
  }

  loadPosts();
};