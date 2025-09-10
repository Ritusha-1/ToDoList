function addtask()
{
    const newtask= document.createElement('li')
    const tlist= document.getElementById('tlist')
    tlist.appendChild(newtask)
    newtask.textContent=document.getElementById('inputtask').value
    document.getElementById('inputtask').value=""
    deletetask(newtask)
}

function deletetask(newtask)
{
    const delbutton=document.createElement('button')
    delbutton.textContent="-"
    newtask.appendChild(delbutton)
    delbutton.onclick=function()
    {
        newtask.remove()  
    }
    
}