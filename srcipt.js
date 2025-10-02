let books = [
  {
    title: "Demons",
    author: "Fyodor Dostoevsky",
    year: 1872,
    isAvailable: true,
  },
  {
    title: "Crime and punishment",
    author: "Fyodor Dostoevsky",
    year: 1866,
    isAvailable: true,
  },
  {
    title: "Brothers Karamazov",
    author: "Fyodor Dostoevsky",
    year: 1880,
    isAvailable: true,
  },
  {
    title: "Notes from underground",
    author: "Fyodor Dostoevsky",
    year: 1864,
    isAvailable: false,
  },
  {
    title: "   The Idiot",
    author: "Fyodor Dostoevsky",
    year: 1868,
    isAvailable: true,
  },
];

let titlesAuthors = [];
for (let book of books) {
  if ((book.title, book.author)) {
    titlesAuthors.push(book.title, book.author);
  }
}
console.log(titlesAuthors);

let available = [];
for (let book of books) {
  if (book.isAvailable === true) {
    available.push(book.title);
  }
}
console.log(available);

let bookName = "Javascript guide";
let result = books.some(
  (book) => book.title.toLowerCase() === bookName.toLowerCase()
)
  ? "ეს წიგნი ბიბლიოთეკაშია"
  : "ეს წიგნი არ მოიძებნა";
console.log(result);

let bookYear = [];
for (let book of books) {
  if (book.year > 2010) {
    bookYear.push(book.year);
  }
}
console.log(bookYear);

let listAction = 2;
switch (true) {
  case listAction === 1:
    console.log("ყველა წიგნის სია");
    break;
  case listAction === 2:
    console.log("ხელმისაწვდომი წიგნები");
    break;
  case listAction === 3:
    console.log("ძველი წიგნები(2000 წლამდე)");
    break;
  default:
    console.log("არასწორი ოპერაცია");
}

let bookResult = books.some((book) => book.isAvailable)
  ? "ბიბლიოთეკა ცარიელია"
  : "ბიბლიოთეკაში წიგნები არის";

console.log(bookResult);

for (let i = 0; i < books.length; i++) {
  books[i].isAvailable = !books[i].isAvailable;
  console.log(`${books[i].title}  is available :  ${books[i].isAvailable}`);
}
