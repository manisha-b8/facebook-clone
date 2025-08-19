function post() {
  let textarea = document.querySelector('textarea');
  let postsDiv = document.getElementById('posts');

  if (textarea.value.trim() !== "") {
    let post = document.createElement('div');
    post.className = 'post';
    post.textContent = textarea.value;
    postsDiv.prepend(post);
    textarea.value = "";
  } else {
    alert("Write something before posting!");
  }
}
