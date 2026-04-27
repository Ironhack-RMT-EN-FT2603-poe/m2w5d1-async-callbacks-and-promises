function requestBook(id) {
  const thePromise = new Promise((resolve, reject) => {
    if (!id) {
      reject("The id must be provided");
      return; // stop the function from running
    }

    setTimeout(() => {
        const books = [
          {
            id: 1,
            title: "The Fellowship of the Ring",
            text: "...",
          },
          {
            id: 2,
            title: "The Two Towers",
            text: "...",
          },
          {
            id: 3,
            title: "The Fellowship of the Ring...",
            text: "...",
          },
          //.. more books
        ];

        const foundBook = books.find((book) => book.id === id);

        if (!foundBook) {
          reject("No book with that id");
          return;
        }

        // console.log("found the book"); // 2
        resolve(foundBook);
      },
      Math.random() * 2000 + 1000,
    );
  });

  return thePromise
}

// is the client consuming those promises
// ...

// const response = requestBook(1)
// console.log(response)

// then, catch, finally

requestBook(2)
.then((response) => {
  console.log(response)
})
.catch((error) => {
  console.log(error)
})
.finally(() => {
  // this is when we want to execute some cleanup code
  console.log("this will always trigger")
})

//* chaining promises

requestBook(1)
.then((response) => {
  console.log(response)

  return requestBook(null) // request book 2 ONLY after getting the previous one
})
.then((response) => {
  console.log(response)

  return requestBook(3) // request book 3 ONLY after getting the previous one
})
.then((response) => {
  console.log(response)
})
.catch((error) => {
  console.log(error)
})

//* Promise.all & Promise.allSettled

Promise.allSettled([
  requestBook(1),
  requestBook(null),
  requestBook(3)
])
.then((allResults) => {
  console.log(allResults)
})
.catch((error) => {
  console.log(error)
})