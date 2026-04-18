const express = require('express');

const app = express();

app.get("/", (req, res)=> {
    res.json(
        [
            {
                id: 1,
                employeeName: "bantu",
                employeeSalary: 7000
            },
            {
                id: 2,
                employeeName: "santuu",
                employeeSalary: 60000
            },
            {
                id: 3,
                employeeName: "fantuuu",
                employeeSalary: 10000
            },
            {
                id: 4,
                employeeName: "ghantuuuu",
                employeeSalary: 90000
            }
        ]
    )
})

app.listen(5000, () => {
    console.log("App is running on Port No: 4000")
})