// objects de-structure 

const course ={
    courseName : "js in hindi",
    price :"1000",
    courseInstructor:"Abhishek"
}
//course.courseInstructor

const {courseInstructor} =course  // jaha se aapne value lena hia ho = ke baad and jo value lena hia o {} ke anadar hota hai 

console.log(courseInstructor);

// another method jb apko lage koi jayda bada code ho raha hai frr 

const {courseInstructor: instructor } = course 
console.log(instructor);

