//append 16 row divs to the container
for (i=0; i<16; i++)
{
    const containerGrid=document.querySelector('.container');
    const rowDiv = document.createElement('div');
    rowDiv.classList.add('row');

    containerGrid.appendChild(rowDiv);

    //each row div contains 16 items
    for (j=0; j<16; j++)
    {
        const itemDiv=document.createElement('div');
        itemDiv.classList.add('item');
        rowDiv.appendChild(itemDiv);
    }
}