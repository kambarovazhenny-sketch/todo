function addTodo(){
    let textIn = inputText.value    // инпуттагы значение бар
    if( textIn != "" ) {
      todosArray.unshift({
       text:textIn,
       checked: false
      })

      renderTodo() 

     inputText.value = "";
    }
}
addBtn.addEventListener( 'click', addTodo);

function doneTodo( event ){
    let isDone = event.target.parentNode.classList.contains( 'done' )  // false
    // console.log( isDone );
    // isDone
    // ? event.target.parentNode.classList.remove( 'done' )
    // : event.target.parentNode.classList.add( 'done' )

    if( isDone ){
         event.target.parentNode.classList.remove( 'done' )
    }
    else{
        event.target.parentNode.classList.add( 'done' )
    }
}

function delTodo( event ){
    event.target.parentNode.remove()
}


let todosArray = [  ]

function renderTodo(){
       ul.innerHTML = ''
       todosArray.map( ( todo ) => {
       let li = document.createElement( 'li' )
       li.classList = 'taskItem'

       let doneImg = document.createElement( 'img' )
       doneImg.src = './img/d.png'
       doneImg.classList = 'btn'
       doneImg.addEventListener( 'click',doneTodo )

       let delImg = document.createElement( 'img' )
       delImg.src = './img/delete.png'
       delImg.classList = 'btn'
       delImg.addEventListener( 'click', delTodo )

       li.append( todo.text )
       li.append( doneImg )
       li.append( delImg )
       ul.append( li )
    });
}
renderTodo()