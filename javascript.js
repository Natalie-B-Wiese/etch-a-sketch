//The width and height of the grid. Eg if it is 16 then dimensions of grid are 16x16
let size=16;

const containerGrid=document.querySelector('.container');
const setSizeBtn=document.querySelector('#setSize');

createGrid();

function createGrid()
{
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
            itemDiv.style.opacity=0;
            rowDiv.appendChild(itemDiv);
            
        }
    }
}

//Generate a random number between min (inclusive) and max (exclusive)
function generateRandomInteger(min, max)
{
    const randomFloat = Math.random();
    const randomInteger=Math.round((randomFloat*max)+min);
    return randomInteger;
}

/* mouseover bubbles, so the children (div items) is what changes color */
containerGrid.addEventListener("mouseover", function (e) {
    
    //set the item to a random rgb color
    const r = generateRandomInteger(0, 250);
    const g = generateRandomInteger(0, 250);
    const b = generateRandomInteger(0, 250);

    e.target.style.background = `rgb(${r}, ${g}, ${b})`;

    //make colors 10% more vivid the more mouse moves over this grid item
    e.target.style.opacity = parseFloat(e.target.style.opacity) + 0.1;;
});

function getGridSize()
{
    const answer=prompt("Enter number of squares per side (eg enter 16 to generate a 16x16 grid). Max: 100");
    return parseInt(answer);
}

setSizeBtn.addEventListener('click', function() {
    
    size=getGridSize();

    //if user entered a valid number
    if (Number.isNaN(size)==false && size<=100 && size > 0)
    {
        // Remove old grid
        containerGrid.replaceChildren();

        //Generate a new grid
        createGrid();
    }

});
