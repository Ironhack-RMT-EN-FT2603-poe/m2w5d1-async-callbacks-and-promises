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


// async / await

async function getData() {

  try {
 
    // const response = await requestBook(1)
    // // await will resolve the promise and give us the response AND wait until that happends before moving to the next line
    // console.log(response)

    // const response2 = await requestBook(10)
    // console.log(response2)

    // const response3 = await requestBook(3)
    // console.log(response3)

    const allBooks = await Promise.all([requestBook(1), requestBook(2), requestBook(3)])
    console.log(allBooks)

  } catch(error) {
    console.log(error)
  }


}

// getData()

async function callRickAndMortyAPI() {

  try {
    
    const response = await fetch("https://rickandmortyapi.com/api/character?page=2")
    const data = await response.json()
    console.log(data)

    // const response2 = await fetch("https://rickandmortyapi.com/api/character/2")
    // const data2 = await response2.json()
    // console.log(data2)

  } catch (error) {
    console.log(error)
  }

}

callRickAndMortyAPI()