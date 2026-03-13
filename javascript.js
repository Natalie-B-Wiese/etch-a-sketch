//The width and height of the grid. Eg if it is 16 then dimensions of grid are 16x16
let size=16;

const containerGrid=document.querySelector('.container');

//append row divs to the container
for (i=0; i<size; i++)
{
    const rowDiv = document.createElement('div');
    rowDiv.classList.add('row');

    containerGrid.appendChild(rowDiv);

    //each row div contains items that can be recolored
    for (j=0; j<size; j++)
    {
        const itemDiv=document.createElement('div');
        itemDiv.classList.add('item');
        rowDiv.appendChild(itemDiv);
    }
}

/* mouseover bubbles, so the children (div items) is what changes color */
containerGrid.addEventListener("mouseover", function (e) {
  e.target.style.background = "black";
});