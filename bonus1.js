function calculateWorkingHours(start, stop) {
    const [soat1, min1] = start.split(":").map(Number);
    const [soat2, min2] = stop.split(":").map(Number);
    if(soat2>=soat1){
    const workHour = Math.floor(((soat2 * 60 + min2) - (soat1 * 60 + min1)) / 60);
    const workMin = ((soat2 * 60 + min2) - (soat1 * 60 + min1)) % 60;
     return `${workHour} soat ${workMin} daqida`
    }else{
        return "Xato: tugash vaqti boshlanish vaqtidan oldin bo'lishi mumkin emas"
    }
}

console.log(calculateWorkingHours("9:00", "17:30")); 
