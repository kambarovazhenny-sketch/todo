let container = document.createElement( 'div' )
container.classList = 'container'
document.body.append( container )

let h1 = document.createElement( 'h1' )
h1.innerHTML = 'todo-list'
container.append( h1 )

let mainBlock = document.createElement( 'div' )
mainBlock.classList = 'mainBlock'
container.append( mainBlock )

let div = document.createElement( 'div' )
mainBlock.append( div )

let inputText = document.createElement( 'input' )
inputText.classList = 'textIn'
inputText.setAttribute( 'placeholder', 'typing...' )
div.append( inputText )

let inputDate = document.createElement( 'input' )
inputDate.setAttribute( 'type', 'date' )
inputDate.style.border = 'none'
inputDate.style.outline = 'none'
div.append( inputDate )

let addBtn = document.createElement( 'button' )
addBtn.classList = 'addBtn'
addBtn.innerHTML = 'add'
addBtn.style.border = 'none'
div.append( addBtn )

let ul = document.createElement( 'ul' )
mainBlock.append( ul )