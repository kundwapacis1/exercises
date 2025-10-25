function calculateGrade(studentName, marksArray) {
    let totalMarks = 0;
    for (let i = 0; i < marksArray.length; i++) {
        totalMarks += marksArray[i];
    }
    let averageMarks = totalMarks / marksArray.length;

    let grade;
    if (averageMarks >= 90) grade = 'A';
    else if (averageMarks >= 80) grade = 'b';
    else if (averageMarks >= 70) grade = 'C';
    else if (averageMarks >= 60) grade = 'D';
    else 'Fail';

    console.log(`student Name: ${studentName}`);
    console.log(`Marks: ${marksArray.join(",")}`);
    console.log(`Average: ${averageMarks}`);
    console.log(`Grade: ${grade}`);
}
calculateGrade("pacis",[79,65,80,90])