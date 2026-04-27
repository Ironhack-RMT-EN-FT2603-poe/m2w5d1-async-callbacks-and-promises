// we are creating a function that replicates the behaviour of an API
function requestBook(id, callback, errorCallback) {

  if (!id) {
    errorCallback("The id must be provided")
    return // stop the function from running
  }

  // let foundBook = null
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
    const foundBook = books.find((book) => book.id === id)

    if (!foundBook) {
      errorCallback("No book with that id")
      return
    }

    console.log("found the book") // 2
    callback(foundBook)

  }, (Math.random() * 2000) + 1000) // between 1 sec and 3 sec
  // return foundBook
}

// this is the client accesing one book
// function callTheinfo(data) {
//   console.log(data)
// }
// helper function to invoke only when the data is ready
  


requestBook(1, (data) => {
  console.log(data)

  requestBook(2, (data) => {
    console.log(data)

    requestBook(3, (data) => {
      console.log(data)
    }, (error) => {
      console.log(error)
    })

  }, (error) => {
    console.log(error)
  })

}, (error) => {
  console.log(error)
})




