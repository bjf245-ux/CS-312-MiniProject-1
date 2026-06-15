const express = require("express");
const app = express();

// This tells Express that I am using EJS for my pages
app.set("view engine", "ejs");

// This lets the app read form data from HTML forms
app.use(express.urlencoded({ extended: true }));

// This lets the app use files from the public folder, like CSS
app.use(express.static("public"));

// This array stores all blog posts temporarily
// The posts will disappear when the server restarts because there is no database
let posts = [];

// This route shows the homepage
app.get("/", function(req, res) {
  res.render("index", { posts: posts });
});

// This route creates a new blog post
app.post("/add", function(req, res) {
  // Make a new post using the form data
  let newPost = {
    id: Date.now(), // gives each post a unique id
    name: req.body.name,
    title: req.body.title,
    category: req.body.category,
    body: req.body.body,
    time: new Date().toLocaleString() // saves the current date and time
  };

  // Add the new post to the posts array
  posts.push(newPost);

  // Send the user back to the homepage
  res.redirect("/");
});

// This route opens the edit page for one post
app.get("/edit/:id", function(req, res) {
  let id = req.params.id;

  // Find the post that matches the id from the URL
  let post = posts.find(function(post) {
    return post.id == id;
  });

  // Send that post to the edit.ejs page
  res.render("edit", { post: post });
});

// This route saves the edited post
app.post("/edit/:id", function(req, res) {
  let id = req.params.id;

  // Find the post that needs to be changed
  let post = posts.find(function(post) {
    return post.id == id;
  });

  // Update the post with the new form data
  post.name = req.body.name;
  post.title = req.body.title;
  post.category = req.body.category;
  post.body = req.body.body;

  // Go back to the homepage
  res.redirect("/");
});

// This route deletes a post
app.post("/delete/:id", function(req, res) {
  let id = req.params.id;

  // Keep every post except the one with the matching id
  posts = posts.filter(function(post) {
    return post.id != id;
  });

  // Go back to the homepage
  res.redirect("/");
});

// This starts the server
app.listen(3000, function() {
  console.log("Server started on http://localhost:3000");
});