console.log("testing")

const btn = document.querySelector("#btn")
const div = document.querySelector("#character-panel")

btn.addEventListener("click", () => {
  console.log("clicking")

  // https://rickandmortyapi.com/api/character
  fetch("https://rickandmortyapi.com/api/character")
  .then((response) => {
    // console.log(response)
    return response.json()
  })
  .then((data) => {
    console.log(data)

    // const firstCharacter = data.results[0]
    // console.log(firstCharacter)

    // div.innerHTML = `
    //   <div>
    //     <h2>name: ${firstCharacter.name}</h2>
    //     <h3>location: ${firstCharacter.location.name}</h3>
    //     <img src="${firstCharacter.image}" width="300px"/>
    //   </div>
    // `

    data.results.forEach((character) => {
      div.innerHTML += `
        <div>
          <h2>name: ${character.name}</h2>
          <h3>location: ${character.location.name}</h3>
          <img src="${character.image}" width="300px"/>
        </div>
      `
    })

  })

})