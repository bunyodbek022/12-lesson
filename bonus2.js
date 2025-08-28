function find_Date(daysToAdd) {
    let now = new Date();
    let count = 0;

    while (daysToAdd > 0) {
        now.setDate(now.getDate() + 1); 
        let dayOfWeek = now.getDay(); 
        if (dayOfWeek !== 0 && dayOfWeek !== 6) {
            daysToAdd--;
        }
        count++;
    }

    return now.toDateString(); 
}

console.log(find_Date(60));
