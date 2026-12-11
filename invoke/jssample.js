function montenegro() {
    console.log("Montenegro");
}

function underage(age) {
    if (age < 18) {
        console.log("Underage");
    } else {
        console.log("Adult");
    }
}

function tree(height) {
    for (let level = 1; level <= height; level++) {
        console.log("*".repeat(level));
    }
}
