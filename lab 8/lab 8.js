const express = require("express");
const app = express();
app.use(express.json());

const posts = []; //array for posts
let nextPostId = 1; //let for variables needed to be reassigned
let nextCommentId = 1; 


app.get("/posts", (req, res) => {
  res.status(200).json(posts);
}); 


app.post("/posts", (req, res) => {
  const post = {
    id: nextPostId++,
    title: req.body["title"], //used in put and post //jason body //what postman sends to server
    content: req.body["content"],
    comments: []
  };
  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post); //put newly created post into posts array
  console.log(`Posts: ${JSON.stringify(posts)}`);
  res.status(201).json(post); //response 
});

//get by id
app.get("/posts/:id", (req, res) => { //:id is a parameter in the url, req.params.id is the value of that parameter
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId); //p: post in posts array

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.status(200).json(post);
});

// update post by id
app.put("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (req.body["title"] !== undefined) {
    post.title = req.body["title"];
  }
  if (req.body["content"] !== undefined) {
    post.content = req.body["content"];
  }

  res.status(200).json(post);
});

//delete a post by id
app.delete("/posts/:id", (req, res) => {
  const postId = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === postId);

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  const deletedPost = posts.splice(index, 1)[0];
  res.status(200).json(deletedPost);
});

//get all comments for a post
app.get("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id); //number because req.params.id is a string, we need to convert it to a number to compare it with the post id
  const post = posts.find((p) => p.id === postId); 

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.status(200).json(post.comments);
});

//add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
  const postId = Number(req.params.id);
  const post = posts.find((p) => p.id === postId);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const comment = {
    id: nextCommentId++,
    ...req.body
  };

  post.comments.push(comment);
  res.status(201).json(comment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});