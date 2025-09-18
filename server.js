let newStudent = {
    firstName: 'Harry',
    age: 11,
    isWizard: true,
    friends: ['Ron', 'Hermione', 'Hedwig'],
    introduce: function() {
        console.log(`Greetings, my name is ${this.firstName}`)
    }
} //nende sulgude vahel on objekt 

let friends = [
   {
    firstName: 'Harry',
    age: 11,
    isWizard: true,
    friends: ['Ron', 'Hermione', 'Hedwig'],
    introduce: function() {
        console.log(`Greetings, my name is ${this.firstName}`)
    }
   },
   {
    firstName: 'Ron',
    age: 11,
    isWizard: true,
    friends: ['Harry', 'Hermione', 'Hedwig'],
    introduce: function() {
        console.log(`Greetings, my name is ${this.firstName}`)
    }
   },
   {
    firstName: 'Hermione',
    age: 11,
    isWizard: true,
    friends: ['Ron', 'Harry', 'Hedwig'],
    introduce: function() {
        console.log(`Greetings, my name is ${this.firstName}`)
    }
   },
   {
    firstName: 'Hedwig',
    age: 'unknown2',
    isWizard: false,
    friends: ['Ron', 'Hermione', 'Harry'],
    introduce: function() {
        console.log(`${this.firstName} says hoot-hoot.`)
    }
   }
];

//filter()
let students = friends.filter(friend => {
    if(friend.isWizard === true) {
        return friend //return tagastab väärtuse ainult filter() funktsiooni vahemällu
    }
});


//map()
let studentsList = students.map(student => {
    return student.firstName //kui tahan väärtuse ka massiivi salvestda 
})


//sort()
studentsList.sort((a, b) => {
    return a.localeCompare(b)
});

//console.log(studentsList);


