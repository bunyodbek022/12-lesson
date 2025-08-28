class Universitet{
    constructor(name, department = []){
        this.name = name
        this.department = department
    }
    addDepartment(departmentAdd){
        if(!this.department.includes(departmentAdd)){
            this.department.push(departmentAdd)
        }
    }
    popDepartment(departmentPop){
        if(this.department.includes(departmentPop)){
            this.department=this.department.filter(item => item != departmentPop)
        }
    }
    show(){
        console.log(this.department)
    }
}

let first = new Universitet("TUIT", ["Akt"])
first.addDepartment("DIF")
first.addDepartment("KIF")
first.addDepartment("AKT")
first.addDepartment("Iqtisod")
first.addDepartment("Moliya")
first.show()

first.popDepartment("Moliya")
first.show()