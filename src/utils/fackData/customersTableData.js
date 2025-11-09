import { customerListStatusOptions, customerListTagsOptions } from "../options"

const tags = customerListTagsOptions
const status = customerListStatusOptions



export const customersTableData = [
    { 
        "id": 1,
        "categoryname": {
            "name": "Alexandra Della",
            "img": "/images/avatar/1.png"
        },
        "categorydiscription": "alex.della@outlook.com",
        "productsCount":"productsCount",
        "date": "2023-04-25, 03:42PM",
        "status": { status, defaultSelect: "active" }
    },
    
]