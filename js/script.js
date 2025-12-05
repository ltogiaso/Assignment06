// GET ADD EMPLOYEE FORM AND EMPLOYEE TABLE FROM THE DOM
const $ = (id) => document.getElementById(id)

let form = $('addForm')
let table = $('employees')
// SET A COUNT VARIABLE TO DISPLAY NEXT TO EMPLOYEES HEADER
let employeeCount = 0;

//FOCUS ON ID INPUT
$('id').focus()

// ADD EMPLOYEE
form.addEventListener('submit', (e) => {
    // PREVENT FORM SUBMISSION
    e.preventDefault()

    // GET THE VALUES FROM THE TEXT BOXES
    let employeeArr = []
    // let id = $('id').value
    employeeArr.push($('id').value)
    // let name = $('name').value
    employeeArr.push($('name').value)
    // let ext = $('extension').value
    employeeArr.push($('extension').value)
    // let email = $('email').value
    employeeArr.push($('email').value)
    // let department = $('department').value
    employeeArr.push($('department').value)

    // INSERT A NEW ROW AT THE END OF THE EMPLOYEES TABLE
    let row = table.insertRow()

    // INSERT A CELL FOR EACH ITEM WITHIN THE NEW ROW
    // APPEND THE TEXT VALUES AS TEXT NODES WITHIN THE CELLS
    for (let employeeItem in employeeArr) {
        let cell = row.insertCell()
        let text = document.createTextNode(employeeArr[employeeItem])
        cell.appendChild(text)
    }

    // CREATE THE DELETE BUTTON
    let deleteBtn = document.createElement('button')
    deleteBtn.className = 'btn btn-danger btn-sm float-end delete'
    let textDelete = document.createTextNode('X')
    deleteBtn.appendChild(textDelete)
    let delCell = row.insertCell()
    delCell.appendChild(deleteBtn)

    // RESET THE FORM
     $('addForm').reset()

    // SET FOCUS BACK TO THE ID TEXT BOX
    $('id').focus()

    // INCREMENENT THE NUMBER OF EMPLOYEES IN THE TABLE
    employeeCount++
    updateEmployeeCount()

})

// DELETE EMPLOYEE
//EVENT HANDLER TO HANDLE DELETE BUTTON
table.addEventListener('click', (e) => {
    //MAKE SURE ONLY DELETE BUTTON IS CLICKED
    if (e.target.classList.contains('delete')) {    
        //DISPLAY DELETE CONFIRMATION BOX
        if (confirm('Are you sure you want to delete this employee?')){
            table.deleteRow(e.target.parentElement.parentElement.rowIndex)
            employeeCount--
            updateEmployeeCount()
        }
    }
    
    $('id').focus()
})

const updateEmployeeCount = () => {
    if (employeeCount < 1){
        $('empCount').innerText = ``
    }else{
        $('empCount').innerText = `(${employeeCount})`
    }

}