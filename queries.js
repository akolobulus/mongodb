
// Run each query inside mongosh

// ----------------------
// BASIC CRUD OPERATIONS
// ----------------------

// 1. Find all books in a specific genre
db.books.find({ genre: "Fantasy" });

// 2. Find books published after a certain year
db.books.find({ published_year: { $gt: 2010 } });

// 3. Find books by a specific author
db.books.find({ author: "Cal Newport" });

// 4. Update the price of a specific book
db.books.updateOne(
  { title: "Atomic Habits" },
  { $set: { price: 20 } }
);

// 5. Delete a book by its title
db.books.deleteOne({ title: "Dune" });


// ----------------------
// ADVANCED QUERIES
// ----------------------

// 1. Books in stock AND published after 2010
db.books.find({
  in_stock: true,
  published_year: { $gt: 2010 }
});

// 2. Projection: return only title, author, price
db.books.find({}, { title: 1, author: 1, price: 1 });

// 3. Sort by price ascending
db.books.find().sort({ price: 1 });

// 4. Sort by price descending
db.books.find().sort({ price: -1 });

// 5. Pagination (5 books per page)
db.books.find().skip(0).limit(5);   // Page 1
db.books.find().skip(5).limit(5);   // Page 2


// ----------------------
// AGGREGATION PIPELINES
// ----------------------

// 1. Average price of books by genre
db.books.aggregate([
  { $group: { _id: "$genre", avg_price: { $avg: "$price" } } }
]);

// 2. Author with the most books
db.books.aggregate([
  { $group: { _id: "$author", total_books: { $sum: 1 } } },
  { $sort: { total_books: -1 } },
  { $limit: 1 }
]);

// 3. Group books by publication decade
db.books.aggregate([
  {
    $group: {
      _id: { decade: { $subtract: ["$published_year", { $mod: ["$published_year", 10] }] } },
      count: { $sum: 1 }
    }
  },
  { $sort: { "_id.decade": 1 } }
]);


// ----------------------
// INDEXING
// ----------------------

// 1. Index on title
db.books.createIndex({ title: 1 });

// 2. Compound index on author + published_year
db.books.createIndex({ author: 1, published_year: -1 });

// 3. Explain query performance
db.books.find({ title: "The Hobbit" }).explain("executionStats");

db.books.find({
  author: "Brandon Sanderson",
  published_year: 2010
}).explain("executionStats");
