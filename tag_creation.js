function addHeading(){
    let newElement = document.createElement('h1')
    // var tag =document.getElementsByTagName('input')[0].value
    // var data=document.getElementsByTagName('input')[1].value
    newElement.innerText("Technicalhub")
    newElement.setAttribute("class","heading")
    let parent=document.getElementsByTagName("body")[0]
    parent.appendChild(newElement)
    console.log(newElement)
}